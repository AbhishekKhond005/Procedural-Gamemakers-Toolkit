import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from '../../gable/node_modules/three/build/three.module.js'
import {assetOf,buildAsset,randomProp,starter,types,valid} from '../src/assets.js'
import {alignment,railTop,railOffset,rise,span} from '../src/metro/lines.js'
import {sceneUnits,unitsPerMetre} from '../../shared/units.js'
import {blank,parse,serialize} from '../../map-maker/src/files.js'
import {instance,placed,problem,magnet} from '../../map-maker/src/tools/place.js'
import {derive} from '../../map-maker/src/tools/road.js'
import {trainHeight} from '../../map-maker/src/metro.js'
import {add,rotate,dist} from '../../map-maker/src/math.js'
import {Camera} from '../../map-maker/src/camera.js'

const entries=starter().items.map(i=>i.asset).filter(a=>a.silhouette.rail)
const near=(a,b,eps=.001)=>assert.ok(Math.abs(a-b)<eps,a+' vs '+b)
const totals={}
const limits={
 'metro-supported':[2000,4],'metro-bridge':[1600,4],
 'metro-ground':[1400,3],'metro-bend':[4000,3],'metro-elevated':[2000,4],
 'metro-supported-bend':[6600,4],'metro-elevated-bend':[6600,4],'metro-ramp':[18500,4],
 'metro-station':[12500,18],'metro-train':[8800,6]
}
const surfaces={
 'metro-ground':['ballast','body','metal'],'metro-elevated':['cast','ballast','body','metal'],
 'metro-train':['metal','body'],'metro-station':['paving','wood','stone','metal','ballast']
}
function meshes(root){
 const result=[]
 root.traverse(m=>{if(m.isMesh)result.push(m)})
 return result
}
function checkBudget({record:r,silhouette:s},model){
 const box=new T.Box3().setFromObject(model.root)
 near(box.min.y,r.type==='metro-bridge'?sceneUnits(4-1.08):0);near(box.max.y,s.height)
 assert.ok(Math.max(-box.min.x,box.max.x)<s.width/2+.001)
 assert.ok(Math.max(-box.min.z,box.max.z)<s.depth/2+.001)
 const [triangles,batches]=limits[r.type]
 const parts=meshes(model.root)
 assert.ok(parts.length<=batches)
 if(r.hall)assert.ok(new Set(parts.map(m=>m.material)).size<=10)
 const count=parts.reduce((sum,m)=>sum+m.geometry.index.count/3,0)
 totals[r.type]=Math.max(totals[r.type]??0,count)
 assert.ok(count<=triangles,r.type+' exceeds its geometry budget')
}
// The heaviest combinations are not necessarily present in the catalogue.
for(const id of ['metro-train','metro-station']){
 let variants=[{}]
 for(const [key,field] of Object.entries(types.get(id).fields)){
  if(key==='stop')continue
  variants=variants.flatMap(v=>field.choices.map(c=>({...v,[key]:c})))
 }
 for(const variant of variants){
  const asset=assetOf(id,variant)
  checkBudget(asset,buildAsset(asset))
 }
}
const mapCache=new Map()
for(const a of entries){
 const {record:r,silhouette:s}=a
 assert.ok(valid(JSON.parse(JSON.stringify(a))))
 const tampered=structuredClone(a);tampered.silhouette.rail.train='yes'
 assert.ok(!valid(tampered))
 const model=buildAsset(a),copy=buildAsset(a)
 checkBudget(a,model)
 const parts=meshes(model.root),copies=meshes(copy.root)
 const materials=new Map(parts.map(m=>[m.name.slice(6),m.material]))
 const surfaceType=r.type==='metro-bend'?'metro-ground':r.type
 const expected=[...(surfaces[surfaceType]??surfaces['metro-elevated'])]
 if(r.hall==='Timber')expected.push('roof')
 for(const name of expected){
  const m=materials.get(name)
  assert.ok(m?.map?.isDataTexture&&m.normalMap?.isDataTexture,name)
  assert.ok(m.map.image.width>=512&&m.map.image.width===m.normalMap.image.width)
  assert.equal(m.roughnessMap,m.metalnessMap)
  assert.ok(m.roughnessMap?.isDataTexture)
  assert.equal(m.map.colorSpace,T.SRGBColorSpace)
  assert.equal(m.normalMap.colorSpace,T.NoColorSpace)
  if(!mapCache.has(name))mapCache.set(name,m.map)
  assert.equal(mapCache.get(name),m.map)
  assert.equal(m.userData.sharedFinish,true)
 }
 if(s.rail.train){
  assert.ok(materials.get('glass').emissiveMap.isDataTexture)
  assert.equal(materials.get('windshield').emissiveMap,null)
 }
 near(model.root.scale.x,unitsPerMetre)
 for(const [i,mesh] of parts.entries()){
  const g=mesh.geometry
  assert.ok(g.index.array.every(index=>index<g.attributes.position.count))
  for(const [name,attr] of Object.entries(g.attributes)){
   assert.ok(attr.array.every(Number.isFinite))
   assert.deepEqual(attr.array,copies[i].geometry.attributes[name].array)
  }
 }
 if(types.get(r.type).fixed){
  assert.deepEqual(assetOf(r.type,{seed:1989,finish:'#ffffff',color:'#000000'}),a)
  assert.throws(()=>randomProp(new Set(),r.type))
 }else{
  for(const field of Object.keys(types.get(r.type).fields))assert.throws(()=>assetOf(r.type,{[field]:'other'}))
  const next=randomProp(new Set([a.assetId]),r.type,{stop:r.stop})
  assert.ok(valid(next)&&next.assetId!==a.assetId&&next.record.stop===r.stop)
  model.setLighting(true)
  assert.ok(model.root.children.find(m=>m.name==='Metro lamps').material.emissiveIntensity>2)
  model.setLighting(false)
  const glass=model.root.children.find(m=>m.name==='Metro glass')
  if(r.hall!=='Open')assert.equal(glass.material.emissive.getHex(),0)
 }
}
console.log('Metro triangles per asset',totals)

