import {chromium} from 'playwright-core'
import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import '../../asset-maker/extensions/building-utilities.js'
import {parse} from '../src/files.js'
import {expandUnits} from '../src/units.js'
import {derive} from '../src/tools/road.js'
import {add,rotate,wrap,dist,contains,nearest} from '../src/math.js'
import {trainHeight} from '../src/metro.js'
import {plantGroup,plantGroups} from '../../grove/src/families.js'

const out=mkdtempSync(join(tmpdir(),'district-examples-'))
console.log(out)
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1300,height:900}})
 page.setDefaultTimeout(120000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(new URL('../index.html',import.meta.url).href)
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
 const samples=[
  [21,4,4,'mixed','auto'],
  [317,1,1,'works','off'],
  [2481,2,1,'commercial','auto'],
  [21,2,4,'mixed','cross']
 ]
 let first,through=0
 for(const args of samples){
  const [seed,cols,rows,theme]=args
  const data=await generate(...args)
  const name=theme+'-'+cols+'x'+rows+'-'+seed
  writeFileSync(join(out,name+'.json'),data)
  const source=parse(data),doc=expandUnits(source),geo=derive(doc)
  const asset=o=>doc.assets[o.assetKey]
  const buildings=doc.objects.filter(o=>o.category==='house')
  const types=doc.objects.map(o=>asset(o).record.type)
  const plants=doc.objects.filter(o=>o.category==='tree')
  const trees=plants.filter(o=>!['Shrubs','Grasses'].includes(plantGroup(asset(o).record.family)))
  for(const o of plants){
   assert.ok(!contains(geo.verge,o.position),'Plant on pavement '+o.instanceId)
   assert.ok(!contains(geo.roads,o.position),'Plant in road '+o.instanceId)
  }
  const gardens=plants.filter(o=>o.instanceId.includes('/'))
  console.log(name,trees.length,'trees',plants.length-trees.length,'low plants',gardens.length,'in lots')
  if(cols===4){
   assert.ok(buildings.length>=125&&trees.length>=1300&&gardens.length>=1000)
   for(const family of ['Oak','Maple','Pine','Birch','Willow','Poplar',...Object.values(plantGroups).flat()])
    assert.ok(plants.some(o=>asset(o).record.family===family),family)
   for(const kind of ['wall-condenser','wall-louver','service-panel','utility-pipe','garbage-bin','dumpster','cardboard-box','garbage-bag'])
    assert.ok(types.filter(t=>t===kind).length>=60,kind)
  }
  const works=buildings.filter(o=>asset(o).record.plan.site)
  const pumps=buildings.filter(o=>asset(o).record.plan.station)
  const track=doc.objects.filter(o=>asset(o).silhouette.rail?.connectors)
  console.log(name,buildings.length,'lots',works.length,'sites',pumps.length,'fuel',track.length,'tracks',doc.roads.filter(r=>r.type==='alley').length,'alleys')
  assert.ok(source.objects.some(o=>o.category==='unit'))
  assert.deepEqual(new Set(doc.roads.map(r=>r.type)),new Set(['local','broad','alley']))
  if(theme==='works'){
   assert.equal(pumps.length,0)
   assert.equal(works.length,2)
   assert.equal(track.length,0)
  }
  if(theme==='commercial'){
   assert.ok(!types.includes('suburban'))
   assert.ok(types.includes('lantern-heritage'),'No shopfront lamps')
   for(const k of ['jewelry-shop-counteres','apartments','construction-sites','petrol-pumps'])assert.ok(types.includes(k),k)
  }
  if(theme==='mixed'){
   assert.ok(buildings.length>=cols*rows*5)
   assert.ok(track.length&&types.includes('metro-station')&&types.filter(k=>k==='metro-bend').length>=2)
   for(const k of ['street-l','street-t','garbage-bin','garbage-bag','switch-cabinet','dumpster','cardboard-box'])
    assert.ok(types.includes(k),k)
   assert.ok(types.some(k=>k?.startsWith('hydrant-')))
   assert.ok(doc.objects.some(o=>o.category==='tree'))
   if(cols===4)assert.equal(new Set(works.map(o=>asset(o).record.plan.site.stage)).size,4)
  }
  for(const o of pumps){
   const {flow}=asset(o).record.plan.station
   if(flow.through)through++
   for(const port of [...flow.entries,...flow.exits]){
    const at=distance=>add(o.position,rotate([port.x,port.z+Math.sign(port.z)*distance],o.rotation))
    assert.ok(geo.routes.some(r=>r.type!=='alley'&&contains(r.polys,at(3))),'Driveway must reach a motor road')
    assert.ok(!contains(geo.footpaths,at(1)),'Uncut driveway')
   }
  }
  const joints=track.flatMap(o=>asset(o).silhouette.rail.connectors.map(c=>({
   p:add(o.position,rotate(c.point,o.rotation)),angle:c.yaw+o.rotation,h:c.height
  })))
  if(joints.length){
   const loose=joints.filter(a=>!joints.some(b=>dist(a.p,b.p)<1e-5&&a.h===b.h&&Math.abs(wrap(a.angle-b.angle-180))<1e-5))
   assert.equal(loose.length,2)
   const land=doc.land[0].points
   for(const {p} of loose)assert.ok(land.some((v,i)=>dist(p,nearest(p,v,land[(i+1)%land.length]))<.05))
   for(const train of doc.objects.filter(o=>asset(o).silhouette.rail?.train))
    assert.ok(track.some(o=>trainHeight(train,o,asset(o))!==undefined))
  }
  if(!first){
   first=data
   await page.click('#undo')
   assert.equal(JSON.parse(await save()).objects.length,0)
   await page.click('#redo')
   assert.ok(await save()===first,'Redo changed the saved map')
  }
 }
 assert.ok(through,'Expected a station with a rear exit')
 assert.ok(await generate(...samples[0])===first,'Seed replay changed the map')
 assert.deepEqual(errors,[])
}finally{await browser.close()}
