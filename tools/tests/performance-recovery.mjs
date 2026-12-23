import {chromium} from '../../gable/node_modules/playwright-core/index.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:850}})
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 const ready=()=>page.waitForFunction(()=>document.querySelector('#message').hidden)
 const report=async tool=>{
   await page.keyboard.press('F3')
   const [download]=await Promise.all([page.waitForEvent('download'),page.getByText('Download JSON',{exact:true}).click()])
   assert.equal(download.suggestedFilename(),tool+'-performance.json')
   const data=JSON.parse(readFileSync(await download.path(),'utf8'))
   assert.equal(data.tool,tool)
   await page.keyboard.press('F3')
   return data
 }
 await page.goto(new URL('../../map-maker/index.html',import.meta.url).href)
 await report('Plan')
 await page.goto(new URL('../../world-maker/index.html?safe',import.meta.url).href)
 await ready()
 await page.click('#quality summary')
 await page.fill('#budget','1')
 await page.setInputFiles('#files',{name:'mixed-4x4-21.json',mimeType:'application/json',buffer:readFileSync('map-maker/examples/mixed-4x4-21.json')})
 await page.locator('#message.error').waitFor()
 await page.fill('#budget','3072')
 await page.click('#safePreview')
 await ready()
 const data=await report('Scene')
 assert.equal(data.placements,680)
 assert.equal(data.quality,'Safe')
 await page.evaluate(()=>sessionStorage.cityBuilding='1')
 await page.reload()
 await page.locator('#message.error').waitFor()
 assert.match(await page.textContent('#message'),/interrupted/)
 await page.click('#safePreview')
 await ready()
 assert.deepEqual(errors,[])
 console.log('Built Plan and Scene F3 downloads, rejected-file retry and interrupted preview passed')
}finally{await browser.close()}
