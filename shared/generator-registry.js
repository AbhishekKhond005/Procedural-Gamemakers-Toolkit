// @ts-check
// Registers every installed generator with the shared contract registry.
// Import this module once before validateAsset, buildVisual or describeAsset.
import * as T from '../gable/node_modules/three/build/three.module.js'
import {assertJsonValue} from './core/contracts.js'
import {checkGeneratorVersion} from './core/versions.js'
import {registerGenerator,registeredGenerators} from './core/generators.js'
import {build as buildHouse} from '../gable/src/model.js'
import {valid as validTree} from '../grove/src/asset.js'
import {generate as generateTree} from '../grove/src/tree.js'
import {types as propTypes,valid as validProp,buildAsset,version as propVersion} from '../asset-maker/src/assets.js'
import {validateUnit} from '../map-maker/src/files.js'

const isFiniteNumber=value=>typeof value==='number'&&Number.isFinite(value)
const isObject=value=>!!value&&typeof value==='object'&&!Array.isArray(value)
const isPoint2=value=>Array.isArray(value)&&value.length===2&&value.every(isFiniteNumber)
const isPolygons2D=value=>Array.isArray(value)&&value.every(poly=>
 Array.isArray(poly)&&poly.length>0&&poly.every(ring=>
  Array.isArray(ring)&&ring.length>=3&&ring.every(isPoint2)))
const isPolygons3D=value=>Array.isArray(value)&&value.every(poly=>
 Array.isArray(poly)&&poly.length>0&&poly.every(ring=>
  Array.isArray(ring)&&ring.length>=3&&ring.every(pt=>Array.isArray(pt)&&pt.length===3&&pt.every(isFiniteNumber))))

function lift(polygons,y=0){
 return polygons.map(poly=>poly.map(ring=>ring.map(([x,z])=>[x,y,z])))
}
function polygonBounds(polygons,height){
 let minX=Infinity,minZ=Infinity,maxX=-Infinity,maxZ=-Infinity
 for(const poly of polygons)for(const ring of poly)for(const [x,z] of ring){
  minX=Math.min(minX,x);maxX=Math.max(maxX,x);minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z)
 }
 if(!Number.isFinite(minX))return {min:[-1,0,-1],max:[1,Math.max(0,height),1]}
 return {min:[minX,0,minZ],max:[maxX,Math.max(0,height),maxZ]}
}
function boundsOf(width,depth,height){
 return {min:[-width/2,0,-depth/2],max:[width/2,Math.max(0,height),depth/2]}
}
function surfaceFromPolygons(id,kind,polygons,height=0){
 if(!isPolygons2D(polygons)||!polygons.length)return null
 return {id,kind,height,polygons:lift(polygons,height)}
}
function assertHouse(asset){
 assertJsonValue(asset,'house')
 const {record,silhouette}=asset
 if(!isObject(record?.plan)||record.id!==asset.assetId||silhouette?.id!==asset.assetId||
    !isFiniteNumber(silhouette?.width)||silhouette.width<=0||
    !isFiniteNumber(silhouette?.depth)||silhouette.depth<=0||!isObject(silhouette.layers)||
    !['house','paths','driveway','footprint'].every(k=>isPolygons2D(silhouette.layers[k])))
  throw Error('Incomplete house data')
 return asset
}
function houseHeight(asset){
 const p=asset.record.plan
 if(isFiniteNumber(asset.silhouette.height)&&asset.silhouette.height>0)return asset.silhouette.height
 if(isFiniteNumber(p.height)&&p.height>0)return p.height
 const blocks=Array.isArray(p.blocks)?p.blocks:[]
 let top=0
 for(const b of blocks)if(isObject(b))top=Math.max(top,(b.base||0)+(b.h||0)+(b.pitch?2:0))
 return top||6
}
function faceSocket(hole,blocks){
 const b=blocks.find(item=>item?.name===hole.block)
 if(!b)return null
 const {x,z,w,d}=b
 if(![x,z,w,d].every(isFiniteNumber))return null
 const face=hole.face
 const u=isFiniteNumber(hole.u)?hole.u:0
 if(face==='front')return {position:[x+u,hole.y||0,z+d/2],yaw:0}
 if(face==='back')return {position:[x+u,hole.y||0,z-d/2],yaw:180}
 if(face==='left')return {position:[x-w/2,hole.y||0,z+u],yaw:270}
 if(face==='right')return {position:[x+w/2,hole.y||0,z+u],yaw:90}
 return null
}
function describeHouse(asset){
 const {record,silhouette}=asset
 const plan=record.plan
 const height=houseHeight(asset)
 const layers=silhouette.layers||{}
 const bounds=boundsOf(silhouette.width,silhouette.depth,height)
 const palette=Object.keys(plan.palette||{})
 const materials=[...new Set([...palette,'wood','glass','concrete'])]
 const colliders=[]
 const footprint=surfaceFromPolygons('house-footprint','solid',layers.footprint,0)
 if(footprint)colliders.push({id:'house-footprint',kind:'solid',bounds:polygonBounds(layers.footprint,height),
  polygons:footprint.polygons})
 const walkSurfaces=[]
 for(const [name,kind] of [['plot','ground'],['paths','path'],['driveway','driveway'],['footprint','floor']]){
  const surface=surfaceFromPolygons(name,kind,layers[name],0)
  if(surface)walkSurfaces.push(surface)
 }
 const anchors=[]
 for(const [name,value] of Object.entries(silhouette.anchors||{})){
  if(!isPoint2(value))continue
  anchors.push({id:name,kind:'marker',position:[value[0],0,value[1]],yaw:0})
 }
 const sockets=[],interactions=[]
 for(const [index,hole] of (Array.isArray(plan.holes)?plan.holes:[]).entries()){
  if(!['door','garage'].includes(hole?.kind))continue
  const at=faceSocket(hole,Array.isArray(plan.blocks)?plan.blocks:[])
  if(!at)continue
  const id='door-'+(index+1)
  sockets.push({id,kind:hole.kind==='garage'?'garage':'door',position:at.position,yaw:at.yaw,width:hole.w??null})
  interactions.push({id:'interact-'+id,kind:hole.kind==='garage'?'garage-door':'door',socket:id,enabled:true})
 }
 const tags=['house',plan.type,plan.roofForm,plan.title].filter(tag=>typeof tag==='string'&&tag)
 return {tags:[...new Set(tags)],bounds,materials,colliders,walkSurfaces,anchors,sockets,interactions}
}

