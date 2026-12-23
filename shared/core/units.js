// @ts-check
// Pure unit expansion and stable parent paths.
import {add,rotate} from './geometry.js'

/** Escape one path segment so '/' always separates parent and child IDs.
 * Percent is encoded first, then slash and tilde, keeping legacy IDs untouched.
 * @param {string} segment */
export function escapePathSegment(segment){
 return String(segment).replace(/%/g,'%25').replace(/\//g,'%2F').replace(/~/g,'%7E')
}

/** Decode one escaped path segment. @param {string} segment */
export function decodePathSegment(segment){
 return String(segment).replace(/%7E/gi,'~').replace(/%2F/gi,'/').replace(/%25/g,'%')
}

/** Stable expanded path with escaped segments. @param {string} parent @param {string} child */
export const unitPath=(parent,child)=>escapePathSegment(parent)+'/'+escapePathSegment(child)

/** Historical raw concatenation kept for alias resolution. @param {string} parent @param {string} child */
export const legacyUnitPath=(parent,child)=>String(parent)+'/'+String(child)

/** Legacy aliases for one escaped path. Empty when the path is unchanged. @param {string} path */
export function legacyAliases(path){
 const parts=String(path).split('/')
 const legacy=parts.map(decodePathSegment).join('/')
 return legacy===path?[]:[legacy]
}

/** Resolve a current or legacy expanded ID. @param {string} id @param {Record<string,string>} aliases */
export function resolveUnitAlias(id,aliases){
 return Object.hasOwn(aliases||{},id)?aliases[id]:id
}

/** Legacy-to-current expanded path map for every unit child. @param {any} doc */
export function unitPathAliases(doc){
 const aliases={}
 if(!doc?.objects?.some(/** @param {any} o */ o=>o.category==='unit'))return aliases
 const record=(legacy,current)=>{
  if(legacy!==current)aliases[legacy]=current
  const path=String(current).split('/').map(decodePathSegment).join('/')
  if(path!==legacy&&path!==current)aliases[path]=current
 }
 for(const parent of doc.objects){
  if(parent.category!=='unit')continue
  const unit=doc.assets?.[parent.assetKey]?.record?.doc
  if(!unit)continue
  for(const list of [unit.land||[],unit.roads||[]])
   for(const f of list)record(legacyUnitPath(parent.instanceId,f.id),unitPath(parent.instanceId,f.id))
  for(const o of unit.objects||[]){
   record(legacyUnitPath(parent.instanceId,o.instanceId),unitPath(parent.instanceId,o.instanceId))
   record(legacyUnitPath(parent.assetKey,o.assetKey),unitPath(parent.assetKey,o.assetKey))
  }
 }
 return aliases
}

// A saved unit owns a centred local map. Keep it intact during editing and
// compose its transforms only when calculating terrain or building the world.
/** @param {any} doc */
export function expandUnits(doc){
 if(!doc.objects?.some(/** @param {any} o */ o=>o.category==='unit'))return doc
 const land=[...doc.land],roads=[...doc.roads],objects=[],assets={...doc.assets}
 for(const parent of doc.objects){
  if(parent.category!=='unit'){objects.push(parent);continue}
  const unit=assets[parent.assetKey].record.doc
  const point=/** @param {number[]} p */ p=>add(parent.position,rotate(p,parent.rotation))
  const key=/** @param {string} id */ id=>unitPath(parent.instanceId,id)
  // A dressed lot needs a plot in Workbench, but never adds new land
  // to the district when dragged off a street or across a shoreline.
  for(const [from,to] of [[assets[parent.assetKey].record.buildingLot?[]:unit.land,land],[unit.roads,roads]])
   for(const f of from)to.push({...f,id:key(f.id),points:f.points.map(point)})
  for(const o of unit.objects){
   const assetKey=unitPath(parent.assetKey,o.assetKey)
   assets[assetKey]=unit.assets[o.assetKey]
   objects.push({...o,instanceId:key(o.instanceId),assetKey,position:point(o.position),
    rotation:o.rotation+parent.rotation,elevation:o.elevation??0})
  }
 }
 return {...doc,land,roads,objects,assets}
}
