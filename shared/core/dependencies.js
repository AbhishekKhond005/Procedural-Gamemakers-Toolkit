// @ts-check
// Dependency preflight for maps, project exports and stored revisions.
import {generators,catalogues,generatorForCategory} from './versions.js'

const isObject=value=>!!value&&typeof value==='object'&&!Array.isArray(value)

/** Collect every asset requirement in a map or unit document.
 * @param {any} doc @param {Array<Record<string,any>>} out @param {Set<string>} seen */
function collectAssets(doc,out,seen){
 if(!isObject(doc))return
 const assets=isObject(doc.assets)?Object.values(doc.assets):[]
 for(const asset of assets){
  if(!isObject(asset))continue
  const key=String(asset.category)+'|'+String(asset.generatorVersion)+'|'+String(asset.assetId)
  if(!seen.has(key)){
   seen.add(key)
   out.push({kind:'generator',category:asset.category,generatorVersion:asset.generatorVersion,assetId:asset.assetId})
  }
  if(asset.category==='unit'&&isObject(asset.record?.doc))collectAssets(asset.record.doc,out,seen)
 }
}

/** Normalize map input: portable JSON, editable doc or project export.
 * @param {any} input */
function mapOf(input){
 if(isObject(input)&&isObject(input.map)&&input.schema!==undefined)return input.map
 return input
}

/** Requirements declared by a map or self-contained export.
 * @param {any} input */
export function requiredDependencies(input){
 const requirements=[],seen=new Set()
 collectAssets(mapOf(input),requirements,seen)
 if(isObject(input)&&isObject(input.dependencies)){
  for(const [id,version] of Object.entries(input.dependencies.generators||{})){
   const key='declared|'+id+'|'+String(version)
   if(!seen.has(key)){
    seen.add(key)
    const spec=generators[id]
    requirements.push({kind:'generator',generatorId:id,category:spec?.category,generatorVersion:version})
   }
  }
  for(const record of input.dependencies.records||[]){
   const key='record|'+String(record.collection)+'|'+String(record.id)
   if(seen.has(key))continue
   seen.add(key)
   if(record.generatorVersion===undefined||record.generatorVersion===null)continue
   const category=record.collection==='prefabs'?'unit':record.record?.category
   if(!category)continue
   requirements.push({kind:'record',collection:record.collection,id:record.id,
    category,generatorVersion:record.generatorVersion})
  }
  const manifest=input.dependencies.manifest
  if(isObject(manifest)){
   for(const ext of Array.isArray(manifest.extensions)?manifest.extensions:[]){
    requirements.push({kind:'extension',tool:ext.tool,file:ext.file,sha256:ext.sha256})
   }
   for(const [name,entry] of Object.entries(manifest.catalogues||{})){
    const version=isObject(entry)?entry.version:entry
    requirements.push({kind:'catalogue',name,version})
   }
  }
 }
 return requirements
}

/** Compare requirements with this build. Returns unavailable dependencies instead of throwing.
 * @param {any} input
 * @param {{manifest?:Record<string,any>|null, generators?:Record<string,any>}} [installed] */
export function preflightDependencies(input,installed={}){
 const manifest=installed.manifest??null
 const requirements=requiredDependencies(input),missing=[]
 const supported=installed.generators??generators
 const extensionIndex=new Map((Array.isArray(manifest?.extensions)?manifest.extensions:[])
  .map(/** @param {any} ext */ ext=>[ext.file,ext]))
 for(const req of requirements){
  if(req.kind==='generator'||req.kind==='record'){
   const spec=req.category?generatorForCategory(req.category):generators[req.generatorId]
   const list=spec?.supported??(spec?[spec.version]:[])
   if(!spec||!list.some(version=>version===req.generatorVersion)){
    const owner=req.assetId??req.id??req.category??req.generatorId
    missing.push({...req,message:'Unavailable dependency: '+(spec?.id??req.generatorId??req.category)+' generator '+req.generatorVersion+' required by '+owner})
   }
  }else if(req.kind==='extension'){
   const ext=extensionIndex.get(req.file)
   if(!ext)missing.push({...req,message:'Unavailable dependency: extension '+req.file+' is not installed'})
   else if(req.sha256&&ext.sha256!==req.sha256)
    missing.push({...req,message:'Unavailable dependency: extension '+req.file+' pinned to '+req.sha256+' but installed '+ext.sha256})
  }else if(req.kind==='catalogue'){
   const entry=manifest?.catalogues?.[req.name]
   const version=isObject(entry)?entry.version:entry
   if(manifest&&version===undefined)
    missing.push({...req,message:'Unavailable dependency: catalogue '+req.name+' is not installed'})
   else if(version!==undefined&&version!==req.version)
    missing.push({...req,message:'Unavailable dependency: catalogue '+req.name+' version '+req.version+' but installed '+version})
  }
 }
 return {ok:missing.length===0,missing,requirements}
}

/** Throw the first unavailable dependency with an actionable message.
 * @param {any} input @param {{manifest?:Record<string,any>|null,generators?:Record<string,any>}} [installed] */
export function assertDependencies(input,installed={}){
 const result=preflightDependencies(input,installed)
 if(!result.ok)throw Error(result.missing[0].message)
 return result
}

export {catalogues,generators}
