import assert from 'node:assert/strict'
import clip from 'polygon-clipping'
import '../src/registry.js'
import '../types/petrol-pumps.js'
import {batch,empty,restore,state} from '../src/catalogue.js'
import {draft} from '../src/core.js'
import {build} from '../src/model.js'
import {silhouette} from '../src/map.js'
import {moveLeaf} from '../src/fence.js'
import {routePoints,routePose,stationRouter} from '../src/station-routing.js'

// 4.8 × 1.9 m body, buffered by 15 cm. The rear axle is 1.4 m
// behind the body centre on our 2.8 m wheelbase reference car.
function vehicle({x,z,angle},offset=0){
 const a=Math.sin(angle),b=-Math.cos(angle)
 return [[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([u,v])=>
   [x-b*u*1.1+a*(offset+v*2.55),z+a*u*1.1+b*(offset+v*2.55)])]
}

// Fill all pumps, then their queues. A driver at any one of the pumps
// must be able to leave first, regardless of the other drivers' states.
function exercise(flow,first){
 const router=stationRouter(flow),ids=flow.lanes.map(l=>l.pumpId)
 for(const id of ids){
   assert.equal(router.reserve(id).pumpId,id)
   assert.equal(router.pullForward(id),true)
   router.atPump(id)
 }
 for(const id of ids){
   assert.equal(router.reserve('q'+id).pumpId,id)
   assert.equal(router.pullForward('q'+id),false)
 }
 assert.equal(router.reserve('overflow'),null)
 assert.equal(router.requestExit(first),true)
 const rest=ids.filter(id=>id!==first)
 for(const id of rest)assert.equal(router.requestExit(id),flow.through)
 for(const id of [first,...rest]){
   assert.equal(router.requestExit(id),true)
   const lane=flow.lanes.find(l=>l.pumpId===id)
   router.departing(id,lane.clearAt-.1)
   assert.equal(router.pullForward('q'+id),false)
   router.departing(id,lane.clearAt)
   assert.equal(router.pullForward('q'+id),true)
   router.atPump('q'+id)
   router.release(id)
   assert.equal(router.reserve('next'+id).pumpId,id)
   assert.equal(router.pullForward('next'+id),false)
 }
}

const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,
 fill:noop,ellipse:noop,fillText:noop,putImageData:noop,getImageData:()=>({data:[]})}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const t=houseTypes.get('petrol-pumps'),db=empty(),c=state(db,t),seen=new Set()
