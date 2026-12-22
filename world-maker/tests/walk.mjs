import {chromium} from '../../gable/node_modules/playwright-core/index.mjs'
import {build} from '../../gable/node_modules/esbuild/lib/main.js'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {assetOf} from '../../asset-maker/src/assets.js'
import {blank,serialize} from '../../map-maker/src/files.js'
import {derive} from '../../map-maker/src/tools/road.js'
import {instance} from '../../map-maker/src/tools/place.js'

// Expose the camera in this test build only, for precise positioning and measurements.
const code=readFileSync('src/app.js','utf8')+`
window.inspectWorld=()=>({camera,controls,current,walk,T,scene,environment})
`
const bundle=await build({stdin:{contents:code,resolveDir:resolve('src')},bundle:true,write:false,loader:{'.glb':'binary'},
 nodePaths:[resolve('../gable/node_modules')]})
const map=JSON.parse(readFileSync('../map-maker/maps/prototype1.json'))
const house=map.objects.find(o=>map.assets[o.assetKey].record.plan.garage)
map.objects=[house]
map.roads=[]
house.rotation=32
house.position=[12,3]
map.landmass=[{id:'lot',points:[[-50,-50],[50,-50],[50,50],[-50,50]]}]
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1200,height:800}})
 page.setDefaultTimeout(10000)
 const errors=[]
 page.on('pageerror',e=>{errors.push(e);console.error(e)})
 await page.route('**/world.js*',route=>route.fulfill({contentType:'text/javascript',body:bundle.outputFiles[0].text}))
 await page.route('**/maps.js',route=>route.fulfill({contentType:'text/javascript',body:'window.worldMaps=[]'}))
 await page.goto(pathToFileURL(resolve('index.html')).href)
 await page.setInputFiles('#files',{name:'walk.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(map))})
 await page.waitForSelector('#walk:enabled')
 // The same field reaches a rotated Gable asset and the terrain. Repeated
 // preparation must not stack a second grade or shadow floor.
 const checks=await page.evaluate(()=>{
   const {current,environment,T,scene}=inspectWorld()
   environment.prepare(current.root)
   const shaders={}
   current.root.traverse(m=>{
     const name=m.material?.name
     if(!['Grass','wall','glass'].includes(name)||shaders[name])return
     const {vertexShader,fragmentShader}=T.ShaderLib.standard
     const s={vertexShader,fragmentShader,uniforms:{}}
     m.material.onBeforeCompile(s)
     shaders[name]=s
   })
   const {Grass,wall,glass}=shaders
   return [
     wall.uniforms.weatherField.value===Grass.uniforms.weatherField.value,
     wall.fragmentShader.includes('directSpecular *= cavity'),
     wall.vertexShader.includes('modelMatrix * weatherPoint'),
     wall.fragmentShader.split('float damp =').length===2&&!wall.fragmentShader.includes('luminanceWorld'),
     !glass.uniforms.weatherField,
     scene.environment.mapping===T.EquirectangularReflectionMapping&&scene.fog===null
   ]
 })
 assert.deepEqual(checks,[true,true,true,true,true,true])
 const lighting=()=>page.evaluate(()=>{
   const {environment:{sun},camera,scene,current}=inspectWorld()
   const direction=sun.position.clone().sub(sun.target.position).normalize()
   const geometry=[]
   current.root.traverse(o=>{if(o.isMesh)geometry.push([o.geometry.uuid,...o.matrixWorld.elements])})
   return {elevation:Math.asin(direction.y)*180/Math.PI,color:sun.color.getHexString(),
     probe:scene.environment.uuid,geometry,camera:camera.matrixWorld.toArray()}
 })
 const sunny=await lighting()
 assert.ok(Math.abs(sunny.elevation-50)<.01)
 assert.equal(sunny.color,'fff7e6')
 await page.click('#time')
 const evening=await lighting()
 assert.ok(Math.abs(evening.elevation-15)<.01)
 assert.equal(evening.color,'ff9e57')
 assert.notEqual(evening.probe,sunny.probe)
 assert.deepEqual(evening.geometry,sunny.geometry)
 assert.deepEqual(evening.camera,sunny.camera)
 await page.keyboard.press('n')
 const night=await lighting()
 assert.notEqual(night.probe,evening.probe)
 assert.deepEqual(night.geometry,sunny.geometry)
 await page.keyboard.press('n')
 assert.deepEqual(await lighting(),sunny)
 const click=()=>page.mouse.click(600,400)
 const pose=async name=>{
  return page.evaluate(name=>{
   const {current,T,camera,controls}=inspectWorld()
   const door=[...current.moving].find(d=>d.name===name)
   if(!door)throw Error([...current.moving].map(d=>d.name).join(', '))
   window.door=door
   const {w,h,garage,inverse,dir=1}=door.userData
   const matrix=inverse.clone().invert()
   const mid=new T.Vector3(dir*w/2,garage?-h/2:h/2,0).applyMatrix4(matrix)
   const out=new T.Vector3(0,0,1).transformDirection(matrix)
   controls.target.copy(mid)
   camera.position.copy(mid).addScaledVector(out,3)
   controls.update()
   return camera.position.toArray()
  },name)
 }
 const wait=t=>page.waitForFunction(t=>door.userData.t===t,t)
 for(const name of ['driveway gate','walk gate','Garage door']){
 await pose(name)
 await click()
 await wait(1)
 if(name==='driveway gate')assert.equal(await page.evaluate(()=>[...inspectWorld().current.moving].filter(d=>d.name==='driveway gate'&&d.userData.t===1).length),2)
 await click()
 await wait(0)
 console.log(name,'opened and closed')
 }
 await pose('front door')
 const start=await page.evaluate(()=>{
   const {camera,controls}=inspectWorld()
   controls.target.y=0
   controls.target.addScaledVector(camera.getWorldDirection(camera.position.clone()),-1.8)
   camera.position.y=2.5
   camera.position.addScaledVector(camera.position.clone().sub(controls.target).setY(0).normalize(),1.8)
   controls.update()
   return camera.position.toArray()
 })
 await page.click('#walk')
 await click()
 await page.waitForSelector('#aim:visible')
 await page.waitForSelector('#action:visible')
 assert.match(await page.innerText('#action'),/Open door/)
 if(process.env.WALK_SHOT)await page.screenshot({path:process.env.WALK_SHOT})
 const distance=()=>page.evaluate(()=>{
   const {camera,walk}=inspectWorld()
   return camera.position.distanceTo(walk.feet)
 })
 const origin=await page.evaluate(()=>inspectWorld().walk.feet.toArray())
 await page.keyboard.press('v')
 await page.waitForTimeout(950)
 if(process.env.WALK_SHOT)await page.screenshot({path:process.env.WALK_SHOT+'.third.png'})
 const outside=await distance()
 console.log('Third person camera distance',outside)
 assert.ok(outside>4)
 assert.match(await page.innerText('#action'),/Open door/)
 await page.mouse.wheel(0,120)
 await page.waitForTimeout(550)
 assert.ok(await distance()>outside+.15)
 await page.keyboard.press('v')
 await page.waitForTimeout(300)
 assert.deepEqual(await page.evaluate(()=>inspectWorld().walk.feet.toArray()),origin)
 assert.ok(Math.abs(await distance()-1.62*.9*1.03)<.001)
 const travel=async()=>{
   await page.keyboard.down('w')
   await page.waitForTimeout(1300)
   await page.keyboard.up('w')
   return page.evaluate(()=>inspectWorld().camera.position.clone().applyMatrix4(door.userData.inverse).z)
 }
 const blocked=await travel()
 console.log('Closed door clearance',blocked)
 assert.ok(blocked>.15&&blocked<.6)
 await page.keyboard.press('v')
 await page.waitForTimeout(550)
 const turn=dx=>page.evaluate(dx=>document.dispatchEvent(new MouseEvent('mousemove',{movementX:dx,buttons:1})),dx)
 await turn(1309)
 await page.waitForTimeout(350)
 assert.ok(await distance()<2.3,'camera retracts against the closed door')
 await turn(-1309)
 await page.waitForTimeout(650)
 assert.ok(await distance()>4,'camera returns to the selected distance')
 await page.keyboard.press('e')
 await wait(1)
 await page.keyboard.press('v')
 await page.waitForTimeout(300)
 const inside=await travel()
 console.log('Distance inside',-inside)
 assert.ok(inside<-.15)
 await page.keyboard.press('Escape')
 await page.waitForSelector('#aim',{state:'hidden'})
 assert.ok(await page.evaluate(start=>inspectWorld().camera.position.distanceTo(new (inspectWorld().T.Vector3)(...start))<.001,start))
 // Two placements of one recipe must have independent door state.
 const doc=blank()
 doc.land=[{id:'lot',points:[[-60,-30],[60,-30],[60,30],[-60,30]]}]
 for(const [hall,x,rotation] of [['Timber',-30,0],['Kiosk',0,32],['Timber',30,90]]){
  const asset=assetOf('metro-station',{hall,seed:hall==='Kiosk'?924:2691})
  const o=instance(asset,[x,0])
  o.rotation=rotation
  doc.assets[o.assetKey]=asset
  doc.objects.push(o)
 }
 const buffer=Buffer.from(JSON.stringify(serialize(doc,derive(doc))))
 await page.setInputFiles('#files',{name:'stations.json',mimeType:'application/json',buffer})
 await page.waitForFunction(()=>inspectWorld().current.moving.size===12)
 for(const x of [-30,0]){
  await page.evaluate(x=>{
   const {current,camera,controls,T,walk}=inspectWorld()
   const pivots=[...current.moving].filter(d=>d.parent.position.x===x)
   const station=pivots[0].parent
   window.atStation=()=>station.worldToLocal(walk.feet.clone())
   window.leaves=side=>pivots.filter(d=>d.userData.entrance===side)
   controls.target.copy(station.localToWorld(new T.Vector3(-3.38,1.4,.92)))
   camera.position.copy(station.localToWorld(new T.Vector3(-3.38,4.8,1.84)))
   controls.update()
  },x)
  await page.click('#walk')
  await click()
  await page.waitForSelector('#action:visible')
  const forward=async z=>{
   await page.keyboard.down('w')
   try{await page.waitForFunction(z=>atStation().z<z,z)}
   finally{await page.keyboard.up('w')}
  }
  const operate=async(side,t)=>{
   assert.match(await page.innerText('#action'),t?/Open door/:/Close door/)
   await page.keyboard.press('e')
   await page.waitForFunction(([side,t])=>leaves(side).every(d=>d.userData.t===t),[side,t])
   assert.equal(await page.evaluate(()=>[...inspectWorld().current.moving].filter(p=>p.userData.t>0).length),2*t)
  }
  await forward(-.74)
  assert.ok(await page.evaluate(()=>atStation().z>-1.09))
  await operate('Platform',1)
  await forward(-2.45)
  await turn(1309)
  await page.waitForFunction(()=>document.querySelector('#action').textContent.includes('Close door'))
  await operate('Platform',0)
  await turn(-1309)
  await forward(-3.93)
  assert.ok(await page.evaluate(()=>atStation().z>-4.32))
  await operate('Rear',1)
  await forward(-4.94)
  await turn(1309)
  await page.waitForFunction(()=>document.querySelector('#action').textContent.includes('Close door'))
  await operate('Rear',0)
  await page.keyboard.press('Escape')
  await page.waitForSelector('#aim',{state:'hidden'})
  console.log(x===0?'Rotated kiosk':'Timber station','walk-through and independent sliding doors passed')
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
