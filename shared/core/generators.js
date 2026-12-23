// @ts-check
// Per-generator contract registry: validate, buildVisual, describe and version.
import {assetKeyOf} from './contracts.js'
import {normalizeDescription,recordRevision,storeDescription,storedDescription} from './descriptions.js'
import {checkGeneratorVersion,generators} from './versions.js'

const registries=new Map()

/** @typedef {{id:string,category:string,version:string|number,supportedVersions:Array<string|number>,
 *  validate:(asset:any)=>any,buildVisual:(asset:any)=>any,describe:(asset:any)=>Record<string,any>}} GeneratorRegistry */

/** Register the generator contract for one asset category.
 * @param {Partial<GeneratorRegistry> & {id:string,category:string}} definition @returns {GeneratorRegistry} */
export function registerGenerator(definition){
 const spec=generators[definition?.id]
 if(!spec)throw Error('Unknown generator: '+definition?.id)
 if(definition.category!==spec.category)throw Error('Generator category mismatch: '+definition.id)
 const existing=registries.get(definition.category)
 if(existing){
  if(existing.id===definition.id)return existing
  throw Error('Duplicate generator category: '+definition.category)
 }
 for(const name of ['validate','buildVisual','describe'])
  if(typeof definition[name]!=='function')throw Error('Generator '+definition.id+' requires '+name)
 const version=definition.version??spec.version
 if(version!==spec.version)throw Error('Generator version mismatch: '+definition.id)
 const supportedVersions=definition.supportedVersions??spec.supported
 const registry=Object.freeze({...definition,version,supportedVersions:[...supportedVersions]})
 registries.set(definition.category,registry)
 return /** @type {GeneratorRegistry} */ (registry)
}

/** @param {string} category @returns {GeneratorRegistry|undefined} */
export const generatorRegistry=category=>registries.get(category)

export function registeredGenerators(){return [...registries.values()]}

/** Reset registrations. Intended for isolated contract tests. */
export function clearGenerators(){registries.clear()}

/** Validate a generated asset against its generator contract. @param {any} asset */
export function validateAsset(asset){
 checkGeneratorVersion(asset)
 const registry=registries.get(asset?.category)
 if(!registry)throw Error('Unknown generator category: '+asset?.category)
 return registry.validate(asset)
}

/** Build the visual root for an asset. @param {any} asset */
export function buildVisual(asset){
 checkGeneratorVersion(asset)
 const registry=registries.get(asset?.category)
 if(!registry)throw Error('Unknown generator category: '+asset?.category)
 return registry.buildVisual(asset)
}

/** Describe an asset, caching by assetKey + generatorVersion + record revision. @param {any} asset */
export function describeAsset(asset){
 if(!asset||typeof asset!=='object')throw Error('Expected an asset record')
 checkGeneratorVersion(asset)
 const registry=registries.get(asset.category)
 if(!registry)throw Error('Unknown generator category: '+asset.category)
 const cached=storedDescription(asset)
 if(cached)return cached
 const description=normalizeDescription({
  ...registry.describe(asset),
  assetKey:asset.assetKey??assetKeyOf(asset),
  category:asset.category,
  assetId:asset.assetId,
  generatorVersion:asset.generatorVersion,
  recordRevision:recordRevision(asset.record)
 })
 return storeDescription(description)
}
