// @ts-check
// Shared document and asset contracts. Pure JSON checks only; no DOM or tool imports.
import {fnv1a} from './random.js'

export const PROJECT_SCHEMA=1
export const MAP_FORMAT='map-maker'
export const MAP_VERSION=1
export const EDITOR_VERSION=1

/**
 * @typedef {Object} Transform Map placement pose. XZ is in scene units; rotation is yaw in degrees around +Y.
 * @property {[number, number]} position
 * @property {number} rotation
 * @property {number} [elevation] Height above ground in scene units.
 */

/**
 * @typedef {Object} Placement A placed asset in the map document.
 * @property {string} instanceId Stable placement ID.
 * @property {string} category
 * @property {string} assetId
 * @property {string} assetKey Pinned asset snapshot key.
 * @property {[number, number]} position
 * @property {number} rotation Yaw in degrees around +Y.
 * @property {number} [elevation]
 * @property {number} seed
 * @property {string|number} generatorVersion
 */

/**
 * @typedef {Object} AssetSilhouette
 * @property {string} [id]
 * @property {number} width
 * @property {number} depth
 * @property {number} [height]
 * @property {Record<string, any>} layers
 * @property {Record<string, any>} [anchors]
 * @property {Record<string, any>} [rail]
 */

/**
 * @typedef {Object} AssetRecord
 * @property {string} category
 * @property {string} assetId
 * @property {number} seed
 * @property {string|number} generatorVersion
 * @property {Record<string, any>} record
 * @property {AssetSilhouette} silhouette
 */

/**
 * @typedef {Object} MapFeature
 * @property {string} id
 * @property {[number, number][]} points
 */

/**
 * @typedef {Object} MapDocument Editable map document. Geometry is XZ in scene units.
 * @property {MapFeature[]} land
 * @property {MapFeature[]} roads
 * @property {Placement[]} objects
 * @property {Record<string, AssetRecord>} assets
 * @property {boolean} wholePlots
 */

/**
 * @typedef {Object} PortableMap v1 portable JSON produced by serialize().
 * @property {'map-maker'} format
 * @property {1} version
 * @property {Record<string, any>} metadata
 * @property {MapFeature[]} landmass
 * @property {MapFeature[]} roads
 * @property {any[]} plots
 * @property {{width:number,height:number,polygons:any[]}} footpaths
 * @property {{height:number,polygons:any[]}} medians
 * @property {any[]} pavement
 * @property {Placement[]} objects
 * @property {Record<string, AssetRecord>} assets
 * @property {boolean} wholePlots
 */

/**
 * @typedef {Object} EditorState Editor-only metadata stored on a project revision.
 * `items` is keyed by placement instanceId or feature id. Runtime state never belongs here.
 * @property {1} version
 * @property {string} tool
 * @property {{key:string,id:string,ids?:string[]}|null} selection Primary target and optional ordered placement group.
 * @property {{isolated?:string[],bookmarks?:Array<{name:string,position:number[],target:number[]}>}} [view] Camera vectors in XYZ scene units.
 * @property {Record<string, Record<string, any>>} items
 */

/**
 * @typedef {Object} PinnedRecord A catalogue record pinned to its stored revision.
 * @property {string} collection
 * @property {string} id
 * @property {string} revision
 * @property {string|number|null} [generatorVersion]
 * @property {Record<string, any>} record
 */

/**
 * @typedef {Object} PinnedDependencies
 * @property {Record<string, string|number>} generators
 * @property {PinnedRecord[]} records
 * @property {Record<string, any>|null} [manifest]
 */

/**
 * @typedef {Object} ProjectExport Self-contained project export with pinned records.
 * @property {1} schema
 * @property {PortableMap} map
 * @property {EditorState} editor
 * @property {PinnedDependencies} dependencies
 */

/**
 * @typedef {Object} ProjectRevision Stored project revision. Editor data is separate from the map.
 * @property {string} id
 * @property {string|null} parent
 * @property {string} created
 * @property {PortableMap|null} world
 * @property {Record<string, Record<string, string>>} catalogue
 * @property {EditorState} editor
 * @property {string|null} [restoredFrom]
 */