function describeTree(asset){
 const {record,silhouette}=asset
 const height=record.height
 const bounds=boundsOf(silhouette.width,silhouette.depth,height)
 const colliders=[]
 const footprint=surfaceFromPolygons('crown','canopy',silhouette.layers?.footprint,0)
 if(footprint)colliders.push({id:'crown',kind:'canopy',bounds:polygonBounds(silhouette.layers.footprint,height),
  polygons:footprint.polygons})
 const tags=['tree',record.family,record.season].filter(tag=>typeof tag==='string'&&tag)
 return {tags:[...new Set(tags)],bounds,materials:['bark','leaves'],colliders,walkSurfaces:[],anchors:[],
  sockets:[],interactions:[]}
}

function describeProp(asset){
 const {record,silhouette}=asset
 const height=isFiniteNumber(silhouette.height)?silhouette.height:0
 const bounds=boundsOf(silhouette.width,silhouette.depth,height)
 const colliders=[]
 const footprint=surfaceFromPolygons('footprint','solid',silhouette.layers?.footprint,0)
 if(footprint)colliders.push({id:'footprint',kind:'solid',bounds:polygonBounds(silhouette.layers.footprint,height),
  polygons:footprint.polygons})
 const anchors=[],sockets=[],interactions=[]
 const rail=silhouette.rail
 if(Array.isArray(rail?.connectors)){
  rail.connectors.forEach((connector,index)=>{
   if(!isPoint2(connector?.point)||!isFiniteNumber(connector?.height)||!isFiniteNumber(connector?.yaw))return
   anchors.push({id:'connector-'+(index+1),kind:'rail-connector',
    position:[connector.point[0],connector.height,connector.point[1]],yaw:connector.yaw})
  })
 }
 if(rail?.berth&&isPoint2(rail.berth.point)&&isFiniteNumber(rail.berth.height))
  anchors.push({id:'berth',kind:'rail-berth',
   position:[rail.berth.point[0],rail.berth.height,rail.berth.point[1]],yaw:0})
 const tags=['prop',record.type,record.finish].filter(tag=>typeof tag==='string'&&tag)
 const materials=[...new Set(['finish','accent'])]
 return {tags:[...new Set(tags)],bounds,materials,colliders,walkSurfaces:[],anchors,sockets,interactions}
}

