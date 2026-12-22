// Build the example through a clean browser profile, so it only uses Gable's starter batch.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage({viewport:{width:1440,height:900},acceptDownloads:true})
 page.setDefaultTimeout(9000)
 await page.goto(pathToFileURL(path.resolve('index.html')).href)
 const click=(x,y)=>page.mouse.click(x,y)
 const key=k=>page.keyboard.press(k)
 async function line(pts){
   for(const p of pts)await click(...p)
   await key('Enter')
 }
 await line([[320,214],[368,156],[540,122],[802,143],[1040,140],[1214,174],[1312,245],[1336,405],[1290,531],[1272,673],[1160,776],[966,811],[671,806],[500,785],[368,776],[311,683],[338,525],[308,387]])
 await page.click('#roads');await page.click('[data-id=broad]')
 await line([[790,90],[793,344],[810,581],[836,834]])
 await page.click('[data-id=local]')
 await line([[278,358],[492,335],[724,346],[1020,344],[1190,306],[1350,302]])
 await line([[283,631],[502,624],[695,629],[909,629],[1072,649],[1307,627]])
 await page.click('[data-id=alley]')
 await line([[1048,110],[1059,291],[1101,496],[1079,682],[1048,853]])
 await page.click('#place')
 await page.locator('#cards button').first().waitFor()
 await page.check('#lots')
 const entries=[
 [0,400,274,6],[1,505,272,-2],[2,606,275,-3],[0,700,282,-3],
 [2,427,400,184],[1,530,399,177],[0,640,399,176],
 [3,456,555,1],[0,568,566,-3],[1,675,564,-2],
 [1,415,689,181],[2,525,690,179],[0,620,685,179],[0,712,689,179],
 [0,897,285,1],[1,988,278,3],[0,1148,246,9],
 [1,913,414,179],[0,1008,407,183],[2,1183,378,188],
 [0,890,567,-4],[1,994,574,-5],[0,1185,579,6],
 [2,956,706,174],[0,1141,703,188]]
 for(const [slot,x,y,degrees] of entries){
   const card=page.locator('#cards button').nth(slot)
   await card.scrollIntoViewIfNeeded()
   const b=await card.boundingBox()
   await page.mouse.move(b.x+30,b.y+35);await page.mouse.down()
   await page.keyboard.down('Alt');await page.mouse.move(x,y,{steps:2});await page.mouse.up();await page.keyboard.up('Alt')
   if(await page.locator('#editing').isHidden())continue
   await key('r');await page.fill('#angle',String(degrees));await key('Enter')
   if(await page.locator('#degrees').isVisible())await key('Escape')
 }
 await key('Escape')
 await page.click('#place')
 await page.locator('#cards').evaluate(e=>e.parentNode.parentNode.scrollTop=0)
 await page.mouse.move(300,500)
 await page.waitForTimeout(3500)
 await page.screenshot({path:'tests/example.png'})
 const [d]=await Promise.all([page.waitForEvent('download'),page.click('#save')])
 const data=fs.readFileSync(await d.path()),map=JSON.parse(data)
 console.log(map.objects.length+' placed, '+map.plots.length+' plots')
 assert.ok(map.objects.length>=19)
 await page.setInputFiles('#file',{name:'example.json',mimeType:'application/json',buffer:data})
 await page.waitForFunction(()=>document.querySelector('#toast').textContent.includes('loaded'))
 fs.writeFileSync('examples/Garden District.json',data)
 }finally{await browser.close()}
})()
