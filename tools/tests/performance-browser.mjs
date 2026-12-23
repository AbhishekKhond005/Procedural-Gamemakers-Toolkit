import {chromium} from '../../gable/node_modules/playwright-core/index.mjs'
import {build} from '../../gable/node_modules/esbuild/lib/main.js'
import {tmpdir} from 'node:os'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:800,height:500}})
 page.setDefaultTimeout(180000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const code="import '../../asset-maker/extensions/building-utilities.js'\n"+readFileSync('world-maker/src/app.js','utf8')+
   '\nwindow.inspect=()=>({T,camera,controls,current,draw,setTime,focus,renderer,perf,loadSnapshot,accepted});editing={update(){}};acknowledge=()=>{}'
 const bundle=await build({stdin:{contents:code,resolveDir:resolve('world-maker/src')},
   bundle:true,write:false,loader:{'.glb':'binary'},nodePaths:[resolve('gable/node_modules')]})
 await page.route('**/world.js*',route=>route.fulfill({
   contentType:'text/javascript',body:bundle.outputFiles[0].text}))
 await page.addInitScript(()=>{
   const gl=WebGL2RenderingContext.prototype
   window.calls=0
   for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){
     const draw=gl[name]
     gl[name]=function(...args){window.calls++;return draw.apply(this,args)}
   }
 })
 await page.goto(new URL('../../world-maker/index.html',import.meta.url).href+'?'+(process.env.FLAGS||''))
 const ready=async()=>{
   await page.waitForFunction(()=>document.querySelector('#message').hidden||document.querySelector('#message.error'))
   if(await page.locator('#message.error').count())throw Error(await page.textContent('#message'))
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
 }
 await ready()
 if(process.env.MODE)await page.evaluate(mode=>document.querySelector("#qualityMode").value=mode,process.env.MODE)
 for(const id of process.argv.slice(2)){
   let buffer=readFileSync(id==='mixed-6x6-21'?tmpdir()+'/'+id+'.json':new URL('../../map-maker/examples/'+(id==='repeat'?'works-1x1-317':id)+'.json',import.meta.url))
   if(id==='repeat'){
     const doc=JSON.parse(buffer),o=doc.objects.find(p=>p.assetId.startsWith('hydrant-'))
     doc.objects=Array.from({length:64},(_,i)=>({...o,instanceId:'repeat-'+i,position:[o.position[0]+i%8*1.1,o.position[1]+Math.floor(i/8)*1.1]}))
     buffer=Buffer.from(JSON.stringify(doc))
   }
   await page.evaluate(()=>{window.calls=0})
   const start=Date.now()
   await page.setInputFiles('#files',{name:id+'.json',mimeType:'application/json',buffer})
   await ready()
   const result=await page.evaluate(()=>{
     const gl=document.querySelector('#scene canvas').getContext('webgl2')
     return {browser:navigator.userAgent,gpu:gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),calls,stats:document.querySelector('#stats').textContent,profile:window.cityMetrics?.()}
   })
   const ms=Date.now()-start
   const parity=await page.evaluate(()=>{
     const {T,current}=inspect()
     const entries=[],trees=[]
     for(const [id,models] of current.models)for(const m of models){
       entries.push([id,m.userData.instancePath,m.position.toArray(),m.rotation.y])
       if(m.children.some(c=>c.name==='Bark')){
         const ray=new T.Raycaster(m.position.clone().add(new T.Vector3(0,50,0)),new T.Vector3(0,-1,0))
         trees.push([id,ray.intersectObject(m)[0]?.distance])
       }
     }
     return {entries,trees,doors:current.moving.size}
   })
   result.identity=createHash('sha256').update(JSON.stringify(parity)).digest('hex')
   result.trees=parity.trees.length
   result.doors=parity.doors
   if(process.env.PARITY){
     result.images=[]
     for(const time of [0,2]){
       await page.evaluate(i=>inspect().setTime(i),time)
       await ready()
       const png=await page.screenshot({clip:{x:0,y:175,width:800,height:315},path:tmpdir()+'/'+id+'-'+time+'-'+(process.env.FLAGS||'batch')+'.png'})
       result.images.push(createHash('sha256').update(png).digest('hex'))
     }
     await page.evaluate(()=>inspect().setTime(0))
   }
   if(process.env.ROUTE)result.route=await page.evaluate(async repetitions=>{
     const {camera,controls,current,draw,setTime,focus,renderer}=inspect()
     const paths=[]
     const pivot=controls.target.clone(),offset=camera.position.clone().sub(pivot),axis=camera.up
     const wait=()=>new Promise(r=>requestAnimationFrame(r))
     for(let pass=0;pass<repetitions;pass++){
       const samples=[]
       setTime(0);focus('buildings')
       for(let i=0;i<36;i++){
         if(i===24)setTime(2)
         if(i>=4&&i<12){
           camera.position.copy(pivot);camera.position.y=1.6;camera.position.z+=i
           camera.lookAt(pivot.x,1.6,pivot.z)
         }else{
           camera.position.copy(offset).applyAxisAngle(axis,i<4?0:(i-12)*Math.PI/12).add(pivot)
           camera.lookAt(pivot)
         }
         const start=performance.now()
         draw()
         await wait()
         samples.push(performance.now()-start)
       }
       samples.sort((a,b)=>a-b)
       paths.push({median:samples[18],p95:samples[34],max:samples[35]})
     }
     setTime(0);focus('buildings');await wait()
     return paths
   },Number(process.env.ROUTE))
   if(process.env.CYCLES)result.cycles=await page.evaluate(async({map,count})=>{
     const {loadSnapshot}=inspect()
     const edited=structuredClone(map)
     const o=edited.objects.find(o=>o.category==='prop'&&inspect().current.models.get(o.instanceId)[0]?.userData.staticProp)
     if(!o)throw Error('Missing static prop')
     o.rotation+=.01
     const original=JSON.stringify(map),changed=JSON.stringify(edited)
     let rev=1
     const samples=[]
     for(let i=0;i<count;i++){
       const root=inspect().current.root
       await loadSnapshot(changed,rev++)
       if(inspect().current.root!==root||inspect().perf.stats.moved!==1||inspect().accepted?.text!==changed)throw Error('Incremental edit failed '+JSON.stringify({root:inspect().current.root===root,moved:inspect().perf.stats.moved,accepted:inspect().accepted?.text===changed,id:o.instanceId,status:document.querySelector('#message').textContent}))
       await loadSnapshot(original,rev++)
       if(inspect().accepted.text!==original)throw Error('Undo failed')
       await loadSnapshot(original,rev++,undefined,false,true)
       if(inspect().accepted.revision!==rev-1)throw Error('Reload failed')
       samples.push({...inspect().renderer.info.memory})
     }
     if(count>=3&&JSON.stringify(samples.at(-1))!==JSON.stringify(samples.at(-3)))throw Error('Unsettled resources '+JSON.stringify(samples))
     const accepted=inspect().accepted
     document.querySelector('#budget').value=1
     await loadSnapshot(original,rev++,undefined,false,true)
     if(inspect().accepted!==accepted||!document.querySelector('#message.error'))throw Error('Budget guard failed')
     document.querySelector('#budget').value=3072
     const stale=loadSnapshot(original,rev++,undefined,false,true)
     // Start a replacement after the candidate has entered generation.
     await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
     await Promise.all([stale,loadSnapshot(changed,rev++)])
     if(inspect().accepted.text!==changed)throw Error('Stale publication')
     const committed=inspect().accepted
     await loadSnapshot('{"format":"map-maker","version":1}',rev++)
     if(inspect().accepted!==committed)throw Error('Invalid map committed')
     await loadSnapshot(changed,rev++,undefined,false,true)
     if(inspect().current.source.objects.find(p=>p.instanceId===o.instanceId).rotation!==o.rotation)throw Error('Reopen lost rotation')
     return {count,first:samples[0],last:samples.at(-1)}
   },{map:JSON.parse(buffer),count:Number(process.env.CYCLES)})
   if(process.env.RECOVER){
     await page.evaluate(()=>{
       const ext=inspect().renderer.getContext().getExtension('WEBGL_lose_context')
       if(!ext)throw Error('No context loss extension')
       ext.loseContext();setTimeout(()=>ext.restoreContext(),400)
     })
     await page.waitForFunction(()=>document.querySelector('#message').textContent.includes('Graphics restored'))
     await page.click('#safePreview')
     await ready()
     assert.equal(await page.evaluate(()=>inspect().current.safe),true)
     result.restored=true
   }
   if(process.env.SHOTS)await page.screenshot({path:tmpdir()+'/'+id+'.png'})
   console.log(JSON.stringify({id,ms,...result}))
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
