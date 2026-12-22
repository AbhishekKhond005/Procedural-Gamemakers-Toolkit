import {sceneUnits,unitMetadata} from '../../shared/units.js'
export const types=new Map()
export function registerType(def){
 if(!/^[a-z][a-z0-9-]*$/.test(def.id)||types.has(def.id)||!def.name||!def.tab||!def.build||!def.dimensions)throw Error('Invalid asset type')
 types.set(def.id,Object.freeze(def))
}
export function registerExtensionType(def){
 registerType({...def,extension:true})
}
export const version='asset-maker/1'
export function assetOf(type,options={}){
 const t=types.get(type)
 if(!t)throw Error('Unknown asset type: '+type)
 const record={type,finish:t.fixed?t.finish:options.finish||t.finish,color:t.fixed?t.color:options.color||t.color}
 if(![record.finish,record.color].every(c=>/^#[0-9a-f]{6}$/i.test(c)))throw Error('Invalid paint colour')
 if(t.seed!==undefined){
  if(options.pattern!==undefined){
   if(!t.patterns?.includes(options.pattern))throw Error('Invalid paint pattern')
   record.pattern=options.pattern
  }
  record.seed=options.seed??t.seed
  record.wear=options.wear??t.wear??.55
  for(const [key,field] of Object.entries(t.fields??{})){
   const value=options[key]??field.default
   if(!field.choices.includes(value))throw Error('Invalid '+field.label)
   record[key]=value
  }
  if(!Number.isSafeInteger(record.seed)||record.seed<0||record.seed>999999||
     !Number.isFinite(record.wear)||record.wear<0||record.wear>1)throw Error('Invalid variation or weathering')
 }else if(!t.fixed){
  record.power=options.power??1
  if(!Number.isFinite(record.power)||record.power<.1||record.power>4)throw Error('Invalid light power')
 }
 const assetId=record.pattern||t.fields?type+'-'+record.seed:type
 const dimensions=typeof t.dimensions==='function'?t.dimensions(record):t.dimensions
 const [w,h,d]=dimensions.map(sceneUnits)
 const [bw,bd]=t.footprint?.(record)??[t.base,t.base]
 const rx=sceneUnits(bw/2),rz=sceneUnits(bd/2)
 const rect=(x,z)=>[[[[-x,-z],[x,-z],[x,z],[-x,z],[-x,-z]]]]
 return {category:'prop',assetId,seed:record.seed??0,generatorVersion:version,record,
 silhouette:{...unitMetadata,id:assetId,width:w,depth:d,height:h,layers:{plot:rect(rx,rz),footprint:rect(rx,rz),canopy:rect(w/2,d/2)},...t.plan?.(record)}}
}
// JSON objects may be reordered by exporters. Arrays and values stay exact.
function sameJSON(a,b){
 if(a===b)return true
 if(!a||!b||typeof a!=='object'||typeof b!=='object')return false
 if(Array.isArray(a)!==Array.isArray(b))return false
 const keys=Object.keys(a)
 return keys.length===Object.keys(b).length&&keys.every(k=>
  Object.prototype.hasOwnProperty.call(b,k)&&sameJSON(a[k],b[k]))
}
export function valid(a){
 try{return a?.category==='prop'&&a.generatorVersion===version&&sameJSON(a,assetOf(a.record.type,a.record))}catch{return false}
}
export function buildAsset(a){
 if(!valid(a))throw Error('Invalid Asset Maker record')
 return types.get(a.record.type).build(a.record)
}
export const storageKey='asset-maker.catalogue.1'
export function starter(){
 const items=[...types.values()].flatMap(t=>(t.examples??[{}]).map(options=>({asset:assetOf(t.id,options),bookmarked:false})))
 return {format:'asset-maker',version:1,items}
}
export function randomProp(used,type,options={}){
 const t=types.get(type)
 if(!t?.fields)throw Error('Expected a variable prop type')
 const pick=list=>list[Math.floor(Math.random()*list.length)]
 let seed=Math.floor(Math.random()*1000000)
 while(used.has(type+'-'+seed))seed=(seed+1)%1000000
 const [finish,color]=pick(t.palette).split(' ').map(hex=>'#'+hex)
 const fields={}
 for(const [k,f] of Object.entries(t.fields))fields[k]=options[k]??pick(f.choices)
 const wear=options.wear??Math.round(Math.random()*100)/100
 return assetOf(type,{...fields,seed,finish,color,wear})
}
export function restore(db){
 if(db?.format!=='asset-maker'||db.version!==1||!Array.isArray(db.items)||db.items.length>500||!db.items.every(i=>valid(i.asset)&&typeof i.bookmarked==='boolean'))throw Error('Expected an Asset Maker catalogue')
 const ids=db.items.map(i=>i.asset.assetId)
 if(new Set(ids).size!==ids.length)throw Error('Duplicate asset IDs')
 return db
}
export function assetName({record:r}){
 const {name,label}=types.get(r.type)
 if(label)return label(r)+' #'+r.seed
 return r.pattern?name.split(' ')[0]+' '+r.pattern+' #'+r.seed:name
}
export function catalogueGroups(db){
 return [...new Set([...types.values()].map(t=>t.tab))].map(tab=>({slug:tab.toLowerCase().replaceAll(' ','-'),name:tab,
 items:db.items.filter(i=>types.get(i.asset.record.type).tab===tab).map(i=>({...i,label:assetName(i.asset),title:assetName(i.asset)})).sort((a,b)=>Number(b.bookmarked)-Number(a.bookmarked))}))
}
