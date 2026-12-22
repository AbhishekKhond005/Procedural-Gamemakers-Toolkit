import assert from 'node:assert/strict'
import {Camera} from '../src/camera.js'
import {derive,withEntrances} from '../src/tools/road.js'
import {validLand} from '../src/tools/land.js'
import {instance,placed,problem,magnet} from '../src/tools/place.js'
import {surface,dist,rotate,contains} from '../src/math.js'
import {serialize,parse,blank} from '../src/files.js'
import {registerCategory} from '../src/categories.js'
const cam=new Camera()
cam.resize(1360,850)
for(const tilt of [0,35,60])for(const yaw of [0,-70,180,247]){
 cam.orbit(yaw,tilt)
 for(const p of [[10,30],[680,425],[1176,787]]){
   const world=cam.ground(p)
   assert.ok(dist(cam.project(world),p)<1e-8)
   cam.zoom(p,1.1);assert.ok(dist(cam.ground(p),world)<1e-8)
 }
}
assert.ok(!validLand([[0,0],[5,4],[2,3],[4,0]]))
const doc=blank()
doc.land=[{id:'main',points:[[-50,-50],[50,-50],[50,50],[-50,50]]}]
const cross=[{id:'a',type:'local',width:7,points:[[-75,0],[75,0]]},
 {id:'b',type:'broad',width:16,points:[[0,-75],[0,75]]}]
doc.roads=cross
const geo=derive(doc)
assert.equal(geo.plots.length,4)
assert.equal(surface(geo.plots),93*84)
assert.equal(surface(geo.roads),10000-93*84)
assert.equal(surface(geo.footpaths),93*84-88*79)
assert.ok(contains(geo.medians,[0,20]))
assert.ok(!contains(geo.medians,[0,0]))
assert.ok(!contains(geo.pavement,[0,20]))
const alley={...cross[1],type:'alley',width:3}
assert.deepEqual(derive({...doc,roads:[alley]}).footpaths,[])
const junction=derive({...doc,roads:[cross[0],alley]})
assert.equal(surface(junction.footpaths),485)
assert.ok(!contains(junction.footpaths,[0,4]))
const frontage=(a,b)=>[[[[a,1],[b,1],[b,5],[a,5],[a,1]]]]
const home={assetKey:'home',position:[10,9.5],rotation:180}
const site={...doc,roads:[cross[0]],objects:[home],assets:{home:{silhouette:{
 depth:10,layers:{paths:frontage(-1,1),driveway:frontage(2,5)}
}}}}
const opened=derive(site)
assert.equal(surface(opened.footpaths),487.5)
assert.equal(surface(opened.pavement),712.5)
for(const x of [10,6])assert.ok(contains(opened.pavement,[x,4]))
for(const x of [10,6])assert.ok(!contains(opened.footpaths,[x,4]))
assert.ok(contains(opened.footpaths,[10,-4]))
assert.ok(contains(opened.footpaths,[8.5,4]))
const moved=withEntrances(opened,{...site,objects:[{...home,position:[10,12.5]}]})
assert.equal(surface(moved.footpaths),500)
assert.equal(surface(moved.pavement),700)
assert.deepEqual(serialize(site,opened).footpaths,{width:2.5,height:.1,polygons:opened.footpaths})
assert.equal(derive({...doc,roads:cross.slice(1)}).plots.length,2)
const bent=derive({...doc,roads:[cross[0],{...cross[1],points:[[0,-55],[7,-27],[-7,15]]}]})
assert.equal(bent.plots.length,3)
assert.ok(Math.abs(surface(bent.plots)+surface(bent.roads)-10000)<.00001)
const loop=derive({...doc,roads:[{...cross[0],points:[[-25,-25],[25,-25],[25,25],[-25,25],[-25,-25]]}]})
assert.equal(loop.plots.length,2)
assert.equal(loop.plots[0].length,2)
registerCategory({id:'test',name:'Test',shape:a=>a.silhouette.layers.plot,draw(){}})
const asset=(id,ring)=>({category:'test',assetId:id,seed:5,generatorVersion:'test/1',silhouette:{width:10,depth:10,layers:{plot:[[ring]]}}})
const L=asset('L',[[-5,-5],[5,-5],[5,-1],[0,-1],[0,5],[-5,5],[-5,-5]])
const sq=asset('sq',[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]])
const a=instance(L,[0,0]),b=instance(sq,[0,0])
doc.assets={[a.assetKey]:L,[b.assetKey]:sq}
doc.roads=[]
const {plots}=derive(doc)
assert.ok(problem(placed(doc,a),geo.plots,[]))
assert.ok(problem(placed(doc,{...b,position:[50,50]}),plots,[]))
assert.ok(problem(placed(doc,b),plots,[placed(doc,a)]))
cam.center=[0,0];cam.scale=10
for(const tilt of [0,50])for(const degrees of [0,32,90,-53]){
 cam.orbit(-15,tilt)
 const target={...a,rotation:degrees},others=[placed(doc,target)]
 const raw={...b,rotation:degrees+2,position:rotate([1.45,2],degrees)}
 const snapped=magnet(doc,raw,others,plots,cam)
 assert.ok(snapped,'must align to the recessed edge of a rotated L')
 assert.ok(dist(snapped.pose.position,rotate([1,2],degrees))<1e-6)
 assert.equal(snapped.pose.rotation,degrees)
 assert.ok(!problem(placed(doc,snapped.pose),plots,others))
 const far={...raw,position:rotate([3,2],degrees)}
 assert.ok(!magnet(doc,far,others,plots,cam))
}
doc.objects=[a,{...b,position:[20,10],rotation:31.25}]
const exported=serialize(doc,derive(doc))
assert.deepEqual(parse(JSON.stringify(exported)),doc)
assert.throws(()=>parse(JSON.stringify({...exported,version:2})))
assert.throws(()=>parse(JSON.stringify({...exported,objects:[a,a]})))
console.log('Camera, plots, unions, collisions, rotated concave snapping and file round trip passed')

