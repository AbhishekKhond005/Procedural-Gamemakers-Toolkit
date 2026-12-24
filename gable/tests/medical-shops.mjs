import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {inflateSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import clip from 'polygon-clipping'
import {Box3,Vector3} from 'three'
import {metres} from '../../shared/units.js'
import {chromium} from 'playwright-core'
import '../src/registry.js'
import '../extensions/walk-in-medical-shop.js'
import {empty,batch,state,restore} from '../src/catalogue.js'
import {draft} from '../src/core.js'
import {build} from '../src/model.js'
import {silhouette} from '../src/map.js'
import {moveLeaf} from '../src/fence.js'

// Geometry and polygon exports need a canvas for procedural textures only.
const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,
  fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:[]})}
globalThis.document={createElement:()=>({getContext:()=>ctx})}

const SLUG='walk-in-medical-shop',NAME='Walk in medical shop',NUMBER=9
const STYLES=['Cross','Capsule','Vital','Remedy']
const CONCEPTS={
  Cross:{title:'Cross pavilion',extra:3.55,parts:['Cross sign rim','Cross sign blank face','Cross sign cleat',
    'Cross relief','Portico pier','Portico beam','Portico shoe']},
  Capsule:{title:'Capsule corner',extra:4.86,parts:['Capsule sign rim','Capsule sign blank face','Capsule sign cleat',
    'Capsule corner','Capsule canopy','Canopy tie','Capsule relief rim','Capsule relief inset']},
  Vital:{title:'Vital arcade',extra:3.74,parts:['Vital shield rim','Vital shield blank face','Vital shield cleat',
    'Arcade canopy','Pulse trace','Sign screen']},
  Remedy:{title:'Remedy house',extra:3.92,parts:['Remedy roundel rim','Remedy roundel blank face','Remedy roundel cleat',
    'Remedy fin','Portal pier','Portal lintel','Cross relief']}
}
const KEYS={Cross:'cross',Capsule:'capsule',Vital:'vital',Remedy:'remedy'}

const type=houseTypes.get(SLUG)
assert.equal(type.name,NAME)
assert.equal(type.number,NUMBER)
assert.equal(type.count,4)
assert.equal([...houseTypes.values()].filter(t=>t.name===NAME).length,1)
assert.equal([...houseTypes.values()].filter(t=>t.number===NUMBER).length,1)

// Registration lives in the extension itself: standalone, once, no Asset Maker or external assets.
const extSrc=readFileSync(new URL('../extensions/walk-in-medical-shop.js',import.meta.url),'utf8')
assert.equal((extSrc.match(/registerHouseType\(/g)||[]).length,1)
assert.ok(!/\bimport\s|asset-maker|assetMaker|Asset Maker|\.glb\b/i.test(extSrc))
const renderSrc=readFileSync(new URL('../src/medical-shop.js',import.meta.url),'utf8')
assert.deepEqual([...renderSrc.matchAll(/^import .*$/gm)].map(m=>m[0]),
  ["import * as T from 'three'","import {Group} from 'three'"])
assert.ok(!/asset-maker|assetMaker|Asset Maker|\.glb\b/i.test(renderSrc))

const rectArea=([l,b,r,f])=>(r-l)*(f-b)
function ringArea(ring){
  let sum=0
  for(let i=0;i<ring.length;i++){
    const [x0,z0]=ring[i],[x1,z1]=ring[(i+1)%ring.length]
    sum+=x0*z1-x1*z0
  }
  return Math.abs(sum)/2
}
function multiArea(multi){
  return multi.reduce((sum,poly)=>sum+poly.reduce((s,ring)=>s+ringArea(ring),0),0)
}
function inPolygon(x,z,poly){
  let inside=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [xi,zi]=poly[i],[xj,zj]=poly[j]
    if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)inside=!inside
  }
  return inside
}
const inRoom=(room,x,z)=>room.polygon?inPolygon(x,z,room.polygon):
  x>=room.rect[0]&&x<=room.rect[2]&&z>=room.rect[1]&&z<=room.rect[3]
