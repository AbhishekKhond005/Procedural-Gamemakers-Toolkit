import assert from 'node:assert/strict'
import {Vector3} from 'three'
import '../src/registry.js'
import '../types/suburban.js'
import '../types/apartments.js'
import '../types/petrol-pumps.js'
import {empty,batch,state,restore} from '../src/catalogue.js'
import {build} from '../src/model.js'
import {silhouette} from '../src/map.js'
import {moveLeaf} from '../src/fence.js'

const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,
 fill:noop,ellipse:noop,fillText:noop,putImageData:noop,getImageData:()=>({data:[]})}
globalThis.document={createElement:()=>({getContext:()=>ctx})}

function parts(root){
 const names=[]
 root.traverse(o=>{if(o.userData.parts)names.push(...o.userData.parts)})
 return names
}

const db=empty()
for(const t of houseTypes.values()){
 const c=state(db,t)
 c.rules.noFence=true
 batch(db,t,21)
 for(const h of c.houses){
   const p=h.plan
   assert.equal(p.fenceStyle,'none')
   assert.ok(!p.apartments?.compound&&!p.station?.gated)
   const model=build(p,h.seed),data=silhouette(h,model)
   assert.deepEqual(model.fence,{style:'none',runs:[],gates:[],leaves:[]})
   assert.deepEqual(data.gates,[])
   assert.deepEqual(data.layers.gates,[])
   assert.deepEqual(data.layers.fence,[])
   assert.ok(data.layers.paths.length)
   if(p.parkX!==null)assert.ok(data.layers.driveway.length)
   assert.ok(!parts(model.root).some(n=>['Fence post','Gate sign','Gate track','Gate lantern'].includes(n)))
   assert.ok(model.doors.length)
 }
}
const json=JSON.parse(JSON.stringify(db))
assert.deepEqual(restore(empty(),structuredClone(json)),json)
const h=db.types.suburban.houses[1]
const p=h.plan
const front=p.holes.find(o=>o.kind==='door'&&o.face==='front')
for(const [i,style] of ['classic','glass','craftsman','flush','plank'].entries()){
 front.style=style
 front.motion=i%2?'slide-right':'slide-left'
 const model=build(p,h.seed),leaf=model.doors.find(m=>m.name==='front door')
 assert.ok(parts(leaf).includes(['Upper pane','Kick plate','Door muntin','Door reveal','Strap hinge'][i]))
 const start=leaf.position.clone(),q=leaf.quaternion.clone()
 leaf.userData.open=true
 moveLeaf(leaf,.25)
 assert.ok(leaf.position.distanceTo(start)>0&&leaf.position.distanceTo(start)<front.w)
 moveLeaf(leaf,1)
 assert.ok(leaf.quaternion.equals(q))
 const travel=leaf.position.clone().sub(start)
 assert.ok(travel.distanceTo(new Vector3((i%2?1:-1)*front.w,0,0))<1e-6)
 leaf.userData.open=false
 moveLeaf(leaf,1)
 assert.ok(leaf.position.equals(start))
}
// Legacy snapshots keep their original fixtures without consulting live types.
for(const t of houseTypes.values()){
 const c=state(db,t)
 c.rules.noFence=false
 batch(db,t,21)
 for(const {plan,seed} of c.houses){
   const legacy=structuredClone(plan)
   for(const k of ['fenceStyle','doorStyle','windowStyle','garageStyle'])delete legacy[k]
   for(const o of legacy.holes){delete o.style;delete o.motion}
   const m=build(legacy,seed)
   assert.equal(m.fence.style,plan.fenceStyle)
   assert.ok(parts(m.root).includes('Upper pane'))
 }
}
console.log('Fence-free plots, animated door styles, saved recipes and legacy exteriors passed')
