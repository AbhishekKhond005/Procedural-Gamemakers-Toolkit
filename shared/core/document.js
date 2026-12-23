// @ts-check
// Pure map document helpers: blank document, v1 serialization and parsing.
// Tool-specific geometry and asset validators are injected by the owning editor.
import {unitMetadata} from '../units.js'
import {surface} from './geometry.js'

/** @typedef {import('./contracts.js').MapDocument} MapDocument */
/** @typedef {import('./contracts.js').PortableMap} PortableMap */

export const blank=()=>({land:[],roads:[],objects:[],assets:{},wholePlots:false})

/** Portable v1 metadata block. Keeps the historical key order and values. */
export function portableMetadata(){
 return {...unitMetadata,axes:['x','z'],up:'+Y',front:'+Z',ground:0,
  rotation:'degrees about +Y',curve:'hermite-v1'}
}

/** Build v1 portable JSON from an editable document and derived geometry.
 * @param {MapDocument} doc @param {any} geo
 * @param {{metadata?:Record<string,any>,footpathWidth?:number,footpathHeight?:number}} [options] */
export function serialize(doc,geo,options={}){
 const footpathWidth=options.footpathWidth??2.5,footpathHeight=options.footpathHeight??.1
 const assets=Object.fromEntries(doc.objects.map(o=>[o.assetKey,doc.assets[o.assetKey]]))
 return {format:'map-maker',version:1,metadata:options.metadata??portableMetadata(),
  landmass:doc.land,roads:doc.roads,
  plots:geo.plots.map((polygon,i)=>({id:'plot-'+(i+1),polygon,area:surface([polygon])})),
  footpaths:{width:footpathWidth,height:footpathHeight,polygons:geo.footpaths},
  medians:{height:footpathHeight,polygons:geo.medians},
  pavement:geo.pavement,objects:doc.objects,assets,wholePlots:doc.wholePlots}
}

/** @param {unknown} v */
export const point=v=>Array.isArray(v)&&v.length===2&&v.every(k=>Number.isFinite(k)&&Math.abs(k)<1e8)
/** @param {unknown} m */
export const polygons=m=>Array.isArray(m)&&m.every(p=>Array.isArray(p)&&p.length&&p.every(r=>Array.isArray(r)&&r.length>=3&&r.every(point)))

/** @typedef {Object} DocumentDependencies
 * @property {(points:number[][])=>boolean} validLand
 * @property {{valid:(points:number[][])=>boolean}} roadTool
 * @property {Array<{id:string,width:number}>} roadTypes
 * @property {(asset:any)=>{shape:(asset:any,lots:boolean)=>any[]}} category
 * @property {(asset:any)=>boolean} validTree
 * @property {(asset:any)=>boolean} validProp
 * @property {{has:(id:string)=>boolean}} propTypes
 * @property {(doc:any)=>any} derive
 * @property {(doc:any,o:any)=>any} placed
 * @property {(item:any,plots:any[],items:any[],medians:any[],geo:any)=>string} problem
 * @property {(items:any[])=>void} [indexPlacements]
 * @property {number} footpathWidth
 * @property {number} footpathHeight
 * @property {(asset:any)=>any} [validateCategory] Extra category contract hook.
 */

/** Bind pure v1 document helpers to one editor's geometry and asset validators.
 * @param {DocumentDependencies} deps */
export function createDocument(deps){
 const {validLand,roadTool,roadTypes,category,validTree,validProp,propTypes,derive,placed,problem,
  footpathWidth,footpathHeight}=deps
 function validateParts(doc,nested){
  const {land,roads,objects,assets}=doc
  const ids=new Set()
  function check(id){
   if(!id||typeof id!=='string'||ids.has(id))throw Error('Missing or duplicate ID')
   ids.add(id)
  }
  for(const l of land){
   check(l.id)
   if(!Array.isArray(l.points)||!l.points.every(point)||!validLand(l.points))throw Error('Invalid land outline')
  }
  for(const r of roads){
   check(r.id)
   if(!Array.isArray(r.points)||!r.points.every(point)||!roadTool.valid(r.points)||
      !roadTypes.some(t=>t.id===r.type)||!Number.isFinite(r.width)||r.width<=0||r.width>200)
    throw Error('Invalid or unknown road')
  }
  for(const o of objects){
   check(o.instanceId)
   const a=assets[o.assetKey],s=a?.silhouette
   if(!a||a.assetId!==o.assetId||a.seed!==o.seed||a.generatorVersion!==o.generatorVersion||a.category!==o.category||
      !point(o.position)||!Number.isFinite(o.rotation)||!s||!Number.isFinite(s.width)||!Number.isFinite(s.depth)||
      !s.layers||!Object.values(s.layers).every(polygons))throw Error('Invalid placement or missing asset')
   if(o.elevation!==undefined&&!Number.isFinite(o.elevation))throw Error('Invalid elevation')
   if(deps.validateCategory)deps.validateCategory(a)
   if(a.category==='unit'){
    if(nested)throw Error('Nested units are unsupported')
    validateUnit(a)
   }
   const def=category(a)
   if(a.category==='tree'&&!validTree(a))throw Error('Invalid Grove tree')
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
 function validateUnit(a){
  const doc=a?.record?.doc
  if(a?.category!=='unit'||a.generatorVersion!=='workbench/1'||!doc?.land?.length||
     !Array.isArray(doc.objects)||!Array.isArray(doc.roads)||!doc.assets||
     !a.silhouette?.layers?.plot?.every(p=>polygons([p]))||!a.silhouette.layers.plot.length||
     ![a.silhouette.width,a.silhouette.depth].every(n=>Number.isFinite(n)&&n>0))throw Error('Invalid workbench unit')
  validateParts(doc,true)
  return a
 }
 function parse(json){
  const data=JSON.parse(json)
  if(data?.format!=='map-maker'||data.version!==1||data.metadata?.units!=='m'||
     data.metadata.axes?.join()!=='x,z'||data.metadata.up!=='+Y')
   throw Error('Expected a Map Maker v1 file in meters')
  const {landmass:land,roads,objects,assets,wholePlots}=data
  if(![land,roads,objects].every(Array.isArray)||!assets||typeof assets!=='object'||Array.isArray(assets))
   throw Error('Missing map data')
  const doc={land,roads,objects,assets,wholePlots:!!wholePlots}
  validateParts(doc,false)
  const geo=derive(doc),items=objects.map(o=>placed(doc,o))
  deps.indexPlacements?.(items)
  for(const item of items){
   const issue=problem(item,geo.plots,items,geo.medians,geo)
   if(issue)throw Error(issue)
  }
  return doc
 }
 return {
  blank,
  serialize:(doc,geo,options={})=>serialize(doc,geo,{...options,footpathWidth,footpathHeight}),
  parse,
  validateParts,
  validateUnit
 }
}
