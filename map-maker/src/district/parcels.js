import {stream} from './network.js'
import {add,sub,dot,mul,dist,inside,unit,normal,angle,wrap} from '../math.js'
import {bounds} from '../tools/place.js'
import {buffer} from '../tools/road.js'
import {sceneUnits} from '../../../shared/units.js'

const pumpSpacing={1:135,2:205,4:300}
const clamp=x=>Math.max(0,Math.min(1,x))
const margin=edge=>edge.road.width/2+2.35
const apart=(a,b)=>a.x>b.right||a.right<b.x||a.z>b.end||a.end<b.z
const side=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
// Reservations have closed outer rings. Reject even a touching corner
// before calling the editor's polygon checks on the winning arrangement.
function touch(first,second){
 if(inside(first[0],second)||inside(second[0],first))return true
 for(let i=1;i<first.length;i++){
  const a=first[i-1],b=first[i]
  for(let j=1;j<second.length;j++){
   const c=second[j-1],d=second[j]
   if(Math.max(a[0],b[0])<Math.min(c[0],d[0])||Math.min(a[0],b[0])>Math.max(c[0],d[0])||
      Math.max(a[1],b[1])<Math.min(c[1],d[1])||Math.min(a[1],b[1])>Math.max(c[1],d[1]))continue
   if(side(a,b,c)*side(a,b,d)<=0&&side(c,d,a)*side(c,d,b)<=0)return true
  }
 }
 return false
}
export function intersects(shape,box,item){
 return !apart(box,item.box)&&shape.some(([ring])=>item.shape.some(([other])=>touch(ring,other)))
}

function parcel(block,edge,start,asset,others,rail){
 const {width:w,depth:d}=asset.silhouette
 const position=edge.at(start+w/2,d/2),rotation=edge.yaw
 const corners=[edge.at(start),edge.at(start+w),edge.at(start+w,d),edge.at(start,d)]
 for(const other of block.edges){
  if(other===edge)continue
  if(corners.some(p=>dot(sub(p,other.a),other.inward)<margin(other)))return
 }
 const shape=[[corners.concat([corners[0]])]],box=bounds(shape)
 // Four separating axes handle the angled corners without expensive
 // polygon operations for each rejected trial.
 for(const lot of others){
  if(apart(box,lot.box))continue
  const delta=sub(position,lot.position)
  if(![edge.dir,edge.inward,lot.edge.dir,lot.edge.inward].some(n=>
    Math.abs(dot(delta,n))>(w*Math.abs(dot(edge.dir,n))+d*Math.abs(dot(edge.inward,n))+
     lot.w*Math.abs(dot(lot.edge.dir,n))+lot.d*Math.abs(dot(lot.edge.inward,n)))/2+.08))return
 }
 if(block.service&&intersects(shape,box,block.service))return
 if(rail.some(t=>intersects(shape,box,t)))return
 return {asset,position,rotation,edge,start,w,d,shape,box}
}

// A two-sided station receives a local street joining the neighbouring
// cross street. Size the spur from the rear lane mouths, never the counter.
function exitStreet(b,lot,sign,rail){
 const {edge,start,w,d}=lot,offset=d+5.86
 const left=edge.at(start,offset),right=edge.at(start+w,offset)
 const from=sign<0?left:right,to=sign<0?right:left
 const direction=mul(edge.dir,sign)
 const neighbor=b.edges[(b.edges.indexOf(edge)+(sign<0?3:1))%4]
 const run=dot(sub(neighbor.a,from),neighbor.inward)/dot(direction,neighbor.inward)
 if(run<5||run>24)return
 const points=[add(from,mul(direction,run)),to]
 const road={id:'forecourt-'+b.id,type:'local',width:7,points}
 const shape=buffer(road).outer,box=bounds(shape)
 if(rail.some(t=>intersects(shape,box,t)))return
 return {road,shape,box}
}

