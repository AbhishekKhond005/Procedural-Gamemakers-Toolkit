import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {moveLeaf} from '../src/fence.js'
import {houseGroups,worldShape} from '../../map-maker/src/categories.js'
import {blank,parse,serialize} from '../../map-maker/src/files.js'
import {derive} from '../../map-maker/src/tools/road.js'
import {instance} from '../../map-maker/src/tools/place.js'
import '../src/registry.js'
import '../types/construction-sites.js'
import {batch,empty,state} from '../src/catalogue.js'
import {draft} from '../src/core.js'
import {build} from '../src/model.js'
import {silhouette} from '../src/map.js'
import * as T from 'three'
import fs from 'node:fs'
import {createRequire} from 'node:module'
import {build as bundle} from 'esbuild'
import {resolve} from 'node:path'
const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,fill:noop,ellipse:noop,fillText:noop,putImageData:noop,getImageData:()=>({data:[]})}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
// Exercise the same step height and triangle tests used in World Maker.
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const src=fs.readFileSync('../world-maker/src/walk.js','utf8')+'\nexport {walkingSurface}'
const result=await bundle({stdin:{contents:src,resolveDir:resolve('../world-maker/src')},bundle:true,platform:'node',format:'cjs',loader:{'.glb':'binary'},write:false,nodePaths:[resolve('node_modules')]})
const mod={exports:{}}
new Function('require','module','exports',result.outputFiles[0].text)(createRequire(import.meta.url),mod,mod.exports)

