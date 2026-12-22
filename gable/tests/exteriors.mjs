import assert from 'node:assert/strict'
import {Box3,BoxGeometry,Float32BufferAttribute,Group,Mesh,MeshStandardMaterial,Vector3} from 'three'
import {optimize} from '../src/optimize.js'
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
// A UV seam and a sharp normal must survive coincident position vertices.
{
 const g=new BoxGeometry(),source=new Group()
 const n=g.attributes.position.count
 const rgb=[.9,.4,.2]
 g.setAttribute('color',new Float32BufferAttribute(Array(n).fill(rgb).flat(),3))
 g.setAttribute('uv1',g.attributes.uv.clone())
 g.setAttribute('roughness',new Float32BufferAttribute(Array(n).fill(.82),1))
 const mat=new MeshStandardMaterial({vertexColors:true})
 source.add(new Mesh(g,mat))
 const {attributes:a}=optimize(source,[]).root.children[0].geometry
 for(const key of ['uv','uv1','color','roughness'])assert.deepEqual(a[key].array,g.attributes[key].array)
 assert.ok(a.normal.getX(0)>.99&&a.normal.getY(0)>0)
}
for(const t of houseTypes.values()){
 const c=state(db,t)
 c.rules.noFence=true
 batch(db,t,21)
 for(const h of c.houses){
   const p=h.plan
   assert.equal(p.fenceStyle,'none')
   assert.ok(!p.apartments?.compound&&!p.station?.gated)
   const snapshot=structuredClone(p)
   const model=build(p,h.seed),data=silhouette(h,model)
   assert.deepEqual(p,snapshot)
   const names=parts(model.root)
   assert.ok(!names.some(n=>['Shrub','Bloom','Garden tree','Tree trunk'].includes(n)))
   assert.ok(model.mats.zinc.metalness>model.mats.wood.metalness)
   assert.ok(model.mats.glass.roughness<model.mats.wall.roughness)
   assert.notEqual(model.mats.wall.map,model.mats.wall.bumpMap)
   assert.ok(model.mats.wall.roughnessMap)
   for(const material of [model.mats.wall,model.mats.wood,model.mats.plot]){
     const data=material.roughnessMap.image.data
     let min=255,max=0,crevice=255
     for(let i=0;i<data.length;i+=4){
       min=Math.min(min,data[i+1]);max=Math.max(max,data[i+1])
       crevice=Math.min(crevice,data[i+2])
     }
     assert.ok(min>=191&&max<=243&&max>min&&crevice<230)
   }
   if(!p.station){
     assert.ok(names.includes('Sash bevel'))
     if(p.apartments)assert.ok(names.includes('Balcony bracket'))
     else assert.ok(names.includes('Soffit'))
   }
   // A baked bevel must not apply a second scale when the batches merge.
   const bounds=new Box3().setFromObject(model.root,true)
   assert.ok(Math.max(-bounds.min.x,bounds.max.x)<=p.plot[0]/2+.01)
   assert.ok(Math.max(-bounds.min.z,bounds.max.z)<=p.plot[1]/2+.01)
   model.root.traverse(m=>{
     if(!m.isMesh)return
     const {position,color,uv}=m.geometry.attributes
     if(m.material.vertexColors)assert.equal(color.count,position.count)
     assert.ok(position.array.every(Number.isFinite)&&uv.array.every(Number.isFinite))
     assert.ok(m.geometry.attributes.normal.array.every(Number.isFinite))
   })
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