const near=(a,b,t=1e-6)=>Math.abs(a-b)<t
function hsl(hex){
  const n=parseInt(hex.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255
  const max=Math.max(r,g,b),min=Math.min(r,g,b),l=(max+min)/2,d=max-min
  let h=0
  if(d)h=max===r?((g-b)/d+(g<b?6:0)):max===g?(b-r)/d+2:(r-g)/d+4
  return [h*60,d?d/(1-Math.abs(2*l-1)):0,l]
}
const redish=hex=>{const [h,s,l]=hsl(hex);return (h<=30||h>=335)&&s>=.14&&s<=.62&&l>=.28&&l<=.82}

const foliage=/\b(tree|trees|shrub|shrubs|bush|bushes|hedge|hedges|planter|planters|foliage|flower|flowers|bloom|blooms|grass|lawn|palm|conifer|vine|vines|sapling)\b/i
const props=/\b(breaker|fuse|fusebox|electrical|electric|generator|condenser|hvac|compressor|ac|air conditioner|air conditioning|meter box|switchboard|transformer|charger|inverter|battery|blower)\b/i
const furniture=/\b(fixture|fixtures|furniture|shelf|shelves|counter|counters|desk|desks|table|tables|chair|chairs|stool|stools|cabinet|cabinets|rack|racks|trolley|trolleys|bench|benches|sofa|bed|beds|fridge|freezer|register|display)\b/i

function holePoint(o,{w,d,z}){
  const front=z+d/2,back=z-d/2,left=-w/2,right=w/2
  if(o.face==='front')return [o.u,front-.3]
  if(o.face==='back')return [-o.u,back+.3]
  if(o.face==='left')return [left+.3,z+o.u]
  return [right-.3,z-o.u]
}

let models=0
function checkModel(h){
  const p=h.plan,m=p.medical,style=m.style,{w,d,z}=p,front=z+d/2,back=z-d/2
  const obj=build(p,h.seed)
  models++
  assert.ok(obj.draws>=20&&obj.draws<=34,`${style} draws ${obj.draws}`)
  assert.ok(obj.triangles>2000&&obj.triangles<=9000,`${style} triangles ${obj.triangles}`)
  assert.equal(obj.doors.length,3)
  assert.equal(obj.fence.leaves.length,0)
  assert.equal(obj.fence.gates.length,0)
  obj.root.updateMatrixWorld(true)
  let meshes=0
  obj.root.traverse(node=>{
    if(!node.isMesh)return
    meshes++
    for(const e of node.matrixWorld.elements)assert.ok(Number.isFinite(e),`${style} ${node.name} matrix`)
    for(const [key,attr] of Object.entries(node.geometry.attributes))
      for(let i=0;i<attr.array.length;i++)assert.ok(Number.isFinite(attr.array[i]),`${style} ${node.name} ${key}`)
    if(node.geometry.index)for(let i=0;i<node.geometry.index.count;i++)
      assert.ok(node.geometry.index.getX(i)>=0&&node.geometry.index.getX(i)<node.geometry.attributes.position.count)
  })
  assert.ok(meshes>0)

  const partNames=new Set()
  obj.root.traverse(node=>{if(node.userData.parts)for(const n of node.userData.parts)partNames.add(n)})
  for(const part of ['Wall','Interior lining','Partition','Interior door leaf','Sliding glass','Rear door leaf',
    'Storefront glass','Roof deck','Ceiling','Floor','Walk','Threshold','Service threshold','Door jamb','Door head',
    'Sign post','Sign post shoe',...CONCEPTS[style].parts])
    assert.ok(partNames.has(part),`${style} missing ${part}`)
  for(const n of partNames){
    assert.ok(!foliage.test(n),`${style} foliage: ${n}`)
    assert.ok(!props.test(n),`${style} electrical prop: ${n}`)
    assert.ok(!furniture.test(n),`${style} furnishing: ${n}`)
    if(/\bleaf\b/i.test(n))assert.match(n,/door leaf/i)
  }
  for(const key of ['Cross sign blank face','Capsule sign blank face','Vital shield blank face','Remedy roundel blank face'])
    if(partNames.has(key))assert.ok(partNames.has(key.replace('blank face','rim')))

  // Closed-door silhouette layers, anchors and plot fit.
  const data=silhouette(h,obj)
  assert.equal(data.schema,'gable.silhouette/1')
  assert.equal(data.id,h.id)
  assert.equal(data.type,SLUG)
  assert.equal(data.fenceStyle,'none')
  assert.equal(data.parking,'none')
  assert.equal(data.gates.length,0)
  assert.equal(data.layers.fence.length,0)
  assert.equal(data.layers.gates.length,0)
  assert.equal(data.layers.footprint.length,1)
  assert.ok(data.layers.house.length>0)
  assert.ok(data.layers.paths.length>0)
  assert.equal(data.width,p.plot[0])
  assert.equal(data.depth,p.plot[1])
  assert.equal(data.raster.width,Math.round(p.plot[0]*48))
  assert.equal(data.raster.height,Math.round(p.plot[1]*48))
  for(const anchor of ['frontDoor','backDoor','pathEdge']){
    assert.ok(Array.isArray(data.anchors[anchor]))
    assert.ok(data.anchors[anchor].every(Number.isFinite))
  }
  assert.ok(near(data.anchors.frontDoor[0],p.entry)&&near(data.anchors.frontDoor[1],front))
  assert.ok(near(data.anchors.backDoor[0],m.rearX)&&near(data.anchors.backDoor[1],back))
  assert.ok(near(data.anchors.pathEdge[1],p.plot[1]/2))
  for(const [key,polys] of Object.entries(data.layers)){
    for(const poly of polys)for(const ring of poly){
      assert.ok(ring.length>=4&&ring.every(pt=>pt.length===2),`${style} ${key} ring`)
      for(const [x,zz] of ring){
        assert.ok(Number.isFinite(x)&&Number.isFinite(zz))
        assert.ok(Math.abs(x)<=data.width/2+.001&&Math.abs(zz)<=data.depth/2+.001,`${style} ${key} bounds`)
      }
    }
  }
  assert.ok(near(multiArea(data.layers.footprint),w*d,.01),`${style} footprint area`)
  assert.ok(multiArea(data.layers.house)>=w*d-.01)

  // Three working leaves: automatic sliding entrance, rear swing door, interior partition door.
  assert.deepEqual(obj.doors.map(o=>o.name).sort(),['Automatic entrance','Interior door','Rear door'])
  const automatic=obj.doors.find(o=>o.name==='Automatic entrance')
  assert.equal(automatic.userData.automatic,true)
  assert.equal(Math.sign(automatic.userData.slideDistance),p.entry<0?1:-1)
  for(const door of obj.doors){
    const a=door.userData
    assert.ok(a.inverse)
    const local=new Vector3().setFromMatrixPosition(door.matrixWorld).applyMatrix4(a.inverse)
    assert.ok(local.length()<1e-6,`${style} ${door.name} pivot`)
    assert.ok(!new Box3().setFromObject(door).isEmpty())
    assert.ok(a.w>0&&a.w<2&&a.h>1.7&&a.h<2.5)
    assert.ok(door.userData.closed)
    const closedPos=door.position.clone(),closedQ=door.quaternion.clone()
    a.open=true
    for(let i=0;i<10&&moveLeaf(door,10);i++){}
    assert.equal(a.t,1)
    if(a.slideDistance){
      assert.ok(door.position.distanceTo(closedPos.clone().add(new Vector3(a.slideDistance,0,0)))<1e-9)
      assert.ok(door.quaternion.equals(closedQ))
    }else{
      const base=new Vector3(a.w,0,0).applyQuaternion(closedQ)
      const open=new Vector3(a.w,0,0).applyQuaternion(door.quaternion)
      assert.ok(near(base.angleTo(open),Math.PI/2,1e-6),`${style} ${door.name} swing`)
    }
    a.open=false
    for(let i=0;i<10&&moveLeaf(door,10);i++){}
    assert.equal(a.t,0)
    assert.ok(door.quaternion.equals(closedQ))
    if(a.slideDistance)assert.ok(door.position.distanceTo(closedPos)<1e-9)
  }
}

const seeds=[0,21,317,2481,4294967295]
for(let n=0;n<95;n++)seeds.push((Math.imul(n+1,2654435761)+9176)>>>0)
const buildSeeds=new Set([21,317,2481,4294967295])
const db=empty()
for(const seed of seeds){
  batch(db,type,seed)
  const houses=state(db,type).houses
  assert.equal(houses.length,4)
  assert.deepEqual(houses.map(h=>h.plan.medical.style),STYLES)
  for(const [slot,h] of houses.entries()){
    const p=h.plan,m=p.medical,style=m.style
    assert.equal(h.type,SLUG)
    assert.equal(h.slot,slot)
    assert.equal(h.id,SLUG+'-'+h.label)
    assert.ok(h.label.startsWith(NUMBER+'.'))
    assert.deepEqual(h.failures,[])
    assert.deepEqual(p,draft(type,h.seed,h.slot,h.attempt))
    assert.equal(m.style,STYLES[slot])
    assert.equal(p.title,CONCEPTS[style].title)
    const front=p.z+p.d/2,back=p.z-p.d/2,left=-p.w/2,right=p.w/2
    assert.equal(p.x,0)
    assert.equal(p.parking,'none')
    assert.equal(p.parkX,null)
    assert.equal(p.garage,0)
    assert.equal(p.fenceStyle,'none')
    assert.equal(p.blocks.length,1)
    const [block]=p.blocks
    assert.equal(block.name,'Shop')
    assert.ok(near(block.x,0)&&near(block.z,p.z)&&near(block.w,p.w)&&near(block.d,p.d))
    assert.equal(p.w,block.w)
    assert.equal(p.d,block.d)
    assert.ok(p.w>6&&p.w<9.5&&p.d>6.8&&p.d<10)
    assert.ok(p.plot[0]>=p.w+1.4&&p.plot[1]>=p.d+3.2)
    assert.ok(m.signTop>block.h+3.4&&near(m.signTop,block.h+CONCEPTS[style].extra,1e-9))

    // Muted red exterior palette, cream trim.
    for(const key of ['wall','accent','trim','roof','shutter'])assert.match(p.palette[key],/^#[0-9a-f]{6}$/i)
    for(const key of ['wall','accent','roof','shutter'])assert.ok(redish(p.palette[key]),`${style} ${key}`)
    const [wallH,wallS,wallL]=hsl(p.palette.wall),[accentH,accentS,accentL]=hsl(p.palette.accent)
    const [trimH,trimS,trimL]=hsl(p.palette.trim)
    assert.ok(wallS<=.5&&accentS<=.55)
    assert.ok(wallL-accentL>.18)
    assert.ok((trimH<=45||trimH>=350)&&trimS<=.55&&trimL>=.85)

    // One floor plan with public buying area, private back room, no fixtures.
    assert.equal(p.floorPlans.length,1)
    const level=p.floorPlans[0]
    assert.equal(level.name,'Ground floor')
    assert.equal(level.base,0)
    assert.equal(level.fixtures.length,0)
    assert.equal(level.rooms.length,2)
    assert.equal(level.doors.length,1)
    const [buying,backRoom]=level.rooms
    assert.equal(buying.name,'Buying area')
    assert.equal(buying.use,'public')
    assert.equal(backRoom.name,'Back room')
    assert.equal(backRoom.use,'private')
    const buyRing=buying.polygon||[[buying.rect[0],buying.rect[1]],[buying.rect[2],buying.rect[1]],
      [buying.rect[2],buying.rect[3]],[buying.rect[0],buying.rect[3]]]
    const backRing=[[backRoom.rect[0],backRoom.rect[1]],[backRoom.rect[2],backRoom.rect[1]],
      [backRoom.rect[2],backRoom.rect[3]],[backRoom.rect[0],backRoom.rect[3]]]
    for(const [l,b,r,f] of [buying.rect,backRoom.rect]){
      assert.ok(r-l>2&&f-b>2)
      assert.ok(l>=left-.001&&r<=right+.001&&b>=back-.001&&f<=front+.001)
    }
    for(const [x,zz] of buyRing)assert.ok(x>=left-.001&&x<=right+.001&&zz>=back-.001&&zz<=front+.001)
    const buyArea=ringArea(buyRing),backArea=rectArea(backRoom.rect)
    assert.ok(near(buyArea+backArea,p.w*p.d,1e-6),`${style} coverage`)
    assert.ok(buyArea>backArea*1.3)
    const footRing=[[left,back],[right,back],[right,front],[left,front]]
    assert.equal(clip.difference([[buyRing]],[[footRing]]).length,0,`${style} buying polygon outside footprint`)
    assert.ok(multiArea(clip.intersection([[buyRing]],[[backRing]]))<1e-6,`${style} room overlap`)

    // Topology and partition door.
    const [dd]=level.doors
    assert.equal(dd.face,'front')
    assert.equal(dd.open,false)
    assert.ok(dd.x>left+.4&&dd.x<right-.4)
    assert.ok(inRoom(buying,dd.x,dd.z+.2)&&inRoom(backRoom,dd.x,dd.z-.2),`${style} door sides`)
    assert.ok(!inRoom(backRoom,dd.x,dd.z+.2)&&!inRoom(buying,dd.x,dd.z-.2),`${style} door leaks`)
    assert.equal(m.partitions.reduce((n,part)=>n+(part.doors?.length??0),0),1)
    const doorPart=m.partitions.find(part=>part.doors?.length)
    assert.equal(doorPart.doors[0].at,dd.x)
    assert.equal(doorPart.doors[0].w,dd.w)
    assert.equal(doorPart.doors[0].h,2.06)
    assert.equal(dd.w,m.partitions.find(part=>part.doors?.length).doors[0].w)
    assert.ok(inRoom(backRoom,m.rearX,back+.35))
    assert.ok(m.rearX>backRoom.rect[0]+.35&&m.rearX<backRoom.rect[2]-.35)
    if(style==='Cross'){
      assert.equal(m.partitions.length,1)
      assert.equal(m.partitions[0].along,'x')
      assert.equal(m.partitions[0].at,backRoom.rect[3])
      assert.equal(m.partitions[0].from,left)
      assert.equal(m.partitions[0].to,right)
    }else if(style==='Capsule'){
      assert.equal(m.partitions.length,2)
      assert.equal(buying.polygon.length,6)
      assert.ok(near(backRoom.rect[2],right)&&backRoom.rect[0]>left+p.w*.35)
      assert.deepEqual([m.partitions[0].along,m.partitions[0].at,m.partitions[0].from,m.partitions[0].to],
        ['z',backRoom.rect[0],back,backRoom.rect[3]])
      assert.deepEqual([m.partitions[1].along,m.partitions[1].at,m.partitions[1].from,m.partitions[1].to],
        ['x',backRoom.rect[3],backRoom.rect[0],right])
    }else if(style==='Vital'){
      assert.equal(m.partitions.length,2)
      assert.equal(buying.polygon.length,6)
      assert.ok(near(backRoom.rect[0],left)&&backRoom.rect[2]<right-p.w*.35)
      assert.deepEqual([m.partitions[0].along,m.partitions[0].at,m.partitions[0].from,m.partitions[0].to],
        ['x',backRoom.rect[3],left,backRoom.rect[2]])
      assert.deepEqual([m.partitions[1].along,m.partitions[1].at,m.partitions[1].from,m.partitions[1].to],
        ['z',backRoom.rect[2],back,backRoom.rect[3]])
      assert.ok(m.rearX>left+(backRoom.rect[2]-left)*.6&&m.rearX<backRoom.rect[2]-.35)
    }else{
      assert.equal(m.partitions.length,3)
      assert.equal(buying.polygon.length,8)
      assert.ok(backRoom.rect[0]>left+.5&&backRoom.rect[2]<right-.5)
      assert.deepEqual([m.partitions[0].along,m.partitions[0].at,m.partitions[0].from,m.partitions[0].to],
        ['x',backRoom.rect[3],backRoom.rect[0],backRoom.rect[2]])
      for(const [k,part] of m.partitions.slice(1).entries()){
        assert.equal(part.along,'z')
        assert.equal(part.at,backRoom.rect[k*2])
        assert.equal(part.from,back)
        assert.equal(part.to,backRoom.rect[3])
        assert.equal(part.doors.length,0)
      }
    }

    // Two real exterior doors and large clear storefront panes.
    const frontDoor=p.holes.find(o=>o.face==='front'&&o.kind==='door')
    const rearDoor=p.holes.find(o=>o.face==='back'&&o.kind==='door')
    assert.equal(p.holes.filter(o=>o.kind==='door').length,2)
    assert.ok(frontDoor&&rearDoor)
    assert.equal(frontDoor.u,p.entry)
    assert.equal(frontDoor.w,m.doorW)
    assert.equal(frontDoor.h,m.doorH)
    assert.equal(frontDoor.y,0)
    assert.equal(frontDoor.style,'glass')
    assert.equal(frontDoor.clear,true)
    assert.equal(frontDoor.automatic,true)
    assert.equal(frontDoor.motion,p.entry<0?'slide-right':'slide-left')
    assert.equal(rearDoor.style,'flush')
    assert.equal(rearDoor.y,0)
    assert.equal(rearDoor.w,.98)
    assert.equal(rearDoor.h,2.12)
    assert.ok(near(-rearDoor.u,m.rearX))
    const windows=p.holes.filter(o=>o.kind==='window')
    assert.ok(windows.length>=3,`${style} windows ${windows.length}`)
    for(const o of windows){
      assert.equal(o.block,'Shop')
      assert.equal(o.style,'picture')
      assert.equal(o.clear,true)
      assert.ok(o.w>=1&&o.w<=3.4&&o.h>=1.6&&o.h<=2.4&&o.y>=0&&o.y+o.h<=block.h)
      assert.ok(o.w*o.h>=1.8)
    }
    const glazing=windows.reduce((sum,o)=>sum+o.w*o.h,0)
    assert.ok(glazing>=4.5,`${style} glazing ${glazing}`)
    for(const [i,o] of p.holes.entries()){
      assert.equal(o.block,'Shop')
      assert.ok(o.y>=0&&o.y+o.h<=block.h)
      const span=o.face==='left'||o.face==='right'?p.d:p.w
      assert.ok(Math.abs(o.u)+o.w/2+.12<=span/2)
      for(const v of p.holes.slice(i+1)){
        if(v.block!==o.block||v.face!==o.face)continue
        assert.ok(Math.abs(v.u-o.u)>=(v.w+o.w)/2+.25||v.y>=o.y+o.h||o.y>=v.y+v.h)
      }
    }
    for(const o of p.holes){
      const [x,zz]=holePoint(o,p)
      if(o===rearDoor){
        assert.ok(inRoom(backRoom,x,zz),`${style} rear door must open into back room`)
        assert.ok(!inRoom(buying,x,zz))
      }else{
        assert.ok(inRoom(buying,x,zz),`${style} ${o.face} ${o.kind} must open into buying area`)
        assert.ok(!inRoom(backRoom,x,zz))
      }
    }
    if(buildSeeds.has(seed))checkModel(h)
  }
}
assert.ok(models>=16)
assert.deepEqual(restore(empty(),JSON.parse(JSON.stringify(db))),db)

// Determinism across regeneration and bookmark retention with stable IDs.
{
  const replay=empty(),plans=[]
  batch(replay,type,21)
  const first=state(replay,type).houses
  plans.push(...first.map(h=>h.plan))
  first[2].bookmarked=true
  const savedId=first[2].id,savedPlan=first[2].plan
  batch(replay,type,317)
  const middle=state(replay,type).houses
  assert.equal(middle.length,5)
  assert.equal(middle[0].id,savedId)
  assert.equal(middle[0].bookmarked,true)
  assert.deepEqual(middle[0].plan,savedPlan)
  assert.deepEqual(middle.slice(1).map(h=>h.plan.medical.style),STYLES)
  assert.ok(middle.slice(1).every(h=>h.plan.w!==plans[0].w||h.plan.medical.style!==plans[0].medical.style||JSON.stringify(h.plan)!==JSON.stringify(plans[0])))
  batch(replay,type,2481)
  const later=state(replay,type).houses
  assert.equal(later.length,5)
  assert.deepEqual(later.slice(1).map(h=>h.plan.medical.style),STYLES)
  for(const h of later.slice(1))assert.deepEqual(h.failures,[])
  batch(replay,type,21)
  const again=state(replay,type).houses
  assert.equal(again.length,5)
  assert.equal(again[0].id,savedId)
  assert.deepEqual(again[0].plan,savedPlan)
  assert.deepEqual(again.slice(1).map(h=>h.plan),plans)
  assert.equal(state(replay,type).high,16)
  assert.deepEqual(later.slice(1).map(h=>h.plan.medical.style),again.slice(1).map(h=>h.plan.medical.style))
  assert.ok(later.slice(1).every((h,i)=>h.plan.medical.style===again[i+1].plan.medical.style))
}
console.log('500 medical shop plans, 16 models, dark rooms, signboards, doors, silhouettes and replay passed')

// ---- Browser: isolated profile, catalogue, all viewer modes, walkthrough and persistence.
function decodePNG(buffer){
  assert.equal(buffer.readUInt32BE(0),0x89504e47)
  let pos=8,width=0,height=0,bitDepth=0,colorType=0,interlace=0
  const idat=[]
  while(pos<buffer.length){
    const len=buffer.readUInt32BE(pos),kind=buffer.toString('ascii',pos+4,pos+8)
    const data=buffer.subarray(pos+8,pos+8+len)
    pos+=12+len
    if(kind==='IHDR'){
      width=data.readUInt32BE(0);height=data.readUInt32BE(4);bitDepth=data[8];colorType=data[9];interlace=data[12]
    }else if(kind==='IDAT')idat.push(data)
    else if(kind==='IEND')break
  }
  assert.equal(bitDepth,8)
  assert.equal(interlace,0)
  const bpp={0:1,2:3,4:2,6:4}[colorType]
  assert.ok(bpp,`Unsupported PNG colour type ${colorType}`)
  const raw=inflateSync(Buffer.concat(idat)),stride=width*bpp,out=Buffer.alloc(height*stride)
  for(let y=0;y<height;y++){
    const filter=raw[y*(stride+1)],line=raw.subarray(y*(stride+1)+1,(y+1)*(stride+1)),base=y*stride,prev=base-stride
    for(let x=0;x<stride;x++){
      const a=x>=bpp?out[base+x-bpp]:0,b=y?out[prev+x]:0,c=y&&x>=bpp?out[prev+x-bpp]:0
      let v=line[x]
      if(filter===1)v+=a
      else if(filter===2)v+=b
      else if(filter===3)v+=(a+b)>>1
      else if(filter===4){
        const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c)
        v+=pa<=pb&&pa<=pc?a:pb<=pc?b:c
      }
      out[base+x]=v&255
    }
  }
  return {width,height,bpp,data:out}
}
function imageDiff(a,b){
  const A=decodePNG(a),B=decodePNG(b)
  assert.equal(A.width,B.width)
  assert.equal(A.height,B.height)
  let sum=0,count=0
  for(let i=0;i<A.data.length;i+=A.bpp){
    sum+=Math.abs(A.data[i]-B.data[i])+Math.abs(A.data[i+1]-B.data[i+1])+Math.abs(A.data[i+2]-B.data[i+2])
    count+=3
  }
  return sum/count
}

const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args:['--enable-unsafe-swiftshader']})
try{
  const context=await browser.newContext({viewport:{width:1280,height:900}})
  const page=await context.newPage()
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text())})
  page.setDefaultTimeout(20000)

  const pageUrl=new URL('../index.html',import.meta.url).href
  await page.goto(pageUrl)
  await page.waitForFunction(()=>document.querySelectorAll('#types option').length>0)
  const options=await page.locator('#types option').evaluateAll(list=>list.map(o=>({value:o.value,text:o.textContent})))
  assert.equal(options.filter(o=>o.text===NAME).length,1)
  assert.equal(options.filter(o=>o.value===SLUG).length,1)
  for(const slug of ['suburban','apartments','tenements','petrol-pumps','jewelry-shop-counteres','construction-sites'])
    assert.ok(options.some(o=>o.value===slug),`existing type ${slug}`)
  assert.equal(await page.locator('#types option').nth(0).getAttribute('value'),'suburban')

  const stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('gable.catalogue.1')))
  const houses=async()=> (await stored()).types[SLUG].houses
  const getFile=async selector=>{
    const [file]=await Promise.all([page.waitForEvent('download'),page.click(selector)])
    return readFileSync(await file.path())
  }
  const generate=async(seed,count)=>{
    if(!await page.locator('#options').isVisible())await page.click('#settings')
    await page.fill('#seed',String(seed))
    await page.click('#generate')
    if(await page.locator('#options').isVisible())await page.click('#settings')
    await page.waitForFunction(n=>document.querySelectorAll('#grid article').length===n,count)
  }
  const roomName=()=>page.locator('#room').textContent()
  const waitRoom=name=>page.waitForFunction(n=>document.getElementById('room').textContent===n,name,{timeout:30000})
  const waitOpenPrompt=()=>page.waitForFunction(()=>{
    const b=document.getElementById('useDoor')
    return !b.hidden&&/Open door/.test(b.textContent)
  },null,{timeout:30000})
  const canvasShot=()=>page.locator('#scene canvas').screenshot()
  let yaw=0
  async function drag(dx){
    const box=await page.locator('#scene canvas').boundingBox()
    const x=box.x+box.width*.5,y=box.y+box.height*.5
    await page.mouse.move(x,y)
    await page.mouse.down()
    await page.mouse.move(x+dx,y,{steps:6})
    await page.mouse.up()
    yaw-=dx*.005
    await page.waitForTimeout(90)
  }
  async function aim(from,to){
    const want=Math.atan2(-(to[0]-from[0]),-(to[1]-from[1]))
    await drag(-(want-yaw)/.005)
  }
  const startWalk=async()=>{
    await page.click('#walk')
    await page.waitForSelector('#tour:visible')
    await page.waitForSelector('#useDoor:visible')
    yaw=0
  }
  const leaveWalk=async()=>{
    await page.keyboard.press('Escape')
    await page.waitForSelector('#tour',{state:'hidden'})
    assert.equal(await page.textContent('#walk'),'Walk inside')
  }

  await page.selectOption('#types',SLUG)
  assert.equal(await page.locator('article').count(),0)
  await generate(21,4)
  assert.equal(await page.locator('#types').inputValue(),SLUG)
  const firstBatch=await houses()
  assert.deepEqual(firstBatch.map(h=>h.label),['9.1','9.2','9.3','9.4'])
  assert.deepEqual(firstBatch.map(h=>h.plan.medical.style),STYLES)
  assert.ok(firstBatch.every(h=>h.failures.length===0))
  assert.match(await page.textContent('#count'),/^4 designs\s+·\s+0 saved$/)

  async function inspectVariant(h,{walk=false,shots=false}={}){
    const style=h.plan.medical.style,key=KEYS[style],p=h.plan
    const front=p.z+p.d/2,back=p.z-p.d/2
    await page.locator('#grid article img').nth(h.slot).click()
    await page.waitForSelector('#scene canvas')
    await page.waitForTimeout(350)
    assert.equal(await page.textContent('#title'),`Walk in medical shop ${h.label}  /  ${p.title}`)
    assert.match(await page.textContent('#stats'),/m building \/ .* m plot \/ [\d,]+ triangles · \d+ batches/)
    assert.deepEqual(await page.locator('#colors label').allTextContents(),['Red trim','Cream trim','Roof','Weathering55%'])
    const day=await canvasShot()
    if(shots)await page.screenshot({path:`tests/medical-${key}-day.png`})
    await page.click('#time')
    await page.waitForTimeout(300)
    const night=await canvasShot()
    assert.ok(imageDiff(day,night)>2,`${style} day/night difference`)
    if(shots)await page.screenshot({path:`tests/medical-${key}-night.png`})
    await page.click('#time')
    await page.waitForTimeout(200)

    await page.click('#rear')
    await page.waitForTimeout(350)
    assert.equal(await page.textContent('#rear'),'Front')
    const rear=await canvasShot()
    assert.ok(imageDiff(day,rear)>1,`${style} rear difference`)
    if(shots)await page.screenshot({path:`tests/medical-${key}-rear.png`})
    await page.click('#rear')
    await page.waitForTimeout(300)
    assert.equal(await page.textContent('#rear'),'Rear')

    await page.click('#layout')
    await page.waitForTimeout(300)
    assert.equal(await page.textContent('#layout'),'3D view')
    assert.equal(await page.locator('#map canvas').count(),1)
    assert.equal(await page.locator('#map canvas').getAttribute('aria-label'),'Ground floor · Buying area, Back room')
    const hint=await page.textContent('#hint')
    assert.match(hint,/back room opens from the buying area and has a separate rear exit/)
    assert.match(hint,/Arcs show door swings/)
    assert.match(hint,/Blue glass is clear/)
    assert.ok(await page.locator('#level').isHidden())
    if(shots)await page.screenshot({path:`tests/medical-${key}-plan.png`})
    await page.click('#layout')
    await page.waitForTimeout(250)

    const exterior=await canvasShot()
    await page.click('#cutaway')
    await page.waitForTimeout(400)
    assert.equal(await page.textContent('#cutaway'),'Exterior')
    const cutaway=await canvasShot()
    assert.ok(imageDiff(exterior,cutaway)>1,`${style} cutaway difference`)
    if(shots)await page.screenshot({path:`tests/medical-${key}-cutaway.png`})
    await page.click('#cutaway')
    await page.waitForTimeout(300)
    assert.equal(await page.textContent('#cutaway'),'Cutaway')

    await page.click('#mode')
    await page.waitForTimeout(300)
    assert.equal(await page.textContent('#mode'),'3D view')
    assert.match(await page.textContent('#hint'),/^Front down \(\+Z\)/)
    assert.ok(await page.locator('#map canvas').isVisible())
    if(shots)await page.screenshot({path:`tests/medical-${key}-silhouette.png`})
    const vector=JSON.parse((await getFile('#vector')).toString('utf8'))
    assert.equal(vector.id,h.id)
    assert.equal(vector.type,SLUG)
    assert.equal(vector.fenceStyle,'none')
    assert.equal(vector.gates.length,0)
    assert.equal(vector.layers.fence.length,0)
    assert.equal(vector.layers.gates.length,0)
    assert.equal(vector.layers.footprint.length,1)
    assert.ok(vector.layers.house.length>0&&vector.layers.paths.length>0)
    assert.ok(vector.layers.house.every(poly=>poly.every(ring=>ring.every(([x,z])=>
      Math.abs(x)<=vector.width/2+.001&&Math.abs(z)<=vector.depth/2+.001))))
    assert.ok(Math.abs(vector.anchors.frontDoor[0]-p.entry)<1e-6)
    assert.ok(Math.abs(vector.anchors.backDoor[0]-p.medical.rearX)<1e-6)
    const png=await getFile('#png')
    assert.equal(png.readUInt32BE(16),vector.raster.width)
    await page.click('#mode')
    await page.waitForTimeout(250)
    assert.ok(await page.locator('#scene canvas').isVisible())

    if(walk){
      const [dd]=p.floorPlans[0].doors
      // Wall collision: leave the entrance path and push into the glazed street facade.
      await startWalk()
      assert.equal(await roomName(),'Outside')
      assert.match(await page.locator('#useDoor').textContent(),/Open door/)
      const side=p.entry<=0?1:-1
      const tx=p.entry+side*2.4
      await drag(-(Math.atan2(-(tx-p.entry),1.6))/0.005)
      const vThird=await canvasShot()
      await page.keyboard.press('v')
      await page.waitForTimeout(750)
      const vEye=await canvasShot()
      const eyeDiff=imageDiff(vThird,vEye)
      assert.ok(eyeDiff>3,`${style} V eye-level difference ${eyeDiff.toFixed(2)}`)
      await page.keyboard.press('v')
      await page.waitForTimeout(750)
      const vBack=await canvasShot()
      assert.ok(imageDiff(vEye,vBack)>3,`${style} second V difference`)
      assert.ok(imageDiff(vThird,vBack)<eyeDiff*.5,`${style} V should return to third person`)
      await page.keyboard.down('w')
      await page.waitForFunction(()=>document.getElementById('useDoor').hidden,null,{timeout:30000})
      await page.waitForTimeout(1400)
      await page.keyboard.up('w')
      assert.equal(await roomName(),'Outside',`${style} wall collision`)
      await leaveWalk()

      // Main route: closed entrance, buying area, closed partition door, back room, closed rear door, outside.
      await startWalk()
      assert.equal(await roomName(),'Outside')
      assert.match(await page.locator('#useDoor').textContent(),/Open door/)
      // Closed entrance is tested head-on, so pushing never slides around the frame.
      await page.keyboard.down('w')
      await page.waitForTimeout(2600)
      assert.equal(await roomName(),'Outside',`${style} closed front door must block`)
      assert.match(await page.locator('#useDoor').textContent(),/Open door/)
      await page.keyboard.press('e')
      await waitRoom('Buying area')
      await page.keyboard.up('w')
      assert.match(await page.locator('#roomSize').textContent(),/Ground floor.*1\.80 m visitor/)

      // Aim through the interior door. Stop before the walker slides far along
      // the partition, check that the closed leaf blocked it, then open and enter.
      await aim([p.entry,front-.1],[dd.x,dd.z])
      await page.keyboard.down('w')
      await waitOpenPrompt()
      await page.waitForTimeout(1550)
      assert.equal(await roomName(),'Buying area',`${style} closed partition door must block`)
      assert.match(await page.locator('#useDoor').textContent(),/Open door/)
      await page.keyboard.up('w')
      await page.keyboard.press('e')
      await page.waitForTimeout(250)
      await page.keyboard.down('w')
      await waitRoom('Back room')
      await page.keyboard.up('w')
      const backSize=await page.locator('#roomSize').textContent()
      assert.match(backSize,/Ground floor · \d+\.\d+ × \d+\.\d+ m · 1\.80 m visitor/)
      if(shots)await page.screenshot({path:`tests/medical-${key}-walk.png`})

      await aim([dd.x,dd.z-.1],[p.medical.rearX,back])
      await page.keyboard.down('w')
      await waitOpenPrompt()
      await page.waitForTimeout(1550)
      assert.equal(await roomName(),'Back room',`${style} closed rear door must block`)
      assert.match(await page.locator('#useDoor').textContent(),/Open door/)
      await page.keyboard.up('w')
      await page.keyboard.press('e')
      await page.waitForTimeout(250)
      await page.keyboard.down('w')
      await waitRoom('Outside')
      await page.keyboard.up('w')
      assert.equal(await roomName(),'Outside',`${style} rear exit`)
      await leaveWalk()
    }
    await page.click('#close')
    await page.waitForSelector('#viewer',{state:'hidden'})
  }

  // Seed 21: full visual and walkthrough pass for every concept.
  for(const h of firstBatch)await inspectVariant(h,{walk:true,shots:true})

  // Seeds 317 and 2481: four new designs each, all viewer modes without walkthrough.
  const otherSeeds={}
  for(const seed of [317,2481]){
    await generate(seed,4)
    const batchHouses=await houses()
    assert.equal(batchHouses.length,4)
    assert.deepEqual(batchHouses.map(h=>h.plan.medical.style),STYLES)
    assert.ok(batchHouses.every(h=>h.failures.length===0))
    for(const [slot,h] of batchHouses.entries())assert.equal(h.slot,slot)
    otherSeeds[seed]=batchHouses.map(h=>h.plan)
    for(const h of batchHouses)await inspectVariant(h,{walk:false,shots:false})
  }
  assert.notDeepEqual(otherSeeds[317].map(p=>[p.w,p.d]),otherSeeds[2481].map(p=>[p.w,p.d]))

  // Repeat seed 21: plans and all rendered modes match.
  await generate(21,4)
  const repeat=await houses()
  assert.deepEqual(repeat.map(h=>h.plan),firstBatch.map(h=>h.plan))
  for(const h of repeat)await inspectVariant(h,{walk:false,shots:false})

  // Bookmark, regenerate with the same seed, reload: IDs, issued history and saved card persist.
  await page.locator('article [title=Bookmark]').first().click()
  await page.waitForFunction(()=>/1 saved/.test(document.getElementById('count').textContent))
  assert.equal(await page.locator('article [title=Unbookmark]').count(),1)
  const marked=await houses()
  const markedId=marked[0].id,markedPlan=marked[0].plan
  assert.equal(marked[0].bookmarked,true)
  const before= (await stored()).types[SLUG]
  await page.click('#generate')
  await page.waitForFunction(()=>document.querySelectorAll('#grid article').length===5)
  const afterRegen=await houses()
  assert.equal(afterRegen.length,5)
  assert.equal(afterRegen[0].id,markedId)
  assert.equal(afterRegen[0].bookmarked,true)
  assert.deepEqual(afterRegen[0].plan,markedPlan)
  assert.deepEqual(afterRegen.slice(1).map(h=>h.plan),firstBatch.map(h=>h.plan))
  assert.deepEqual(afterRegen.slice(1).map(h=>h.label),['9.17','9.18','9.19','9.20'])
  assert.ok(afterRegen.every(h=>h.failures.length===0))
  assert.match(await page.textContent('#count'),/^5 designs\s+·\s+1 saved$/)
  const after= (await stored()).types[SLUG]
  assert.equal(before.high,16)
  assert.equal(after.high,20)
  for(const [id,value] of Object.entries(before.issued))assert.equal(after.issued[id],value)

  await page.evaluate(slug=>{location.hash=slug},SLUG)
  await page.reload()
  await page.waitForSelector('#grid article')
  await page.waitForFunction(()=>document.querySelectorAll('#grid article').length===5)
  assert.equal(await page.locator('#types').inputValue(),SLUG)
  assert.equal((await page.locator('#types option').allTextContents()).filter(n=>n===NAME).length,1)
  assert.match(await page.textContent('#count'),/^5 designs\s+·\s+1 saved$/)
  assert.deepEqual(await houses(),afterRegen)
  assert.equal(await page.locator('article [title=Unbookmark]').count(),1)
  assert.equal(await page.locator('article').first().locator('small').last().textContent(),`${metres(markedPlan.w).toFixed(1)} × ${metres(markedPlan.d).toFixed(1)} m building / ${metres(markedPlan.plot[0]).toFixed(1)} × ${metres(markedPlan.plot[1]).toFixed(1)} m plot`)
  const restoredDb=await stored()
  assert.equal(restoredDb.types.suburban.number,1)
  assert.ok(restoredDb.types.suburban.houses.length>0)

  assert.deepEqual(errors,[])
  console.log('Chrome medical shop catalogue, 4 concepts, 3 seeds, replay, bookmark, reload and 4 walkthroughs passed')
}finally{await browser.close()}
