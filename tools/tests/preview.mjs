import test from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {mkdtempSync,copyFileSync,readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {matches} from '../../shared/preview.js'
import {build} from '../../gable/node_modules/esbuild/lib/main.js'
import {sceneUnits} from '../../shared/units.js'

const {chromium}=createRequire(new URL('../../map-maker/package.json',import.meta.url))('playwright-core')
const launch=()=>chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
const folder=mkdtempSync(join(tmpdir(),'city-preview-'))
const garden=join(folder,'Garden District.json')
copyFileSync('map-maker/examples/Garden District.json',garden)
console.log('Preview checks',folder)

test('seed 21 neighbourhood starting point',()=>{
 const file=join(folder,'District-21-dense.json')
 copyFileSync('map-maker/examples/District-21-dense.json',file)
 const doc=JSON.parse(readFileSync(file))
 // Camera target in legacy XZ scene units, retaining all through-roads.
 const target=[42.86077372242389,16.614315100040983]
 assert.deepEqual(doc.objects.find(o=>doc.assets[o.assetKey].record.plan?.shop).position,target)
})

test('handshake binds the expected window, origin, token and transferred port',()=>{
 const peer={},session=crypto.randomUUID()
 const data={channel:'city-preview/1',session,type:'ready'}
 for(const url of ['file:///tool','http://localhost:9080/tool','https://example.org/tool']){
   const here=new URL(url),event={data,source:peer,origin:here.origin,ports:[]}
   const check=change=>matches({...event,...change},peer,session,'ready',here)
   assert.ok(check({}))
   for(const change of [{source:{}},{origin:'https://other.example'},{data:null},
     {data:{...data,session:crypto.randomUUID()}},{ports:[{}]}])assert.equal(check(change),false)
   assert.equal(check({origin:'null'}),here.protocol==='file:')
   assert.ok(matches({...event,data:{...data,type:'connect'},ports:[{}]},peer,session,'connect',here))
 }
})

test('Scene opens from the editor and receives committed history',async t=>{
 const browser=await launch()
 t.after(()=>browser.close())
 const plan=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[],downloads=[]
 plan.context().on('weberror',error=>errors.push(error.error().message))
 plan.on('download',d=>downloads.push(d.suggestedFilename()))
 // Test-only access to the real camera and generated root, as in tests/walk.mjs.
 const code=readFileSync('world-maker/src/app.js','utf8')+
   '\nwindow.inspectWorld=()=>({camera,controls,current,walk,accepted,environment})'
 const bundle=await build({stdin:{contents:code,resolveDir:resolve('world-maker/src')},
   bundle:true,write:false,loader:{'.glb':'binary'},nodePaths:[resolve('gable/node_modules')]})
 await plan.context().route('**/world.js*',route=>route.fulfill({
   contentType:'text/javascript',body:bundle.outputFiles[0].text}))
 await plan.addInitScript(()=>{
   window.sent=[]
   const post=MessagePort.prototype.postMessage
   MessagePort.prototype.postMessage=function(data,...args){
     if(data?.session&&data.map){
       window.planPort=this
       window.sent.push(data)
     }
     return post.call(this,data,...args)
   }
 })
 await plan.goto(pathToFileURL('map-maker/index.html').href)
 await plan.setInputFiles('#file',garden)
 await plan.locator('#undo:enabled').waitFor()
 const [scene]=await Promise.all([plan.waitForEvent('popup'),plan.click('#scene')])
 scene.on('download',d=>downloads.push(d.suggestedFilename()))
 const revision=async n=>{
   await scene.getByText('Current revision '+n,{exact:true}).waitFor({timeout:60000})
   await plan.waitForFunction(n=>document.querySelector('#scene').title==='Scene showing revision '+n,n)
 }
 const view=()=>scene.evaluate(()=>{
   const {camera,controls}=inspectWorld()
   return [camera.position.toArray(),controls.target.toArray(),camera.fov,document.querySelector('#time').dataset.preset]
 })
 const shot=name=>scene.screenshot({path:join(folder,name+'.png')})
 await revision(2)
 assert.match(await scene.innerText('#stats'),/^24 buildings/)
 await scene.click('#plus')
 await scene.click('#time')
 const bookmark=await view()
 await shot('garden')
 const {Camera}=await import('../../map-maker/src/camera.js')
 const cam=new Camera(),doc=JSON.parse(readFileSync(garden))
 cam.resize(1280,800)
 cam.fit(doc.landmass[0].points)
 const [x,y]=cam.project(doc.objects[0].position)
 await plan.keyboard.down('Alt')
 await plan.mouse.move(x,y)
 await plan.mouse.down()
 await plan.mouse.move(x+6,y)
 await plan.waitForTimeout(250)
 assert.equal(await plan.evaluate(()=>sent.length),1)
 await plan.mouse.up()
 await plan.keyboard.up('Alt')
 await revision(3)
 assert.deepEqual(await view(),bookmark)
 await shot('moved')
 await plan.click('#undo')
 await revision(4)
 await plan.click('#redo')
 await revision(5)
 assert.deepEqual(await view(),bookmark)
 const history=await plan.evaluate(()=>sent.map(({revision,map})=>[revision,map.objects[0].position]))
 assert.deepEqual(history.map(([r])=>r),[2,3,4,5])
 assert.notDeepEqual(history[1][1],history[0][1])
 assert.deepEqual(history[2][1],history[0][1])
 assert.deepEqual(history[3][1],history[1][1])
 // Bookmark above the boulevard, in scene units. Pick the road from overhead.
 await scene.evaluate(()=>{
   const {camera,controls,current}=inspectWorld()
   camera.position.set(20,180,10)
   controls.target.set(20,0,0)
   controls.update()
   window.playRoot=current.root.uuid
 })
 const overhead=await view()
 await scene.click('#walk')
 await scene.mouse.click(640,400)
 await scene.locator('body.walking').waitFor()
 await shot('play')
 assert.equal(await scene.evaluate(()=>document.pointerLockElement===null),true)
 await plan.bringToFront()
 await plan.mouse.click(...cam.project([20,0]))
 assert.equal(await plan.innerText('#selectedName'),'Road')
 const width=async(m,n)=>{
   await plan.fill('#width',String(m))
   await plan.locator('#width').blur()
   await scene.getByText('Playing 5 · Queued '+n).waitFor()
 }
 await width(16,6)
 await width(15,7)
 assert.equal(await scene.evaluate(()=>inspectWorld().current.root.uuid===playRoot&&inspectWorld().walk.active),true)
 assert.equal(await plan.getAttribute('#scene','title'),'Scene showing revision 5')
 await scene.bringToFront()
 await scene.keyboard.press('Escape')
 await revision(7)
 const restored=await view()
 for(const i of [0,1])for(const [axis,value] of restored[i].entries())assert.ok(Math.abs(value-overhead[i][axis])<1e-8)
 assert.deepEqual(restored.slice(2),overhead.slice(2))
 assert.ok(await scene.evaluate(width=>{
   const {accepted,current,walk}=inspectWorld()
   return !walk.active&&current.root.uuid!==playRoot&&JSON.parse(accepted.text).roads[0].width===width
 },sceneUnits(15)))
 await shot('road')
 await scene.click('#walk')
 await scene.keyboard.press('Enter')
 await scene.locator('body.walking').waitFor()
 await scene.evaluate(()=>{
   const {current}=inspectWorld()
   window.playRoot=current.root.uuid
   current.root.userData.temporary=true
 })
 await scene.keyboard.press('Escape')
 await scene.waitForFunction(()=>inspectWorld().current.root.uuid!==playRoot)
 await revision(7)
 assert.equal(await scene.evaluate(()=>inspectWorld().current.root.userData.temporary),undefined)
 await scene.reload()
 await revision(7)
 assert.deepEqual(await plan.evaluate(()=>sent.map(s=>s.revision)),[2,3,4,5,6,7,7])
 await plan.evaluate(()=>{
   const last=sent.at(-1)
   for(const change of [{revision:4},{revision:7},{revision:8,session:'wrong'},
      {revision:8,map:null},{revision:8.5}]){
     planPort.postMessage({...last,map:{format:'map-maker',version:1},...change})
   }
 })
 await scene.waitForTimeout(350)
 assert.equal(await scene.innerText('#revision'),'Current revision 7')
 const before=await view()
 await plan.evaluate(()=>planPort.postMessage({...sent[0],revision:8,map:{format:'map-maker',version:1}}))
 const failed=scene.getByText('Failed revision 8 · Showing 7',{exact:true})
 await failed.waitFor()
 await scene.click('#retry')
 await failed.waitFor()
 assert.deepEqual(await view(),before)
 assert.equal(await scene.evaluate(()=>inspectWorld().accepted.revision),7)
 assert.equal(await plan.getAttribute('#scene','title'),'Scene showing revision 7')
 const count=await plan.evaluate(()=>sent.length)
 await plan.click('#roads')
 await plan.mouse.click(500,400)
 await plan.mouse.move(610,410)
 await plan.waitForTimeout(220)
 await plan.keyboard.press('Escape')
 assert.equal(await plan.evaluate(()=>sent.length),count)
 // Two synchronous commits should recover the failed view in a single delivery.
 await plan.evaluate(()=>{
   document.querySelector('#undo').click()
   document.querySelector('#redo').click()
 })
 await revision(9)
 assert.deepEqual(await plan.evaluate(count=>sent.slice(count).map(s=>s.revision),count),[9])
 // Fail one candidate's first frame after generation, then retry that same revision.
 await scene.evaluate(()=>{
   const {environment,current}=inspectWorld()
   window.lastRoot=current.root.uuid
   const render=environment.render
   environment.render=()=>{
     environment.render=render
     throw Error('test draw failure')
   }
 })
 await plan.click('#undo')
 await scene.getByText('Failed revision 10 · Showing 9',{exact:true}).waitFor()
 assert.equal(await scene.evaluate(()=>inspectWorld().current.root.uuid===lastRoot),true)
 assert.equal(await plan.getAttribute('#scene','title'),'Scene showing revision 9')
 await scene.click('#retry')
 await revision(10)
 await plan.click('#redo')
 await revision(11)
 assert.deepEqual(errors,[])
 assert.deepEqual(downloads,[])
 // Explicit Save is still available, and the result opens without an opener.
 const [download]=await Promise.all([plan.waitForEvent('download'),plan.click('#save')])
 const standalone=await browser.newPage()
 standalone.on('pageerror',error=>errors.push(error.message))
 await standalone.goto(pathToFileURL('world-maker/index.html').href)
 await standalone.setInputFiles('#files',{name:'export.json',mimeType:'application/json',buffer:readFileSync(await download.path())})
 await standalone.waitForFunction(()=>document.querySelector('#stats').textContent.includes('24 buildings'))
 assert.equal(await standalone.innerText('#walk'),'Walk')
 assert.ok(await standalone.isVisible('#open'))
 assert.deepEqual(errors,[])
})