const isObject=value=>!!value&&typeof value==='object'&&!Array.isArray(value)
const isFiniteNumber=value=>typeof value==='number'&&Number.isFinite(value)
const isPoint2=value=>Array.isArray(value)&&value.length===2&&value.every(isFiniteNumber)
const isPoint3=value=>Array.isArray(value)&&value.length===3&&value.every(isFiniteNumber)

/** Reject non-JSON data, especially NaN and Infinity, before it can reach storage.
 * @param {unknown} value @param {string} [label] @returns {unknown} */
export function assertJsonValue(value,label='value'){
 const seen=new Set()
 function walk(v,path){
  if(v===null||typeof v==='string'||typeof v==='boolean')return
  if(typeof v==='number'){
   if(!Number.isFinite(v))throw Error('Invalid number in '+path)
   return
  }
  if(v===undefined)return
  if(typeof v!=='object')throw Error('Invalid '+typeof v+' in '+path)
  if(seen.has(v))throw Error('Circular data in '+path)
  seen.add(v)
  if(Array.isArray(v)){
   v.forEach((item,i)=>walk(item,path+'['+i+']'))
  }else{
   const proto=Object.getPrototypeOf(v)
   if(proto!==Object.prototype&&proto!==null)throw Error('Expected plain data in '+path)
   for(const [key,item] of Object.entries(v)){
    if(key==='__proto__'||key==='constructor'||key==='prototype')throw Error('Invalid key in '+path)
    walk(item,path+'.'+key)
   }
  }
  seen.delete(v)
 }
 walk(value,label)
 return value
}

/** Validate a placement pose. @param {Transform} transform @param {string} [label] */
export function validateTransform(transform,label='transform'){
 if(!isObject(transform)||!isPoint2(transform.position)||!isFiniteNumber(transform.rotation)||
    transform.elevation!==undefined&&!isFiniteNumber(transform.elevation))throw Error('Invalid '+label)
 assertJsonValue(transform,label)
 return transform
}

/** @param {AssetRecord} asset @param {string} [label] */
export function validateAssetRecord(asset,label='asset'){
 if(!isObject(asset)||typeof asset.category!=='string'||!asset.category||typeof asset.assetId!=='string'||!asset.assetId||
    !isFiniteNumber(asset.seed)||asset.generatorVersion===undefined||!isObject(asset.record)||
    !isObject(asset.silhouette)||!isFiniteNumber(asset.silhouette.width)||!isFiniteNumber(asset.silhouette.depth)||
    !isObject(asset.silhouette.layers))throw Error('Invalid '+label)
 assertJsonValue(asset,label)
 return asset
}

/** @param {Placement} placement @param {Record<string, AssetRecord>} assets @param {string} [label] */
export function validatePlacement(placement,assets,label='placement'){
 if(!isObject(placement)||typeof placement.instanceId!=='string'||!placement.instanceId||
    typeof placement.category!=='string'||typeof placement.assetId!=='string'||typeof placement.assetKey!=='string')throw Error('Invalid '+label)
 const asset=assets[placement.assetKey]
 if(!asset||asset.assetId!==placement.assetId||asset.seed!==placement.seed||
    asset.generatorVersion!==placement.generatorVersion||asset.category!==placement.category)
  throw Error('Invalid placement or missing asset')
 validateTransform(placement,label)
 assertJsonValue(placement,label)
 return placement
}

/** Structural check of the editable map document. Tool-specific silhouette checks stay in document.js.
 * @param {MapDocument} doc @returns {MapDocument} */
