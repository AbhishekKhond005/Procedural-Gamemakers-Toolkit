import assert from 'node:assert/strict'
import '../src/registry.js'
import '../types/suburban.js'
import {empty,batch,restore} from '../src/catalogue.js'
import {draft,slotOffset} from '../src/core.js'
import {houseInterior} from '../src/house-plan.js'
import {houseWalls} from '../src/house-walls.js'
import {build} from '../src/model.js'
import {moveLeaf} from '../src/fence.js'
import {walkingSurface,locationAt} from '../src/house-walk.js'
import {Vector3} from 'three'

const type=houseTypes.get('suburban'),db=empty(),families=new Set()
const ctx=new Proxy({getImageData:()=>({data:[]})},{get:(t,k)=>t[k]||(()=>{})})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
function outline({rect:[l,b,r,f],polygon}){
 return polygon||[[l,b],[r,b],[r,f],[l,f]]
}
function area(room){
 const points=outline(room)
 return Math.abs(points.reduce((sum,[x,z],i)=>{
   const [u,v]=points.at(i-1)
   return sum+x*v-z*u
 },0))/2
}
function contains(room,x,z){
 const points=outline(room)
 return points.reduce((inside,[u,v],i)=>{
   const [a,b]=points.at(i-1)
   return (v>z)!==(b>z)&&x<u+(a-u)*(z-v)/(b-v)?!inside:inside
 },false)
}
function checkFloor(p,{base,rooms,doors,walls}){
 const blocks=p.blocks.filter(b=>(b.base||0)===base)
 const total=blocks.reduce((sum,b)=>sum+b.w*b.d,0)
 assert.ok(Math.abs(total-rooms.reduce((sum,r)=>sum+area(r),0))<1e-6,p.title)
 assert.equal(new Set(rooms.map(r=>r.name)).size,rooms.length)
 const at=(x,z)=>{
   const hits=rooms.filter(r=>contains(r,x,z))
   assert.equal(hits.length,1,p.title+' at '+[x,z])
   return hits[0]
 }
 const graph=new Map(rooms.map(r=>[r,[]]))
 for(const {x,z,w,face} of doors){
   const side=face==='left'||face==='right'
   // Sample both jambs. No doorway may straddle a third room.
   const pair=t=>[-.07,.07].map(d=>side?at(x+d,z+t):at(x+t,z+d))
   const [a,b]=pair(-w/2+.005),[c,d]=pair(w/2-.005)
   assert.equal(a,c);assert.equal(b,d);assert.notEqual(a,b)
   graph.get(a).push(b);graph.get(b).push(a)
 }
 const start=rooms.find(r=>r.name===(base?'Landing':'Foyer'))
 const reached=new Set([start])
 for(const room of reached)for(const next of graph.get(room))reached.add(next)
 assert.equal(reached.size,rooms.length,p.title)
 const b=blocks[0]
 for(const {side,line,a,c,door} of walls){
   assert.ok(c>a)
   if(door){
     const center=side?door.z:door.x
     assert.ok(center-door.w/2>=a+.07&&center+door.w/2<=c-.07)
   }
   for(const o of p.holes.filter(o=>o.block===b.name)){
     if(side!==['front','back'].includes(o.face))continue
     const u=side?b.x+(o.face==='front'?o.u:-o.u):b.z+(o.face==='left'?o.u:-o.u)
     const v=side?b.z+(o.face==='front'?b.d/2:-b.d/2):b.x+(o.face==='left'?-b.w/2:b.w/2)
     if(a<=v+.001&&c>=v-.001)assert.ok(Math.abs(u-line)>=o.w/2+.1,p.title+' '+o.face)
   }
 }
 const bath=p.holes.find(o=>o.block===b.name&&o.room==='bathroom')
 assert.equal(at(b.x-bath.u,b.z-b.d/2+.1).name,'Bathroom')
}
function checkModel(p,seed){
 const obj=build(p,seed,undefined,houseWalls)
 assert.ok(obj.triangles-obj.fenceTriangles<15500&&obj.draws-obj.fenceDraws<55)
 const {support,move}=walkingSurface(obj)
 const [x,z]=obj.anchors.frontDoor
 const feet=new Vector3(x,0,z+1.6)
 assert.ok(support(feet))
 move(feet,0,-2)
 assert.ok(feet.z>z,'Closed entrance must block the visitor')
 const front=obj.doors.find(d=>d.name==='front door')
 front.userData.open=true
 moveLeaf(front,1);front.updateMatrixWorld(true)
 move(feet,0,z-feet.z-p.entryDepth-1)
 assert.match(locationAt(p,feet).name,/^Living/,p.title)
 const leaves=obj.doors.filter(o=>o.name==='Interior door')
 assert.equal(leaves.length,p.floorPlans.flatMap(l=>l.doors.filter(d=>!d.open)).length)
 for(const door of leaves){
   const midpoint=new Vector3(door.userData.w/2,0,.4).applyMatrix4(door.matrixWorld)
   const inside=new Vector3(door.userData.w/2,0,-.4).applyMatrix4(door.matrixWorld)
   const dx=inside.x-midpoint.x,dz=inside.z-midpoint.z
   feet.copy(midpoint)
   assert.ok(support(feet),p.title)
   move(feet,dx,dz)
   assert.ok(feet.distanceTo(inside)>.45)
   door.userData.open=true
   moveLeaf(door,1)
   door.updateMatrixWorld(true)
   feet.copy(midpoint)
   move(feet,dx,dz)
   assert.ok(feet.distanceTo(inside)<.01,p.title+' doorway at '+inside.toArray())
   assert.ok(Math.abs(door.quaternion.angleTo(door.userData.closed)-Math.PI/2)<1e-6)
   door.userData.open=false
   moveLeaf(door,1)
   door.updateMatrixWorld(true)
   assert.ok(door.quaternion.equals(door.userData.closed))
 }
 if(p.upper){
   const [ground,upper]=p.floorPlans
   const [l,b,r,f]=ground.fixtures[0].rect
   const run=f-b,across=(r-l)/2
   feet.set(l+across/2,0,f+.45)
   for(const [dx,dz,y] of [[0,-run,upper.base/2],[across,0,upper.base/2],[0,run,upper.base],
     [0,-run,upper.base/2],[-across,0,upper.base/2],[0,run,0]]){
     move(feet,dx,dz)
     assert.ok(Math.abs(feet.y-y)<.001,p.title+' stairs at '+feet.toArray())
   }
 }
}
for(let i=0;i<500;i++){
 batch(db,type,[21,317,2481][i]??i)
 for(const h of db.types.suburban.houses){
   const before=JSON.stringify(h),p=houseInterior(h)
   assert.equal(JSON.stringify(h),before)
   assert.equal(JSON.stringify(houseInterior(JSON.parse(before)).floorPlans),JSON.stringify(p.floorPlans))
   assert.equal(p.floorPlans.length,p.upper?2:1)
   for(const floor of p.floorPlans)checkFloor(p,floor)
   if(p.upper){
     const [a,b]=p.floorPlans.map(l=>l.fixtures[0].rect)
     assert.deepEqual(a,b)
     const landing=p.floorPlans[1].rooms.find(r=>r.name==='Landing')
     assert.ok(contains(landing,a[0],a[1])&&contains(landing,a[2],a[3]+.9))
   }
   if(i<3||!families.has(p.title))checkModel(p,h.seed)
   families.add(p.title)
 }
}
assert.equal(families.size,19)
const saved=JSON.parse(JSON.stringify(db))
assert.deepEqual(restore(empty(),structuredClone(saved)),saved)
const oldSeed=(4178926774+slotOffset(3))>>>0
const legacy={...type,finish:undefined,plan:ctx=>({...type.plan(ctx),rearWing:{w:4.3,depth:3.8}})}
const old=houseInterior({type:'suburban',plan:draft(legacy,oldSeed,3),seed:oldSeed})
for(const floor of old.floorPlans)checkFloor(old,floor)
checkModel(old,oldSeed)
assert.ok(old.floorPlans[0].rooms.some(r=>r.name==='Garden room'))
const other={type:'apartments',plan:{}}
assert.equal(houseInterior(other),other.plan)
console.log('2,000 suburban interiors, 19 families, circulation, openings, 3D doors and legacy replay passed')
