import assert from 'node:assert/strict'
import {Box3} from 'three'
import {moveLeaf} from '../src/fence.js'

export function checkDriveway(obj,map){
 const gate=map.gates.find(g=>g.kind==='driveway')
 if(!gate)return
 const walk=map.gates.find(g=>g.kind==='walk')
 const leaves=obj.fence.leaves.filter(m=>m.userData.gate.kind==='driveway')
 assert.equal(leaves.length,gate.leaves)
 const closed=leaves.map(m=>m.position.clone())
 const outside=(b,g)=>b.max.x<=g.center[0]-g.width/2||b.min.x>=g.center[0]+g.width/2
 leaves[0].userData.gate.open=true
 for(const dt of [.45,.55]){
   const bounds=[]
   for(const [i,leaf] of leaves.entries()){
     moveLeaf(leaf,dt)
     assert.ok(leaf.quaternion.equals(leaf.userData.closed))
     assert.equal(leaf.position.z,closed[i].z)
     assert.notEqual(leaf.position.x,closed[i].x)
     const b=new Box3().setFromObject(leaf)
     assert.ok(b.min.x>-map.width/2+.4&&b.max.x<map.width/2-.4)
     assert.ok(outside(b,walk))
     if(map.parking==='front')assert.ok(b.min.z>map.depth/2-.66,'keep both marked bays clear')
     if(leaf.userData.t===1)assert.ok(outside(b,gate))
     assert.ok(bounds.every(other=>!other.intersectsBox(b)))
     bounds.push(b)
   }
 }
 leaves[0].userData.gate.open=false
 for(const [i,leaf] of leaves.entries()){
   moveLeaf(leaf,1)
   assert.ok(leaf.position.equals(closed[i]))
 }
}