export function validateMapDocument(doc){
 if(!isObject(doc)||!Array.isArray(doc.land)||!Array.isArray(doc.roads)||!Array.isArray(doc.objects)||
    !isObject(doc.assets))throw Error('Missing map data')
 assertJsonValue(doc,'map')
 const ids=new Set()
 const check=id=>{
  if(typeof id!=='string'||!id||ids.has(id))throw Error('Missing or duplicate ID')
  ids.add(id)
 }
 for(const feature of doc.land){
  check(feature?.id)
  if(!Array.isArray(feature.points)||!feature.points.every(isPoint2))throw Error('Invalid land outline')
 }
 for(const feature of doc.roads){
  check(feature?.id)
  if(!Array.isArray(feature.points)||!feature.points.every(isPoint2)||!isFiniteNumber(feature.width)||feature.width<=0)
   throw Error('Invalid road')
 }
 for(const placement of doc.objects){
  check(placement?.instanceId)
  validatePlacement(placement,doc.assets)
 }
 return doc
}

/** Validate and normalize editor-only metadata on a copy. Legacy {tool,selected} is migrated.
 * @param {unknown} editor @returns {EditorState} */
export function validateEditor(editor){
 if(editor===undefined||editor===null)return {version:EDITOR_VERSION,tool:'select',selection:null,items:{}}
 if(!isObject(editor))throw Error('Invalid editor metadata')
 const raw=/** @type {Record<string, any>} */ (editor)
 if(raw.version!==undefined&&raw.version!==EDITOR_VERSION){
  if(typeof raw.version==='number'&&raw.version>EDITOR_VERSION)throw Error('Unsupported editor schema version '+raw.version)
  throw Error('Invalid editor schema version')
 }
 assertJsonValue(raw,'editor')
 const tool=raw.tool===undefined?'select':raw.tool
 if(typeof tool!=='string'||!tool)throw Error('Invalid editor tool')
 let selection=raw.selection===undefined?null:raw.selection
 if(selection===null&&raw.selected!==undefined){
  if(raw.selected===null)selection=null
  else if(isObject(raw.selected)){
   const {key,id}=/** @type {Record<string, any>} */ (raw.selected)
   if(typeof key==='string'&&typeof id==='string')selection={key,id}
   else throw Error('Invalid editor selection')
  }else throw Error('Invalid editor selection')
 }
 if(selection!==null&&(!isObject(selection)||typeof selection.key!=='string'||!selection.key||
    typeof selection.id!=='string'||!selection.id))throw Error('Invalid editor selection')
 if(selection?.ids!==undefined&&(!Array.isArray(selection.ids)||selection.key!=='objects'||
    selection.ids[0]!==selection.id||new Set(selection.ids).size!==selection.ids.length||
    !selection.ids.every(id=>typeof id==='string'&&id)))throw Error('Invalid editor selection')
 const view=raw.view
 if(view!==undefined&&(!isObject(view)||view.isolated!==undefined&&!Array.isArray(view.isolated)||
    view.bookmarks!==undefined&&(!Array.isArray(view.bookmarks)||view.bookmarks.some(b=>
     typeof b?.name!=='string'||![b.position,b.target].every(v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite))))))
   throw Error('Invalid editor view')
 const items=raw.items===undefined?{}:raw.items
 if(!isObject(items))throw Error('Invalid editor items')
 const normalizedItems={}
 for(const [id,value] of Object.entries(items)){
  if(!id||typeof id!=='string'||!isObject(value))throw Error('Invalid editor item '+id)
  normalizedItems[id]=structuredClone(value)
 }
 const {selected:_legacy,version:_version,selection:_selection,items:_items,...extra}=raw
 return {...structuredClone(extra),version:EDITOR_VERSION,tool,selection:selection===null?null:{...selection},items:normalizedItems}
}

/** Build editor metadata with entries keyed by placement instanceId or feature id.
 * @param {{tool?:string,selection?:{key:string,id:string}|null,items?:Record<string,Record<string,any>>}} [input]
 * @returns {EditorState} */
export function createEditorState(input={}){
 return validateEditor({...input,version:EDITOR_VERSION})
}

/** All IDs an editor entry may reference: placement instance IDs and feature IDs.
 * @param {MapDocument|PortableMap} doc */
