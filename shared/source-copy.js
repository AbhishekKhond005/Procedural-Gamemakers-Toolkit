// @ts-check
import {sessionId,matches,joinPlan} from './preview.js'

const owners={tree:'grove',house:'gable',prop:'asset-maker',unit:'asset-workbench'}
export const sourceMode=typeof location!=='undefined'&&location.hash.startsWith('#source=')

/** @param {import('./core/contracts.js').AssetRecord} asset
 * @param {(result:any)=>void} receive */
export function openSource(asset,receive){
 const owner=owners[asset.category]
 if(!owner)return false
 const session=sessionId()
 const child=window.open('../'+owner+'/index.html#source='+session,'source-'+sessionId())
 if(!child)return false
 /** @param {MessageEvent} event */
 function ready(event){
   if(!child||!matches(event,child,session,'ready'))return
   window.removeEventListener('message',ready)
   const {port1,port2}=new MessageChannel()
   port1.onmessage=({data})=>{
     if(data?.session===session&&data.asset?.category===asset.category)receive(data.asset)
   }
   child.postMessage({channel:event.data.channel,session,type:'connect'},location.protocol==='file:'?'*':location.origin,[port2])
   port1.postMessage({session,asset})
 }
 window.addEventListener('message',ready)
 return true
}

/** Open an isolated working copy. Return a candidate only on explicit request.
 * @param {string} category @param {(asset:any)=>void} load @param {()=>any} read */
export function sourceCopy(category,load,read){
 if(!sourceMode)return
 joinPlan((port,session)=>{
   port.onmessage=({data})=>{
     if(data?.session!==session||data.asset?.category!==category)return
     load(data.asset)
     const button=document.createElement('button')
     button.type='button';button.id='returnCopy';button.textContent='Send copy to Scene'
     button.style.cssText='position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:2000;background:#133b3a;color:white;padding:10px 18px;border:none;border-radius:10px;cursor:pointer'
     button.onclick=()=>{
       try{
         port.postMessage({session,asset:read()})
         button.textContent='Sent · Send again'
       }catch(error){button.textContent=error instanceof Error?error.message:String(error)}
     }
     ;(document.querySelector('dialog[open]')||document.body).append(button)
   }
 },'source')
}
