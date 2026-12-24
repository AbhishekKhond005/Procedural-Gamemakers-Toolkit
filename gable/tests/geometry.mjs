import assert from 'node:assert/strict'
import '../src/registry.js'
import '../types/suburban.js'
import '../template/example.js'
import {empty,batch,state} from '../src/catalogue.js'
import {draft,slotOffset} from '../src/core.js'
import {build} from '../src/model.js'
import {surface} from '../src/surfaces.js'
import {silhouette} from '../src/map.js'
import {moveLeaf} from '../src/fence.js'
import {checkDriveway} from './gates.mjs'
import {Vector3, Box3} from 'three'
import clip from 'polygon-clipping'
// Texture painting needs a canvas but geometry and polygon operations use no WebGL.
const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,
 fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:[]})}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const shedFacings=new Set()
const variants={roof:2,drive:3,brick:2,iron:2}
const originalWood=['wall','wood','cedar','edge','inside','trim','accent','shutter']
const seen=Object.fromEntries(Object.keys(variants).map(k=>[k,new Set()]))
const db=empty()
function parts(obj){
 const names=[]
 obj.root.traverse(m=>{if(m.userData.parts)names.push(...m.userData.parts)})
 return names
}
// Recreate the old orchard manor's rear wing over the window box.
const suburban=houseTypes.get('suburban')
const legacy={...suburban,finish:undefined,plan:ctx=>({...suburban.plan(ctx),rearWing:{w:4.3,depth:3.8}})}
const legacySeed=(4178926774+slotOffset(3))>>>0
const old=draft(legacy,legacySeed,3)
assert.equal(old.title,'Two-story orchard manor')
assert.ok(!parts(build(old,legacySeed)).includes('Window box'))
let count=0
for(const type of houseTypes.values()){
 const finishes=new Set()
 for(let seed=0;seed<30;seed++){
   batch(db,type,seed*987654321>>>0)
   for(const h of state(db,type).houses){
     assert.deepEqual(h.failures,[])
     const obj=build(h.plan,h.seed)
     if(type===suburban){
       for(const key of Object.keys(variants))seen[key].add(obj.mats[key].map.name)
       for(const key of originalWood)assert.equal(obj.mats[key].map,surface(key,h.seed).map,key)
       obj.root.traverse(m=>{
         if(!m.isMesh)return
         if(!originalWood.includes(m.material.name))assert.ok(m.material.map?.name,'Missing downloaded tile on '+m.material.name)
         if(!m.isInstancedMesh)assert.equal(m.geometry.attributes.wearEdges.count,m.geometry.attributes.position.count)
         assert.match(m.material.customProgramCacheKey(),/suburban-wear/)
       })
       assert.notEqual(obj.mats.plot.map.name,obj.mats.path.map.name)
       assert.equal(obj.mats.wood.map,obj.mats.cedar.map)
       if(obj.mats['fabric-trim'])assert.equal(obj.mats['fabric-trim'].color,obj.mats.trim.color)
       if(seed===0){
         const repeat=build({...h.plan,weathering:0},h.seed)
         assert.equal(repeat.weathering.value,0)
         assert.equal(obj.weathering.value,.55)
         assert.equal(repeat.triangles,obj.triangles)
         assert.equal(repeat.draws,obj.draws)
         for(const key of Object.keys(variants))assert.equal(obj.mats[key].map,repeat.mats[key].map)
       }
       const names=parts(obj)
       assert.ok(!names.some(n=>['Tree trunk','Garden tree','Shrub','Bloom'].includes(n)))
       for(const part of ['Window box','Downpipe','Gutter lip','Splash block','Vent louver'])
         assert.ok(names.includes(part),part)
       assert.equal(names.filter(n=>n==='Exhaust frame').length,h.plan.upper?2:1)
     }
     const data=silhouette(h,obj)
     for(const [key,polys] of Object.entries(data.layers)){
       if(key==='driveway'&&h.plan.parking==='none'){
         assert.equal(polys.length,0)
         assert.equal(data.parking,'none')
         assert.ok(!('parkingEntrance' in data.anchors||'drivewayEdge' in data.anchors))
         continue
       }
       assert.ok(polys.length>0,key)
       const shedCount=h.plan.sheds?.length??Number(Boolean(h.plan.yard?.shed))
       if(key==='footprint')assert.equal(polys.length,1+shedCount,h.plan.title)
       for(const poly of polys)for(const ring of poly){
         assert.deepEqual(ring[0],ring.at(-1))
         for(const [x,z] of ring)assert.ok(Math.abs(x)<=data.width/2+.001&&Math.abs(z)<=data.depth/2+.001)
       }
     }
     assert.ok(obj.draws-obj.fenceDraws<55&&obj.triangles-obj.fenceTriangles<15500)
     assert.ok(obj.fenceDraws<=16&&obj.fenceTriangles<16000)
     assert.equal(data.gates.length,h.plan.parkX===null?1:2)
     assert.ok((h.plan.w>=13?['iron','cedar']:['rail','picket']).includes(data.fenceStyle))
     for(const route of ['paths','driveway']){
       assert.deepEqual(clip.intersection(data.layers.fence,data.layers[route]),[])
     }
     for(const gate of data.gates){
       const route=gate.kind==='walk'?'paths':'driveway'
       assert.equal(gate.center[0],data.anchors[gate.kind==='walk'?'pathEdge':'drivewayEdge'][0])
       assert.ok(clip.intersection(data.layers.gates,data.layers[route]).length)
       if(gate.kind==='driveway'){
         checkDriveway(obj,data)
         continue
       }
       const leaves=obj.fence.leaves.filter(o=>o.userData.gate.kind===gate.kind)
       assert.equal(leaves.length,gate.leaves)
       leaves[0].userData.gate.open=true
       for(const leaf of leaves){
         const a=leaf.userData
         moveLeaf(leaf,.45)
         const point=new Vector3(a.dir*a.w,0,0).applyQuaternion(leaf.quaternion)
         assert.ok(point.z<0&&point.z>-a.w)
         moveLeaf(leaf,.55)
         const end=new Vector3(a.dir*a.w,0,0).applyQuaternion(leaf.quaternion)
         assert.ok(Math.abs(end.z+a.w)<1e-6&&Math.abs(end.x)<1e-6)
       }
       leaves[0].userData.gate.open=false
       for(const leaf of leaves){
         moveLeaf(leaf,1)
         assert.ok(leaf.quaternion.equals(leaf.userData.closed))
       }
     }
     assert.equal(obj.doors.length,h.plan.holes.filter(o=>o.kind!=='window').length+
       (h.plan.sheds?.length??Number(Boolean(h.plan.yard?.shed))))
     finishes.add(obj.mats.path.map)
     const [streetX,streetZ]=data.anchors.pathEdge
     assert.ok(Math.abs(streetX-data.anchors.frontDoor[0])>.2)
     const walk=data.layers.paths.find(([ring])=>ring.some(([x,z])=>Math.abs(z-streetZ)<.001&&Math.abs(x-streetX)<.8))
     assert.ok(walk&&walk[0].some(([,z])=>Math.abs(z-data.anchors.frontDoor[1])<.001))
     assert.deepEqual(clip.intersection(data.layers.paths,data.layers.driveway),[])
     if(h.plan.frontYard){
       const [x,z]=data.anchors.frontDoor
       const front=obj.doors.find(o=>o.name==='front door')
       const center=new Vector3(front.userData.w/2,0,0).applyMatrix4(front.matrixWorld)
       assert.ok(Math.hypot(center.x-x,center.z-z)<.001)
       assert.ok(data.depth/2-z>8.9)
       assert.ok(data.layers.footprint.some(([ring])=>ring.every(([,sz])=>sz>z)))
       const shed=obj.doors.find(o=>o.name==='shed door')
       const normal=new Vector3(0,0,1).transformDirection(shed.matrixWorld)
       assert.ok(normal.z<-.99||normal.x*h.plan.frontYard.shedX<0)
       shedFacings.add(Math.round(normal.x))
       const shedBounds=data.layers.house.find(([ring])=>ring.every(([,sz])=>sz>z))
       assert.deepEqual(clip.intersection(walk,shedBounds),[])
     }
     for(const door of obj.doors){
       const v=new Vector3().setFromMatrixPosition(door.matrixWorld).applyMatrix4(door.userData.inverse)
       assert.ok(v.length()<1e-6)
       assert.ok(!new Box3().setFromObject(door).isEmpty())
     }
     count++
   }
 }
 assert.equal(finishes.size,4,'Four walkway finishes per family')
}
assert.ok(shedFacings.size>0)
for(const [key,n] of Object.entries(variants))assert.equal(seen[key].size,n,key)
console.log(count+' models, door pivots, paths and polygon exports checked across both registered modules')