const ramp=alignment(span*8,true,0,true)
near(ramp.grade(0),0);near(ramp.grade(1),rise)
near(ramp.grade(.0001)*1e4,0,.003);near((rise-ramp.grade(.9999))*1e4,0,.003)
for(const t of ramp.samples){
 near(ramp.grade(t)+ramp.grade(1-t),rise)
 const [a,b]=[-1,1].map(s=>ramp.at(t,railTop,s*railOffset))
 near(b[2]-a[2]-.07,1.435)
}
const cam=new Camera()
cam.resize(1100,700);cam.scale=7;cam.orbit(18,26)
const square=[[-300,-100],[300,-100],[300,100],[-300,100]]
function empty(){
 const doc=blank()
 doc.land.push({id:'land',points:square})
 return doc
}
function place(doc,asset,p,rotation=0){
 const a=typeof asset==='string'?assetOf(asset):asset
 const o=instance(a,p)
 o.rotation=rotation
 doc.assets[o.assetKey]=a
 doc.objects.push(o)
 return o
}
function snap(doc,o,p){
 const list=doc.objects.filter(x=>x!==o).map(x=>placed(doc,x))
 const terrain=derive(doc),{plots,medians}=terrain
 const result=magnet(doc,{...o,position:add(p,[.4,-.23])},list,plots,cam,null,medians,terrain)
 assert.ok(result,'expected '+o.assetId+' to snap')
 assert.ok(dist(result.pose.position,p)<.0001)
 Object.assign(o,result.pose)
 assert.equal(problem(placed(doc,o),plots,list,medians,terrain),'')
}
const roundTrip=doc=>parse(JSON.stringify(serialize(doc,derive(doc))))
for(const yaw of [0,45,172.5]){
 const d=empty(),station=place(d,'metro-station',[0,0],yaw)
 const berth=rotate([0,sceneUnits(3.55)],yaw)
 const train=place(d,'metro-train',[0,0])
 snap(d,train,berth)
 near(trainHeight(train,station,d.assets[station.assetKey]),sceneUnits(railTop))
 const ground=place(d,'metro-ground',[0,0])
 snap(d,ground,add(berth,rotate([sceneUnits(span),0],yaw)))
 const bend=place(d,'metro-bend',[0,0])
 const origin=add(ground.position,rotate([sceneUnits(span/2),0],yaw))
 const port=d.assets[bend.assetKey].silhouette.rail.connectors[0]
 snap(d,bend,add(origin,rotate(port.point,yaw+22.5+180)))
 near(bend.rotation,yaw>157.5?yaw+22.5-360:yaw+22.5)
 assert.equal(roundTrip(d).objects.length,4)
 train.position[1]+=.1
 assert.throws(()=>roundTrip(d))
}
const doc=empty(),road={id:'crossing',type:'local',width:8,points:[[0,-95],[0,95]]}
doc.roads.push(road)
const half=sceneUnits(span/2)
for(const [type,width] of [['alley',3],['local',7],['broad',16]]){
 const crossing=empty()
 crossing.roads.push({...road,type,width})
 place(crossing,'metro-ground',[-2*half,0])
 const segment=place(crossing,'metro-ground',[0,0])
 if(type==='broad')assert.throws(()=>roundTrip(crossing),/four-lane/)
 else{
  snap(crossing,segment,[0,0])
  assert.equal(roundTrip(crossing).objects.length,2)
 }
}
const bridge=empty()
bridge.roads.push({...road,type:'broad',width:16})
place(bridge,'metro-supported',[-2*half,0])
const floating=place(bridge,'metro-bridge',[0,0])
snap(bridge,floating,[0,0])
snap(bridge,place(bridge,'metro-supported',[0,0]),[2*half,0])
const deck=bridge.assets[floating.assetKey].silhouette
assert.deepEqual(deck.layers.supports,[])
near(deck.rail.berth.height,sceneUnits(4+railTop))
assert.equal(roundTrip(bridge).objects.length,3)
const first=place(doc,'metro-elevated',[-half,0])
const second=place(doc,'metro-elevated',[0,0])
snap(doc,second,[half,0])
const car=place(doc,'metro-train',[0,0])
snap(doc,car,second.position)
near(trainHeight(car,second,doc.assets[second.assetKey]),sceneUnits(rise+railTop))
const approach=place(doc,'metro-ramp',[0,0])
snap(doc,approach,[-half*10,0])
const down=place(doc,'metro-ramp',[0,0])
snap(doc,down,[half*10,0])
near(Math.abs(down.rotation),180)
assert.equal(roundTrip(doc).objects.length,5)
const broken=structuredClone(doc)
broken.roads[0].points=[[half,-95],[half,95]]
assert.throws(()=>roundTrip(broken),/pier/)
const wrong=empty()
place(wrong,'metro-elevated',[0,0])
const line=place(wrong,'metro-ground',[2*half,0])
assert.ok(!magnet(wrong,line,[placed(wrong,wrong.objects[0])],derive(wrong).plots,cam))
for(const file of ['Nakayama','Viaduct']){
 const sample=parse(fs.readFileSync(new URL('../examples/'+file+'.json',import.meta.url),'utf8'))
 assert.ok(sample.objects.some(o=>o.category==='house'))
 const cars=sample.objects.filter(o=>o.assetId.startsWith('metro-train-'))
 assert.ok(cars.length&&cars.every(c=>sample.objects.some(o=>trainHeight(c,o,sample.assets[o.assetKey])!==undefined)))
}
console.log('Metro geometry, random fields, matching rail ends, trains, pier clearance and map round trips passed')
