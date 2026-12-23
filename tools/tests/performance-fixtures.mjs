import {chromium} from '../../gable/node_modules/playwright-core/index.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const out=tmpdir()
console.log(out)
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1300,height:900}})
 page.setDefaultTimeout(120000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(new URL('../../map-maker/index.html',import.meta.url).href)
 const save=async()=>{
  const [download]=await Promise.all([page.waitForEvent('download'),page.click('#save')])
  return JSON.stringify(JSON.parse(readFileSync(await download.path(),'utf8')))
 }
 const generate=async(seed,cols,rows,theme,transit)=>{
  await page.click('#city')
  for(const [k,v] of Object.entries({Columns:cols,Rows:rows,Theme:theme,Transit:transit}))
   await page.selectOption('#city'+k,String(v))
  await page.fill('#citySeed',String(seed))
  await page.click('#createCity')
  await page.waitForFunction(()=>!document.querySelector('#district').open||!document.querySelector('#createCity').disabled)
  assert.ok(!await page.isVisible('#district'),await page.innerText('#cityNote'))
  return save()
 }
 for(const [cols,rows,seed,theme,transit] of [[1,1,317,'works','off'],[2,1,2481,'commercial','auto'],[2,4,21,'mixed','cross'],[4,4,21,'mixed','auto'],[6,6,21,'mixed','auto']]){
   const data=await generate(seed,cols,rows,theme,transit)
   console.log(cols,rows,JSON.parse(data).objects.length,await page.evaluate(()=>window.cityMetrics().timesMs))
   if(cols===6)writeFileSync(join(out,'mixed-6x6-21.json'),data)
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
