import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {join} from 'node:path'

const browser=await chromium.launch({
  executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args:['--enable-unsafe-swiftshader']
})
try{
  const page=await browser.newPage({viewport:{width:1050,height:720}})
  const errors=[]
  page.on('pageerror',e=>errors.push(String(e)))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.goto(new URL('../index.html',import.meta.url).href)
  for(const type of ['walk-in-medical-shop','roadside-motels','apartments','jewelry-shop-counteres']){
    await page.selectOption('#types',type)
    if(!await page.locator('#options').isVisible())await page.click('#settings')
    await page.fill('#seed','21')
    await page.click('#generate')
    if(await page.locator('#options').isVisible())await page.click('#settings')
    const card=page.locator('article img').first()
    await card.click()
    const slider=page.locator('#weathering')
    const canvas=page.locator('#scene canvas')
    const shot=async name=>{
      await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
      if(process.env.WEAR_SHOTS)await canvas.screenshot({path:join(process.env.WEAR_SHOTS,type+name+'.png')})
      return canvas.evaluate((source,name)=>{
        const copy=document.createElement('canvas')
        copy.width=source.width
        copy.height=source.height
        const ctx=copy.getContext('2d')
        ctx.drawImage(source,0,0)
        const pixels=ctx.getImageData(0,0,copy.width,copy.height).data
        if(name==='clean'){source.clean=pixels;return}
        // Ignore one-level rounding differences in antialiased edges.
        return pixels.reduce((n,v,i)=>n+(Math.abs(v-source.clean[i])>1),0)
      },name)
    }
    assert.equal(await slider.inputValue(),'55')
    await slider.fill('0')
    await shot('clean')
    await slider.fill('55')
    const normal=await shot('default')
    assert.ok(normal>100,type)
    await slider.fill('100')
    assert.ok(await shot('heavy')>normal,type)
    await slider.fill('0')
    assert.equal(await shot('restored'),0,type)
    await slider.fill('100')
    await page.click('#rear')
    await shot('rear')
    await page.click('#close')
    await card.click()
    assert.equal(await slider.inputValue(),'100')
    await page.click('#close')
    assert.deepEqual(errors,[])
    console.log(type,'weathering passed')
  }
}finally{await browser.close()}
