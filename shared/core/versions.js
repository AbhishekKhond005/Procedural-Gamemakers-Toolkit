// @ts-check
// Pinned generator and catalogue versions. Build tools copy these into the build manifest.
export const toolkitVersion='city-toolkit/1'

export const generators={
 gable:{id:'gable',category:'house',version:'gable/1.1.0',supported:['gable/1.0.0','gable/1.1.0']},
 grove:{id:'grove',category:'tree',version:1,supported:[1]},
 'asset-maker':{id:'asset-maker',category:'prop',version:'asset-maker/1',supported:['asset-maker/1']},
 workbench:{id:'workbench',category:'unit',version:'workbench/1',supported:['workbench/1']}
}

export const catalogues={
 gable:{version:1,key:'gable.catalogue.1',generator:'gable'},
 grove:{version:1,key:'grove.trees.1',generator:'grove'},
 props:{version:1,key:'asset-maker.catalogue.1',generator:'asset-maker'},
 units:{version:1,key:'workbench.unit.1',generator:'workbench'}
}

export function generatorForCategory(category){
 for(const spec of Object.values(generators))if(spec.category===category)return spec
 return null
}

export function supportsVersion(category,version){
 const spec=generatorForCategory(category)
 return !spec||spec.supported.some(item=>item===version)
}

/** Reject a required generator version this build cannot rebuild. @param {{category?:string,generatorVersion?:string|number}} asset */
export function checkGeneratorVersion(asset){
 const spec=generatorForCategory(asset?.category)
 if(!spec)return
 if(!spec.supported.some(item=>item===asset.generatorVersion))
  throw Error('Unknown required version '+asset.generatorVersion+' for '+asset.category)
}
