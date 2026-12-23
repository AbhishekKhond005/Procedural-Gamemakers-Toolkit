import {stream} from './network.js'
import {add,mul,sub,dot,dist} from '../math.js'
import {bounds} from '../tools/place.js'
import {buffer} from '../tools/road.js'
import {intersects} from './parcels.js'

// Project the reservations onto the two axes of a possible entrance. At
// successive depths, subtract their shadows to find the actual free strips.
function route(b,edge,r,obstacles,width){
 const uv=p=>[dot(sub(p,edge.a),edge.dir),dot(sub(p,edge.a),edge.inward)]
 const projected=obstacles.map(t=>{
  const pts=t.shape.flatMap(poly=>poly[0].map(uv))
  return bounds([[pts]])
 })
 const pad=width/2+.38
 const limit=2*uv(b.center)[1]-10
 let tracks=[]
 for(let y=edge.road.width/2+3;y<limit;y+=3){
  let gaps=[[11,edge.length-11]]
  for(const o of projected){
   if(o.end<y-pad-1.5||o.z>y+pad+1.5)continue
   const a=o.x-pad,c=o.right+pad
   gaps=gaps.flatMap(([l,h])=>[[l,Math.min(h,a)],[Math.max(c,l),h]].filter(([x,z])=>z>x))
  }
  if(!tracks.length){
   tracks=gaps.map(([l,h])=>({x:(l+h)/2,line:[[(l+h)/2,0],[(l+h)/2,y]]}))
   if(!tracks.length)return []
  }else for(const t of tracks){
   if(t.stopped)continue
   const gap=gaps.find(([l,h])=>t.x>=l-1.7&&t.x<=h+1.7)
   if(!gap){t.stopped=true;continue}
   const [l,h]=gap
   const delta=Math.max(-1.7,Math.min(1.7,((l+h)/2-t.x)*.72))
   t.x=Math.max(l,Math.min(h,t.x+delta))
   t.line.push([t.x,y])
  }
 }
 const point=([x,y])=>add(edge.a,add(mul(edge.dir,x),mul(edge.inward,y)))
 const paths=[]
 for(const {line} of tracks){
  if(line.length<5)continue
  const last=line.at(-1)
  const points=line.filter((p,i)=>i===0||i%3===1&&i<line.length-2).map(point)
  // Continue to the opposite street only if the entire tail is clear.
  const far=b.edges[(b.edges.indexOf(edge)+2)%4]
  const depth=dot(sub(far.a,point([last[0],0])),far.inward)/dot(edge.inward,far.inward)
  if(last[1]>limit-4&&r()<.72)paths.push([...points,point([last[0],depth])])
  // Turn into a service court if the straight run ends in open space.
  // Pick the side with a clear swept path in findPassage below.
  for(const sign of [-1,1]){
   const reach=sign*r.range(8,18)
   const elbow=point([last[0]+sign*2,last[1]])
   const tip=point([last[0]+reach,last[1]+r.range(-2,2)])
   paths.push([...points,elbow,tip])
  }
  paths.push([...points,point(last)])
 }
 return paths
}

function findPassage(b,rail,r,prior){
 const obstacles=b.lots.concat(rail,b.service?[b.service]:[])
 if(prior){
  const shape=buffer(prior).polys
  obstacles.push({shape,box:bounds(shape)})
 }
 const width=r.range(2.05,2.85)
 const choices=r.shuffle(b.edges).flatMap(edge=>route(b,edge,r,obstacles,width))
  .map(points=>({points,score:dist(points[0],points.at(-1))*r.range(.7,1.25)}))
  .sort((a,b)=>b.score-a.score)
 for(const {points} of choices){
  const road={type:'alley',width,id:'passage-'+b.id+(prior?'-second':''),points}
  if(prior&&dist(prior.points[0],points[0])<14)continue
  if(points.some(pt=>b.edges.some(e=>dot(sub(pt,e.a),e.inward)<-.01)))continue
  const shape=buffer(road).polys,box=bounds(shape)
  if(obstacles.some(t=>intersects(shape,box,t)))continue
  return road
 }
}

export function passages(doc,blocks,rail,seed){
 let count=0
 for(const b of blocks){
  const r=stream(seed,'alley-'+b.id)
  b.alley=findPassage(b,rail,r)
  if(b.alley){
   doc.roads.push(b.alley);count++
   const second=findPassage(b,rail,r,b.alley)
   if(second){b.second=second;doc.roads.push(second)}
  }
 }
 if(count)return
 // On a fully built-up street, exchange one narrow infill plot for a
 // service entrance only if it actually opens a usable route.
 for(const b of blocks){
  const r=stream(seed,'access-'+b.id)
  const candidates=b.lots.filter(l=>!l.asset.record.plan.site&&!l.asset.record.plan.station)
   .sort((a,b)=>a.w*a.d-b.w*b.d)
  for(const lot of candidates){
   const old=b.lots
   b.lots=old.filter(t=>t!==lot)
   b.alley=findPassage(b,rail,r)
   if(b.alley){doc.roads.push(b.alley);return}
   b.lots=old
  }
 }
}