export function documentIds(doc){
 const raw=/** @type {any} */ (doc)
 const land=Array.isArray(raw.land)?raw.land:raw.landmass
 const ids={land:new Set((land||[]).map(f=>f.id)),roads:new Set((raw.roads||[]).map(f=>f.id)),
  objects:new Set((raw.objects||[]).map(o=>o.instanceId)),features:new Set()}
 for(const id of [...ids.land,...ids.roads])ids.features.add(id)
 return ids
}

/** Reject editor selection or item metadata pointing at a missing placement or feature.
 * @param {unknown} editor @param {MapDocument|PortableMap} doc */
export function validateEditorReferences(editor,doc){
 const state=validateEditor(editor),ids=documentIds(doc)
 for(const id of [...state.selection?.ids||[],...state.view?.isolated||[]])
   if(!ids.objects.has(id))throw Error('Broken editor reference: objects/'+id)
 const keys={land:'land',landmass:'land',roads:'roads',objects:'objects'}
 if(state.selection){
  const bucket=keys[/** @type {keyof typeof keys} */ (state.selection.key)]
  if(!bucket||!ids[bucket].has(state.selection.id))
   throw Error('Broken editor reference: '+state.selection.key+'/'+state.selection.id)
 }
 for(const id of Object.keys(state.items))
  if(!ids.features.has(id)&&!ids.objects.has(id))
   throw Error('Broken editor reference: '+id)
 return state
}

/** Validate editor metadata keys and any parentId/group references after an ID remap.
 * @param {unknown} editor @param {Iterable<string>} validIds */
export function validateEditorItemReferences(editor,validIds){
 const state=validateEditor(editor),ids=new Set(validIds)
 for(const [id,item] of Object.entries(state.items)){
  if(!ids.has(id))throw Error('Broken editor reference: '+id)
  for(const key of ['parentId','group'])
   if(typeof item[key]==='string'&&!ids.has(item[key]))
    throw Error('Broken editor reference: '+item[key])
 }
 return state
}

/** Flat list of all placement and feature IDs in a map. @param {MapDocument|PortableMap} doc */
export function allDocumentIds(doc){
 const ids=documentIds(doc)
 return [...ids.features,...ids.objects]
}

/** Remove metadata for a deleted placement or feature and clear references to it.
 * @param {EditorState} editor @param {string} id @returns {EditorState} */
export function deleteEditorEntry(editor,id){
 const next=validateEditor(editor)
 delete next.items[id]
 for(const item of Object.values(next.items)){
  if(item.parentId===id)delete item.parentId
  if(item.group===id)delete item.group
 }
 if(next.selection?.id===id)next.selection=null
 if(next.selection?.ids)next.selection.ids=next.selection.ids.filter(v=>v!==id)
 if(next.view?.isolated)next.view.isolated=next.view.isolated.filter(v=>v!==id)
 return next
}

/** Drop metadata entries whose placement or feature no longer exists.
 * @param {EditorState} editor @param {MapDocument|PortableMap} doc @returns {EditorState} */
export function pruneEditor(editor,doc){
 const next=validateEditor(editor),valid=new Set(allDocumentIds(doc))
 for(const id of Object.keys(next.items))if(!valid.has(id))delete next.items[id]
 for(const item of Object.values(next.items)){
  if(typeof item.parentId==='string'&&!valid.has(item.parentId))delete item.parentId
  if(typeof item.group==='string'&&!valid.has(item.group))delete item.group
 }
 if(next.selection){
  const ids=documentIds(doc),bucket=ids[next.selection.key]
  if(!bucket?.has(next.selection.id))next.selection=null
  else if(next.selection.ids)next.selection.ids=next.selection.ids.filter(id=>ids.objects.has(id))
 }
 if(next.view?.isolated)next.view.isolated=next.view.isolated.filter(id=>valid.has(id))
 return next
}

/** Copy metadata from one placement/feature ID to a fresh duplicate ID.
 * @param {EditorState} editor @param {string} from @param {string} to @returns {EditorState} */
