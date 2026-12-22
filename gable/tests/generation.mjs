import assert from 'node:assert/strict'
import '../src/registry.js'
import '../types/suburban.js'
import {batch,empty,restore,state} from '../src/catalogue.js'
import {draft,bathroomOpenings} from '../src/core.js'
import {generate} from '../src/rules.js'
const t=[...houseTypes.values()][0],db=empty(),c=state(db,t)
const layouts=new Set(),roofForms=new Set(),estateShedLayouts=new Set(),garageBySlot=Array.from({length:4},()=>new Set())
for(let seed=0;seed<500;seed++){
 batch(db,t,seed)
 assert.equal(c.houses.length,4)
 const plans=c.houses.map(h=>h.plan)
 assert.equal(plans.filter(p=>p.entry<0).length,2)
 assert.equal(plans.filter(p=>p.yard.door<0).length,2)

 for(const [i,p] of plans.entries()){
   const doors=p.holes.filter(o=>o.kind==='door')
   const rear=doors.some(o=>o.face==='back')
   const side=doors.find(o=>['left','right'].includes(o.face))
   const depth=(p.plot[1]-p.d)/2-p.setback
   if(p.w*p.d>=90&&depth>=5)assert.ok(rear)
   if(depth<5)assert.ok(!rear)
   if(side){
     const sign=side.face==='left'?-1:1
     assert.ok(rear&&p.sheds.some(s=>s.z<0&&s.side===sign))
     assert.equal(Math.sign(p.yard.door),sign)
     assert.notEqual(p.parkingSide,sign)
   }
   assert.ok(t.viable(p))
   assert.ok(!p.rearWing&&!p.blocks.some(b=>b.name==='Rear wing'))
   const baths=p.holes.filter(o=>o.room==='bathroom')
   assert.equal(baths.length,p.upper?2:1)
   assert.ok(baths.every(o=>o.face==='back'&&o.kind==='window'&&o.y>=1.4))
   assert.deepEqual(bathroomOpenings(p),p.holes)
   for(const bath of baths){
     const block=p.blocks.find(b=>b.name===bath.block)
     const side=bath.u>0?'left':'right'
     for(const o of p.holes.filter(o=>o.block===block.name&&o.face===side)){
       const fromRear=block.d/2+(side==='left'?o.u:-o.u)
       assert.ok(fromRear-o.w/2>=3-1e-6,p.title+' '+side+' bathroom corner')
     }
   }
   assert.ok(!t.viable({...p,roofForm:'butterfly'}))
   assert.equal(p.partitionGuides.length,p.upper?2:1)
   for(const level of p.partitionGuides){
     const block=p.blocks.find(b=>b.name===level.block)
     for(const face of ['front','back']){
       const cuts=level[face]
       assert.ok(cuts.length)
       let left=-block.w/2
       for(const x of [...cuts,block.w/2]){
         assert.ok(x-left>=2.8-1e-6&&x-left<=6)
         left=x
       }
       for(const x of cuts){
         for(const o of p.holes.filter(o=>o.block===block.name&&o.face===face))
           assert.ok(Math.abs(x-(face==='front'?o.u:-o.u))>=o.w/2+.15)
         if(block.base)continue
         if(face==='front')for(const [a,b] of p.intervals)assert.ok(x<a||x>b)

       }
     }
   }
   layouts.add(p.title);roofForms.add(p.roofForm);garageBySlot[i].add(Boolean(p.garage))
   if(p.upper){
     assert.equal(p.sheds.length,2)
     const front=p.sheds.filter(s=>s.z>0).length
     assert.ok(front<=1);estateShedLayouts.add(front)
     assert.ok(p.blocks.some(b=>b.base>0))
   }
 }
 assert.equal(new Set(plans.map(p=>p.palette.wall)).size,4)
 assert.equal(new Set(plans.map(p=>p.doorStyle)).size,4)
 assert.equal(new Set(plans.map(p=>p.windowStyle)).size,4)
 for(const h of c.houses){
   assert.deepEqual(h.failures,[],h.id+' '+h.failures)
   assert.deepEqual(h.plan,draft(t,h.seed,h.slot,h.attempt))
 }
}
assert.equal(layouts.size,19)
assert.equal(roofForms.size,6)
assert.equal(estateShedLayouts.size,2)
assert.ok(garageBySlot.every(options=>options.size===2))
c.houses[0].bookmarked=c.houses[1].bookmarked=true
const copy=structuredClone(db)
batch(db,t,99)
assert.equal(c.houses.length,6)
assert.deepEqual(c.houses.slice(0,2),copy.types[t.slug].houses.slice(0,2))
const restored=restore(db,copy)
batch(restored,t,99)
assert.equal(state(restored,t).houses[2].label,'1.2005')
// Isolate the optional offset rule from the always-on partition check.
const invalid={...t,plan:ctx=>({...t.plan(ctx),entry:0}),viable:undefined}
const retry={...t}
let first=true
retry.plan=ctx=>{
 const p=t.plan(ctx)
 if(first){first=false;p.roofForm='butterfly'}
 return p
}
assert.ok(generate(retry,21,0,{},[]).attempt>0)
assert.ok(generate(invalid,1,0,c.rules,[]).failures.includes('offset'))
assert.ok(!generate(invalid,1,0,{...c.rules,asymmetry:false},[]).failures.includes('offset'))
console.log('2,000 generated designs, replay, rules, bookmark retention and counter restore passed')

