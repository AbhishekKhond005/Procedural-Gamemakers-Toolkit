// @ts-check
import {randomUUID} from 'node:crypto'
import {closeSync,existsSync,fsyncSync,mkdirSync,openSync,readFileSync,renameSync,writeFileSync,unlinkSync} from 'node:fs'
import {dirname} from 'node:path'
import {parse,validateUnit} from '../map-maker/src/files.js'
import {valid as validTree} from '../grove/src/asset.js'
import {restore as restoreProps} from '../asset-maker/src/assets.js'
import '../gable/src/registry.js'
import '../gable/types/suburban.js'
import '../gable/types/apartments.js'
import '../gable/types/tenements.js'
import '../gable/types/petrol-pumps.js'
import '../gable/types/jewelry-shop-counteres.js'
import '../gable/types/construction-sites.js'
import {empty,restore as restoreHouses} from '../gable/src/catalogue.js'
import {safePath,uuid,collections} from './project-paths.mjs'
import {moduleFiles,buildManifest} from '../shared/build-tools.mjs'
import {validateEditor,validateEditorReferences,validateEditorItemReferences,allDocumentIds,
 createProjectExport,pinnedDependencies} from '../shared/core/contracts.js'
import {assertDependencies} from '../shared/core/dependencies.js'
import {migrateProjectRevision} from '../shared/core/migrations.js'

// Match the registry order used to bundle Map Maker and the generators.
for(const source of ['grove','asset-maker','gable'])
 for(const file of moduleFiles(source))await import(new URL('../'+file,import.meta.url).href)

function key(id){
 if(typeof id!=='string'||!uuid.test(id))throw Error('Invalid ID')
 return id
}
function object(value){
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Expected object')
 return value
}
// Toolkit catalogue IDs are UUIDs. Legacy design IDs stay inside the payload.
function validate(keys,collection,id,value){
 object(value)
 if(collection==='prefabs'&&validateUnit(value).assetId!==id)throw Error('Unit ID mismatch')
 if(collection!=='assets')return
 if(id===keys.props)restoreProps(value)
 if(id===keys.gable)restoreHouses(empty(),structuredClone(value))
 if(id===keys.grove){
   if(!Array.isArray(value.items)||!value.items.every(i=>validTree(i.asset))||
      new Set(value.items.map(i=>i.asset.assetId)).size!==value.items.length)throw Error('Invalid tree library')
 }
}
function read(path){return JSON.parse(readFileSync(path,'utf8'))}
function write(path,data){
 const tmp=safePath(dirname(path),randomUUID()+'.tmp')
 const fd=openSync(tmp,'wx')
 try{writeFileSync(fd,JSON.stringify(data));fsyncSync(fd)}finally{closeSync(fd)}
 renameSync(tmp,path)
}

/** @param {string} root canonical project folder
 * @param {()=>void} [beforePublish] test interruption point
 * @param {object} [settings] inherited catalogue keys for a project copy */
export function store(root,beforePublish=()=>{},settings=undefined){
 const path=(...parts)=>safePath(root,...parts)
 const manifest=()=>path('project.json')
 const revision=id=>path('revisions',key(id)+'.json')
 function version(collection,id,rev){
   if(!collections.has(collection))throw Error('Invalid collection')
   return path(collection,key(id),key(rev)+'.json')
 }
 function head(){
   const h=read(manifest())
   if(h.schema!==1)throw Error('Unsupported project')
   key(h.projectId);key(h.activeWorldId);key(h.head)
   return h
 }
 function load(id){
   const snapshot=migrateProjectRevision(read(revision(id)))
   if(snapshot.id!==id)throw Error('Mismatched revision')
   const values={}
   for(const [collection,refs] of Object.entries(snapshot.catalogue))
     for(const [id,rev] of Object.entries(refs))
       (values[collection]??={})[id]=read(version(collection,id,rev))
   validateSnapshot(snapshot)
   return {...snapshot,values}
 }
 function validateSnapshot(snapshot){
  if(snapshot.world!==null&&snapshot.world!==undefined){
   assertDependencies(snapshot.world,{manifest:buildManifest()})
   parse(JSON.stringify(snapshot.world))
   const state=validateEditorReferences(snapshot.editor??{},snapshot.world)
   validateEditorItemReferences(state,allDocumentIds(snapshot.world))
  }else validateEditor(snapshot.editor??{})
 }
 function exportProject(id=null){
  const snapshot=load(id??head().head)
  if(snapshot.world===null||snapshot.world===undefined)throw Error('No map to export')
  return createProjectExport({map:snapshot.world,editor:snapshot.editor,
   dependencies:pinnedDependencies(snapshot,buildManifest())})
 }
 // A second server pointed at the same directory must also compare under the lock.
 function locked(action){
   const lock=path('publish.lock')
   const fd=openSync(lock,'wx')
   try{writeFileSync(fd,String(process.pid));return action()}
   finally{closeSync(fd);unlinkSync(lock)}
 }
 function commit(expected,input){
   return locked(()=>{
     const current=head()
     if(expected!==current.head)return null
     object(input)
     if(!['restore','world','editor','changes'].some(k=>Object.hasOwn(input,k)))throw Error('Empty update')
     const previous=load(current.head)
     const base=input.restore?load(key(input.restore)):previous
     const id=randomUUID(),catalogue=structuredClone(base.catalogue)
     const world=Object.hasOwn(input,'world')?input.world:base.world
     if(world!==null){
       assertDependencies(world,{manifest:buildManifest()})
       parse(JSON.stringify(world))
     }
     const rawEditor=object(input.editor??base.editor)
     const editor=world!==null?validateEditorReferences(rawEditor,world):validateEditor(rawEditor)
     if(world!==null)validateEditorItemReferences(editor,allDocumentIds(world))
     const changes=input.changes??[]
     if(!Array.isArray(changes))throw Error('Invalid changes')
     const pending=changes.map(({collection,id:asset,value})=>{
       const file=version(collection,asset,id)
       try{validate(current.settings.catalogues,collection,asset,value)}
       catch{throw Error('Invalid record '+asset)}
       if(catalogue[collection]?.[asset]===id)throw Error('Duplicate change')
       ;(catalogue[collection]??={})[asset]=id
       return {file,value}
     })
     const snapshot={id,parent:current.head,created:new Date().toISOString(),world,catalogue,editor,
       restoredFrom:input.restore??null}
     for(const {file,value} of pending){
       mkdirSync(dirname(file),{recursive:true})
       write(file,value)
     }
     write(revision(id),snapshot)
     beforePublish()
     const next={...current,head:id}
     write(manifest(),next)
     return next
   })
 }
 if(!existsSync(manifest()))locked(()=>{
   for(const name of ['revisions',...collections,'thumbnails','build'])mkdirSync(path(name),{recursive:true})
   const id=randomUUID()
   write(revision(id),{id,parent:null,created:new Date().toISOString(),world:null,catalogue:{},editor:{}})
   write(manifest(),{schema:1,projectId:randomUUID(),activeWorldId:randomUUID(),head:id,
     settings:settings??{catalogues:{gable:randomUUID(),grove:randomUUID(),props:randomUUID()}}})
 })
 head()
 return {head,load,commit,exportProject}
}