function describeUnit(asset){
 const {record,silhouette}=asset
 const doc=record.doc
 const height=isFiniteNumber(silhouette.height)?silhouette.height:0
 const bounds=boundsOf(silhouette.width,silhouette.depth,height)
 const colliders=[]
 const plot=surfaceFromPolygons('plot','solid',silhouette.layers?.plot,0)
 if(plot)colliders.push({id:'plot',kind:'solid',bounds:polygonBounds(silhouette.layers.plot,height),polygons:plot.polygons})
 const walkSurfaces=[]
 for(const land of Array.isArray(doc.land)?doc.land:[]){
  if(!isPolygons2D([[land.points]]))continue
  const ring=land.points.concat([land.points[0]])
  if(!isPolygons2D([[ring]]))continue
  walkSurfaces.push({id:'land-'+land.id,kind:'ground',height:0,polygons:lift([[ring]],0)})
 }
 const materials=new Set(['ground'])
 for(const part of Object.values(doc.assets||{})){
  const described=describePart(part)
  for(const id of described.materials||[])materials.add(id)
 }
 return {tags:['unit'],bounds,materials:[...materials],colliders,walkSurfaces,anchors:[],sockets:[],interactions:[]}
}

function describePart(asset){
 if(asset.category==='house')return describeHouse(asset)
 if(asset.category==='tree')return describeTree(asset)
 if(asset.category==='prop')return describeProp(asset)
 if(asset.category==='unit')return describeUnit(asset)
 throw Error('Unknown generator category: '+asset?.category)
}

function unitVisual(asset){
 validateUnit(asset)
 const group=new T.Group()
 for(const o of asset.record.doc.objects){
  const child=asset.record.doc.assets[o.assetKey]
  const visual=buildVisual(child)
  visual.position.set(o.position[0],o.elevation??0,o.position[1])
  visual.rotation.y=o.rotation*Math.PI/180
  group.add(visual)
 }
 return group
}

/** Validate one asset using the installed generator contract. @param {any} asset */
export function validateContractAsset(asset){
 checkGeneratorVersion(asset)
 if(asset?.category==='house')return assertHouse(asset)
 if(asset?.category==='tree'){
  if(!validTree(asset))throw Error('Invalid Grove tree')
  return asset
 }
 if(asset?.category==='prop'){
  if(!validProp(asset)){
   if(asset?.record?.type&&!propTypes.has(asset.record.type))
    throw Error('This build does not support '+asset.assetId+'. Reload the latest version of the app and reopen the map.')
   throw Error('Invalid Asset Maker asset '+asset.assetId+' ('+asset.generatorVersion+')')
  }
  return asset
 }
 if(asset?.category==='unit')return validateUnit(asset)
 throw Error('Unknown generator category: '+asset?.category)
}

registerGenerator({
 id:'gable',category:'house',version:'gable/1.1.0',supportedVersions:['gable/1.0.0','gable/1.1.0'],
 validate:validateContractAsset,
 buildVisual(asset){assertHouse(asset);return buildHouse(asset.record.plan,asset.record.seed??asset.seed).root},
 describe:describeHouse
})
registerGenerator({
 id:'grove',category:'tree',version:1,supportedVersions:[1],
 validate:validateContractAsset,
 buildVisual(asset){if(!validTree(asset))throw Error('Invalid Grove tree');return generateTree(asset.record)},
 describe:describeTree
})
registerGenerator({
 id:'asset-maker',category:'prop',version:propVersion,supportedVersions:[propVersion],
 validate:validateContractAsset,
 buildVisual(asset){if(!validProp(asset))throw Error('Invalid Asset Maker record');return buildAsset(asset).root},
 describe:describeProp
})
registerGenerator({
 id:'workbench',category:'unit',version:'workbench/1',supportedVersions:['workbench/1'],
 validate:validateContractAsset,
 buildVisual:unitVisual,
 describe:describeUnit
})

/** Ensure the registry has been populated before use. */
export function registerGenerators(){return registeredGenerators()}