for(let i=0;i<1000;i++){
 batch(db,t,Math.imul(i,2654435761)>>>0)
 assert.deepEqual(c.houses.map(h=>h.plan.station.pumps.length),[1,2,4])
 assert.deepEqual(c.houses.map(h=>h.plan.station.brand).sort(),['Grove','Orbit','Rush'])
 let area=0
 for(const h of c.houses){
   const p=h.plan,{brand,pumps,side,gated,bays,layout,canopy,flow}=p.station
   const {places,routes,through,lanes}=flow
   assert.equal(routes.length,pumps.length)
   assert.equal(new Set(flow.entries.map(e=>e.x)).size,pumps.length)
   assert.equal(flow.exits.length,through?pumps.length:1)
   const market=pumps.length===4
   assert.equal(p.blocks[0].name,market?'Market':'Counter')
   assert.ok(p.plot[0]*p.plot[1]>area)
   area=p.plot[0]*p.plot[1]
   assert.equal(canopy.yaw,0)
   if(!market||through)assert.equal(gated,false)
   assert.equal(places.filter(v=>v.kind==='queue').length,routes.length)
   assert.equal(places.filter(v=>v.kind==='fuel').length,pumps.length)
   for(const stop of places.filter(v=>v.kind==='fuel'))
     assert.ok(pumps.some(v=>Math.hypot(v.x-stop.x,v.z-stop.z)<2.8))
   assert.deepEqual(h.failures,[])
   assert.deepEqual(p,draft(t,h.seed,h.slot,h.attempt))
   const grid=pumps.map(({x,z})=>[x,z])
   assert.equal(new Set(grid.map(v=>v[0])).size,pumps.length===1?1:2)
   assert.equal(new Set(grid.map(v=>v[1])).size,market?2:1)
   assert.equal(new Set(grid.map(v=>v.join())).size,pumps.length)
   if(!through)for(const x of bays)for(const b of p.blocks)assert.ok(Math.abs(x-b.x)>=b.w/2+1.36)
   const key=[brand,layout,pumps.length,side,gated].join()
   if(seen.has(key))continue
   seen.add(key)
   const obj=build(p,h.seed),map=silhouette(h,obj),parts=[]
   obj.root.traverse(m=>{if(m.userData.parts)parts.push(...m.userData.parts)})
   const count=name=>parts.filter(v=>v===name).length
   assert.equal(count('Shrub')+count('Bloom'),0)
   assert.equal(count('Display bezel'),pumps.length*2)
   assert.equal(count('Column shoe'),pumps.length)
   assert.equal(count('Dispenser'),pumps.length)
   assert.equal(count('Fuel hose'),pumps.length*4)
   assert.equal(count('Canopy column'),pumps.length)
   assert.equal(count('Brand board'),1)
   assert.equal(count('Sign market'),Number(market))
   assert.equal(count('Sign counter'),Number(!market))
   assert.equal(count('Service ledge'),Number(!market))
   assert.equal(count('Return ledge'),Number(through&&!market))
   assert.equal(count('Sign prices'),2)
   assert.equal(count('Solar panel')>0,brand==='Grove')
   assert.equal(obj.doors.length,p.blocks.length)
   const {driveway,paths,footprint,fence,plot}=map.layers
   assert.equal(plot.length,1)
   assert.equal(footprint.length,p.blocks.length+pumps.length+2+Number(pumps.length>1))
   assert.equal(driveway.length,1)
   assert.equal(paths.length,1)
   assert.deepEqual(clip.intersection(driveway,paths),[])
   assert.deepEqual(clip.intersection(driveway,footprint),[])
   assert.deepEqual(clip.intersection(driveway,fence),[])
   assert.deepEqual(clip.intersection(paths,fence),[])
   assert.deepEqual(clip.intersection(paths,footprint),[])
   assert.deepEqual(map.flow,flow)
   assert.equal(obj.fence.runs.length,gated?pumps.length+6:3+(through?flow.exits.length:0))
   const gates=map.gates.filter(g=>g.kind==='driveway')
   assert.equal(gates.length,gated?pumps.length+1:0)
   for(const [i,place] of places.entries()){
     assert.deepEqual(clip.difference(vehicle(place),driveway),[],key)
     for(const other of places.slice(i+1))assert.deepEqual(clip.intersection(vehicle(place),vehicle(other)),[])
   }
   for(const [i,route] of routes.entries()){
     const lane=lanes[i],names=['','second','third','fourth']
     exercise(flow,lane.pumpId)
     assert.equal(lane.route,i)
     assert.equal(lane.entry,i)
     assert.ok(lane.queueAt<lane.fuelAt)
     if(lane.merge)assert.ok(lane.yieldAt>lane.fuelAt)
     for(const kind of ['queue','fuel']){
       const v=places[lane[kind]],pose=routePose(route,lane[kind+'At'],flow.axleToCenter)
       assert.equal(v.pumpId,lane.pumpId)
       assert.equal(v.kind,kind)
       assert.ok(Math.hypot(pose.x-v.x,pose.z-v.z,pose.angle-v.angle)<1e-6)
     }
     assert.deepEqual(route[0].start,map.anchors[i?names[i]+'DrivewayEdge':'drivewayEdge'])
     assert.deepEqual(route.at(-1).end,map.anchors[lane.exit?names[lane.exit]+'ExitEdge':'exitEdge'])
     assert.equal(route.at(-1).end[1],through?-map.depth/2:map.depth/2)
     const blocked=places.filter(v=>v.pumpId!==lane.pumpId).map(v=>vehicle(v))
     const parked=bays.map(x=>vehicle({x,z:p.z+p.d/2+(through?4.6:-1.68),angle:0}))
     const merging=lanes.filter(l=>l.merge&&l!==lane)
       .map(l=>vehicle(routePose(routes[l.route],l.yieldAt,flow.axleToCenter)))
     let prev
     for(const pose of routePoints(route,.2)){
       if(prev){
         assert.ok(Math.hypot(prev.x-pose.x,prev.z-pose.z)<=.20001)
         assert.ok(Math.cos(prev.angle-pose.angle)>.999)
       }
       prev=pose
       const car=vehicle(pose,1.4)
       if(blocked.length)assert.deepEqual(clip.intersection(car,blocked),[],key+' blocked '+i+' '+JSON.stringify(pose))
       if(parked.length)assert.deepEqual(clip.intersection(car,parked),[],key+' parking')
       if(merging.length)assert.deepEqual(clip.intersection(car,merging),[],key+' merge '+i+' '+JSON.stringify(pose))
       if(pose.distance>=lane.fuelAt)assert.deepEqual(clip.intersection(car,vehicle(places[lane.queue])),[],key)
       if(pose.distance>=lane.clearAt)assert.deepEqual(clip.intersection(car,vehicle(places[lane.fuel])),[],key)
       const inside=clip.intersection(car,plot)
       assert.deepEqual(clip.difference(inside,driveway),[],key+' '+JSON.stringify(pose))
       assert.deepEqual(clip.intersection(car,fence),[],key)
     }
   }
   if(gated){
     const leaves=obj.fence.leaves.filter(m=>m.userData.gate.kind==='driveway')
     assert.equal(leaves.length,2*gates.length)
     leaves[0].userData.gate.open=true
     for(const m of leaves)moveLeaf(m,1)
     assert.deepEqual(leaves.map(m=>m.userData.t),leaves.map((_,i)=>i<2?1:0))
   }
   for(const layer of Object.values(map.layers))for(const poly of layer)for(const ring of poly)for(const [x,z] of ring)
     assert.ok(Math.abs(x)<=map.width/2+.001&&Math.abs(z)<=map.depth/2+.001)
 }
}
assert.equal(seen.size,42)
const copy=JSON.parse(JSON.stringify(db))
assert.deepEqual(restore(empty(),copy),JSON.parse(JSON.stringify(db)))
console.log('3,000 stations and 42 traffic layouts passed queue, path and vehicle clearance tests')
