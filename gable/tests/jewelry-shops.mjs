import assert from 'node:assert/strict'
import {build as bundle} from 'esbuild'
import {chromium} from 'playwright-core'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import '../src/registry.js'
import '../types/jewelry-shop-counteres.js'
import {empty,state,batch,restore} from '../src/catalogue.js'
import {draft} from '../src/core.js'
import {houseGroups} from '../../map-maker/src/categories.js'
import {blank,parse,serialize} from '../../map-maker/src/files.js'
import {derive} from '../../map-maker/src/tools/road.js'
import {instance} from '../../map-maker/src/tools/place.js'

const type=houseTypes.get('jewelry-shop-counteres')
assert.equal(type.number,5)
for(let seed=0;seed<100;seed++){
 const db=empty()
 batch(db,type,seed===99?4294967295:seed)
 const houses=state(db,type).houses
 assert.equal(houses.length,4)
 assert.equal(new Set(houses.map(h=>h.plan.shop.style)).size,4)
 for(const h of houses){
  const p=h.plan
  assert.deepEqual(h.failures,[])
  assert.deepEqual(p,draft(type,h.seed,h.slot,h.attempt))
  assert.equal(p.fenceStyle,'none')
  assert.equal(p.floorPlans.length,1)
  const [level]=p.floorPlans
  assert.equal(level.rooms.length,2)
  assert.equal(level.doors.length,1)
  assert.ok(p.holes.every(o=>o.face==='front'||o.kind==='door'&&o.face==='back'))
  assert.ok(p.plot[0]>p.w+1.2&&p.plot[1]>p.d+2.4)
  const area=level.rooms.reduce((total,{rect:[l,b,r,f],polygon})=>{
   if(!polygon)return total+(r-l)*(f-b)
   return total+Math.abs(polygon.reduce((a,[x,z],i)=>{
    const [u,v]=polygon[(i+1)%polygon.length]
    return a+x*v-z*u
   },0))/2
  },0)
  assert.ok(Math.abs(area-p.w*p.d)<1e-6)
 }
 assert.deepEqual(restore(empty(),JSON.parse(JSON.stringify(db))),db)
}

const world=new URL('../../world-maker/',import.meta.url)
const code=readFileSync(new URL('src/app.js',world),'utf8')+
 '\nwindow.inspectShop=()=>({camera,controls,current,walk,T})'
const result=await bundle({stdin:{contents:code,resolveDir:fileURLToPath(new URL('src/',world))},
 bundle:true,write:false,loader:{'.glb':'binary'},nodePaths:[fileURLToPath(new URL('../node_modules/',import.meta.url))]})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1200,height:800}})
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 page.on('console',message=>{
  if(message.type()==='error'&&message.text().includes('Shader Error'))errors.push(message.text())
 })
 page.setDefaultTimeout(15000)
 await page.goto(new URL('../index.html#'+type.slug,import.meta.url).href)
 const houses=await page.evaluate(slug=>JSON.parse(localStorage.getItem('gable.catalogue.1')).types[slug].houses,type.slug)
 const doc=blank()
 doc.land=[{id:'lot',points:[[-60,-60],[60,-60],[60,60],[-60,60]]}]
 for(const [i,record] of houses.entries()){
  await page.locator('article img').nth(i).click()
  await page.click('#layout')
  assert.match(await page.locator('#map canvas').getAttribute('aria-label'),/Showroom, Staff only/)
  await page.click('#mode')
  const [download]=await Promise.all([page.waitForEvent('download'),page.click('#vector')])
  const planView=JSON.parse(readFileSync(await download.path(),'utf8'))
  assert.equal(planView.layers.fence.length,0)
  assert.equal(planView.layers.footprint.length,1)
  const {asset}=houseGroups({generatorVersion:'gable/1.1.0',groups:[{name:type.name,slug:type.slug,items:[{record,planView}]}]})[0].items[0]
  const o=instance(asset,[i*18-27,0])
  o.rotation=27
  doc.objects.push(o)
  doc.assets[o.assetKey]=asset
  await page.click('#close')
 }
 const map=JSON.stringify(serialize(doc,derive(doc)))
 assert.equal(parse(map).objects.length,4)
 await page.route('**/world.js*',r=>r.fulfill({contentType:'text/javascript',body:result.outputFiles[0].text}))
 await page.route('**/maps.js',r=>r.fulfill({contentType:'text/javascript',body:'window.worldMaps=[]'}))
 await page.goto(new URL('index.html',world).href)
 await page.setInputFiles('#files',{name:'shops.json',mimeType:'application/json',buffer:Buffer.from(map)})
 await page.waitForSelector('#walk:enabled')
 await page.evaluate(()=>{
  const {camera,controls,current,T}=inspectShop()
  const leaves=[...current.moving]
  if(leaves.length!==12)throw Error('Missing doors')
  window.entrance=leaves.find(d=>d.userData.automatic)
  const {inverse,w}=entrance.userData
  const frame=inverse.clone().invert()
  controls.target.set(w/2,0,2.15).applyMatrix4(frame)
  camera.position.set(w/2,2.2,5.1).applyMatrix4(frame)
  controls.update()
  window.distanceFromShop=()=>inspectShop().walk.feet.clone().applyMatrix4(inverse).z
 })
 await page.click('#walk')
 await page.mouse.click(600,400)
 await page.waitForSelector('#aim:visible')
 for(const [key,dir] of [['w',-1],['s',1]]){
  await page.keyboard.down(key)
  await page.waitForFunction(()=>entrance.userData.open)
  await page.waitForFunction(sign=>distanceFromShop()*sign>2,dir)
  await page.keyboard.up(key)
  await page.waitForFunction(()=>entrance.userData.t===0)
 }
 assert.deepEqual(errors,[])
 console.log('400 shop plans, four map exports and automatic entry and exit in a rotated shop passed')
}finally{await browser.close()}
