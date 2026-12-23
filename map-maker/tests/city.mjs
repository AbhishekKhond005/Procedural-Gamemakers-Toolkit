import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {readFileSync} from 'node:fs'
import {parse} from '../src/files.js'
import {dist,add,rotate,wrap} from '../src/math.js'
import {sceneUnits} from '../../shared/units.js'
import {trainHeight} from '../src/metro.js'

const browser=await chromium.launch({
 executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',
 args:['--enable-unsafe-swiftshader']
})
try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 page.setDefaultTimeout(60000)
 await page.goto(new URL('../index.html',import.meta.url).href)
 const save=async()=>{
  const [file]=await Promise.all([page.waitForEvent('download'),page.click('#save')])
  return readFileSync(await file.path(),'utf8')
 }
 let previous
 for(const [size,transit,seed] of [[3,'none',0],[4,'ground',21],[4,'bridge',29],[5,'high',77]]){
  await page.click('#city')
  await page.selectOption('#cityPlan','classic')
  await page.selectOption('#citySize',String(size))
  await page.selectOption('#cityRail',transit)
  await page.fill('#citySeed',String(seed))
  await page.click('#createCity')
  await page.waitForFunction(()=>!document.getElementById('district').open||!document.getElementById('createCity').disabled)
  assert.equal(await page.isVisible('#district'),false,await page.textContent('#cityNote'))
  const json=await save(),doc=parse(json)
  assert.ok(doc.wholePlots)
  const getAsset=o=>doc.assets[o.assetKey]
  const entries=doc.objects.map(getAsset)
  for(const type of ['suburban','apartments','petrol-pumps','jewelry-shop-counteres','construction-sites',
    'street-t','street-l','dumpster','cardboard-box','garbage-bag','metal-barrel']){
   assert.ok(entries.some(a=>a.record.type===type),type+' missing from '+seed)
  }
  const count=test=>entries.filter(test).length
  assert.ok(count(a=>a.category==='tree')>=size*size*12)
  assert.ok(count(a=>a.category==='house')>=size*size*8)
  assert.ok(count(a=>a.record.plan?.townhouse)>0)
  assert.ok(count(a=>a.record.plan?.shop)>=size+1)
  assert.ok(count(a=>a.record.plan?.site)>=Math.floor(size*size*.3))
  const stations=doc.objects.filter(o=>getAsset(o).record.plan?.station)
  assert.ok(stations.length<=Math.round(size*size/6))
  const radius=o=>({1:135,2:205,4:300})[getAsset(o).record.plan.station.pumps.length]
  for(const [i,a] of stations.entries()){
   assert.equal(getAsset(a).record.plan.station.flow.through,false)
   for(const b of stations.slice(i+1))
    assert.ok(dist(a.position,b.position)>=sceneUnits(Math.max(radius(a),radius(b))))
  }
  const rail=doc.objects.filter(o=>getAsset(o).silhouette.rail)
  const train=rail.find(o=>getAsset(o).silhouette.rail.train)
  if(transit==='none')assert.equal(rail.length,0)
  else{
   assert.ok(train&&rail.some(o=>trainHeight(train,o,getAsset(o))!==undefined))
   const track=rail.filter(o=>getAsset(o).silhouette.rail.connectors)
   assert.ok(track.filter(o=>o.assetId.endsWith('-bend')).length>=4)
   // Adjacent pieces must meet in space, at the same height and with
   // opposed outward tangents, including the last joint of a loop.
   const loop=transit==='ground'&&size>=4
   const endpoints=track.map(o=>getAsset(o).silhouette.rail.connectors.map(c=>({
     point:add(o.position,rotate(c.point,o.rotation)),height:c.height,yaw:c.yaw+o.rotation
   })))
   for(let i=1;i<track.length+Number(loop);i++){
    const next=endpoints[i%track.length]
    assert.ok(endpoints[i-1].some(a=>next.some(b=>dist(a.point,b.point)<1e-5&&
     a.height===b.height&&Math.abs(wrap(a.yaw-b.yaw-180))<1e-5)),'rail gap at '+i)
   }
   if(loop){
    const names=track.map(getAsset).filter(a=>a.record.type==='metro-station').map(a=>a.record.stop)
    assert.ok(names.length>=2)
    assert.equal(new Set(names).size,names.length)
   }
   const expected={ground:'metro-station',bridge:'metro-bridge',high:'metro-ramp'}[transit]
   assert.ok(track.some(o=>getAsset(o).record.type===expected))
  }
  await page.click('#undo')
  if(previous)assert.deepEqual(JSON.parse(await save()),JSON.parse(previous))
  await page.click('#redo')
  assert.deepEqual(JSON.parse(await save()),JSON.parse(json))
  previous=json
  console.log(size*size,'blocks',transit,stations.length,'fuel stops',entries.length,'placements')
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
