import {metres,squareMetres,sceneUnits,dimensions,unitMetadata,unitsPerMetre} from '../../shared/units.js'
import {derive,roadTool,footpathWidth,footpathHeight} from './tools/road.js'
import {validLand} from './tools/land.js'
import {placed,problem} from './tools/place.js'
import {category} from './categories.js'
import {valid} from '../../grove/src/asset.js'
import {types as propTypes,valid as validProp} from '../../asset-maker/src/assets.js'
import {roadTypes} from './roads.js'
import {surface} from './math.js'

export const blank=()=>({land:[],roads:[],objects:[],assets:{},wholePlots:false})
export function serialize(doc,geo){
 const assets=Object.fromEntries(doc.objects.map(o=>[o.assetKey,doc.assets[o.assetKey]]))
 return {format:'map-maker',version:1,metadata:{...unitMetadata,axes:['x','z'],up:'+Y',front:'+Z',
   ground:0,rotation:'degrees about +Y',curve:'hermite-v1'},landmass:doc.land,roads:doc.roads,
   plots:geo.plots.map((polygon,i)=>({id:'plot-'+(i+1),polygon,area:surface([polygon])})),
   footpaths:{width:footpathWidth,height:footpathHeight,polygons:geo.footpaths},
   medians:{height:footpathHeight,polygons:geo.medians},
   pavement:geo.pavement,objects:doc.objects,assets,wholePlots:doc.wholePlots}
}
const point=v=>Array.isArray(v)&&v.length===2&&v.every(k=>Number.isFinite(k)&&Math.abs(k)<1e8)
const polygons=m=>Array.isArray(m)&&m.every(p=>Array.isArray(p)&&p.length&&p.every(r=>Array.isArray(r)&&r.length>=3&&r.every(point)))
export function parse(json){
 const data=JSON.parse(json)
 if(data?.format!=='map-maker'||data.version!==1||data.metadata?.units!=='m'||data.metadata.axes?.join()!=='x,z'||data.metadata.up!=='+Y')throw Error('Expected a Map Maker v1 file in meters')
 const {landmass:land,roads,objects,assets,wholePlots}=data
 if(![land,roads,objects].every(Array.isArray)||!assets||typeof assets!=='object')throw Error('Missing map data')
 const doc={land,roads,objects,assets,wholePlots:!!wholePlots}
 validateParts(doc,false)
 const geo=derive(doc),items=objects.map(o=>placed(doc,o))
 for(const item of items){
   const issue=problem(item,geo.plots,items,geo.medians,geo)
   if(issue)throw Error(issue)
 }
 return doc
}
function validateParts(doc,nested){
 const {land,roads,objects,assets}=doc
 const ids=new Set()
 function check(id){
   if(!id||typeof id!=='string'||ids.has(id))throw Error('Missing or duplicate ID')
   ids.add(id)
 }
 for(const l of land){
   check(l.id)
   if(!l.points.every(point)||!validLand(l.points))throw Error('Invalid land outline')
 }
 for(const r of roads){
   check(r.id)
   if(!r.points.every(point)||!roadTool.valid(r.points)||!roadTypes.some(t=>t.id===r.type)||
      !Number.isFinite(r.width)||r.width<=0||r.width>200)throw Error('Invalid or unknown road')
 }
 for(const o of objects){
   check(o.instanceId)
   const a=assets[o.assetKey],s=a?.silhouette
   if(!a||a.assetId!==o.assetId||a.seed!==o.seed||a.generatorVersion!==o.generatorVersion||a.category!==o.category||
      !point(o.position)||!Number.isFinite(o.rotation)||!s||!Number.isFinite(s.width)||!Number.isFinite(s.depth)||
      !Object.values(s.layers).every(polygons))throw Error('Invalid placement or missing asset')
   if(o.elevation!==undefined&&!Number.isFinite(o.elevation))throw Error('Invalid elevation')
   if(a.category==='unit'){
     if(nested)throw Error('Nested units are unsupported')
     validateUnit(a)
   }
   const def=category(a)
   if(a.category==='tree'&&!valid(a))throw Error('Invalid Grove tree')
   if(a.category==='prop'&&!validProp(a)){
     if(a.record?.type&&!propTypes.has(a.record.type))
       throw Error('This build does not support '+a.assetId+'. Reload the latest version of the app and reopen the map.')
     throw Error('Invalid Asset Maker asset '+a.assetId+' ('+a.generatorVersion+')')
   }
   if(!def.shape(a,doc.wholePlots)?.length||!s.layers.plot?.length)throw Error('Missing collision geometry')
   if(a.category==='house'&&(!a.record?.plan||a.record.id!==o.assetId||s.id!==o.assetId||
     !['house','paths','driveway','footprint'].every(k=>polygons(s.layers[k]))))throw Error('Incomplete house data')
 }
}
// Parts may share a footprint at different heights, including wall fixtures.
export function validateUnit(a){
 const doc=a?.record?.doc
 if(a?.category!=='unit'||a.generatorVersion!=='workbench/1'||!doc?.land?.length||
    !Array.isArray(doc.objects)||!Array.isArray(doc.roads)||!doc.assets||
    !a.silhouette?.layers?.plot?.every(p=>polygons([p]))||!a.silhouette.layers.plot.length||
    ![a.silhouette.width,a.silhouette.depth].every(n=>Number.isFinite(n)&&n>0))throw Error('Invalid workbench unit')
 validateParts(doc,true)
 return a
}
export function download(data){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
 link.download='map-'+new Date().toISOString().slice(0,10)+'.json'
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
