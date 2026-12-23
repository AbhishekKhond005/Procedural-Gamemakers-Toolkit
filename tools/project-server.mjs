// @ts-check
import {createServer} from 'node:http'
import {randomUUID} from 'node:crypto'
import {mkdirSync,realpathSync,readFileSync,readdirSync,existsSync} from 'node:fs'
import {resolve,extname} from 'node:path'
import {safePath,uuid} from './project-paths.mjs'
import {store} from './project-store.mjs'
import {fileURLToPath} from 'node:url'

const toolkit=fileURLToPath(new URL('../',import.meta.url))
const bundles={'map-maker':'map','world-maker':'world',gable:'gable',grove:'grove',
 'asset-maker':'assets','asset-workbench':'workbench'}
const files=new Set(['shared/project-ui.js','shared/project-client.js','world-maker/maps.js','gable/src/registry.js',
 ...['suburban','apartments','tenements','petrol-pumps','jewelry-shop-counteres','construction-sites'].map(f=>'gable/types/'+f+'.js')])
for(const [app,bundle] of Object.entries(bundles))
 for(const name of ['index.html','style.css',bundle+'.js'])files.add(app+'/'+name)
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css'}
async function body(req){
 const chunks=[]
 let bytes=0
 for await(const chunk of req){
   bytes+=chunk.length
   if(bytes>64*1024*1024)throw Error('Project request exceeds 64 MiB')
   chunks.push(chunk)
 }
 return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

/** @param {string} directory @param {{beforePublish?:()=>void}} [options] */
export async function startProject(directory,options={}){
 mkdirSync(directory,{recursive:true})
 const root=realpathSync.native(directory),token=randomUUID()
 const base=realpathSync.native(toolkit)
 const main=store(root,options.beforePublish)
 const copies=()=>safePath(root,'projects')
 mkdirSync(copies(),{recursive:true})
 const projects=new Map([['',main]])
 for(const id of readdirSync(copies()).filter(id=>uuid.test(id))){
   const folder=safePath(copies(),id)
   if(existsSync(safePath(folder,'project.json')))projects.set(id,store(folder))
 }
 const streams=new Map()
 let origin=''
 const server=createServer(async(req,res)=>{
   res.setHeader('Cache-Control','no-store')
   res.setHeader('X-Content-Type-Options','nosniff')
   res.setHeader('X-Frame-Options','SAMEORIGIN')
   res.setHeader('Cross-Origin-Resource-Policy','same-origin')
   const reply=(status,body)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(body))}
   const deny=()=>reply(403,{error:'Forbidden'})
   let url=(req.url||'').split('?')[0]
   if('http://'+req.headers.host!==origin||req.headers.origin!==undefined&&req.headers.origin!==origin||
      req.headers['sec-fetch-site']==='cross-site')return deny()
   if(req.method!=='GET'&&req.headers['x-project-token']!==token)return deny()
   try{
     const prefix=url.match(/^\/p\/([0-9a-f-]+)\//)
     const project=projects.get(prefix?.[1]??'')
     if(!project)return reply(404,{error:'Unknown project'})
     if(prefix)url=url.slice(prefix[0].length-1)
     if(url==='/'&&req.method==='GET'){
       res.writeHead(302,{Location:'map-maker/index.html'});return res.end()
     }
     if(url==='/api/projects'&&req.method==='GET')
       return reply(200,[...projects].map(([id,p])=>({path:id?'/p/'+id+'/':'/',id:p.head().projectId})))
     if(url==='/api/projects'&&req.method==='PUT'){
       const input=await body(req)
       const source=input.copy?project.load(req.headers['if-match']):null
       const id=randomUUID(),folder=safePath(copies(),id)
       mkdirSync(folder)
       const copy=store(folder,undefined,source?project.head().settings:undefined)
       if(source){
         const changes=Object.entries(source.values).flatMap(([collection,records])=>
           Object.entries(records).map(([id,value])=>({collection,id,value})))
         for(const change of input.changes||[]) {
           const i=changes.findIndex(c=>c.collection===change.collection&&c.id===change.id)
           if(i>=0)changes.splice(i,1)
           changes.push(change)
         }
         copy.commit(copy.head().head,{world:Object.hasOwn(input,'world')?input.world:source.world,
           editor:input.editor??source.editor,changes})
       }
       projects.set(id,copy)
       return reply(201,{path:'/p/'+id+'/'})
     }
     if(req.method==='GET'&&url==='/api/head'){
       res.setHeader('X-Project-Token',token)
       return reply(200,project.head())
     }
     if(req.method==='GET'&&url==='/api/export')
       return reply(200,project.exportProject())
     const id=url.slice('/api/revisions/'.length)
     if(req.method==='GET'&&url.startsWith('/api/revisions/')&&uuid.test(id))
       return reply(200,project.load(id))
     if(req.method==='GET'&&url==='/api/events'){
       res.writeHead(200,{'Content-Type':'text/event-stream'})
       streams.set(res,project)
       res.on('close',()=>streams.delete(res))
       return res.write('data: '+JSON.stringify(project.head())+'\n\n')
     }
     if(req.method==='PUT'&&url==='/api/head'){
       const input=await body(req)
       const next=project.commit(req.headers['if-match'],input)
       if(!next)return reply(409,project.head())
       for(const [stream,owner] of streams)if(owner===project)stream.write('data: '+JSON.stringify(next)+'\n\n')
       return reply(200,next)
     }
     const file=url.slice(1)
     if(req.method==='GET'&&url.startsWith('/')&&files.has(file)){
       const data=readFileSync(safePath(base,...file.split('/')))
       res.writeHead(200,{'Content-Type':mime[extname(file)]+'; charset=utf-8'})
       if(file.endsWith('/index.html')){
         // Only the loopback server boots the project client before the app bundle.
         const bundle=bundles[file.split('/')[0]]+'.js'
         return res.end(data.toString().replace('<script src="'+bundle,
           '<script type="module" src="/shared/project-ui.js" data-bundle="'+bundle))
       }
       return res.end(data)
     }
     reply(404,{error:'Unknown path'})
   }catch(error){
     const message=error instanceof Error?error.message:''
     const reason=/^Invalid record [a-f0-9-]{36}$/.test(message)?message:
       /^(No map to export|Unavailable dependency|Unsupported |Broken editor |Invalid editor |Invalid placement or missing asset|Expected a Map Maker|Missing or duplicate ID|Invalid (land outline|road|elevation|workbench unit|Grove tree|Asset Maker asset|or unknown road)|Incomplete house data|Nested units|Missing map data|This build does not support )/.test(message)
       ?message:'Invalid project path or data'
     reply(400,{error:reason})
   }
 })
 await new Promise((accept,reject)=>server.once('error',reject).listen(0,'127.0.0.1',()=>accept(undefined)))
 const address=server.address()
 if(!address||typeof address==='string')throw Error('Loopback listener unavailable')
 origin='http://127.0.0.1:'+address.port
 return {origin,root,close:()=>{server.close();server.closeAllConnections()}}
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [, ,flag,path]=process.argv
 if(flag!=='--project'||!path)throw Error('Usage: node tools/project-server.mjs --project projects/demo')
 const project=await startProject(path)
 console.log('Open '+project.origin+'/')
}
