import {chromium} from 'playwright-core'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']})
const page=await browser.newPage({viewport:{width:1280,height:960}})
page.on('pageerror',e=>console.log('PAGEERR',String(e)))
page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log('CONSOLE',m.type(),m.text())})
await page.goto(pathToFileURL(path.resolve('index.html')).href)
await page.selectOption('#types','tenements')
await page.waitForTimeout(2500)
console.log(await page.evaluate(()=>({cards:document.querySelectorAll('article').length,html:document.getElementById('grid').innerHTML.slice(0,500),sizes:[...document.querySelectorAll('article img')].map(i=>[i.src.length,i.naturalWidth,i.getBoundingClientRect().width,i.style.cssText]),css:getComputedStyle(document.querySelector('article')||document.body).display})))
await page.screenshot({path:'tests/_shots/grid2.png',fullPage:true})
await browser.close()
