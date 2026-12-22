
import {chromium} from '../../gable/node_modules/playwright-core/index.mjs'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const url=pathToFileURL(process.cwd()+'/world-maker/index.html')
 url.searchParams.set('map','prototype2.json')
 await page.goto(url.href)
 async function ready(){
  await page.waitForFunction(()=>document.querySelector('#message').hidden||document.querySelector('#message').classList.contains('error'),null,{timeout:60000})
  assert.equal(await page.locator('#message').isHidden(),true,await page.textContent('#message'))
  assert.equal(await page.inputValue('#maps'),'prototype2.json')
  return page.textContent('#stats')
 }
 const snapshot=await ready()
 const path='map-maker/maps/prototype2.json'
 const map=JSON.parse(fs.readFileSync(path,'utf8').replace(/^\uFEFF/,''))
 const props=map.objects.filter(o=>o.category==='prop'&&map.assets[o.assetKey].record.seed!==undefined&&!o.assetId.startsWith('hydrant-'))
 await page.setInputFiles('#files',path)
 const stats=await ready()
 assert.match(stats,/hydrant/)
 assert.ok(props.length&&stats.includes(props.length+' prop'),stats)
 assert.equal(snapshot,stats,'Refresh the World Maker snapshot from map-maker/maps')
 assert.deepEqual(errors,[])
 await page.screenshot({path:'asset-maker/tests/prototype2-world.png'})
 console.log('prototype2.json loaded from the snapshot and Open map',stats)
}finally{await browser.close()}