function fuelSites(doc,blocks,rail,pool,r,theme){
 const stations=[]
 const small=blocks.length<=3
 const target=small?(theme==='works'?0:theme==='commercial'||r()<.58?1:0):Math.max(1,Math.round(blocks.length/6))
 const candidates=r.shuffle(blocks).sort((a,b)=>Number(b.avenue)-Number(a.avenue))
 for(const b of candidates){
  if(stations.length>=target)break
  const through=r()<.54
  const choices=r.shuffle(pool('petrol-pumps')).filter(a=>a.record.plan.station?.flow?.exits)
   .sort((a,b)=>Number(b.record.plan.station.flow.through===through)-Number(a.record.plan.station.flow.through===through))
  next:for(const a of choices){
   const {pumps,flow}=a.record.plan.station,n=pumps.length
   if(small&&n===4)continue
   for(const edge of r.shuffle(b.edges).sort((a,b)=>b.length-a.length)){
    const index=b.edges.indexOf(edge)
    for(const sign of r.shuffle([-1,1])){
     const neighbor=b.edges[(index+(sign<0?3:1))%4]
     if(flow.through&&neighbor.road.type==='broad')continue
     const pad=margin(neighbor)+1.5
     const start=sign<0?pad:edge.length-pad-a.silhouette.width
     const lot=parcel(b,edge,start,a,[],rail)
     if(!lot||stations.some(f=>dist(f.position,lot.position)<sceneUnits(Math.max(pumpSpacing[n],pumpSpacing[f.n]))))continue
     if(flow.through){
      const street=exitStreet(b,lot,sign,rail)
      if(!street)continue
      doc.roads.push(street.road)
      b.service=street
     }
     b.lots.push(lot)
     stations.push({position:lot.position,n})
     break next
    }
   }
  }
 }
}

function populate(b,pool,rail,theme,seed,stages){
 const r=stream(seed,'lots-'+b.id)
 const edges=b.edges
 const primary=b.avenue?edges.find(e=>e.road.type==='broad'):
  r()<.7?edges[0]:edges[1]
 const priority=edges.indexOf(primary)
 const trials=[]
 for(let attempt=0;attempt<8;attempt++){
  const lots=b.lots.slice()
  const pivot=attempt<3?priority:r.pick([0,1,2,3])
  const order=[pivot,pivot+2,pivot+1,pivot+3].map(i=>edges[i%4])
  let shops=0,works=0,score=0
  const used=new Set()
  for(const [j,edge] of order.entries()){
   const i=edges.indexOf(edge),reverse=r()<.5
   const first=margin(edges[(i+3)%4]),last=margin(edges[(i+1)%4])
   const span=edge.length-first-last
   const opposite=edges[(i+2)%4]
   const depth=dot(sub(opposite.a,edge.a),edge.inward)-margin(edge)-margin(opposite)
   const budget=j===0?Math.max(22,depth*.55):Infinity
   const frontage=edge.road.type==='broad'||edge===primary
   let cursor=0,previous
   while(cursor<=span-7){
    const work=works<b.work
    const shopping=shops<b.retail&&frontage
    const kind=r()<b.urban?'apartments':'suburban'
    const types=theme==='commercial'?['apartments','jewelry-shop-counteres']:
     [kind,kind==='apartments'?'suburban':'apartments','townhouse']
    // Some streets favour narrow attached homes and shop infill.
    if(attempt>=4&&theme!=='commercial'&&r()<.34)types.unshift('townhouse')
    if(shopping)types.unshift('jewelry-shop-counteres')
    else if(frontage&&theme!=='residential'&&theme!=='commercial')types.push('jewelry-shop-counteres')
    if(work)types.unshift('construction-sites')
    let chosen
    for(const type of types){
     const available=pool(type).filter(a=>a.silhouette.width<=span-cursor&&
       (a.silhouette.depth<=budget||a.record.plan.site))
     const ranked=available.map(a=>{
      const {width:w,depth:d}=a.silhouette
      const left=span-cursor-w
      const stage=a.record.plan.site?.stage
      const height=a.record.plan.apartments?.floors
      const value=r()+d*.035+(left<2 ? .75 : left<8 ? -.55 : 0)-
       (previous===a.assetId ? 2 : used.has(a.assetId) ? .5 : 0)-
       (stage?(stages.get(stage)||0)*1.1+Number(lots.some(l=>l.asset.record.plan.site?.stage===stage))*3:0)-
       (height ? .22*Math.abs(height-2-3*b.urban) : 0)
      return {a,value}
     }).sort((a,b)=>b.value-a.value)
     for(const {a} of ranked){
      const s=reverse?edge.length-last-cursor-a.silhouette.width:first+cursor
      chosen=parcel(b,edge,s,a,lots,rail)
      if(chosen)break
     }
     if(chosen)break
    }
    if(!chosen){cursor+=.72;continue}
    const plan=chosen.asset.record.plan
    lots.push(chosen)
    score+=chosen.w*chosen.d+92+(plan.w*plan.d||0)*.7
    if(plan.apartments)score+=b.urban*190
    if(plan.townhouse&&lots.at(-2)?.asset.record.plan.townhouse)score-=95
    if(plan.shop)shops++
    if(plan.site)works++
    previous=chosen.asset.assetId;used.add(previous)
    cursor+=chosen.w+r.range(.1,.26)+(r()<.06?r.range(1,2):0)
   }
  }
  // Area wins among plans with comparable land use. A requested landmark
  // is worth more than the small packing gain of another row of houses.
  score+=Math.min(works,b.work)*1550+Math.min(shops,b.retail)*480
  trials.push({lots,score})
 }
 b.lots=trials.sort((a,b)=>b.score-a.score)[0].lots
 for(const {asset} of b.lots){
  const stage=asset.record.plan.site?.stage
  if(stage)stages.set(stage,(stages.get(stage)||0)+1)
 }
}

