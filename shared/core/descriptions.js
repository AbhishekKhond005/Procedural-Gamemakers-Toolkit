// @ts-check
// Pure description schema, validation and cache keyed by assetKey + generatorVersion + record revision.
import {assertJsonValue,assetKeyOf} from './contracts.js'
import {revisionOf} from './random.js'

const isObject=value=>!!value&&typeof value==='object'&&!Array.isArray(value)
const isFiniteNumber=value=>typeof value==='number'&&Number.isFinite(value)
const isPoint3=value=>Array.isArray(value)&&value.length===3&&value.every(isFiniteNumber)

/** @typedef {{min:[number,number,number],max:[number,number,number]}} Bounds */
/** @typedef {{id:string,kind:string,position:[number,number,number],yaw:number}&Record<string,any>} Attachment */
/** @typedef {Object} AssetDescription
 * @property {string} assetKey
 * @property {string} category
 * @property {string} assetId
 * @property {string|number} generatorVersion
 * @property {string} recordRevision
 * @property {string[]} tags
 * @property {Bounds} bounds
 * @property {string[]} materials
 * @property {Record<string,any>[]} colliders
 * @property {Record<string,any>[]} walkSurfaces
 * @property {Attachment[]} anchors
 * @property {Attachment[]} sockets
 * @property {Record<string,any>[]} interactions
 */

/** @param {unknown} value @returns {value is Bounds} */
export function validBounds(value){
 return isObject(value)&&isPoint3(value.min)&&isPoint3(value.max)&&
  value.min.every((n,i)=>n<=value.max[i])
}

/** Check a 3D MultiPolygon: array of polygons of closed 3D rings. @param {unknown} polygons */
export function validPolygons(polygons){
 return Array.isArray(polygons)&&polygons.every(polygon=>
  Array.isArray(polygon)&&polygon.length>0&&polygon.every(ring=>
   Array.isArray(ring)&&ring.length>=3&&ring.every(isPoint3)))
}

/** Compute the deterministic record revision used in description cache keys. @param {unknown} record */
export const recordRevision=record=>revisionOf(record)

/** Cache key for one asset description. @param {{assetKey?:string,generatorVersion:string|number,record:unknown}} asset */
export function descriptionKey(asset){
 const key=asset.assetKey??assetKeyOf(/** @type {any} */ (asset))
 return key+'|'+String(asset.generatorVersion)+'|'+recordRevision(asset.record)
}

const cache=new Map()

/** Fill optional arrays and required metadata defaults, then validate.
 * @param {Record<string, any>} input @param {{asset?:Record<string, any>}} [context] @returns {AssetDescription} */
export function normalizeDescription(input,context={}){
 const asset=context.asset
 const source=isObject(input)?input:{}
 const desc={
  ...source,
  assetKey:source.assetKey??asset?.assetKey??(asset?assetKeyOf(/** @type {any} */ (asset)):undefined),
  category:source.category??asset?.category,
  assetId:source.assetId??asset?.assetId,
  generatorVersion:source.generatorVersion??asset?.generatorVersion,
  recordRevision:source.recordRevision??(asset?recordRevision(asset.record):undefined),
  tags:source.tags??[],
  materials:source.materials??[],
  colliders:source.colliders??[],
  walkSurfaces:source.walkSurfaces??[],
  anchors:source.anchors??[],
  sockets:source.sockets??[],
  interactions:source.interactions??[]
 }
 return validateDescription(desc)
}

/** Validate a complete asset description. Rejects NaN, duplicate part IDs, bad bounds and broken references.
 * @param {unknown} value @returns {AssetDescription} */
export function validateDescription(value){
 if(!isObject(value))throw Error('Expected an asset description')
 const desc=/** @type {Record<string, any>} */ (value)
 if(typeof desc.assetKey!=='string'||!desc.assetKey||typeof desc.category!=='string'||!desc.category||
    typeof desc.assetId!=='string'||!desc.assetId||desc.generatorVersion===undefined||
    typeof desc.recordRevision!=='string'||!desc.recordRevision)throw Error('Incomplete asset description identity')
 assertJsonValue(desc,'description')
 for(const key of ['tags','materials','colliders','walkSurfaces','anchors','sockets','interactions'])
  if(!Array.isArray(desc[key]))throw Error('Invalid description '+key)
 if(!desc.tags.every(tag=>typeof tag==='string'&&tag)||new Set(desc.tags).size!==desc.tags.length)
  throw Error('Invalid description tags')
 if(!desc.materials.every(id=>typeof id==='string'&&id)||new Set(desc.materials).size!==desc.materials.length)
  throw Error('Invalid description materials')
 if(!validBounds(desc.bounds))throw Error('Invalid description bounds')
 const partIds=new Set()
 const checkId=id=>{
  if(typeof id!=='string'||!id||partIds.has(id))throw Error('Missing or duplicate description part ID')
  partIds.add(id)
 }
 for(const collider of desc.colliders){
  if(!isObject(collider))throw Error('Invalid description collider')
  checkId(collider.id)
  if(typeof collider.kind!=='string'||!collider.kind||!validBounds(collider.bounds))
   throw Error('Invalid description collider '+collider.id)
  if(collider.polygons!==undefined&&!validPolygons(collider.polygons))
   throw Error('Invalid description collider '+collider.id)
 }
 for(const surface of desc.walkSurfaces){
  if(!isObject(surface))throw Error('Invalid description walk surface')
  checkId(surface.id)
  if(typeof surface.kind!=='string'||!surface.kind||!isFiniteNumber(surface.height)||!validPolygons(surface.polygons))
   throw Error('Invalid description walk surface '+surface.id)
 }
 for(const [name,list] of [['anchors',desc.anchors],['sockets',desc.sockets]]){
  for(const part of list){
   if(!isObject(part))throw Error('Invalid description '+name)
   checkId(part.id)
   if(typeof part.kind!=='string'||!part.kind||!isPoint3(part.position)||!isFiniteNumber(part.yaw))
    throw Error('Invalid description '+name+' '+part.id)
  }
 }
 const socketIds=new Set(desc.sockets.map(/** @param {{id:string}} item */ item=>item.id))
 const anchorIds=new Set(desc.anchors.map(/** @param {{id:string}} item */ item=>item.id))
 for(const interaction of desc.interactions){
  if(!isObject(interaction))throw Error('Invalid description interaction')
  checkId(interaction.id)
  if(typeof interaction.kind!=='string'||!interaction.kind)throw Error('Invalid description interaction '+interaction.id)
  if(interaction.socket!==undefined&&(typeof interaction.socket!=='string'||!socketIds.has(interaction.socket)))
   throw Error('Broken description socket reference '+interaction.socket)
  if(interaction.anchor!==undefined&&(typeof interaction.anchor!=='string'||!anchorIds.has(interaction.anchor)))
   throw Error('Broken description anchor reference '+interaction.anchor)
 }
 return /** @type {AssetDescription} */ (desc)
}

/** Store a validated description by assetKey + generatorVersion + record revision.
 * @param {unknown} description @returns {AssetDescription} */
export function storeDescription(description){
 const desc=validateDescription(description)
 const key=desc.assetKey+'|'+String(desc.generatorVersion)+'|'+desc.recordRevision
 cache.set(key,desc)
 return desc
}

/** Look up a stored description without rebuilding it. @param {{assetKey?:string,generatorVersion:string|number,record:unknown}} asset */
export function storedDescription(asset){
 return cache.get(descriptionKey(asset))
}

export function clearDescriptions(){cache.clear()}