const crown=Array.from({length:49},(_,i)=>[5*Math.cos(i*Math.PI/24),5*Math.sin(i*Math.PI/24)])
const tree={category:'tree',assetId:'Oak-7',seed:7,generatorVersion:1,
 record:{family:'Oak',seed:7,height:8,spread:1,density:1,size:1,season:'Summer'},
 silhouette:{width:10,depth:10,layers:{plot:[[crown]],footprint:[[crown]]}}}
const t1=instance(tree,[0,0]),t2={...instance(tree,[1,0]),rotation:75}
const grove={...blank(),land:doc.land,objects:[t1,t2],assets:{[t1.assetKey]:tree},wholePlots:true}
const treePlots=derive(grove).plots,trunks=grove.objects.map(o=>placed(grove,o))
assert.ok(trunks[0].box.right<.2)
assert.equal(problem(trunks[0],treePlots,trunks),'')
assert.ok(problem(placed(grove,{...t2,position:[.1,0]}),treePlots,trunks))
assert.equal(problem(placed(grove,{...t2,position:[49,0]}),treePlots,[]),'')
assert.ok(problem(placed(grove,{...t2,position:[49.95,0]}),treePlots,[]))
const nearHouse={...grove,assets:{...grove.assets,[b.assetKey]:sq}}
assert.equal(problem(placed(nearHouse,{...t2,position:[2,0]}),treePlots,[placed(nearHouse,b)]),'')
assert.deepEqual(parse(JSON.stringify(serialize(grove,derive(grove)))),grove)
const roadside={...grove,objects:[{...t1,position:[0,4]}],roads:[cross[0]]}
const verge=derive(roadside)
assert.ok(contains(verge.footpaths,[2,4]),'overhanging canopy must not remove footpaths')
assert.equal(problem(placed(roadside,roadside.objects[0]),verge.plots,[]),'')
assert.ok(problem(placed(roadside,{...t1,position:[0,3.5]}),verge.plots,[]))
console.log('Tree trunk placement, overlapping canopies, base collisions, land edges, sidewalks and saved maps passed')