// Give residual land a frontage only where a real lane reaches it.
// Align to the tangent and check the whole lot against the curved sweep.
export function infill(blocks,rail,pool,theme,seed){
 for(const b of blocks){
  if(!b.alley)continue
  const {line,polys:shape}=buffer(b.alley)
  const reserved=[...rail,{shape,box:bounds(shape)}]
  if(b.second){
   const shape=buffer(b.second).polys
   reserved.push({shape,box:bounds(shape)})
  }
  const r=stream(seed,'infill-'+b.id)
  const homes=theme==='commercial'?pool('jewelry-shop-counteres'):pool('townhouse')
  for(let i=0;i<line.length-1;i+=2){
   const a=line[i],to=line[Math.min(line.length-1,i+2)]
   if(dist(a,to)<.1)continue
   for(const sign of [-1,1]){
    const dir=mul(unit(sub(to,a)),sign),inward=normal(dir)
    const edge={a,dir,inward,yaw:wrap(angle(dir)+180),
     at:(x,z=0)=>add(a,add(mul(dir,x),mul(inward,z+b.alley.width/2+.65)))}
    for(const asset of r.shuffle(homes).slice(0,3)){
     const lot=parcel(b,edge,-asset.silhouette.width/2,asset,b.lots,reserved)
     if(lot){b.lots.push(lot);break}
    }
   }
  }
 }
}

export function parcels(doc,blocks,rail,options,pool){
 const {seed,density,theme}=options,r=stream(seed,'land use')
 const mix=theme==='mixed'&&blocks.length<=3?r.pick(['mixed','commercial','works','residential']):theme
 const core=r.pick(blocks.filter(b=>b.avenue))
 const stations=rail.filter(t=>t.asset.record.type==='metro-station')
 for(const b of blocks){
  const distance=Math.min(dist(b.center,core.center),...stations.map(t=>dist(b.center,t.o.position)+24))
  b.urban=clamp(.85+density-distance/235+(b.avenue ? .12 : 0)+r.range(-.13,.13))
  b.retail=mix==='commercial'?r.pick([3,4,5]):b===core&&mix!=='residential'?3:r()<b.urban*.49?2:0
  b.work=0
 }
 fuelSites(doc,blocks,rail,pool,r,mix)
 const count=mix==='works'?Math.max(2,Math.round(blocks.length*.85)):
  mix==='residential'?0:Math.max(1,Math.round(blocks.length*r.range(.41,.64)))
 const active=r.shuffle(blocks).sort((a,b)=>a.lots.length-b.lots.length)
 for(let i=0;i<count;i++)active[i%active.length].work++
 const stages=new Map()
 for(const b of blocks)populate(b,pool,rail,mix,seed,stages)
 return mix
}
