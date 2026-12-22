// Run from grove. Compare identical camera paths and seeds across builds.
import {chromium} from '../../map-maker/node_modules/playwright-core/index.mjs'
import {build} from '../../gable/node_modules/esbuild/lib/main.js'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 for(const world of [false,true]){
 const dir=resolve(world?'../world-maker':'.'),p=await browser.newPage({viewport:{width:960,height:640}})
 p.on('pageerror',console.error)
 const source=readFileSync(resolve(dir,'src/app.js'),'utf8')
 const code=world?source+'\nwindow.check=()=>({current,T,camera,renderer,scene})':
 source.replace('function start(){','function start(){window.check=()=>({generate,tree,renderer,scene,camera,refresh})')
 const bundle=await build({stdin:{contents:code,resolveDir:resolve(dir,'src')},bundle:true,write:false,loader:{'.glb':'binary'},nodePaths:[resolve('../gable/node_modules')]})
 await p.route(world?/\/world\.js(?:\?|$)/:/\/grove\.js(?:\?|$)/,r=>r.fulfill({contentType:'text/javascript',body:bundle.outputFiles[0].text}))
 if(world)await p.route('**/maps.js',r=>r.fulfill({contentType:'text/javascript',body:'window.worldMaps=[{name:"bench",data:"'+readFileSync('../map-maker/maps/prototype2.json','base64')+'"}]'}))
 await p.goto(pathToFileURL(resolve(dir,'index.html')).href)
 if(world)await p.waitForSelector('#walk:enabled')
 await p.waitForTimeout(400)
 const result=await p.evaluate(world=>{
 const {generate,tree,current,T,camera,renderer,scene,refresh}=check()
 function bench(run,n){
  for(let i=0;i<4;i++)run(i)
  const start=performance.now()
  for(let i=0;i<n;i++)run(i)
  return (performance.now()-start)/n
 }
 if(!world){
  const settings=tree.userData
  return {oakMs:bench(()=>generate(settings),16),pineMs:bench(()=>generate({...settings,family:'Pine'}),16)}
 }
 const root=current.root,pine=root.children.find(o=>o.userData.family==='Pine')
 const ray=new T.Raycaster(),v=new T.Vector3()
 let hits=0
 const probe=i=>{
  const a=i*.22
  for(let k=0;k<6;k++){
   ray.set(v.copy(pine.position).add(new T.Vector3(Math.cos(a)*1.25,1.6+k*.06,Math.sin(a)*1.25)),
    new T.Vector3(-Math.cos(a),.3+Math.sin(i)*.24,-Math.sin(a)).normalize())
   ray.far=4.6
   hits+=Math.round((ray.intersectObject(root)[0]?.distance||0)*10000)
  }
 }
 camera.position.copy(pine.position).add(new T.Vector3(3,1.65,3))
 camera.fov=72
 camera.updateProjectionMatrix()
 camera.lookAt(pine.position.clone().add(new T.Vector3(0,3,0)))
 renderer.render(scene,camera)
 const sixRaysMs=bench(probe,40),indexed=hits
 root.traverse(m=>{if(m.isMesh&&m.parent.userData.family)delete m.raycast})
 hits=0
 const nativeMs=bench(probe,40)
 return {sixRaysMs,nativeMs,indexed,hits}
 },world)
 if(world)assert.equal(result.indexed,result.hits)
 console.log(result)
 const shot=await p.screenshot()
 console.log(world?'World':'Grove',createHash('sha256').update(shot).digest('hex'))
 await p.close()
 }
}finally{await browser.close()}
