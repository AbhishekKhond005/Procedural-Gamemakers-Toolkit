// @ts-check
// Served only in project mode. Each catalogue frame reads its editor's snapshot.
import {connect} from './project-client.js'

const base=new URL('../',location.href).href
const script=document.querySelector('script[data-bundle]')
const app=location.pathname.split('/').at(-2)
const owners={'map-maker':'map','asset-workbench':'units',gable:'gable',grove:'grove','asset-maker':'props'}
const owner=owners[app]
const embedded=window!==parent&&location.hash==='#map-catalogue'

function catalogues(client){
 const keys=client.head.settings.catalogues
 function get(name){
   const values=client.snapshot.values
   if(name==='units'){
     const units={...values.prefabs}
     for(const item of client.pending.changes||[])if(item.collection==='prefabs')units[item.id]=item.value
     return structuredClone(Object.values(units))
   }
   const id=keys[name]
   const queued=client.pending.changes?.find(item=>item.id===id)
   return structuredClone(queued?.value??values.assets?.[id])
 }
 function save(name,value){
   const change=name==='units'?{collection:'prefabs',id:value.assetId,value}:
     {collection:'assets',id:keys[name],value}
   client.queue({changes:[change]})
 }
 return {get,save,world:client.snapshot.world,edit:(world,editor)=>client.queue({world,editor}),
  getEditor:()=>structuredClone(client.pending.editor??client.snapshot.editor??{})}
}

function designs(name,value){
 if(name==='units')return value
 if(name==='gable')return Object.values(value?.types||{}).flatMap(group=>group.houses)
 return value?.items?.map(i=>i.asset)||[]
}
function refreshFeeds(client,adapter,notice){
 const previous=new Map()
 const names=['gable','grove','props','units']
 for(const name of names)previous.set(name,adapter.get(name))
 client.notify.addEventListener('change',()=>{
   const affected=new Set()
   for(const name of names){
     const before=previous.get(name),after=adapter.get(name)
     if(JSON.stringify(before)===JSON.stringify(after))continue
     previous.set(name,after)
     const index=value=>new Map(designs(name,value).map(d=>[d.assetId??d.id,JSON.stringify(d)]))
     const old=index(before),next=index(after)
     for(const id of new Set([...old.keys(),...next.keys()]))if(old.get(id)!==next.get(id))affected.add(id)
     // Drop only this generator's derived thumbnail cache.
     for(const frame of document.querySelectorAll('iframe')){
       const url=new URL(frame.src,location.href)
       if(url.hash==='#map-catalogue'&&owners[url.pathname.split('/').at(-2)]===name)
         frame.contentWindow.location.reload()
     }
   }
   if(!affected.size)return
   function uses(doc){
     return Object.values(doc?.assets||{}).some(a=>affected.has(a.assetId)||a.record?.doc&&uses(a.record.doc))
   }
   const maps=uses(client.snapshot.world)?[client.head.activeWorldId]:[]
   notice.textContent='Dependent maps · '+(maps.join(', ')||'None')
 })
}

// Share one event stream across tabs so six tools cannot exhaust HTTP/1 sockets.
function listen(client,report){
 const url=base+'api/events'
 const bus=new BroadcastChannel(url)
 const observe=data=>client.observe(data,owner).catch(()=>report('Offline · Retry'))
 bus.onmessage=e=>observe(e.data)
 navigator.locks.request(url,()=>new Promise(resolve=>{
   const stream=new EventSource(url)
   stream.onmessage=e=>{
     const data=JSON.parse(e.data)
     bus.postMessage(data)
     observe(data)
   }
   stream.onerror=()=>report('Offline · Retry')
   addEventListener('pagehide',()=>{stream.close();resolve(undefined)},{once:true})
 }))
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
}

