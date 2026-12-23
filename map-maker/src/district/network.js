import {rng,fnv1a} from '../../../shared/core/random.js'
import {sceneUnits} from '../../../shared/units.js'
import {add,sub,dist,mul,unit,normal,wrap,rotate,angle,nearest,inside} from '../math.js'
import {derive} from '../tools/road.js'
import {instance,placed,problem} from '../tools/place.js'

export function stream(seed,name){
 const random=rng(fnv1a(name,Math.imul(seed^0x6a09e667,0x9e3779b9)))
 return Object.assign(random,{
  range:(lo,hi)=>lo+random()*(hi-lo),
  pick:list=>list[Math.floor(random()*list.length)],
  shuffle:list=>list.map(v=>[random(),v]).sort(([a],[b])=>a-b).map(([,v])=>v)
 })
}

// A street segment may serve several blocks. Its right-hand normal in
// plan space always points into the lot, even on a sloping frontage.
function frontage(a,b,road){
 const dir=unit(sub(b,a)),inward=normal(dir)
 const inset=road.width/2+2.36
 return {a,b,road,dir,inward,yaw:wrap(angle(dir)+180),length:dist(a,b),
  at:(s,d=0)=>add(a,add(mul(dir,s),mul(inward,d+inset)))}
}

export function streets(doc,{size:cols,rows,seed}){
 const r=stream(seed,'streets')
 const widths=Array.from({length:cols},()=>r.range(74,102))
 const width=widths.reduce((x,y)=>x+y)
 const xs=[-width/2]
 for(const w of widths)xs.push(xs.at(-1)+w)
 const main=rows===1?0:rows===2?r.pick([0,1,2]):r.pick([1,Math.max(1,Math.floor(rows*.33)),rows-1])
 const zs=[0]
 for(let i=0;i<rows;i++)zs.push(zs.at(-1)+r.range(61,76)+(i===main||i===main-1?5:0))
 const mid=zs.at(-1)/2
 const half=width/2+14
 function street(type,points){
  const road={type,id:'street-'+doc.roads.length,width:type==='broad'?16:7,points}
  doc.roads.push(road)
  return road
 }
 // Fan the outer streets, keeping the trunk straight. Solve each end of
 // each cross street at the actual intersection with the sloping street.
 const bands=zs.map((z,i)=>{
  const slope=i===main?0:i===rows||i===0?r.pick([-1,1])*r.range(9,Math.min(23,width*.13))/half:
   r()<.5?r.range(-6,6)/half:0
  const at=x=>[x,z-mid+x*slope]
  const road=street(i===main?'broad':'local',[at(-half),at(half)])
  return {road,at}
 })
 const top=Math.min(...bands[0].road.points.map(p=>p[1]))-14
 const bottom=Math.max(...bands.at(-1).road.points.map(p=>p[1]))+14
 doc.land.push({id:'district',points:[[-half,top],[half,top],[half,bottom],[-half,bottom]]})
 const blocks=[],spine=cols>2?r.pick(xs.slice(1,-1)):null
 const diagonal=cols>1?r.pick(xs.slice(1,-1).filter(x=>x!==spine)):null
 const lean=r.pick([-1,1])
 let last=xs.slice()
 for(let row=0;row<rows;row++){
  const north=bands[row],south=bands[row+1],cuts=[]
  for(const [i,x] of xs.entries()){
   const fixed=!i||i===cols||x===spine
   const drift=j=>lean*21*Math.sin((j-rows/2)*1.23)
   const start=fixed?x:x===diagonal?x+drift(row):row&&r()<.48?last[i]:x+r.pick([-1,1])*r.range(8,15)
   const end=fixed?x:x===diagonal?x+drift(row+1):start+(r()<.48?r.range(-7,7):0)
   last[i]=end
   if(!fixed&&cols>=4&&cuts.at(-1).index===i-1&&r()<.13)continue
   const a=north.at(start),b=south.at(end)
   const road=street('local',[a,b])
   cuts.push({a,b,road,index:i})
  }
  for(let i=1;i<cuts.length;i++){
   const l=cuts[i-1],h=cuts[i]
   const corners=[l.a,h.a,h.b,l.b],links=[north.road,h.road,south.road,l.road]
   const edges=corners.map((a,j)=>frontage(a,corners[(j+1)%4],links[j]))
   blocks.push({id:row+'-'+l.index,edges,corners,center:mul(corners.reduce(add),.25),
    avenue:row===main||row===main-1,lots:[]})
  }
 }
 return {blocks,half,top,bottom,arterial:zs[main]-mid}
}

const pitch=sceneUnits(24)
// Read the incoming socket first. Reversing the socket order turns the
// same curve to the right, or puts a station on the other side of the line.
function join(asset,start,heading,reverse){
 const {connectors}=asset.silhouette.rail
 const first=connectors[reverse?1:0],last=connectors[reverse?0:1]
 const rotation=wrap(heading+180-first.yaw)
 const position=sub(start,rotate(first.point,rotation))
 return {asset,position,rotation,end:add(position,rotate(last.point,rotation)),heading:wrap(rotation+last.yaw)}
}

