import {chromium} from 'playwright-core'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
import fs from 'node:fs'
const out=path.resolve('tests/_shots');fs.mkdirSync(out,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:960}})
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 page.setDefaultTimeout(20000)
 await page.goto(pathToFileURL(path.resolve('index.html')).href)
 await page.selectOption('#types','tenements')
 await page.waitForTimeout(400)
 await page.screenshot({path:path.join(out,'grid.png'),fullPage:true})
 for(let i=0;i<4;i++){
  await page.locator('article img').nth(i).click()
  await page.waitForTimeout(700)
  await page.screenshot({path:path.join(out,'front'+i+'.png')})
  await page.click('#rear');await page.waitForTimeout(500)
  await page.screenshot({path:path.join(out,'rear'+i+'.png')})
  await page.click('#rear');await page.waitForTimeout(300)
  if(i===0){await page.click('#layout');await page.waitForTimeout(400);await page.screenshot({path:path.join(out,'layout'+i+'.png')});await page.click('#layout');await page.waitForTimeout(300)}
  await page.click('#time');await page.waitForTimeout(500)
  await page.screenshot({path:path.join(out,'night'+i+'.png')})
  await page.click('#time');await page.waitForTimeout(200)
  await page.click('#close');await page.waitForTimeout(200)
 }
 console.log('errors',JSON.stringify(errors))
}finally{await browser.close()}
