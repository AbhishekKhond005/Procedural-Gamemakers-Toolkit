// @ts-check
/** @typedef {{head:string, projectId:string, activeWorldId:string, settings:{catalogues:Record<string,string>}}} Head */
/** @typedef {{collection:string,id:string,value:object}} Change */
/** @typedef {{world?:object|null,editor?:object,changes?:Change[],restore?:string}} Update */

/** One optimistic writer per editor. Failed batches stay pending until committed.
 * @param {string} base URL ending in /
 * @param {(status:string)=>void} report
 * @param {typeof fetch} [request] */
export async function connect(base,report,request=fetch){
 let token=''
 async function get(path){
   const res=await request(base+'api/'+path)
   if(!res.ok){
     let message='Cannot read '+path
     try{const body=await res.json();if(typeof body?.error==='string')message=body.error}catch{}
     throw Error(message)
   }
   if(path==='head')token=res.headers.get('X-Project-Token')||''
   return res.json()
 }
 const read=id=>get('revisions/'+id)
 /** @type {Head} */
 let head=await get('head')
 let snapshot=await read(head.head)
 /** @type {Update} */
 let pending={}
 let timer,conflict=false,dirty=false
 /** @type {Promise<boolean>|undefined} */
 let writing
 const notify=new EventTarget()
 const changed=()=>notify.dispatchEvent(new Event('change'))
 const reset=()=>{pending={};dirty=false}
 /** @param {Update} older @param {Update} newer */
 function merge(older,newer){
   const items=new Map()
   for(const change of [...older.changes||[],...newer.changes||[]])
     items.set(change.collection+change.id,change)
   return {...older,...newer,changes:[...items.values()]}
 }
 /** @param {Update} update */
 function queue(update){
   pending=merge(pending,structuredClone(update))
   dirty=true
   if(conflict)return
   report('Unsaved')
   clearTimeout(timer)
   timer=setTimeout(flush,750) // milliseconds after the last committed edit
 }
 async function send(path,data){
   return request(base+'api/'+path,{method:'PUT',headers:{
     'Content-Type':'application/json','X-Project-Token':token,'If-Match':head.head
   },body:JSON.stringify(data)})
 }
 async function drain(){
   while(dirty&&!conflict){
     const batch=pending
     reset()
     report('Saving…')
     try{
       const res=await send('head',batch)
       if(res.status===409){
         conflict=true
         throw Error('Conflict')
       }
       if(res.status===400)throw Error((await res.json()).error)
       if(!res.ok)throw Error('Save failed')
       const next=await res.json()
       // Apply our acknowledged batch without a second network round trip.
       if(batch.restore)snapshot=await read(next.head)
       else{
         const values=structuredClone(snapshot.values)
         for(const {collection,id,value} of batch.changes||[])(values[collection]??={})[id]=value
         snapshot={...snapshot,...batch,id:next.head,parent:head.head,values}
       }
       head=next
       changed()
     }catch(error){
       pending=merge(batch,pending)
       dirty=true
       const message=error instanceof Error&&/^(Invalid record |Unavailable dependency |Unsupported |Broken editor )/.test(error.message)?error.message:'Save failed · Retry'
       report(conflict?'Conflict · Compare or save copy':message)
       if(!conflict){
         clearTimeout(timer)
         timer=setTimeout(retry,3000) // milliseconds
       }
       return false
     }
   }
   if(!conflict)report('Saved')
   return !conflict
 }
 function flush(){
   clearTimeout(timer)
   if(!writing)writing=drain().finally(()=>{writing=undefined})
   return writing
 }
 async function retry(){
   try{
     const latest=await get('head')
     if(latest.projectId!==head.projectId)throw Error('Project changed')
     return flush()
   }catch{
     report('Offline · Retry')
     clearTimeout(timer)
     timer=setTimeout(retry,3000)
     return false
   }
 }
 // A tool can advance past edits to other catalogues. Never advance its own
 // baseline behind an open editor, even before its first local edit.
 async function observe(latest,owner){
   const prior=head
   if(latest.projectId!==head.projectId||latest.head===head.head||writing||dirty)return
   const next=await read(latest.head)
   if(head!==prior||writing||dirty)return
   const id=head.settings.catalogues[owner]
   const part=s=>owner==='map'?[s.world,s.editor]:owner==='units'?s.values.prefabs:s.values.assets?.[id]
   if(owner&&JSON.stringify(part(snapshot))!==JSON.stringify(part(next))){
     report('New revision · Reopen')
     return
   }
   snapshot=next
   head=latest
   changed()
 }
 return {queue,flush,retry,read,send,observe,notify,
   latest:()=>get('head'),get head(){return head},get snapshot(){return snapshot},
   get dirty(){return dirty||!!writing},get conflict(){return conflict},
   get pending(){return pending},stop:()=>clearTimeout(timer)}
}
