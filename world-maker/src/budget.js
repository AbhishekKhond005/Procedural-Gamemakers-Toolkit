// @ts-check
// Expanded unit keys include their parent's path. Identical Grove and
// Asset Maker records still share one immutable template across all lots.
export function templateKey(asset,key){
 return asset&&(asset.category==='tree'||asset.category==='prop')?
   JSON.stringify([asset.category,asset.generatorVersion,asset.record]):key
}
/** Planning allowances in MiB, before any model construction.
 * @param {{objects:{assetKey:string,category:string}[],assets:Record<string,any>}} doc
 * @param {number} cap maximum field edge in pixels */
export function estimate(doc,cap){
 const designs=new Set()
 let full=0
 for(const {assetKey,category} of doc.objects){
   if(category==='house')full+=6
   const key=templateKey(doc.assets?.[assetKey],assetKey)
   if(!designs.has(key)){
     designs.add(key)
     full+=category==='tree'?8:category==='prop'?3:2
   }
 }
 const fields=cap*cap*12/1048576
 const safe=32+fields+doc.objects.length*.04
 return {placements:doc.objects.length,designs:designs.size,fieldMiB:fields,safeMiB:Math.ceil(safe),fullMiB:Math.ceil(safe+full)}
}
/** @param {ReturnType<typeof estimate>} cost @param {string} mode
 * @param {number} budget available candidate memory in MiB */
export function choose(cost,mode,budget){
 const safe=mode==='Safe'||mode==='Auto'&&cost.fullMiB>budget
 const required=safe?cost.safeMiB:cost.fullMiB
 if(required>budget)throw Error('Estimated '+required+' MiB exceeds budget. Choose Safe preview or stay in Plan.')
 return {safe,required}
}
