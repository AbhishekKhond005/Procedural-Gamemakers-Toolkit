import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright-core'
import {PerspectiveCamera,Vector3} from 'three'
import '../src/registry.js'
import '../template/cake-shops.js'
import {empty,batch,state,restore} from '../src/catalogue.js'
import {draft} from '../src/core.js'

const type=houseTypes.get('cake-shops'),db=empty()
const variants=Array.from({length:type.count},()=>new Set())
for(let n=0;n<100;n++){
  batch(db,type,[0,21,4294967295][n]??n*297771)
  for(const h of state(db,type).houses){
    assert.deepEqual(h.failures,[])
    const p=h.plan
    const links=[]
    assert.deepEqual(p,draft(type,h.seed,h.slot,h.attempt))
    for(const {base,rooms,doors,fixtures} of p.floorPlans){
      const blocks=p.blocks.filter(b=>(b.base||0)===base)
      const area=blocks.reduce((sum,b)=>sum+b.w*b.d,0)
      let drawn=0
      for(const [i,{rect:[l,b,r,f]}] of rooms.entries()){
        assert.ok(l<r&&b<f)
        drawn+=(r-l)*(f-b)
        for(const {rect:[a,c,u,v]} of rooms.slice(i+1))assert.ok(l>=u||a>=r||b>=v||c>=f)
      }
      assert.ok(Math.abs(drawn-area)<1e-6)
      for(const {rect:[a,c,u,v]} of fixtures){
        assert.ok(rooms.some(({rect:[l,b,r,f]})=>a>=l&&u<=r&&c>=b&&v<=f))
      }
      function touching(x,z,face,w){
        return rooms.filter(({rect:[l,b,r,f]})=>face==='left'||face==='right'?
          (x===l||x===r)&&z-w/2>=b&&z+w/2<=f:
          (z===b||z===f)&&x-w/2>=l&&x+w/2<=r)
      }
      const graph=new Map(rooms.map(room=>[room,[]]))
      for(const {x,z,face,w} of doors){
        const adjacent=touching(x,z,face,w)
        assert.equal(adjacent.length,2)
        const [a,b]=adjacent
        graph.get(a).push(b)
        graph.get(b).push(a)
        links.push([a.name,b.name].sort().join('/'))
      }
      const visited=new Set([rooms[0]])
      for(const room of visited)for(const next of graph.get(room))visited.add(next)
      assert.equal(visited.size,rooms.length)
      for(const b of blocks)for(const o of p.holes.filter(o=>o.block===b.name)){
        const x=b.x+({left:-b.w/2,right:b.w/2,front:o.u,back:-o.u})[o.face]
        const z=b.z+({left:o.u,right:-o.u,front:b.d/2,back:-b.d/2})[o.face]
        assert.equal(touching(x,z,o.face,o.w).length,1,'Exterior opening must fit one room')
      }
    }
    variants[h.slot].add(links.sort().join())
  }
}
assert.ok(variants.every(options=>options.size>1))
assert.deepEqual(restore(empty(),JSON.parse(JSON.stringify(db))),db)

const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:900}})
  const errors=[]
  page.on('pageerror',e=>errors.push(String(e)))
  const url=pathToFileURL('index.html').href
  const body=readFileSync('index.html','utf8').replace('<script src="gable.js">','<script src="template/cake-shops.js"></script><script src="gable.js">')
  await page.route(url,route=>route.fulfill({contentType:'text/html',body}))
  await page.goto(url)
  await page.selectOption('#types','cake-shops',{timeout:5000})
  await page.click('#settings')
  await page.fill('#seed','21')
  await page.click('#generate')
  await page.click('#settings')
  for(let i=0;i<3;i++){
    await page.locator('article img').nth(i).click()
    if(i===0){
      const p=await page.evaluate(()=>JSON.parse(localStorage.getItem('gable.catalogue.1')).types['cake-shops'].houses[0].plan)
      const canvas=page.locator('#scene canvas'),r=await canvas.boundingBox()
      const camera=new PerspectiveCamera(34,r.width/r.height,.1,400)
      const target=new Vector3(0,1,1.25)
      const distance=Math.max((p.plot[0]+6)*1.83/camera.aspect,37,p.plot[1]*1.44)
      camera.position.copy(target).addScaledVector(new Vector3(-.42,.54,1).normalize(),distance)
      camera.lookAt(target);camera.updateMatrixWorld()
      const hit=new Vector3(p.x+p.entry,1.25,p.d/2+p.entryDepth-.2).project(camera)
      const click=async()=>{
        await page.mouse.click(r.x+(hit.x+1)*r.width/2,r.y+(1-hit.y)*r.height/2)
        // The viewer caps each animation step at 50 ms on software WebGL.
        await page.evaluate(async()=>{
          let elapsed=0,last=performance.now()
          while(elapsed<800){
            const now=await new Promise(requestAnimationFrame)
            elapsed+=Math.min(now-last,50)
            last=now
          }
        })
      }
      const closed=await canvas.screenshot({path:'tests/shop-front.png'})
      await click()
      assert.ok(!(await canvas.screenshot()).equals(closed))
      await click()
      assert.ok((await canvas.screenshot()).equals(closed))
    }
    await page.click('#layout')
    const plan=page.locator('#map canvas')
    assert.match(await plan.getAttribute('aria-label'),/Ground floor/)
    assert.equal(await page.isVisible('#level'),i===2)
    await page.screenshot({path:'tests/shop-'+i+'.png'})
    if(i===2){
      await page.selectOption('#level','1')
      assert.match(await plan.getAttribute('aria-label'),/Classroom/)
      await page.screenshot({path:'tests/shop-upper.png'})
      await page.click('#mode')
      assert.ok(!await page.isVisible('#level'))
      await page.click('#layout')
      assert.match(await plan.getAttribute('aria-label'),/Classroom/)
    }
    await page.click('#layout')
    assert.ok(await page.isVisible('#scene canvas'))
    await page.click('#close')
  }
  assert.deepEqual(errors,[])
  console.log('300 cake shops, floor coverage, replay, restore and Chrome floor switching passed')
}finally{await browser.close()}