const type=houseTypes.get('construction-sites'),db=empty()
const diversity=Array.from({length:4},()=>new Set())
function gap(a,b){
 const dx=Math.abs(a.x-b.x)-(a.w+b.w)/2,dz=Math.abs(a.z-b.z)-(a.d+b.d)/2
 return Math.max(dx,dz)
}
for(let i=0;i<200;i++){
 batch(db,type,Math.imul(i,2654435761)>>>0)
 const houses=state(db,type).houses
 assert.equal(houses.filter(h=>h.plan.site.yard.entry<0).length,2)
 for(const h of houses){
   assert.deepEqual(h.failures,[])
   const {yard,frame,pit,containers,toilets,side}=h.plan.site
   const {items,entry}=yard,[half,edge]=h.plan.plot.map(v=>v/2)
   assert.deepEqual(draft(type,h.seed,h.slot,h.attempt).site.yard,yard)
   assert.ok(Math.abs(entry)>.7&&Math.abs(entry)<half-4.7)
   const lane={x:entry,z:(edge+4.11)/2,w:4.84,d:edge-4.11}
   const fixed=[
     ...toilets.map(t=>({...t,z:t.z+.75,w:1.4,d:2.9})),
     ...containers.map(c=>c.yaw?{x:c.x+side*.7,z:c.z,w:c.length+1.5,d:2.8}:
       {x:c.x,z:c.z+.7,w:2.8,d:c.length+1.5})
   ]
   if(frame)fixed.push({...frame,w:frame.w+.52,d:frame.d+.52})
   if(pit)fixed.push(pit)
   assert.ok(fixed.every(a=>gap(a,lane)>0))
   assert.equal(items.filter(a=>a.kind==='Bench').length,1)
   assert.equal(items.filter(a=>a.kind==='Crate').length,4)
   const seen=diversity[h.slot],bundles=items.filter(a=>a.bundle),heaps=items.filter(a=>a.radius)
   seen.add(entry<0?'left':'right')
   seen.add('bundles'+bundles.length)
   seen.add('heaps'+heaps.length)
   for(const [j,a] of items.entries()){
     assert.ok(Math.abs(a.x)+a.w/2<half-.5&&Math.abs(a.z)+a.d/2<edge-.5)
     assert.ok(gap(a,lane)>0&&fixed.every(b=>gap(a,b)>0))
     for(const b of items.slice(0,j)){
       assert.ok(gap(a,b)>.2)
       if(a.bundle&&b.bundle||a.radius&&b.radius)assert.ok(gap(a,b)>.59)
     }
     if(a.bundle)seen.add(a.turn?'across':'along')
   }
   for(const a of bundles)for(const b of heaps)seen.add((a.x-entry)*(b.x-entry)>0?'same':'opposite')
 }
}
for(const seen of diversity){
 for(const k of ['left','right','bundles1','bundles2','bundles3','heaps1','heaps2','across','along','same','opposite'])
   assert.ok(seen.has(k),'missing layout variation '+k)
}
batch(db,type,21)
const kinds=new Set()
for(const record of state(db,type).houses){
 const p=record.plan,{frame,pit,containers}=p.site
 const model=build(p,record.seed),view=silhouette(record,model)
 const {asset}=houseGroups({generatorVersion:'gable/1.1.0',groups:[{name:type.name,slug:type.slug,items:[{record,planView:view}]}]})[0].items[0]
 const doc=blank(),o=instance(asset,[5,7])
 o.rotation=21
 doc.objects.push(o);doc.assets[o.assetKey]=asset
 doc.land=[{id:'lot',points:[[-40,-40],[40,-40],[40,40],[-40,40]]}]
 assert.deepEqual(worldShape(asset,o,false),worldShape(asset,o,true))
 assert.deepEqual(parse(JSON.stringify(serialize(doc,derive(doc)))).assets[o.assetKey].record.plan,p)
 assert.equal(view.layers.excavation.length,Number(!!pit))
 const stocks=view.layers.stock.map(([ring])=>ring)
 const {entry,items}=p.site.yard
 assert.equal(view.anchors.pathEdge[0],entry)
 assert.equal(view.anchors.frontDoor[0],entry+p.site.side*2.83)
 const [left,right]=model.fence.runs.slice(-2)
 assert.ok(Math.abs(left[2]-entry+2.42)<1e-6&&Math.abs(right[0]-entry-2.42)<1e-6)
 assert.equal(stocks.length,items.length)
 for(const a of items){
   assert.ok(stocks.some(ring=>Math.abs(ring[0][0]-a.x+a.w/2)<.001&&Math.abs(ring[0][1]-a.z+a.d/2)<.001))
 }
 assert.ok(model.triangles<100000&&model.draws<85)
 model.root.traverse(m=>{
  if(!m.isMesh)return
  for(const part of m.userData.parts)kinds.add(part)
  for(const attr of Object.values(m.geometry.attributes))assert.ok(attr.array.every(Number.isFinite))
 })
 const size=new T.Box3().setFromObject(model.root)
 for(const [axis,span] of [['x',p.plot[0]],['z',p.plot[1]]])
   assert.ok(Math.max(-size.min[axis],size.max[axis])<span/2+.001)
 const surface=mod.exports.walkingSurface({root:model.root,moving:new Set(model.moving)})
 function cross(x,z,y,steps,dir,target){
   const feet=new T.Vector3(x,y,z)
   for(let i=0;i<=steps;i++){
     feet.z=z+.05*i*dir
     assert.ok(surface.move(feet),record.id+' blocked at '+feet.toArray())
   }
   assert.ok(Math.abs(feet.y-target)<.015)
 }
 cross(entry,p.plot[1]/2-.05,0,124,-1,0)
 if(frame){
   const f=frame
   for(let n=0;n<f.floors;n++){
     const y=.145+n*f.rise,X=f.x+f.w/2-1.42
     cross(X,f.z+2.75,y,110,-1,y+f.rise)
     cross(X,f.z-2.75,y+f.rise,110,1,y)
   }
 }
 if(pit){
   cross(pit.x,pit.z+pit.d/2+.18,0,76,-1,-pit.drop)
   cross(pit.x,pit.z+pit.d/2-3.62,-pit.drop,76,1,0)
 }
 const leaves=model.doors.filter(m=>m.userData.cargo)
 assert.equal(leaves.length,containers.length*2)
 for(const leaf of leaves){
   const q=leaf.quaternion.clone(),state=leaf.userData
   state.open=true;moveLeaf(leaf,.29)
   assert.ok(q.angleTo(leaf.quaternion)>.4&&q.angleTo(leaf.quaternion)<1.2)
   moveLeaf(leaf,1)
   assert.ok(q.angleTo(leaf.quaternion)>Math.PI/2)
 }
 model.root.updateMatrixWorld(true);surface.invalidate()
 const c=containers[0]
 cross(c.x,c.z+c.length/2+.76,0,36,-1,.147)
 for(const leaf of leaves){
   leaf.userData.open=false;moveLeaf(leaf,1)
   assert.ok(leaf.quaternion.angleTo(leaf.userData.closed)<.001)
 }
}
for(const part of ['Temporary tread','Forged pick','Spade blade','Saw tooth','Moulded door','Steel pipe','Sawn timber',
 'Deformed iron bar','Lock rod','Fluted side wall','Gravel heap','Sand heap','Crate slat']){
 assert.ok(kinds.has(part),part)
}
state(db,type).rules.noFence=true
batch(db,type,42)
assert.ok(state(db,type).houses.every(h=>h.plan.fenceStyle==='none'))
console.log('Construction entrance and delivery variation, clearances, walk routes, doors and map round trips passed')