async function start(){
 if(embedded){
   Object.assign(window,{cityProject:parent['cityProject']})
   return
 }
 const host=document.createElement('div')
 host.id='project'
 host.style.cssText='position:fixed;right:18px;bottom:14px;z-index:1000'
 if(owner==='map'){host.style.bottom='auto';host.style.top='82px'}
 document.body.append(host)
 const ui=host.attachShadow({mode:'open'})
 ui.innerHTML='<style>'+
  ':host{font:14px system-ui;color:#193852}button,select,a{font:inherit;border:1px solid #c8d9e8;background:white;color:#154e78;border-radius:8px;padding:7px 10px;cursor:pointer;text-decoration:none}button:hover,a:hover{background:#e6f4ff}button:disabled{opacity:.5;cursor:default}'+
  '#picker{box-shadow:0 3px 14px #1234;font-size:13px;font-weight:600}dialog{color:inherit;border:0;border-radius:16px;padding:24px;width:min(430px,80vw);box-shadow:0 10px 42px #1236}dialog::backdrop{background:#102e4d70}h2{margin:0 0 12px}p{overflow-wrap:anywhere;white-space:pre-wrap}section{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}select{max-width:100%}#close{float:right}#error{color:#9c3226}</style>'+
  '<button id="picker">Project · Connecting…</button><dialog><button id="close">Close</button><h2>Project</h2>'+
  '<section><select aria-label="Project"></select><button id="new">New project</button></section>'+
  '<section id="tools"></section><p id="info"></p><p id="maps"></p>'+
  '<section><button id="retry">Retry</button><button id="reload">Reopen</button><button id="compare">Compare</button><button id="copy">Save copy</button><button id="export">Export project</button></section>'+
  '<p id="comparison"></p><h3>Revision history</h3><section><button id="prior">Earlier</button><button id="restore">Restore as new revision</button></section>'+
  '<p id="revision"></p><p id="error" role="alert"></p></dialog>'
 const $=id=>ui.getElementById(id)
 const dialog=ui.querySelector('dialog'),select=ui.querySelector('select')
 const report=message=>{$('picker').textContent='Project · '+message;$('info').textContent=message}
 const client=await connect(base,report)
 const adapter=catalogues(client)
 Object.assign(window,{cityProject:adapter})
 report('Saved')
 refreshFeeds(client,adapter,$('maps'))
 listen(client,report)
 let leaving=false
 addEventListener('beforeunload',e=>{
   if(client.dirty&&!leaving){e.preventDefault();e.returnValue=true}
 })
 addEventListener('keydown',e=>{
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){
     e.preventDefault()
     setTimeout(()=>client.flush(),0)
   }
 })
 for(const name of ['map-maker','world-maker','gable','grove','asset-maker','asset-workbench']){
   const link=document.createElement('a')
   link.href=base+name+'/index.html'
   link.textContent=name.split('-').map(s=>s[0].toUpperCase()+s.slice(1)).join(' ')
   $('tools').append(link)
 }
 function action(id,fn){
   const button=$(id)
   button.onclick=async()=>{
     $('error').textContent=''
     try{await fn()}catch(error){$('error').textContent=error.message}
   }
 }
 let current
 async function show(id){
   current=await client.read(id)
   $('prior').disabled=!current.parent
   $('restore').disabled=client.dirty||id===client.head.head
   $('revision').textContent=new Date(current.created).toLocaleString()+' · '+id.slice(0,8)+' · '+(current.world?.objects.length||0)+' placed'
 }
 action('picker',async()=>{
   dialog.showModal()
   const res=await fetch(base+'api/projects')
   const projects=await res.json()
   select.replaceChildren(...projects.map(({path,id})=>new Option((path==='/'?'Main':'Project')+' · '+id.slice(0,8),path,false,id===client.head.projectId)))
   await show(client.head.head)
 })
 select.onchange=()=>location.assign(select.value)
 action('close',()=>dialog.close())
 action('prior',()=>show(current.parent))
 action('restore',async()=>{
   if(client.dirty||!confirm('Restore this map and all catalogues as a new revision?'))return
   client.queue({restore:current.id})
   if(await client.flush())location.reload()
 })
 action('retry',()=>client.retry())
 action('reload',()=>location.reload())
 action('compare',async()=>{
   const remote=await client.read((await client.latest()).head)
   const local=client.pending.world??client.snapshot.world
   const stats=w=>(w?.objects.length||0)+' placed, '+(w?.roads.length||0)+' roads'
   const lines=['Local · '+stats(local),'Server · '+stats(remote.world)]
   for(const field of ['objects','roads','landmass','assets','wholePlots'])
     if(JSON.stringify(local?.[field])!==JSON.stringify(remote.world?.[field]))lines.push('Changed · '+field)
   for(const item of client.pending.changes||[])lines.push('Local · '+item.collection+' / '+item.id)
   $('comparison').textContent=lines.join('\n')
 })
 async function create(copy){
   if(copy&&!client.conflict&&client.dirty)await client.flush()
   const res=await client.send('projects',copy?{copy,...client.pending}:{})
   if(!res.ok)throw Error('Could not create project')
   const {path}=await res.json()
   leaving=copy
   location.assign(path)
 }
 action('new',()=>create(false))
 action('copy',()=>create(true))
 action('export',async()=>{
  const res=await fetch(base+'api/export')
  if(!res.ok){
   let message='Cannot export project'
   try{const body=await res.json();if(typeof body?.error==='string')message=body.error}catch{}
   throw Error(message)
  }
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([JSON.stringify(await res.json(),null,2)],{type:'application/json'}))
  link.download='project-'+client.head.projectId.slice(0,8)+'.json'
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
 })
}

try{
 await start()
 const bundle=document.createElement('script')
 bundle.src=script.getAttribute('data-bundle')
 document.body.append(bundle)
}catch(error){
 const alert=document.createElement('p')
 alert.style.cssText='position:fixed;inset:25%;padding:20px;background:white;color:#193852;z-index:1001'
 const detail=error instanceof Error&&/^(Unavailable dependency |Unsupported |Broken editor )/.test(error.message)?error.message+' ':''
 alert.textContent='Cannot open project. '+detail+'Restart the project server and reopen its printed URL. '
 const retry=document.createElement('button')
 retry.textContent='Retry';retry.onclick=()=>location.reload()
 alert.append(retry);document.body.append(alert)
}
