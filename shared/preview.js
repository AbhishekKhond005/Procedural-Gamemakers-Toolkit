// @ts-check
const channel='city-preview/1'
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/

export function sessionId(){
 // randomUUID is unavailable on plain HTTP outside localhost.
 if(crypto.randomUUID)return crypto.randomUUID()
 const bytes=crypto.getRandomValues(new Uint8Array(16))
 bytes[6]=bytes[6]&15|64
 bytes[8]=bytes[8]&63|128
 return Array.from(bytes,(v,i)=>([4,6,8,10].includes(i)?'-':'')+v.toString(16).padStart(2,'0')).join('')
}

/** @param {MessageEvent} event @param {Window|null} peer @param {string} session
 * @param {'ready'|'connect'} type @param {Location|URL} here */
export function matches(event,peer,session,type,here=location){
 const {data,source,origin,ports}=event
 if(!peer||source!==peer||!uuid.test(session)||data?.channel!==channel||
    data.session!==session||data.type!==type||ports.length!==(type==='ready'?0:1))return false
 if(here.protocol==='file:')return origin==='null'||origin==='file://'
 return ['https:','http:'].includes(here.protocol)&&origin===here.origin
}
const target=()=>location.protocol==='file:'?'*':location.origin

/** @param {(port:MessagePort,session:string)=>void} connected */
function sceneWindow(connected){
 const name='city-scene-'+sessionId()
 /** @type {Window|null} */
 let child=null
 /** @type {MessagePort|undefined} */
 let port
 let session=''
 window.addEventListener('message',event=>{
   if(!child||!matches(event,child,session,'ready'))return
   port?.close()
   const {port1,port2}=new MessageChannel()
   port=port1
   child.postMessage({channel,session,type:'connect'},target(),[port2])
   connected(port,session)
 })
 function open(safe=false){
   if(child&&!child.closed){child.focus();return true}
   port?.close()
   session=sessionId()
   child=window.open('../world-maker/index.html'+(safe?'?safe':'')+'#preview='+session,name)
   return !!child
 }
 return {open,isOpen:()=>child&&!child.closed}
}

/** @param {(port:MessagePort,session:string)=>void} connected */
export function joinPlan(connected,key='preview'){
 const session=new URLSearchParams(location.hash.slice(1)).get(key)
 const parent=window.opener
 if(!parent||!session||!uuid.test(session))return false
 /** @param {MessageEvent} event */
 function connect(event){
   if(!session||!matches(event,parent,session,'connect'))return
   window.removeEventListener('message',connect)
   connected(event.ports[0],session)
 }
 window.addEventListener('message',connect)
 parent.postMessage({channel,session,type:'ready'},target())
 return true
}

/** Revision is a positive sequence number per editor lifetime.
 * @param {()=>object} snapshot @param {(revision:number)=>void} displayed
 * @param {()=>object} editor @param {(command:any)=>void} dispatch */
export function publishPlan(snapshot,displayed,editor=()=>({}),dispatch=()=>{}){
 let changedAt=performance.now(),revision=1,session='',timer=0
 /** @type {MessagePort|undefined} */
 let port
 function send(){
   clearTimeout(timer)
   if(viewer.isOpen()){
     const start=performance.now()
     port?.postMessage({session,revision,map:snapshot(),editor:editor()})
     performance.clearMeasures('preview transfer')
     performance.measure('preview transfer',{start})
   }
   else{port?.close();port=undefined}
 }
 const viewer=sceneWindow((connection,token)=>{
   port=connection
   session=token
   port.onmessage=({data})=>{
     if(connection!==port||data?.session!==token)return
     if(data.displayed===revision){performance.clearMeasures('edit to acknowledgement');performance.measure('edit to acknowledgement',{start:changedAt});displayed(revision)}
     if(data.command){
       try{dispatch(data.command)}
       catch(error){connection.postMessage({session,revision,error:error instanceof Error?error.message:String(error)})}
     }
   }
   send()
 })
 return {open:viewer.open,get revision(){return revision},
 sync(){if(port&&viewer.isOpen())port.postMessage({session,revision,editor:editor()})},
 changed(){
   changedAt=performance.now();revision++
   clearTimeout(timer)
   if(port)timer=window.setTimeout(send,150)
 }}
}

/** @typedef {{revision:number,text:string,editor:any}} Snapshot */
/** @param {(snapshot:Snapshot)=>void} receive
 * @param {(acknowledge:(revision:number)=>void,send:(command:any)=>void)=>void} ready
 * @param {(message:any)=>void} sync */
export function subscribePlan(receive,ready,sync=()=>{}){
 return joinPlan((port,session)=>{
   let latest=0
   port.onmessage=({data})=>{
     if(data?.session!==session)return
     if(data.error||data.revision===latest&&!data.map&&data.editor)return sync(data)
     if(!Number.isSafeInteger(data.revision)||data.revision<=latest||
       data.map?.format!=='map-maker'||data.map.version!==1)return
     let text
     try{text=JSON.stringify(data.map)}catch{return}
     latest=data.revision
     receive({revision:latest,text,editor:data.editor})
   }
   ready(displayed=>port.postMessage({session,displayed}),command=>port.postMessage({session,command}))
 })
}
