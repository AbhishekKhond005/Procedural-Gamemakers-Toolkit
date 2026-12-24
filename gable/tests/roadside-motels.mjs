import assert from 'node:assert/strict'
import {Vector3} from 'three'
import '../src/registry.js'
import '../extensions/roadside-motels.js'
import {empty,batch,restore} from '../src/catalogue.js'
import {draft} from '../src/core.js'
import {moveLeaf} from '../src/fence.js'
import {walkingSurface} from '../src/house-walk.js'
import {build} from '../src/model.js'
import {silhouette} from '../src/map.js'

const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,
  fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:[]})}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const type=houseTypes.get('roadside-motels')
assert.equal(type.number,10)
assert.equal(type.count,4)

function checkWalk(h,obj){
  const {motels:m}=h.plan
  const {support,move}=walkingSurface(obj)
  assert.equal(obj.doors.length,m.doors.length)
  const [x,z]=obj.anchors.frontDoor
  const spawn=new Vector3(x,0,z+1.6)
  assert(support(spawn))
  move(spawn,0,-2)
  assert(spawn.z>z)
  for(const door of obj.doors){
    door.userData.open=true
    moveLeaf(door,1)
  }
  obj.root.updateMatrixWorld(true)
  // Walk straight through every opening, including the mirrored side wing.
  for(const d of m.doors){
    const [dx,dz]={front:[0,1],left:[-1,0],right:[1,0]}[d.face]
    const feet=new Vector3(d.x+dx*.55,d.base+.02,d.z+dz*.55)
    assert(support(feet),d.name+' approach')
    move(feet,-dx*1.1,-dz*1.1)
    assert(Math.hypot(feet.x-d.x+dx*.55,feet.z-d.z+dz*.55)<.01,d.name+' passage')
  }
  for(const {axis,dir,rect:[l,b,r,f],toY} of m.stairs){
    const dx=axis==='x'?dir:0,dz=axis==='z'?dir:0
    const distance=(axis==='x'?r-l:f-b)+1.2
    const feet=new Vector3((l+r-dx*distance)/2,0,(b+f-dz*distance)/2)
    assert(support(feet))
    move(feet,dx*distance,dz*distance)
    assert(Math.abs(feet.y-toY)<.01,'stair to landing')
    move(feet,axis==='z'?Math.sign(x)*1.45:0,axis==='x'?-1.45:0)
    assert(m.decks.some(d=>d.name.endsWith('gallery')&&feet.x>d.rect[0]&&feet.x<d.rect[2]&&
      feet.z>d.rect[1]&&feet.z<d.rect[3]),'landing to gallery')
  }
}

for(const seed of [21,317,2481]){
  const db=empty()
  batch(db,type,seed)
  const houses=db.types[type.slug].houses
  const saved=JSON.stringify(db)
  assert.equal(JSON.stringify(restore(empty(),JSON.parse(saved))),saved)
  assert.equal(new Set(houses.map(h=>h.plan.motels.finish.wall)).size,4)
  const layouts=new Set()
  for(const h of houses){
    const p=h.plan
    assert.deepEqual(h.failures,[])
    assert.deepEqual(p,draft(type,h.seed,h.slot,h.attempt))
    assert.equal(p.floorPlans.length,2)
    let ground
    for(const floor of p.floorPlans){
      const wings=p.blocks.filter(b=>b.base===floor.base&&b.name!=='Office')
      assert.equal(wings.length,2)
      const counts=wings.map(b=>{
        const holes=p.holes.filter(o=>o.block===b.name)
        const count=holes.filter(o=>o.name?.startsWith('Guest room')).length
        assert.equal(holes.filter(o=>o.room==='guest').length,count)
        assert.equal(holes.filter(o=>o.room==='bathroom').length,count)
        return count
      })
      if(!floor.base)ground=counts
      else assert.deepEqual(counts,ground)
    }
    layouts.add(ground.join('x'))
    assert.equal(p.w>p.d,ground[0]>ground[1])
    const {stairs,parking:stalls}=p.motels
    assert(stairs.some(s=>s.axis===(p.w>p.d?'x':'z')))
    const clear=([a,b,c,d],[e,f,g,h])=>c<=e||g<=a||d<=f||h<=b
    for(const [i,stall] of stalls.entries()){
      assert(stairs.every(s=>clear(stall.rect,s.rect)))
      assert(stalls.slice(i+1).every(other=>clear(stall.rect,other.rect)))
    }
    const obj=build(p,h.seed,undefined,true)
    const {layers,width,depth,parking}=silhouette(h,obj)
    assert.equal(parking,'court')
    assert(layers.plot.length&&layers.footprint.length&&layers.driveway.length)
    for(const [x,z] of layers.house.flat(2))assert(Math.abs(x)<=width/2&&Math.abs(z)<=depth/2)
    checkWalk(h,obj)
    console.log(seed,p.title,obj.triangles,'triangles',obj.draws,'batches')
  }
  assert.deepEqual(layouts,new Set(['5x3','6x3','3x5','3x6']))
}
