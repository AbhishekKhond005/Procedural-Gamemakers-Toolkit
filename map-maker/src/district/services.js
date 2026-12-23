import {add,mul,dist,sub,rotate,normal,unit,angle,nearest,contains} from '../math.js'
import {plantGroup} from '../../../grove/src/families.js'
import {footpathWidth} from '../tools/road.js'
import {stream} from './network.js'
import {Cells} from '../../../shared/cells.js'

function approach(lots,point,radius,tree){
 for(const {asset,position,rotation,w,d} of lots){
  const [x,z]=rotate(sub(point,position),-rotation)
  if(Math.abs(x)>w/2+radius+2||Math.abs(z)>d/2+radius+4)continue
  const {plan}=asset.record,{anchors={}}=asset.silhouette
  if(tree&&Math.abs(x)<w/2+radius*.45&&Math.abs(z)<d/2+radius*.45)return true
  if(plan.station){
   const {flow,entrances}=plan.station
   if([...entrances,...flow.exits].some(port=>Math.abs(x-port.x)<port.width/2+radius+.6&&Math.abs(z-port.z)<radius+4))return true
  }
  if(z<0&&Math.abs(z+d/2)<radius+2&&plan.holes?.some(h=>h.kind==='door'&&
   h.face==='back'&&Math.abs(x-(plan.x||0)+h.u)<radius+h.w/2+.5))return true
  if(z<0||Math.abs(z-d/2)>radius+3)continue
  if(plan.shop&&Math.abs(x)<w/2+radius)return true
  if(Math.abs(x-anchors.pathEdge?.[0])<1.15+radius||
    Math.abs(x-anchors.drivewayEdge?.[0])<2.65+radius||
    Math.abs(x-plan.site?.yard.entry)<3.4+radius)return true
 }
 return false
}