export function copyEditorEntry(editor,from,to){
 const next=validateEditor(editor)
 if(typeof from!=='string'||!from||typeof to!=='string'||!to||from===to)throw Error('Invalid metadata remap')
 if(next.items[from]!==undefined)next.items[to]=structuredClone(next.items[from])
 return next
}

/** Rename metadata keys and exact ID references after a remap.
 * @param {EditorState} editor @param {Record<string,string>} mapping @returns {EditorState} */
export function remapEditorIds(editor,mapping){
 const next=validateEditor(editor)
 if(!isObject(mapping))throw Error('Invalid metadata remap')
 const ids={...next.items}
 for(const [from,to] of Object.entries(mapping)){
  if(typeof to!=='string'||!to)throw Error('Invalid metadata remap')
  if(ids[from]!==undefined){ids[to]=ids[from];delete ids[from]}
 }
 const replace=value=>typeof value==='string'&&Object.hasOwn(mapping,value)?mapping[value]:value
 const selection=next.selection?{key:next.selection.key,id:replace(next.selection.id)}:null
 if(selection&&next.selection?.ids)selection.ids=next.selection.ids.map(replace)
 if(next.view?.isolated)next.view.isolated=next.view.isolated.map(replace)
 const items={}
 for(const [id,value] of Object.entries(ids)){
  const copy=structuredClone(value)
  if(typeof copy.parentId==='string'&&Object.hasOwn(mapping,copy.parentId))copy.parentId=mapping[copy.parentId]
  if(typeof copy.group==='string'&&Object.hasOwn(mapping,copy.group))copy.group=mapping[copy.group]
  items[replace(id)]=copy
 }
 return {...next,selection,items}
}

/** Validate v1 portable JSON shape. @param {unknown} map @returns {PortableMap} */
export function validatePortableMap(map){
 if(!isObject(map)||map.format!==MAP_FORMAT||map.version!==MAP_VERSION)
  throw Error('Expected a Map Maker v1 file in meters')
 const raw=/** @type {Record<string, any>} */ (map)
 if(raw.metadata?.units!=='m'||raw.metadata?.axes?.join()!=='x,z'||raw.metadata?.up!=='+Y')
  throw Error('Expected a Map Maker v1 file in meters')
 assertJsonValue(raw,'map')
 if(!Array.isArray(raw.landmass)||!Array.isArray(raw.roads)||!Array.isArray(raw.objects)||!isObject(raw.assets))
  throw Error('Missing map data')
 const doc={land:raw.landmass,roads:raw.roads,objects:raw.objects,assets:raw.assets,wholePlots:!!raw.wholePlots}
 validateMapDocument(doc)
 for(const placement of raw.objects){
  const asset=raw.assets[placement.assetKey]
  validateAssetRecord(asset,'asset '+placement.assetKey)
  if(asset.silhouette.width<=0||asset.silhouette.depth<=0)throw Error('Invalid placement or missing asset')
 }
 return /** @type {PortableMap} */ (map)
}

/** Normalize and validate pinned dependency records. @param {unknown} dependencies @returns {PinnedDependencies} */
export function validateDependencies(dependencies){
 if(dependencies===undefined)return {generators:{},records:[],manifest:null}
 if(!isObject(dependencies))throw Error('Invalid project dependencies')
 const raw=/** @type {Record<string, any>} */ (dependencies)
 assertJsonValue(raw,'dependencies')
 const generators=raw.generators===undefined?{}:raw.generators
 if(!isObject(generators))throw Error('Invalid dependency generators')
 for(const [name,version] of Object.entries(generators)){
  if(!name||typeof version!=='string'&&typeof version!=='number'||typeof version==='number'&&!Number.isFinite(version))
   throw Error('Invalid dependency generator '+name)
 }
 const records=raw.records===undefined?[]:raw.records
 if(!Array.isArray(records))throw Error('Invalid dependency records')
 const seen=new Set()
 const normalized=[]
 for(const record of records){
  if(!isObject(record)||typeof record.collection!=='string'||!record.collection||
     typeof record.id!=='string'||!record.id||typeof record.revision!=='string'||!record.revision||
     !isObject(record.record))throw Error('Invalid pinned record')
  const key=record.collection+'/'+record.id
  if(seen.has(key))throw Error('Duplicate pinned record '+key)
  seen.add(key)
  if(record.generatorVersion!==undefined&&record.generatorVersion!==null&&
     typeof record.generatorVersion!=='string'&&typeof record.generatorVersion!=='number')
   throw Error('Invalid pinned record version')
  normalized.push({...structuredClone(record)})
 }
 return {...structuredClone(raw),generators:structuredClone(generators),records:normalized,
  manifest:raw.manifest===undefined?null:structuredClone(raw.manifest)}
}

