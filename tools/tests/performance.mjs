import test from 'node:test'
import assert from 'node:assert/strict'
import {Cells} from '../../shared/cells.js'
import {estimate,choose} from '../../world-maker/src/budget.js'
test('expanded designs and concurrent budget',()=>{
 const cost=estimate({objects:Array(200).fill({category:'tree',assetKey:'oak'})},1024)
 assert.equal(cost.designs,1)
 assert.equal(choose(cost,'Auto',cost.safeMiB).safe,true)
 assert.throws(()=>choose(cost,'Full',cost.fullMiB-1))
 assert.throws(()=>choose(cost,'Safe',1))
})
test('seams, long crossings, stable order and exact scan parity',()=>{
 const grid=new Cells(),items=[]
 for(let i=-150;i<150;i++){
   const box={x:i,z:i-1,right:i+3,end:i+1}
   items.push(box);grid.add(box,box)
 }
 for(let i=-150;i<=150;i++){
   const b={x:i,z:i,right:i+57.6,end:i+57.6}
   const hit=a=>a.right>=b.x&&a.end>=b.z&&a.x<=b.right&&a.z<=b.end
   assert.deepEqual(grid.query(b).filter(hit),items.filter(hit))
 }
 assert.deepEqual(grid.query({x:-1e12,z:-1e12,right:1e12,end:1e12}),items)
})

import {historyEntry,restoreHistory} from '../../map-maker/src/history.js'
test('100 sparse undo and redo changes across checkpoints',()=>{
 let current={objects:Array.from({length:250},(_,i)=>({i}))}
 const past=[],future=[],initial=current
 for(let i=0;i<100;i++){
   const next={objects:current.objects.with(i,{i:-i})}
   past.push(historyEntry(current,next,{},i%10===0))
   current=next
 }
 const end=current
 while(past.length){
   const entry=past.pop(),next=restoreHistory(current,entry)
   future.push(historyEntry(current,next,{},!!entry.doc))
   current=next
 }
 assert.deepEqual(current,initial)
 while(future.length)current=restoreHistory(current,future.pop())
 assert.deepEqual(current,end)
})

import {neighbors} from '../../world-maker/src/layout.js'
test('wall candidate order, threshold and bounded overflow',()=>{
 assert.deepEqual([...neighbors(new Float64Array([0,0,1,2.5,0,1,5,0,1]))],[0,1,1,2])
 assert.equal(neighbors(new Float64Array(1200)),null)
})

import {Leases} from '../../world-maker/src/resources.js'
test('shared buffers survive pending cancellation and evict only at final release',()=>{
 let releases=0
 const buffer={dispose(){releases++}}
 const visible=new Leases(),pending=new Leases()
 visible.add('a',new Set([buffer]))
 visible.add('b',new Set([buffer]))
 pending.add('b',new Set([buffer]))
 pending.dispose()
 visible.release('a')
 assert.equal(releases,0)
 visible.release('b')
 visible.release('b')
 assert.equal(releases,1)
 visible.pin('a',180)
 visible.dispose()
 assert.equal(releases,2)
})

import {build} from '../../gable/node_modules/esbuild/lib/main.js'
import {resolve} from 'node:path'
import * as T from '../../gable/node_modules/three/build/three.module.js'
import {resources} from '../../world-maker/src/resources.js'
test('slot compaction, unit path pick, seam migration and unrelated cell identity',async()=>{
 const bundle=await build({entryPoints:['world-maker/src/batches.js'],nodePaths:[resolve('gable/node_modules')],
   bundle:true,format:'esm',write:false})
 const {batchWorld}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
 const root=new T.Group(),models=new Map(),geometry=new T.BoxGeometry(),material=new T.MeshStandardMaterial()
 for(const x of [1,2,3,60,61,120,121]){
   const model=new T.Group()
   model.position.x=x
   model.userData.instancePath='unit/'+x
   root.add(model)
   model.add(new T.Mesh(geometry,material))
   models.set(String(x),[model])
 }
 const manager=batchWorld(root,models,new Set(),true)
 root.leases=resources(root)
 manager.sync()
 const [model]=models.get('1'),mesh=model.children[0]
 const unrelated=manager.reverse.get(models.get('120')[0].children[0]).batch
 const ray=new T.Raycaster(new T.Vector3(1,3,0),new T.Vector3(0,-1,0))
 ray.editorBatches=true
 assert.equal(ray.intersectObject(manager.reverse.get(mesh).batch)[0].object.parent.userData.instancePath,'unit/1')
 model.visible=false
 manager.sync()
 assert.equal(manager.reverse.has(mesh),false)
 assert.equal(manager.reverse.get(models.get('2')[0].children[0]).index,0)
 model.visible=true
 for(const x of [62,1,62,1]){
   model.position.x=x;model.updateMatrixWorld(true)
   manager.move(model);manager.sync()
   assert.equal(manager.reverse.get(mesh).batch.count,3)
   assert.equal(manager.reverse.get(models.get('120')[0].children[0]).batch,unrelated)
   const owner=manager.owners.get(model)
   assert.equal(owner.key,x===1?'0,0':'1,0')
   assert.equal(manager.spatial.query({x:0,z:0,right:5,end:5}).includes(owner),x===1)
 }
 root.leases.dispose()
})

test('Auto releases distant ownership, keeps a selection pinned and restores nearby detail',async()=>{
 const bundle=await build({entryPoints:['world-maker/src/distance.js'],nodePaths:[resolve('gable/node_modules')],
   bundle:true,format:'esm',write:false})
 const {updateDistance}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
 const model=new T.Group(),mass=new T.Group(),camera=new T.PerspectiveCamera()
 const box=new T.Box3(new T.Vector3(-1,0,-1),new T.Vector3(1,2,1))
 const owner={id:'one',model,mass,box,shadows:[],shown:true,size:2}
 const manager={owners:new Map([[model,owner]]),batches:[],sync:()=>({}),spatial:new Cells()}
 manager.spatial.add(owner,{x:-1,right:1,z:-1,end:1})
 const leases=new Leases(),pinned=new Set(['one'])
 leases.add(model,new Set())
 const world={manager,leases,pinned,frame:0,pressure:0,settings:{cells:true,auto:true,bias:1,range:150,shadows:50}}
 const stats={evictions:0},renderer={shadowMap:{}}
 const run=n=>{for(let i=0;i<n;i++)updateDistance(world,camera,stats,renderer)}
 camera.position.z=500
 run(65)
 assert.equal(owner.shown,true)
 pinned.clear()
 run(65)
 assert.equal(stats.evictions,1)
 assert.equal(leases.entries.get(model).active,false)
 camera.position.z=5
 run(1)
 assert.equal(owner.shown,true)
 assert.equal(leases.entries.get(model).active,true)
 leases.dispose()
})
