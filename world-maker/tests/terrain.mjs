import {build} from '../../gable/node_modules/esbuild/lib/main.js'
import {resolve} from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {parse} from '../../map-maker/src/files.js'
import {createRequire} from 'node:module'
const clip=createRequire(import.meta.url)('../../map-maker/node_modules/polygon-clipping')
import {surface} from '../../map-maker/src/math.js'
import {Group} from '../../gable/node_modules/three/build/three.module.js'

const bundle=await build({entryPoints:['src/terrain.js'],bundle:true,write:false,format:'esm',
 nodePaths:[resolve('../gable/node_modules')]})
const {terrain}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,
 fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:[]})}
globalThis.document={createElement:()=>({getContext:()=>ctx})}

function area(mesh){
 const g=mesh.geometry,points=g.attributes.position
 let total=0
 for(let i=0;i<g.index.count;i+=3){
   const ring=[0,1,2].map(j=>g.index.getX(i+j)).map(j=>[points.getX(j),points.getZ(j)])
   total+=surface([[ring]])
 }
 return total
}
// A two-metre entrance crosses the full 2.5 m sidewalk.
const gate=new Group()
terrain({
 land:[{points:[[-10,-10],[10,-10],[10,10],[-10,10]]}],
 roads:[{type:'local',width:7,points:[[-20,0],[20,0]]}],
 objects:[{assetKey:'house',position:[0,-9.5],rotation:0}],
 assets:{house:{record:{plan:{}},silhouette:{depth:10,layers:{
   paths:[[[[-1,0],[1,0],[1,5],[-1,5],[-1,0]]]]
 }}}}
},gate)
assert.equal(area(gate.getObjectByName('Grass')),255)
assert.equal(area(gate.getObjectByName('Pavement')),145)
assert.equal(area(gate.getObjectByName('Footpaths')),95)

for(const file of ['maps/prototype1.json','maps/prototype2.json','maps/prototype3.json','examples/Garden District.json']){
 const raw=fs.readFileSync('../map-maker/'+file)
 const doc=parse(raw)
 const root=new Group()
 const geo=terrain(doc,root)
 const footpaths=root.getObjectByName('Footpaths')
 if(footpaths){
  const heights=footpaths.geometry.attributes.position
  const ys=Array.from({length:heights.count},(_,i)=>heights.getY(i))
  assert.ok(Math.abs(Math.max(...ys)-.106)<1e-6&&Math.min(...ys)<0)
 }
 for(const [name,polys] of [['Footpaths',geo.footpaths],['Medians',geo.medians],['Pavement',geo.pavement]]){
   if(!polys.length)continue
   const actual=area(root.getObjectByName(name)),expected=surface(polys)
   console.log(file,name,actual.toFixed(3),expected.toFixed(3))
   const mesh=root.getObjectByName(name),p=mesh.geometry.attributes.position,idx=mesh.geometry.index
   let outside=0
   for(let k=0;k<idx.count;k+=3){
    const ring=[0,1,2].map(j=>idx.getX(k+j)).map(j=>[p.getX(j),p.getZ(j)])
    if(surface([[ring]])<.00001)continue
    ring.push(ring[0])
    outside+=surface(clip.difference([[ring]],polys))
   }
   assert.ok(outside<.05,file+' '+name+' spills outside its source polygons by '+outside)
   assert.ok(Math.abs(actual-expected)<.05)
 }
 doc.objects=[]
 const empty=new Group()
 terrain(doc,empty)
 assert.ok(Math.abs(area(empty.getObjectByName('Grass'))-surface(geo.plots))<.05)
}