/** Create a self-contained project export. All fields are cloned and validated.
 * @param {{map:PortableMap,editor?:unknown,dependencies?:unknown}} [input] @returns {ProjectExport} */
export function createProjectExport(input={}){
 const {map,editor,dependencies}=/** @type {any} */ (input)
 const portable=validatePortableMap(map)
 const state=validateEditorReferences(editor,portable)
 validateEditorItemReferences(state,allDocumentIds(portable))
 const pinned=validateDependencies(dependencies)
 return {schema:PROJECT_SCHEMA,map:structuredClone(portable),editor:structuredClone(state),
  dependencies:structuredClone(pinned)}
}

/** Validate a self-contained project export, rejecting future schemas first.
 * @param {unknown} value @returns {ProjectExport} */
export function validateProjectExport(value){
 if(!isObject(value))throw Error('Expected a project export')
 const raw=/** @type {Record<string, any>} */ (value)
 if(typeof raw.schema!=='number')throw Error('Missing project export schema')
 if(raw.schema>PROJECT_SCHEMA)throw Error('Unsupported project export schema '+raw.schema)
 if(raw.schema!==PROJECT_SCHEMA)throw Error('Unsupported project export schema '+raw.schema)
 const portable=validatePortableMap(raw.map)
 const state=validateEditorReferences(raw.editor,portable)
 validateEditorItemReferences(state,allDocumentIds(portable))
 validateDependencies(raw.dependencies)
 return /** @type {ProjectExport} */ (value)
}

/** Build pinned dependencies from a loaded project snapshot and optional build manifest.
 * @param {{catalogue?:Record<string,Record<string,string>>,values?:Record<string,Record<string,any>>}} snapshot
 * @param {Record<string, any>|null} [manifest] */
export function pinnedDependencies(snapshot,manifest=null){
 const records=[]
 const versionOf=(collection,record)=>{
  if(record?.generatorVersion!==undefined)return record.generatorVersion
  if(collection==='prefabs')return record?.generatorVersion??null
  // Catalogue records carry catalogue schema versions, not generator versions.
  return null
 }
 for(const [collection,refs] of Object.entries(snapshot.catalogue||{})){
  for(const [id,revision] of Object.entries(refs||{})){
   const record=snapshot.values?.[collection]?.[id]
   if(record===undefined)throw Error('Missing pinned record '+collection+'/'+id)
   const generatorVersion=versionOf(collection,record)
   records.push({collection,id,revision,generatorVersion,record:structuredClone(record)})
  }
 }
 const generators={}
 for(const [name,entry] of Object.entries(manifest?.generators||{}))
  generators[name]=entry&&typeof entry==='object'?entry.version:entry
 return validateDependencies({generators,records,manifest:manifest?structuredClone(manifest):null})
}

/** Stable asset snapshot key. Matches map-maker/src/categories.js assetKey().
 * @param {AssetRecord} asset @returns {string} */
export function assetKeyOf(asset){
 const hash=fnv1a(JSON.stringify([asset.generatorVersion,asset.record,asset.silhouette]))
 return asset.category+':'+asset.assetId+'@'+hash.toString(16)
}

export {isPoint2,isPoint3}
