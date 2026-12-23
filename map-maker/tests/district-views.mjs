import {chromium} from 'playwright-core'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {mkdtempSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const dir=mkdtempSync(join(tmpdir(),'district-views-'))
console.log(dir)
const examples=['mixed-4x4-21','mixed-2x4-21','commercial-2x1-2481','works-1x1-317']
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1300,height:900}})
 page.setDefaultTimeout(120000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e))
 const shot=async name=>{await page.screenshot({path:join(dir,name+'.png')}); console.log(name)}
 const file=id=>fileURLToPath(new URL('../examples/'+id+'.json',import.meta.url))
 await page.goto(new URL('../index.html',import.meta.url).href)
 await page.click('#city')
 await shot('adaptive-form')
 await page.click('#closeCity')
 for(const id of examples){
  const before=await page.innerText('#stats')
  await page.setInputFiles('#file',file(id))
  await page.waitForFunction(text=>document.querySelector('#stats').innerText!==text,before)
  await shot('plan-'+id)
 }
 await page.goto(new URL('../../world-maker/index.html',import.meta.url).href)
 const ready=async()=>{
  await page.waitForFunction(()=>document.querySelector('#message').hidden||document.querySelector('.error'))
  if(await page.locator('.error').count())throw Error(await page.textContent('.error'))
  await page.waitForTimeout(350)
  console.log(await page.innerText('#stats'))
 }
 await ready()
 // Keep the opposite frontage detailed for street-level comparison shots.
 await page.evaluate(()=>document.querySelector('#bias').value='2.5')
 for(const id of examples){
  await page.setInputFiles('#files',file(id))
  await ready()
  await shot('world-'+id)
  if(id==='mixed-4x4-21'){
   await page.evaluate(()=>{
    document.querySelector('#shops').click()
    for(let i=0;i<4;i++)document.querySelector('#minus').click()
   })
   await page.waitForTimeout(650)
   await shot('block-'+id)
  }
  if(id!=='commercial-2x1-2481')continue
  if(await page.isVisible('#shops')&&await page.isEnabled('#shops'))await page.click('#shops')
  await shot('shop-'+id)
  await page.click('#time')
  await page.click('#time')
  await shot('night-'+id)
  await page.click('#time')
  for(let i=0;i<3;i++)await page.click('#minus')
  await page.mouse.move(350,450)
  await page.mouse.down()
  await page.mouse.move(770,470,{steps:5})
  await page.mouse.up()
  await shot('rear-'+id)
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