export function furnish({doc,blocks,rail,seed,assets,pool,put,geo}){
 const lots=blocks.flatMap(b=>b.lots)
 const low=a=>['Shrubs','Grasses'].includes(plantGroup(a.record.family))
 const trees=pool('tree').filter(t=>!low(t)&&t.record.density>0)
 const understory=pool('tree').filter(low)
 const hydrants=assets.filter(a=>a.assetId.startsWith('hydrant-'))
 const nearby=new Cells(10)
 const around=([x,z],d)=>({x:x-d,z:z-d,right:x+d,end:z+d})
 for(const lot of lots)nearby.add({lot},lot.box)
 for(const road of geo.routes)for(let i=1;i<road.line.length;i++){
  const a=road.line[i-1],b=road.line[i]
  const width=road.width/2+(road.type==='alley'?0:footpathWidth)
  nearby.add({a,b,width},{x:Math.min(a[0],b[0])-width,z:Math.min(a[1],b[1])-width,
   right:Math.max(a[0],b[0])+width,end:Math.max(a[1],b[1])+width})
 }
 function place(a,p,yaw=0){
  if(!a)return false
  const tree=a.category==='tree'
  const small=tree&&low(a)
  const radius=tree?Math.max(a.silhouette.width,a.silhouette.depth)/2:
   a.record.type.startsWith('street-') ? .32 : Math.hypot(a.silhouette.width,a.silhouette.depth)/2
  const local=nearby.query(around(p,radius+4))
  if(tree){
   if(!contains(geo.land,p))return false
   const base=small?radius*.55:Math.max(.32,a.record.height*.04)
   if(local.some(({a,b,width})=>a&&dist(p,nearest(p,a,b))<width+base))return false
  }
  if(approach(local.filter(t=>t.lot).map(t=>t.lot),p,small ? .28 : radius,tree))return false
  if(tree){
   if(local.some(({q,r,short,prop})=>q&&dist(q,p)<(prop?radius*.48+.4:
     short!==small ? .49 : (r+radius)*.65)))return false
   if(rail.some(({box:b})=>p[0]>=b.x-radius&&p[0]<=b.right+radius&&p[1]>=b.z-radius&&p[1]<=b.end+radius))return false
  }
  if(!put(a,p,yaw))return false
  nearby.add({q:p,r:radius,short:small,prop:!tree},around(p,radius))
  return true
 }
 function refuse(r,point,dir,side){
  const yaw=angle(dir)+(side>0?180:0)
  const main=r.pick(pool(r()<.72?'dumpster':'garbage-bin'))
  if(!place(main,point,yaw))return false
  const offsets=[main.silhouette.width/2,main.silhouette.width/2]
  for(const kind of r.shuffle(['garbage-bag','cardboard-box','metal-barrel','garbage-bag','garbage-bin','cardboard-box']).slice(0,r.pick([3,4,5,6]))){
   const a=r.pick(pool(kind)),i=r()<.5?0:1
   const half=a.silhouette.width/2+.13
   const p=add(point,add(mul(dir,(offsets[i]+half)*(i?1:-1)),mul(normal(dir),r.range(-.11,.11))))
   place(a,p,yaw+r.range(-14,14))
   offsets[i]+=2*half
  }
  return true
 }
 for(const road of doc.roads.filter(t=>t.type==='broad')){
  const [a,b]=road.points,dir=unit(sub(b,a))
  for(let x=14;x<dist(a,b)-8;x+=27)
   place(pool('street-t')[0],add(a,mul(dir,x)),angle(dir)+90)
 }
 for(const b of blocks){
  const r=stream(seed,'curb-'+b.id)
  const edges=r.shuffle(b.edges)
  let hydrant=false,clusters=0
  if(b.alley){
   const {line}=geo.routes.find(t=>t.id===b.alley.id)
   for(const i of r.shuffle(line.map((_,i)=>i).slice(4,-2))){
    const dir=unit(sub(line[i+1],line[i-1]))
    for(const sign of [-1,1]){
     const p=add(line[i],mul(normal(dir),sign*(b.alley.width/2+1.05)))
     if(refuse(r,p,dir,sign)){clusters++;break}
    }
    if(clusters>=3)break
   }
  }
  for(const edge of edges){
   const yaw=edge.yaw
   // Clockwise edges put the curb on the inside of each block.
   if(edge.road.type==='local'&&(edge===b.edges[0]||edge===b.edges[3]||r()<.3)){
    for(let s=r.range(9,18);s<edge.length-6;s+=r.range(25,34)){
     for(const shift of [0,2,-2,4,-4])
      if(place(pool('street-l')[0],edge.at(s+shift,-1.57),yaw-90))break
    }
   }
   if(!hydrant)for(const s of [9,edge.length-9,13])
    if(place(r.pick(hydrants),edge.at(s,-1.47),yaw)){hydrant=true;break}
   // Keep the middle of the pavement free. Group refuse against
   // the back edge and place standalone litter bins near the kerb.
   for(let s=r.range(12,23);s<edge.length-10;s+=r.range(24,39)){
    for(const shift of [0,3,-3,6,-6])
     if(refuse(r,edge.at(s+shift,-.69),edge.dir,1))break
   }
   for(let s=r.range(10,19);s<edge.length-8;s+=r.range(19,31))
    place(r.pick(pool('garbage-bin')),edge.at(s,-1.84),yaw)
   if(r()<.55)for(const t of [8,9.5,11])place(r.pick(pool('pipe-bollard')),edge.at(t,-1.91),yaw)
  }
 }
 for(const b of blocks){
  const r=stream(seed,'trees-'+b.id)
  function thicket(point){
   const dominant=r.pick(trees)
   if(!place(dominant,point,r.range(-180,180)))return
   for(let j=0;j<4;j++)place(r()<.45?dominant:r.pick(trees),
    add(point,[r.range(-5,5),r.range(-5,5)]),r.range(-180,180))
   const species=r.pick(understory)
   for(let j=0;j<6;j++)place(j<4?species:r.pick(understory),
    add(point,[r.range(-2.6,2.6),r.range(-2.6,2.6)]),r.range(-180,180))
  }
  for(const edge of b.edges){
   for(let s=7;s<edge.length-5;s+=r.range(3,5)){
    thicket(edge.at(s,r.range(.7,4)))
    thicket(edge.at(s,r.range(6,34)))
    // The perimeter streets often leave a broad green strip on the far side.
    thicket(edge.at(s,-edge.road.width-r.range(5.9,9)))
   }
  }
  // Plant beyond the roadside strip where the outer streets slope away
  // from the map boundary, and in deep courts missed by frontage planting.
  for(const edge of b.edges)for(let s=4;s<edge.length;s+=r.range(3,6)){
   const outer=edge.at(s,-edge.road.width-r.range(10,23))
   if(contains(geo.land,outer))place(r.pick(trees),outer,r.range(-180,180))
   const inner=edge.at(s,r.range(5,32))
   place(r.pick(trees),inner,r.range(-180,180))
  }
  for(const lot of b.lots){
   if(lot.asset.record.plan.station||lot.asset.record.plan.site)continue
   const species=r.pick(understory)
   for(let x=-lot.w/2;x<lot.w/2;x+=r.range(.55,1.35)){
    const point=add(lot.position,rotate([x,-lot.d/2-r.range(.36,.91)],lot.rotation))
    place(r()<.7?species:r.pick(understory),point,r.range(-180,180))
   }
  }
 }
}
