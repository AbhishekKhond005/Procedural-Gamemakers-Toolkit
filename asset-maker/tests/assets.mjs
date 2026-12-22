import {build} from '../../gable/node_modules/esbuild/lib/main.js'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
import fs from 'node:fs'
const root=fileURLToPath(new URL('../../',import.meta.url))
process.chdir(root)
const result=await build({stdin:{contents:`
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {types,randomHydrant,randomProp,patterns,assetOf,buildAsset,valid,starter,restore} from './asset-maker/src/assets.js'
import {propGround} from './world-maker/src/prop-ground.js'
import {kerbY} from './world-maker/src/terrain.js'
import {category} from './map-maker/src/categories.js'
import {attachLights} from './asset-maker/src/lighting.js'
import {serialize,parse,blank} from './map-maker/src/files.js'
import {instance} from './map-maker/src/tools/place.js'
import {derive} from './map-maker/src/tools/road.js'
import {contains} from './map-maker/src/math.js'
import {resolve} from './world-maker/src/walls.js'
import {worldLighting,presets} from './world-maker/src/lighting.js'
const propIds=['dumpster','garbage-bin','cardboard-box','garbage-bag','pipe-bollard','metal-barrel']
assert.equal(types.size,9+propIds.length+10)
const initial=restore(starter()).items.length
assert.equal(initial,46)
const used=new Set(),batch=starter()
for(let i=0;i<100;i++){
 const a=randomHydrant(used,'',patterns[i%patterns.length])
 assert.ok(valid(a)&&!used.has(a.assetId))
 used.add(a.assetId)
 batch.items.push({asset:a,bookmarked:false})
}
assert.equal(restore(JSON.parse(JSON.stringify(batch))).items.length,initial+100)
// Raised sidewalks, medians, rotated house walks and untouched ground.
const rect=(x,z,w,d)=>[[[[x,z],[x+w,z],[x+w,z+d],[x,z+d],[x,z]]]]
const support=new T.Group()
const walk=new T.Mesh(new T.BoxGeometry(2,.04,1),new T.MeshStandardMaterial({name:'path'}))
walk.position.set(10,.12,10);walk.rotation.y=Math.PI/4
support.add(walk)
const ground=propGround(support,{footpaths:rect(0,0,2,2),medians:rect(4,0,2,2)})
assert.equal(ground([1,1]),kerbY)
assert.equal(ground([5,1]),kerbY)
assert.ok(Math.abs(ground([10,10])-.14)<1e-6)
assert.equal(ground([20,20]),0)
// Arrow tip tracks the large outlet at local +Z through the map projection.
const lines=[],ctx={save(){},restore(){},beginPath(){},moveTo(x,y){lines.push([x,y])},
 lineTo(x,y){lines.push([x,y])},closePath(){},fill(){},stroke(){},arc(){}}
const arrowAsset=assetOf('hydrant-industrial')
category(arrowAsset).draw(ctx,arrowAsset,([x,z])=>[z*100,-x*100])
assert.ok(lines.some(([x,y])=>Math.abs(x-arrowAsset.silhouette.depth*.48*100)<1e-6&&y===0))
// Regression at the saved hydrant position that previously cut its own hole.
const saved=parse(fs.readFileSync('map-maker/maps/prototype2.json','utf8'))
const hydrated=saved.objects.filter(o=>o.assetId.startsWith('hydrant-'))
assert.ok(hydrated.length)
for(const o of hydrated){
 const terrain=derive(saved)
 const without=derive({...saved,objects:saved.objects.filter(x=>x.category!=='prop')})
 assert.equal(contains(terrain.footpaths,o.position),contains(without.footpaths,o.position))
 if(contains(without.footpaths,o.position)){
  assert.equal(propGround(new T.Group(),terrain)(o.position),kerbY)
 }
}
const doc=blank()
doc.land=[{id:'land-test',points:[[-30,-25],[30,-25],[30,25],[-30,25]]}]
for(const [i,id] of [...types.keys()].entries()){
 const a=assetOf(id)
 assert.ok(valid(a))
 const reorder=value=>Array.isArray(value)?value.map(reorder):value&&typeof value==='object'?
  Object.fromEntries(Object.entries(value).reverse().map(([k,v])=>[k,reorder(v)])):value
 assert.ok(valid(reorder(a)))
 const edited=structuredClone(a);edited.silhouette.height+=.01
 assert.ok(!valid(edited))
 assert.deepEqual(a,assetOf(id))
 const model=buildAsset(a);attachLights(model)
 if(a.silhouette.rail){
  assert.equal(model.lights.length,id==='metro-station'?5:0)
  assert.equal(model.emitters.length,model.lights.length)
  model.setLighting(true)
  assert.ok(model.lights.every(l=>l.visible))
  model.setLighting(false)
  assert.ok(model.lights.every(l=>!l.visible))
  continue
 }
 if(propIds.includes(id)){
  assert.equal(model.lights.length,0)
  assert.equal(model.emitters.length,0)
  const {fields}=types.get(id)
  for(const k of Object.keys(fields))assert.throws(()=>assetOf(id,{[k]:'bogus'}))
  assert.throws(()=>assetOf(id,{wear:1.1}))
  const copy=buildAsset(assetOf(id))
  const main=model.root.children[0]
  assert.deepEqual(main.geometry.attributes.position.array,copy.root.children[0].geometry.attributes.position.array)
  assert.deepEqual(main.material.map.image.data,copy.root.children[0].material.map.image.data)
  const metal=!['cardboard-box','garbage-bag'].includes(id)
  assert.equal(main.material.metalness>0,metal)
  assert.ok(main.material.normalMap&&main.material.roughnessMap)
  const fresh=randomProp(used,id)
  assert.ok(valid(fresh)&&!used.has(fresh.assetId))
  used.add(fresh.assetId)
  continue
 }
 if(id.startsWith('hydrant-')){
  assert.equal(model.lights.length,0)
  const mesh=model.root.children[0]
  assert.equal(model.root.children.length,1)
  assert.ok(mesh.geometry.index.count<24000)
  assert.ok(mesh.geometry.attributes.uv.array.every(Number.isFinite))
  const bounds=new T.Box3().setFromObject(model.root)
  assert.ok(Math.abs(bounds.max.y-a.silhouette.height)<.001)
  assert.ok(bounds.max.x<=a.silhouette.width/2 && bounds.max.z<=a.silhouette.depth/2)
  assert.deepEqual(mesh.material.map.image.data,buildAsset(a).root.children[0].material.map.image.data)
  assert.throws(()=>assetOf(id,{wear:2}))
  continue
 }
 assert.equal(model.lights.length,id==='street-t'?2:1)
 const box=new T.Box3().setFromObject(model.root)
 assert.ok(box.min.y>=-.001)
 assert.ok(box.max.y<=a.silhouette.height+.01)
 assert.ok(box.max.x<=a.silhouette.width/2+.01)
 assert.ok(box.min.x>=-a.silhouette.width/2-.01)
 const world=new T.Group(),lighting=worldLighting(world,new T.Scene())
 lighting.addAsset(model)
 model.root.rotation.y=Math.PI/2
 lighting.place(model.root,model.emitters)
 lighting.bake()
 lighting.set(presets[2])
 const {enabled,map,bounds}=world.userData.lampField
 assert.equal(enabled.value,1)
 const sample=(x,z)=>{
  const i=Math.floor((x-bounds.x)*bounds.z*map.image.width)
  const j=Math.floor((z-bounds.y)*bounds.w*map.image.height)
  return 16*(map.image.data[4*(j*map.image.width+i)]/255)**2
 }
 if(id.startsWith('street')){
  assert.ok(sample(0,-2.5)>2.8)
  assert.ok(sample(10,-2.5)>.5)
  assert.ok(sample(24,-2.5)<.01)
  if(id==='street-l')assert.ok(sample(0,-5)>sample(0,5))
 }
 assert.ok(model.lights.every(l=>l.visible&&l.intensity>=36))
 assert.ok(model.glow.emissiveIntensity>=5)
 lighting.set(presets[1])
 const street=id.startsWith('street')
 assert.equal(model.glow.emissiveIntensity>0,!street)
 assert.ok(model.lights.every(l=>l.visible===!street))
 assert.equal(enabled.value,Number(!street))
 if(!street)assert.equal(world.userData.lampField.activeMap.value,world.userData.lampField.eveningMap)
 lighting.set(presets[2])
 assert.equal(enabled.value,1)
 assert.equal(world.userData.lampField.activeMap.value,map)
 lighting.set(presets[0]);assert.ok(model.lights.every(l=>!l.visible))
 assert.equal(enabled.value,0)
 const o=instance(a,[-18+i*12,0]);o.rotation=i*45
 doc.objects.push(o);doc.assets[o.assetKey]=a
 const broken=structuredClone(a);broken.record.power=100;assert.ok(!valid(broken))
}
const json=serialize(doc,derive(doc))
const street=structuredClone(doc)
for(const [i,id] of propIds.entries()){
 const a=assetOf(id),o=instance(a,[-10+4*i,10])
 o.rotation=45*i
 street.objects.push(o)
 street.assets[o.assetKey]=a
}
const loaded=parse(JSON.stringify(serialize(street,derive(street))))
assert.equal(loaded.objects.length,10)
for(const o of loaded.objects.slice(4))assert.ok(valid(loaded.assets[o.assetKey]))
const example=parse(fs.readFileSync('asset-maker/examples/Curbside.json','utf8'))
assert.deepEqual(new Set(Object.values(example.assets).map(a=>a.record.type)),new Set(propIds))
for(const {asset:a} of starter().items.filter(i=>propIds.includes(i.asset.record.type))){
 const model=buildAsset(a),box=new T.Box3().setFromObject(model.root)
 assert.ok(Math.abs(box.min.y)<.001,a.assetId)
 assert.ok(Math.abs(box.max.y-a.silhouette.height)<.02,a.assetId)
 assert.ok(Math.max(-box.min.x,box.max.x)<=a.silhouette.width/2+.001,a.assetId)
 assert.ok(Math.max(-box.min.z,box.max.z)<=a.silhouette.depth/2+.001,a.assetId)
 for(const {geometry:g} of model.root.children){
  assert.ok(g.index&&g.index.array.every(n=>n<g.attributes.position.count))
  for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 }
}
for(const id of ['garbage-bin','metal-barrel']){
 const shell=denting=>buildAsset(assetOf(id,{denting})).root.children[0].geometry.attributes.position.array
 assert.notDeepEqual(shell('None'),shell('Heavy'))
}
for(const size of ['Small','Medium','Large'])for(const flaps of ['Open','Closed'])for(const condition of ['Good','Torn','Squished']){
 assert.ok(valid(assetOf('cardboard-box',{size,flaps,condition})))
}
assert.equal(parse(JSON.stringify(json)).objects.length,4)
assert.equal(resolve(doc).layouts.size,0)
const hyd=assetOf('hydrant-foundry',{pattern:'Dots',seed:321})
const mixed=structuredClone(doc),placed=instance(hyd,[0,10])
mixed.objects.push(placed)
mixed.assets[placed.assetKey]=hyd
assert.equal(parse(JSON.stringify(serialize(mixed,derive(mixed)))).objects.at(-1).assetId,hyd.assetId)
const corrupted=structuredClone(json);Object.values(corrupted.assets)[0].record.type='unknown'
assert.throws(()=>parse(JSON.stringify(corrupted)))
const divided=structuredClone(json)
divided.roads=[{id:'divider',type:'broad',width:16,points:[[-29,0],[29,0]]}]
assert.equal(parse(JSON.stringify(divided)).objects.length,4)
for(const position of [[6,.9],[6,4],[-6,0]]){
 const invalid=structuredClone(divided)
 invalid.objects[2].position=position
 assert.throws(()=>parse(JSON.stringify(invalid)))
}
divided.roads.push({id:'cross',type:'local',width:7,points:[[6,-24],[6,24]]})
assert.throws(()=>parse(JSON.stringify(divided)))
globalThis.fixture=json
console.log('Asset models, validation, lighting, placement, rotation, map round trip and wall isolation passed')
`,resolveDir:root,loader:'js'},bundle:true,platform:'node',format:'cjs',write:false,nodePaths:[root+'gable/node_modules',root+'map-maker/node_modules']})
const module={exports:{}}
new Function('require','module','exports',result.outputFiles[0].text)(createRequire(import.meta.url),module,module.exports)
fs.writeFileSync(root+'asset-maker/tests/lamps-map.json',JSON.stringify(globalThis.fixture,null,2))
