import assert from 'node:assert/strict'
import '../src/registry.js'
import '../types/suburban.js'
import '../types/apartments.js'
import {batch,empty,state,restore} from '../src/catalogue.js'
import {draft} from '../src/core.js'
import {build} from '../src/model.js'
import {silhouette} from '../src/map.js'
import {checkDriveway} from './gates.mjs'
import clip from 'polygon-clipping'

const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,
 fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:[]})}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const t=houseTypes.get('apartments'),db=empty(),c=state(db,t)
const parking=new Set(),roof=new Set(),styles=new Set(),street=new Set(),rendered=new Set()
batch(db,houseTypes.get('suburban'),21)
const original=structuredClone(db.types.suburban)
for(let n=0;n<1000;n++){
 const seed=Math.imul(n,2654435761)>>>0
 batch(db,t,seed)
 assert.deepEqual(c.houses.map(h=>h.plan.apartments.floors),[2,3,4,5])
 assert.equal(new Set(c.houses.map(h=>h.plan.parking)).size,4)
 assert.ok(c.houses.some(h=>h.plan.parking==='none'))
 assert.equal(c.houses.filter(h=>h.plan.apartments.compound).length,2)
 assert.equal(c.houses.filter(h=>h.plan.roofForm==='terrace').length,2)
 for(const h of c.houses){
   const p=h.plan,a=p.apartments
   assert.deepEqual(h.failures,[])
   assert.deepEqual(p,draft(t,h.seed,h.slot,h.attempt))
   assert.equal(a.units.length,2)
   assert.equal(a.floors,p.blocks.length)
   assert.equal(a.bays.length===0,p.parking==='none')
   for(const unit of a.units){
     const rooms=Object.values(unit.rooms)
     assert.equal(rooms.length,5)
     for(const [i,[l,b,r,f]] of rooms.entries()){
       assert.ok(l>=p.x-p.w/2-1e-6&&r<=p.x+p.w/2+1e-6)
       for(const [x,z,u,v] of rooms.slice(i+1))
         assert.ok(l>=u||r<=x||b>=v||f<=z)
     }
   }
   for(const b of p.blocks){
     const holes=p.holes.filter(o=>o.block===b.name)
     const baths=holes.filter(o=>o.room==='bathroom')
     assert.equal(baths.length,2)
     for(const o of baths){
       assert.ok(o.y>=1.4&&o.h<=.85&&o.face==='back')
       const room=a.units.find(u=>u.dir===Math.sign(-o.u-p.entry)).rooms.bathroom
       assert.ok(p.x-o.u-o.w/2>room[0]&&p.x-o.u+o.w/2<room[2])
       assert.ok(holes.filter(v=>v.face==='back'&&v!==o).every(v=>
         p.x-v.u+v.w/2<=room[0]||p.x-v.u-v.w/2>=room[2]))
     }
   }
   parking.add(p.parking);roof.add(p.roofForm);styles.add(a.style)
   if(!a.compound&&p.plot[1]/2-p.z-p.d/2<2.5)street.add(p.parking)
   const key=[p.parking,a.side,a.compound].join()
   if(rendered.has(key))continue
   rendered.add(key)
   const obj=build(p,h.seed),map=silhouette(h,obj)
   const parts=[]
   obj.root.traverse(m=>{if(m.userData.parts)parts.push(...m.userData.parts)})
   assert.equal(parts.filter(n=>n==='Planter').length,2)
   assert.ok(!parts.some(n=>['Tree trunk','Garden tree','Shrub','Bloom'].includes(n)))
   assert.equal(parts.filter(s=>s==='Exhaust frame').length,2*a.floors)
   assert.ok(parts.filter(s=>s==='Downpipe').length>=12)
   assert.equal(parts.filter(s=>s==='Wheel stop').length,a.bays.length)
   assert.equal(parts.includes('Ramp'),p.parking==='basement')
   assert.equal(map.parking,p.parking)
   assert.equal(map.gates.length,a.compound?(p.parking==='none'?1:2):0)
   checkDriveway(obj,map)
   assert.equal(map.layers.plot.length,1)
   assert.equal(map.layers.footprint.length,1)
   assert.equal(map.layers.driveway.length,Number(p.parking!=='none'))
   assert.deepEqual(clip.intersection(map.layers.paths,map.layers.fence),[])
   if(a.bays.length){
     assert.deepEqual(clip.intersection(map.layers.driveway,map.layers.paths),[])
     assert.deepEqual(clip.intersection(map.layers.driveway,map.layers.fence),[])
     assert.deepEqual(clip.intersection(map.layers.driveway,map.layers.footprint),[])
   }
   for(const layer of Object.values(map.layers))for(const poly of layer)for(const ring of poly)for(const [x,z] of ring)
     assert.ok(Math.abs(x)<=map.width/2+.001&&Math.abs(z)<=map.depth/2+.001,h.plan.title)
 }
}
assert.equal(parking.size,5)
assert.equal(roof.size,3)
assert.equal(styles.size,4)
assert.ok(street.has('none'))
assert.equal(rendered.size,20)
assert.deepEqual(db.types.suburban,original)
const copy=JSON.parse(JSON.stringify(db))
assert.deepEqual(restore(empty(),copy),JSON.parse(JSON.stringify(db)))
const invalid=structuredClone(c.houses[0].plan)
invalid.holes.find(o=>o.room==='bedroom').u=invalid.holes.find(o=>o.room==='bathroom').u
assert.ok(!t.viable(invalid))
console.log('4,000 apartment designs and 20 parking, orientation and boundary combinations passed')
