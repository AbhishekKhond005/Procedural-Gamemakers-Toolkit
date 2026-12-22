import {chromium} from '../../map-maker/node_modules/playwright-core/index.mjs'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const ctx=await browser.newContext({viewport:{width:1180,height:780}})
 const p=await ctx.newPage(),errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e)})
 p.setDefaultTimeout(12000)
 const open=dir=>p.goto(pathToFileURL(resolve(dir,'index.html')).href)
 const shot=async name=>{if(process.env.GROVE_SHOTS)await p.screenshot({path:resolve(process.env.GROVE_SHOTS,name+'.png')})}
 const download=async id=>{
  const [d]=await Promise.all([p.waitForEvent('download'),p.click('#'+id)])
  return await d.path()
 }
 await open('.')
 await shot('oak')
 await p.click('#save')
 const original=JSON.parse(readFileSync(await download('json')))
 assert.equal(original.silhouette.layers.plot[0][0].length,49)
 await p.locator('#height').fill('12')
 await p.waitForFunction(()=>document.querySelector('#stats').textContent.includes('13.3 m tall'))
 const resized=JSON.parse(readFileSync(await download('json')))
 assert.ok(Math.abs(resized.silhouette.width/original.silhouette.width-1.5)<1e-6)
 const resizedFile=readFileSync(await download('glb'))
 const model=JSON.parse(resizedFile.toString('utf8',20,20+resizedFile.readUInt32LE(12)))
 const root=model.nodes[model.scenes[0].nodes[0]]
 const height=Math.max(...model.meshes.map(m=>model.accessors[m.primitives[0].attributes.POSITION].max[1]))
 assert.ok(Math.abs(height*(root.scale?.[1]??root.matrix[5])-12/.9)<.0001)
 await p.click('#reset')
 await p.click('#top')
 await shot('plan')
 await p.click('#orbit')
 await p.click('#random')
 const variant=JSON.parse(readFileSync(await download('json')))
 assert.notDeepEqual(variant.silhouette.layers.plot,original.silhouette.layers.plot)
 await p.selectOption('#saved','0')
 assert.deepEqual(JSON.parse(readFileSync(await download('json'))),original)
 await p.click('#house')
 await shot('scale')
 await p.click('#house')
 for(const b of await p.locator('#families button').all()){
  await b.click()
  console.log(await p.innerText('#title'),await p.innerText('#stats'))
  await shot(await b.innerText())
 }
 const glb=readFileSync(await download('glb'))
 assert.equal(glb.toString('ascii',0,4),'glTF')
 const gltf=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)))
 assert.ok(gltf.nodes.some(n=>(n.scale||[n.matrix?.[0],n.matrix?.[5],n.matrix?.[10]]).every(s=>Math.abs(s-1/.9)<1e-6)))
 const pine=await download('json')
 await open('../map-maker')
 for(const [x,y] of [[350,140],[990,155],[980,650],[348,645]])await p.mouse.click(x,y)
 await p.keyboard.press('Enter')
 await p.click('#place')
 await p.selectOption('#group','house/suburban')
 async function place(x,y){
  const card=p.locator('#cards button').first()
  await card.waitFor()
  const b=await card.boundingBox()
  await p.mouse.move(b.x+42,b.y+45)
  await p.mouse.down()
  await p.mouse.move(x,y,{steps:8})
  await p.mouse.up()
 }
 await place(700,385)
 await p.selectOption('#group','tree/saved')
 await p.locator('[data-asset="Oak-2481"]').waitFor()
 await place(520,350)
 // Crowns overlap while the trunks remain separate.
 await place(530,350)
 await p.setInputFiles('#treeFiles',pine)
 await p.locator('[data-asset="Pine-2481"]').waitFor()
 await shot('map')
 const file=await download('save'),map=JSON.parse(readFileSync(file))
 assert.equal(map.objects.length,3)
 assert.equal(map.metadata.unitsPerMetre,.9)
 assert.equal(map.metadata.coordinateUnits,'scene')
 assert.deepEqual(map.assets[map.objects[1].assetKey],original)
 await open('../world-maker')
 await p.setInputFiles('#files',{name:'grove.json',mimeType:'application/json',buffer:readFileSync(file)})
 await p.waitForFunction(()=>document.querySelector('#stats').textContent.includes('2 trees')||document.querySelector('#message').classList.contains('error'))
 console.log(await p.innerText('#stats'),await p.innerText('#message'))
 assert.match(await p.innerText('#stats'),/1 building.*2 trees/)
 await shot('world')
 assert.deepEqual(errors,[])
}finally{await browser.close()}
