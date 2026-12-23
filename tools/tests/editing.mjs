import test from 'node:test'
import assert from 'node:assert/strict'
import {candidate,dispatcher} from '../../map-maker/src/commands.js'
import {blank,serialize,parse} from '../../map-maker/src/files.js'
import {derive} from '../../map-maker/src/tools/road.js'
import {instance} from '../../map-maker/src/tools/place.js'
import {assetOf} from '../../grove/src/asset.js'
import {generate} from '../../grove/src/tree.js'
import {createEditorState} from '../../shared/core/contracts.js'
import {sceneUnits} from '../../shared/units.js'
import {families} from '../../grove/src/families.js'
import {createRequire} from 'node:module'
import {mkdtempSync,readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {startProject} from '../project-server.mjs'
import {build} from '../../gable/node_modules/esbuild/lib/main.js'
import {assetOf as prop} from '../../asset-maker/src/assets.js'
const {chromium}=createRequire(new URL('../../map-maker/package.json',import.meta.url))('playwright-core')

function fixture(){
 const doc=blank()
 doc.land=[{id:'lot',points:[[-30,-25],[30,-25],[30,25],[-30,25]]}]
 doc.roads=[{id:'street',type:'local',width:6,points:[[0,-30],[0,30]]}]
 for(const [i,position] of [[-14,0],[-14,6],[20,-12]].entries()){
   const asset=assetOf(generate({family:Object.keys(families)[0],seed:21+i,height:5,season:'Summer',spread:1,density:1,size:1}))
   const o={...instance(asset,position),instanceId:'tree-'+i,rotation:30}
   doc.assets[o.assetKey]=asset
   doc.objects.push(o)
 }
 return doc
}
const portable=doc=>serialize(doc,derive(doc))
const command=(action,ids=['tree-0'],payload={})=>({baseRevision:1,action,ids,payload})
test('dispatch rejects stale, busy, unknown and locked targets without a partial commit',()=>{
 const doc=fixture(),original=structuredClone(doc)
 const editor=createEditorState({items:{'tree-0':{group:'tree-0'},'tree-1':{group:'tree-0',locked:true}}})
 let busy=false,count=0
 const dispatch=dispatcher({state:()=>({doc,editor}),revision:()=>1,busy:()=>busy,commit:()=>count++})
 assert.throws(()=>dispatch({...command('delete'),baseRevision:0}),/changed/)
 assert.throws(()=>dispatch(command('transform')),/Locked/)
 assert.throws(()=>dispatch(command('delete',['missing'])),/Unknown/)
 busy=true
 assert.throws(()=>dispatch(command('unlock')),/Finish/)
 assert.equal(count,0)
 assert.deepEqual(doc,original)
})
test('rotated group, invalid road, duplicate metadata and replacement identity',()=>{
 const doc=fixture()
 const editor=candidate(doc,createEditorState(),1,command('group',['tree-0','tree-1'])).editor
 const move=x=>candidate(doc,editor,1,command('transform',undefined,{offset:[x,0],yaw:90}))
 assert.throws(()=>parse(JSON.stringify(portable(move(14).doc))),/roads/)
 const moved=move(24)
 assert.deepEqual(moved.doc.objects.slice(0,2).map(o=>o.position.map(Math.round)),[[10,0],[16,0]])
 assert.equal(moved.doc.objects[1].rotation,120)
 const copy=candidate(doc,editor,1,command('duplicate',undefined,{offset:[7,0]}))
 const [a,b]=copy.selection.ids
 assert.equal(copy.editor.items[b].group,a)
 assert.notEqual(a,'tree-0')
 const asset=doc.assets[doc.objects[2].assetKey]
 const replaced=candidate(doc,createEditorState(),1,command('replace',undefined,{asset}))
 assert.deepEqual(replaced.doc.objects[0],{...doc.objects[2],position:[-14,0],instanceId:'tree-0'})
 parse(JSON.stringify(portable(replaced.doc)))
})

test('Plan and Scene share a single edit history across a real project reload',async t=>{
 const folder=mkdtempSync(join(tmpdir(),'city-editing-'))
 console.log('Editing checks',folder)
 const {origin,close}=await startProject(join(folder,'project'))
 t.after(close)
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
 t.after(()=>browser.close())
 const ctx=await browser.newContext({viewport:{width:1440,height:900}})
 const errors=[]
 ctx.on('weberror',e=>{console.error(e.error());errors.push(e.error().message)})
 // Test build exposes read-only observations and a deterministic camera.
 const code=readFileSync('world-maker/src/app.js','utf8')+
   '\nimport {surfaceCorrection} from "./transform.js";window.inspect=()=>({current,camera,controls,scene,accepted,T,walk,surfaceCorrection})'
 const bundle=await build({stdin:{contents:code,resolveDir:resolve('world-maker/src')},
   bundle:true,write:false,loader:{'.glb':'binary'},nodePaths:[resolve('gable/node_modules')]})
 await ctx.route('**/world.js*',r=>r.fulfill({contentType:'text/javascript',body:bundle.outputFiles[0].text}))
 const plan=await ctx.newPage()
 await plan.goto(origin+'/')
 await plan.setInputFiles('#file',{name:'road.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(portable(fixture())))})
 await plan.waitForSelector('#undo:enabled')
 const open=async()=>{
   const [s]=await Promise.all([plan.waitForEvent('popup'),plan.click('#scene')])
   await s.getByText('Current revision 2',{exact:true}).waitFor()
   await s.click('#editScene')
   return s
 }
 let s=await open()
 const shot=name=>s.screenshot({path:join(folder,name+'.png')})
 const rev=n=>s.getByText('Current revision '+n,{exact:true}).waitFor({timeout:15000})
 const row=id=>s.locator('#hierarchy [data-id="tree-'+id+'"]')
 const selected=n=>s.locator('#count').filter({hasText:n+' selected'}).waitFor()
 const data=()=>s.evaluate(()=>inspect().current.source.objects)
 const camera=()=>s.evaluate(()=>{
   const {camera,controls}=inspect()
   controls.target.set(0,0,0);camera.position.set(0,60,28);controls.update()
 })
 const point=(x,z,h=0)=>s.evaluate(([x,z,h])=>{
   const {camera,T}=inspect()
   camera.updateMatrixWorld()
   const p=new T.Vector3(x,h,z).project(camera)
   return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]
 },[x,z,h])
 try{
   await camera()
   const gaps=await s.evaluate(([near,far])=>{
     const {surfaceCorrection,T}=inspect()
     const box=new T.Box3(new T.Vector3(-1,-1,-1),new T.Vector3(1,1,1))
     const plane=new T.Mesh(new T.BoxGeometry(2,2,2),new T.MeshBasicMaterial())
     return [near,far].map(gap=>{
       plane.position.x=2+gap;plane.updateMatrixWorld()
       return surfaceCorrection(box,[plane],false,0).x
     })
   },[sceneUnits(.079),sceneUnits(.081)])
   assert.ok(Math.abs(gaps[0]-sceneUnits(.079))<1e-7)
   assert.equal(gaps[1],0)
   await s.mouse.click(...await point(-14,0,3))
   await selected(1)
   assert.equal(await row(0).getAttribute('aria-pressed'),'true')
   await row(1).click({modifiers:['Shift']})
   await selected(2)
   assert.equal(await plan.innerText('#selectedName'),'2 selected')
   await s.click('#groupSelection');await rev(3)
   await s.click('#views summary')
   await s.fill('#markName','Boulevard')
   await s.click('#storeView');await rev(4)
   await s.click('#isolate');await rev(5)
   assert.equal(await s.evaluate(()=>inspect().current.models.get('tree-2')[0].visible),false)
   await s.click('#isolate');await rev(6)
   await s.click('#hide');await rev(7)
   assert.equal(await s.evaluate(()=>inspect().current.models.get('tree-1')[0].visible),false)
   await s.click('#hide');await rev(8)
   await shot('group')
   const drag=async(x,cancel=false)=>{
     const [a,b]=await point(-14,0,-.018)
     const [to]=await point(x,0,-.018)
     await s.mouse.move(a+42,b)
     await s.mouse.down()
     assert.equal(await s.evaluate(()=>inspect().controls.enabled),false)
     await s.mouse.move(to+42,b,{steps:6})
     if(cancel)await s.keyboard.press('Escape')
     await s.mouse.up()
     assert.equal(await s.evaluate(()=>inspect().controls.enabled),true)
   }
   await drag(8,true)
   assert.deepEqual((await data())[0].position,[-14,0])
   await drag(0)
   await s.locator('#editNotice').filter({hasText:'roads'}).waitFor({timeout:4000})
   assert.deepEqual((await data())[0].position,[-14,0])
   await drag(9)
   await rev(9)
   const moved=await data()
   assert.ok(Math.abs(moved[0].position[0]-9)<.12)
   assert.equal(moved[0].position[0],moved[1].position[0])
   await plan.click('#undo');await rev(10)
   assert.deepEqual((await data())[0].position,[-14,0])
   await s.click('#forward');await rev(11)
   assert.deepEqual(await data(),moved)
   await shot('moved')
   await s.click('#groupSelection');await rev(12)
   await row(0).click();await selected(1)
   await s.fill('#yaw','45')
   await s.fill('#height','0.25')
   await s.click('#applyPose');await rev(13)
   const raised=(await data())[0]
   assert.equal(raised.rotation,45)
   assert.equal(raised.elevation,sceneUnits(.25))
   await s.click('#duplicate');await rev(14)
   const before=(await data()).at(-1)
   assert.notEqual(before.instanceId,raised.instanceId)
   await s.click('#design summary')
   await s.selectOption('#replacement',{label:'Oak-23'})
   await s.click('#applyAsset');await rev(15)
   const after=(await data()).at(-1)
   assert.deepEqual(after,{...before,assetKey:(await data())[2].assetKey,assetId:'Oak-23',seed:23})
   await s.click('#lock');await rev(16)
   assert.ok(await s.isDisabled('#remove'))
   await plan.keyboard.press('Delete')
   await plan.click('#undo');await rev(17)
   assert.equal(await s.innerText('#lock'),'Lock')
   assert.deepEqual((await data()).at(-1),after)
   await s.fill('#filter','Oak-23')
   await s.keyboard.press('Delete')
   assert.equal(await s.locator('#hierarchy button').count(),2)
   await s.fill('#filter','')
   const [source]=await Promise.all([s.waitForEvent('popup'),s.click('#source')])
   await source.waitForSelector('#returnCopy')
   assert.equal(await source.inputValue('#seed'),'23')
   await source.fill('#seed','317')
   await source.click('#returnCopy')
   await s.waitForSelector('#replacement option[value=copy]',{state:'attached'})
   assert.equal((await data()).at(-1).seed,23)
   await s.click('#applyAsset');await rev(18)
   const edited=(await data()).at(-1)
   assert.equal(edited.seed,317)
   assert.equal(edited.instanceId,after.instanceId)
   assert.equal((await data())[2].seed,23)
   await source.close()
   await s.click('#remove');await rev(19)
   assert.equal((await data()).length,3)
   await s.click('#back');await rev(20)
   assert.deepEqual((await data()).at(-1),edited)
   await s.click('#walk')
   await s.mouse.click(...await point(0,0))
   await s.waitForSelector('body.walking')
   await s.keyboard.press('Delete')
   await s.keyboard.press('Control+z')
   await s.keyboard.press('Escape')
   await rev(20)
   await plan.keyboard.press('Control+s')
   await plan.locator('#project #picker').filter({hasText:/^Project · Saved$/}).waitFor()
   await s.close()
   await plan.reload()
   await plan.locator('#stats').filter({hasText:'4 placed'}).waitFor()
   s=await open()
   assert.deepEqual((await data()).at(-1),edited)
   await selected(1)
   await s.click('#views summary')
   assert.equal(await s.innerText('#marks'),'Boulevard')
   await s.click('#recall')
   const restored=await s.evaluate(()=>inspect().camera.position.toArray())
   assert.ok(restored.every((v,i)=>Math.abs(v-[0,60,28][i])<1e-7))
   await shot('reopened')
   assert.deepEqual((await data())[1],moved[1])
   await s.close()
   // Unit child hits own the parent. Exercise each other generator with untouched source records.
   const composite=fixture(),unitDoc=fixture()
   const garden=JSON.parse(readFileSync('map-maker/examples/Garden District.json'))
   const house=garden.assets[garden.objects[0].assetKey]
   unitDoc.land[0].points=[[-4,-4],[4,-4],[4,4],[-4,4]]
   unitDoc.roads=[];unitDoc.objects=unitDoc.objects.slice(0,1)
   unitDoc.objects[0].position=[0,0]
   unitDoc.objects[0].instanceId='oak/child'
   const outline=[[unitDoc.land[0].points]],assetId=crypto.randomUUID()
   const unit={category:'unit',assetId,seed:0,generatorVersion:'workbench/1',
     record:{name:'Tree patch',doc:unitDoc},silhouette:{id:assetId,width:8,depth:8,height:5,
       layers:{plot:outline,footprint:outline}}}
   composite.land[0].points=[[-80,-50],[80,-50],[80,50],[-80,50]]
   composite.roads=[];composite.objects=[];composite.assets={}
   for(const [asset,x] of [[house,-35],[unit,0],[prop('street-l'),28]]){
     const o={...instance(asset,[x,0]),instanceId:asset.category}
     composite.objects.push(o);composite.assets[o.assetKey]=asset
   }
   await plan.setInputFiles('#file',{name:'mixed.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(portable(composite)))})
   await plan.locator('#stats').filter({hasText:'3 placed'}).waitFor()
   const [mixed]=await Promise.all([plan.waitForEvent('popup'),plan.click('#scene')])
   s=mixed
   await rev(3);await s.click('#editScene');await camera()
   await s.mouse.click(...await point(0,0,3))
   await selected(1)
   assert.equal(await s.evaluate(()=>inspect().accepted.editor.selection.id),'unit')
   assert.equal(await s.evaluate(()=>inspect().current.models.get('unit')[0].userData.instancePath),'unit/oak%2Fchild')
   await s.click('#design summary')
   for(const [id,tool] of [['unit','asset-workbench'],['prop','asset-maker'],['house','gable']]){
     await s.click('#hierarchy [data-id="'+id+'"]')
     await s.waitForFunction(id=>inspect().accepted.editor.selection.id===id,id)
     assert.equal(await s.isDisabled('#lift'),id!=='prop')
     const [owner]=await Promise.all([s.waitForEvent('popup'),s.click('#source')])
     await owner.waitForSelector('#returnCopy',{timeout:20000})
     assert.ok(owner.url().includes('/'+tool+'/index.html#source='))
     await owner.click('#returnCopy')
     await s.waitForSelector('#replacement option[value=copy]',{state:'attached',timeout:6000})
     await owner.close()
   }
   assert.deepEqual(await data(),composite.objects)
   assert.deepEqual(errors,[])
 }catch(error){
   await shot('failure')
   console.log(await s.locator('body').innerText())
   throw error
 }
})
