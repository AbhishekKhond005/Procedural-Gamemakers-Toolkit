// @ts-check
import {instance,placed} from './tools/place.js'
import {sceneUnits} from '../../shared/units.js'
import {validateParts} from './files.js'
import {pruneEditor,validateEditorItemReferences,allDocumentIds} from '../../shared/core/contracts.js'
import {rotate,add,sub,wrap} from './math.js'

/** @typedef {{baseRevision:number,action:string,ids:string[],payload?:any}} Command */
/** @param {any} selection @returns {string[]} */
export const selectionIds=selection=>selection?.key==='objects'?selection.ids||[selection.id]:[]
/** @param {string[]} ids */
export const selectionOf=ids=>ids.length?{key:'objects',id:ids[0],ids}:null
/** @param {any} o @param {any} asset */
export const canLift=(o,asset)=>o.category==='tree'||o.category==='prop'&&!asset.silhouette.rail
/** @param {any} doc @param {any} items @param {string[]} ids */
export function members(doc,items,ids){
 const group=id=>items[id]?.group||id
 const groups=new Set(ids.map(group))
 return [...new Set([...ids,...doc.objects.filter(o=>groups.has(group(o.instanceId))).map(o=>o.instanceId)])]
}
/** Transform all objects around the first placement, in XZ scene units and degrees about +Y.
 * @param {any} o @param {number[]} pivot @param {{offset:number[],yaw:number,elevation?:number}} delta */
export function transformed(o,pivot,{offset,yaw,elevation}){
 const position=add(add(pivot,offset),rotate(sub(o.position,pivot),yaw))
 return {...o,position,rotation:yaw?wrap(o.rotation+yaw):o.rotation,
   ...(elevation===undefined?{}:{elevation})}
}

/** A candidate never mutates the document or history. The Plan validates footprints before publishing it.
 * @param {any} doc @param {any} editor @param {number} revision @param {Command} command */
export function candidate(doc,editor,revision,command){
 const {action,ids,payload:p={}}=command
 if(command.baseRevision!==revision)throw Error('Scene changed. Retry on the current revision.')
 if(!Array.isArray(ids)||new Set(ids).size!==ids.length)throw Error('Invalid selection')
 const byId=new Map(doc.objects.map(o=>[o.instanceId,o]))
 for(const id of ids)if(!byId.has(id))throw Error('Unknown placement '+id)
 const state=structuredClone(editor),items=state.items
 const selected=members(doc,items,ids)
 const chosen=new Set(selected)
 let selection=selectionOf(selected)
 const view=state.view??={}
 if(action==='select')return {selection}
 if(action==='isolate'){view.isolated=selected;selection=state.selection}
 else if(action==='bookmark'){
   const {name,position,target}=p
   if(typeof name!=='string'||!name.trim()||name.length>60||
    ![position,target].every(v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite)))throw Error('Invalid camera bookmark')
   view.bookmarks=[...(view.bookmarks||[]).filter(b=>b.name!==name),{name,position,target}]
   selection=state.selection
 }else{
   if(!ids.length)throw Error('Select a placement first')
   for(const id of selected)if(items[id]?.locked&&!['unlock','hide','show'].includes(action))throw Error('Locked placement '+id)
   if(['lock','unlock','hide','show','group','ungroup'].includes(action)){
     if(action==='group'&&selected.length<2)throw Error('Select at least two placements')
     for(const id of selected){
       const item=items[id]??={}
       if(action==='group')item.group=selected[0]
       else if(action==='ungroup')delete item.group
       else if(action==='lock'||action==='unlock')item.locked=action==='lock'
       else item.hidden=action==='hide'
     }
   }else{
     const first=byId.get(selected[0])
     let objects=doc.objects,assets={...doc.assets}
     if(action==='delete'){
       objects=objects.filter(o=>!chosen.has(o.instanceId))
       selection=null
     }else if(action==='replace'){
       const asset=p.asset
       if(!asset||selected.some(id=>byId.get(id).category!==asset.category))throw Error('Choose the same asset category')
       objects=objects.map(o=>{
         if(!chosen.has(o.instanceId))return o
         const identity=instance(asset,o.position)
         assets[identity.assetKey]=asset
         const next={...o,...identity,instanceId:o.instanceId,rotation:o.rotation}
         if(o.elevation!==undefined&&!canLift(next,asset)&&canLift(o,doc.assets[o.assetKey]))throw Error('Replacement cannot be elevated')
         return next
       })
     }else if(action==='transform'||action==='duplicate'){
       let {offset=[0,0],yaw=0,elevation}=p
       if(action==='duplicate'&&!p.offset){
         const boxes=selected.map(id=>placed(doc,byId.get(id)).box)
         const width=Math.max(...boxes.map(b=>b.right))-Math.min(...boxes.map(b=>b.x))
         offset=[Math.max(sceneUnits(2),width+sceneUnits(.25)),0]
       }
       if(!Array.isArray(offset)||offset.length!==2||![...offset,yaw].every(Number.isFinite))throw Error('Invalid transform')
       if(elevation!==undefined&&(!Number.isFinite(elevation)||selected.some(id=>!canLift(byId.get(id),assets[byId.get(id).assetKey]))))
         throw Error('Elevation requires trees or non-rail props')
       const move=o=>transformed(o,first.position,{offset,yaw,elevation})
       if(action==='transform')objects=objects.map(o=>chosen.has(o.instanceId)?move(o):o)
       else{
         const mapping=new Map(selected.map(id=>[id,crypto.randomUUID()]))
         const copies=selected.map(id=>{
           const instanceId=mapping.get(id),meta=structuredClone(items[id]||{})
           for(const field of ['group','parentId'])if(mapping.has(meta[field]))meta[field]=mapping.get(meta[field])
           items[instanceId]=meta
           return {...move(byId.get(id)),instanceId}
         })
         objects=[...objects,...copies]
         selection=selectionOf(copies.map(o=>o.instanceId))
         if(view.isolated?.length)view.isolated.push(...selection.ids)
       }
     }else throw Error('Unsupported operation')
     const next={...doc,objects,assets:Object.fromEntries(objects.map(o=>[o.assetKey,assets[o.assetKey]]))}
     validateParts(next,false)
     const clean=pruneEditor({...state,selection},next)
     validateEditorItemReferences(clean,allDocumentIds(next))
     return {doc:next,editor:clean,selection}
   }
 }
 return {doc,editor:{...state,selection},selection}
}

/** @param {{revision:()=>number,state:()=>any,busy:()=>boolean,select:(selection:any)=>void,
 * commit:(next:any)=>void,history:(redo:boolean)=>void}} host */
export function dispatcher(host){
 return (/** @type {Command} */ command)=>{
   if(host.busy())throw Error('Finish the Plan edit first')
   if(command.baseRevision!==host.revision())throw Error('Scene changed. Retry on the current revision.')
   if(command.action==='undo'||command.action==='redo')return host.history(command.action==='redo')
   const {doc,editor}=host.state()
   const next=candidate(doc,editor,host.revision(),command)
   if(next.doc)host.commit(next)
   else host.select(next.selection)
 }
}
