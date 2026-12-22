import {chromium} from '../../gable/node_modules/playwright-core/index.mjs'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
const fixture=JSON.parse(fs.readFileSync(new URL('./lamps-map.json',import.meta.url)))
const lamp=fixture.objects.find(o=>o.assetId==='street-t')
fixture.landmass[0].points=[[-115,-30],[115,-30],[115,30],[-115,30]]
fixture.roads=[{id:'street',type:'broad',width:16,points:[[-115,0],[115,0]]}]
fixture.objects=Array.from({length:20},(_,i)=>({...lamp,rotation:90,position:[(i-9.5)*11,0],instanceId:'post'+i}))
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:900,height:550}})
 page.on('pageerror',console.error)
 page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,450))})
 await page.goto(new URL('../../world-maker/index.html',import.meta.url).href)
 await page.setInputFiles('#files',{name:'street.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fixture))})
 await page.waitForFunction(()=>document.querySelector('#stats').textContent.includes('20 lights'))
 await page.click('#time');await page.click('#time')
 await page.click('#plus');await page.click('#plus')
 const result=await page.evaluate(async()=>{
  const gl=document.querySelector('#scene canvas').getContext('webgl2')
  const pixel=new Uint8Array(4)
  const sample=()=>new Promise(done=>requestAnimationFrame(()=>{gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);done()}))
  await sample()
  const times=[]
  for(let i=0;i<8;i++){
   const start=performance.now()
   document.getElementById(i%2?'minus':'plus').click()
   await sample()
   times.push(Math.round(performance.now()-start))
  }
  return times
 })
 console.log('20 twin posts, camera redraw ms',result)
 await page.screenshot({path:fileURLToPath(new URL('./street-performance.png',import.meta.url))})
}finally{await browser.close()}