function itinerary(r,width,height,straight,bend,fallback){
 const steps=[]
 let end=[0,0],heading=0
 function step(turn=0){
  const p=join(turn?bend:straight,end,heading,turn<0)
  steps.push({start:end,heading,turn})
  end=p.end;heading=p.heading
 }
 // Each excursion is a tangent pair, or a pair of quarter turns with
 // a north/south leg. Alternate the direction to lace several blocks.
 let sign=r.pick([-1,1])
 const excursion=height>138&&width>200&&r()<.48
 const turns=excursion?2:1
 const count=fallback||width<135?0:Math.max(1,Math.floor((width-35)/r.range(112,165)))
 for(let i=0;i<count;i++){
  const n=i?r.pick([1,2,3]):r.pick([1,2,3,4])
  for(let k=0;k<n;k++)step()
  for(let k=0;k<turns;k++)step(sign)
  const run=excursion?Math.floor(r.range(0,Math.min(5,(height-118)/pitch))):r.pick([0,1,2,3])
  for(let k=0;k<run;k++)step()
  for(let k=0;k<turns;k++)step(-sign)
  sign*=-1
 }
 if(end[0]>width-12)return
 while(end[0]<width-pitch/2)step()
 const z=steps.map(s=>s.start[1]).concat(end[1])
 const low=Math.min(...z),high=Math.max(...z)
 if(high-low>height-18)return
 return {steps,length:end[0],low,high}
}

export function metro(doc,network,options,pool){
 const {transit,size,rows,seed}=options,r=stream(seed,'metro')
 const {half,top,bottom,arterial}=network
 if(transit==='off'||transit==='auto'&&size*rows<=3&&r()>.16)return []
 const straight=pool('metro-ground')[0],bend=pool('metro-bend')[0]
 const [lo,hi]=arterial-top>bottom-arterial?[top,arterial-10]:[arterial+10,bottom]
 const locals=doc.roads.filter(road=>road.type==='local')
 let best
 for(let trial=0;trial<60;trial++){
  const path=itinerary(r,2*half,hi-lo,straight,bend,trial>=55&&!best)
  if(!path)continue
  const z=r.range(lo-path.low+8,hi-path.high-8)
  let score=r()*2+path.steps.filter(s=>s.turn).length*.6
  for(const s of path.steps){
   const pt=add(s.start,[-path.length/2,z])
   if(!network.blocks.some(b=>inside(pt,b.corners)))score-=1.6
   // Penalise running along another street, but allow level crossings.
   for(const {points:[a,b]} of locals){
    if(dist(pt,nearest(pt,a,b))<9&&Math.abs(Math.cos((s.heading-angle(sub(b,a)))*Math.PI/180))>.88)score-=3
   }
  }
  if(!best||score>best.score)best={...path,z,score}
 }
 if(!best)throw Error('No continuous rail corridor fits these streets')
 const edge=best.length/2+.02
 for(const p of doc.land[0].points)p[0]=Math.sign(p[0])*edge
 for(const {points:[a,b]} of doc.roads)if(a[0]===-half){
  const slope=(b[1]-a[1])/(2*half)
  a[0]=-edge;b[0]=edge
  a[1]-=slope*(edge-half);b[1]+=slope*(edge-half)
 }
 const geo=derive(doc),placedRail=[],stops=r.shuffle(pool('metro-station'))
 let last=-8
 function candidate(p){
  const o=instance(p.asset,p.position)
  o.instanceId='rail-'+placedRail.length;o.rotation=p.rotation
  doc.assets[o.assetKey]=p.asset
  return placed(doc,o)
 }
 function include(item){
  doc.objects.push(item.o)
  placedRail.push(item)
 }
 for(const [i,s] of best.steps.entries()){
  const at=add(s.start,[-best.length/2,best.z])
  let item
  if(!s.turn&&i-last>=4&&stops.length&&size*rows>2){
   for(const flip of r.shuffle([true,false])){
    const stop=candidate(join(stops.at(-1),at,s.heading,flip))
    if(network.blocks.some(b=>inside(stop.o.position,b.corners))&&
       !problem(stop,geo.plots,placedRail,geo.medians,geo)){
     item=stop;last=i;stops.pop();break
    }
   }
  }
  item??=candidate(join(s.turn?bend:straight,at,s.heading,s.turn<0))
  const issue=problem(item,geo.plots,placedRail,geo.medians,geo)
  if(issue)throw Error('Rail corridor: '+issue)
  include(item)
  if(item.asset.record.type==='metro-station'){
   const {berth}=item.asset.silhouette.rail
   const train=pool('metro-train').find(a=>a.record.stop===item.asset.record.stop)??pool('metro-train')[0]
   const car=candidate({asset:train,position:add(item.o.position,rotate(berth.point,item.o.rotation)),rotation:item.o.rotation})
   if(!problem(car,geo.plots,placedRail,geo.medians,geo))include(car)
  }
 }
 return placedRail
}
