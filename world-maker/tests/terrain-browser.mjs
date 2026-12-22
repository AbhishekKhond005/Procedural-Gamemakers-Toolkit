import {chromium} from '../../gable/node_modules/playwright-core/index.mjs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1360,height:900}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(new URL('../index.html',import.meta.url).href)
 await page.selectOption('#maps','prototype2.json')
 await page.waitForFunction(()=>document.querySelector('#message').hidden||document.querySelector('.error'))
 assert.equal(await page.locator('.error').count(),0)
 await page.click('#full')
 await page.screenshot({path:fileURLToPath(new URL('./terrain-prototype2.png',import.meta.url))})
 await page.click('#time');await page.click('#time')
 await page.screenshot({path:fileURLToPath(new URL('./terrain-prototype2-night.png',import.meta.url))})
 assert.deepEqual(errors,[])
 console.log('Prototype2 loads and renders full-map day and night without errors')
}finally{await browser.close()}
