import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {parse} from '../../map_editor/src/files.js'
import {bounds} from '../../map_editor/src/tools/place.js'
import {paint,transform} from '../../map_editor/src/math.js'
import {build} from '../../procedural_house_generator/src/model.js'
import {terrain} from './terrain.js'
import {resolve} from './walls.js'
import {worldLighting} from './lighting.js'

const $=id=>document.getElementById(id)
const choices=new Map(),message=$('message'),maps=$('maps')
const renderer=new T.WebGLRenderer({antialias:true,logarithmicDepthBuffer:true})
$('scene').append(renderer.domElement)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate=false
const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.08,10000)
scene.background=new T.Color('#92bfce')
const sun=new T.DirectionalLight('#fff2d7',2.25)
sun.castShadow=true
sun.shadow.mapSize.set(2048,2048)
sun.shadow.normalBias=.06
sun.shadow.bias=-.00015
const sky=new T.HemisphereLight('#effaff','#e0dcc5',1.68)
scene.add(sun,sun.target,sky)
const controls=new OrbitControls(camera,renderer.domElement)
controls.minDistance=2
controls.maxPolarAngle=Math.PI*.483
controls.screenSpacePanning=false
controls.zoomToCursor=true
const overview=$('overview'),ctx=overview.getContext('2d')
let current,frameId,active,request=0
let night=false
function setTime(value){
 night=value
 document.body.classList.toggle('night',night)
 $('time').querySelector('span').textContent=night?'Day':'Night'
 scene.background.set(night?'#0c182e':'#92bfce')
 sun.color.set(night?'#98baff':'#fff2d7')
 sun.intensity=night?.52:2.25
 sky.color.set(night?'#86a8fa':'#effaff')
 sky.groundColor.set(night?'#897dae':'#e0dcc5')
 sky.intensity=night?.46:1.68
 current?.lighting.set(night)
 render()
}
$('time').onclick=()=>setTime(!night)
function overviewMap(){
 const {box,geo,footprints}=current
 const w=overview.width,h=overview.height
 const scale=Math.min((w-30)/(box.right-box.x),(h-30)/(box.end-box.z))
 const dx=(w-(box.x+box.right)*scale)/2,dy=(h-(box.z+box.end)*scale)/2
 const project=([x,z])=>[dx+x*scale,dy+z*scale]
 ctx.clearRect(0,0,w,h)
 paint(ctx,geo.land,project,night?'#315358':'#85b583',night?'#6a9191':'#bfe1ba',2)
 paint(ctx,geo.footpaths,project,night?'#536171':'#c2c5bd')
 paint(ctx,geo.pavement,project,night?'#101e31':'#344c52')
 paint(ctx,footprints,project,night?'#ffcf82':'#fff2c3','#fff2c3',1)
 const {x,z}=controls.target,[u,v]=project([x,z])
 const extent=controls.getDistance()*Math.tan(camera.fov*Math.PI/360)*scale
 ctx.save()
 ctx.translate(u,v)
 ctx.rotate(-controls.getAzimuthalAngle())
 ctx.fillStyle='#e0fff94d'
 ctx.strokeStyle='#fff'
 ctx.lineWidth=3
 ctx.fillRect(-extent*camera.aspect,-extent,2*extent*camera.aspect,2*extent)
 ctx.strokeRect(-extent*camera.aspect,-extent,2*extent*camera.aspect,2*extent)
 ctx.beginPath();ctx.arc(0,0,6,0,2*Math.PI);ctx.fillStyle='#183936';ctx.fill();ctx.stroke()
 ctx.restore()
 current.unproject=(x,y)=>[(x-dx)/scale,(y-dy)/scale]
}
function render(){
 if(frameId)return
 frameId=requestAnimationFrame(()=>{
   frameId=0
   if(!current)return
   renderer.render(scene,camera)
   $('north').firstElementChild.style.transform='rotate('+controls.getAzimuthalAngle()+'rad)'
   overviewMap()
 })
}
function resize(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 renderer.setSize(innerWidth,innerHeight,false)
 camera.aspect=innerWidth/innerHeight
 camera.updateProjectionMatrix()
 render()
}
resize()
addEventListener('resize',resize)
controls.addEventListener('change',render)

function focus(mode){
 if(!current)return
 const buildings=mode==='buildings'&&current.footprints.length
 const b=buildings?current.neighborhood:current.box
 const width=b.right-b.x,depth=b.end-b.z
 const axis=buildings?new T.Vector3(-.26,.88,1):new T.Vector3(0,1,.035)
 axis.normalize()
 const target=new T.Vector3((b.x+b.right)/2,buildings?3:0,(b.z+b.end)/2)
 const right=new T.Vector3().crossVectors(camera.up,axis).normalize()
 const up=new T.Vector3().crossVectors(axis,right)
 const tan=Math.tan(camera.fov*Math.PI/360)
 let distance=5
 for(const x of [-width/2,width/2])for(const z of [-depth/2,depth/2])for(const y of buildings?[-3,current.height-3]:[0]){
   const v=new T.Vector3(x,y,z)
   distance=Math.max(distance,v.dot(axis)+Math.max(Math.abs(v.dot(right))/camera.aspect,Math.abs(v.dot(up)))/(tan*.87))
 }
 controls.target.copy(target)
 camera.position.copy(target).addScaledVector(axis,distance)
 controls.update()
 for(const id of ['buildings','full'])$(id).setAttribute('aria-pressed',id===(buildings?'buildings':'full'))
 render()
}
for(const id of ['buildings','full'])$(id).onclick=()=>focus(id)
for(const id of ['plus','minus'])$(id).onclick=()=>{
 camera.position.sub(controls.target).multiplyScalar(id==='plus'?.72:1/.72).add(controls.target)
 controls.update()
}
$('north').onclick=()=>{
 const v=camera.position.sub(controls.target)
 v.set(0,v.y,Math.hypot(v.x,v.z)).add(controls.target)
 controls.update()
}
overview.onclick=e=>{
 if(!current?.unproject)return
 const [x,z]=current.unproject(e.offsetX*overview.width/overview.clientWidth,e.offsetY*overview.height/overview.clientHeight)
 const offset=camera.position.clone().sub(controls.target)
 controls.target.set(x,0,z)
 camera.position.copy(controls.target).add(offset.setLength(Math.min(100,offset.length())))
 controls.update()
}
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.target===maps)return
 if(e.key.toLowerCase()==='b')focus('buildings')
 if(e.key.toLowerCase()==='f')focus('full')
 if(!e.repeat&&e.key.toLowerCase()==='n')setTime(!night)
})

function dispose(root){
 scene.remove(root)
 const materials=new Set(),geometries=new Set()
 root.traverse(o=>{
   if(o.isInstancedMesh)o.dispose()
   if(o.isMesh){materials.add(o.material);geometries.add(o.geometry)}
 })
 for(const g of geometries)g.dispose()
 for(const m of materials)m.dispose()
}

function generate(text,root){
 const doc=parse(text.replace(/^\uFEFF/,''))
 const geo=terrain(doc,root),box=bounds(geo.land)
 const lighting=worldLighting(root)
 const {layouts,shared}=resolve(doc,geo.roads)
 const footprints=[],plots=[]
 let height=0
 for(const o of doc.objects){
   const {record,silhouette}=doc.assets[o.assetKey]
   const model=build(record.plan,record.seed,layouts.get(o.instanceId))
   lighting.add(model,record.plan,record.seed)
   model.root.position.set(o.position[0],0,o.position[1])
   model.root.rotation.y=T.MathUtils.degToRad(o.rotation)
   model.root.name=o.assetId
   root.add(model.root)
   height=Math.max(height,...record.plan.blocks.map(b=>(b.base||0)+b.h+3))
   footprints.push(...transform(silhouette.layers.footprint,o))
   plots.push(...transform(silhouette.layers.plot,o))
 }
 return {geo,root,box,footprints,height,lighting,neighborhood:plots.length?bounds(plots):box,
   shared:shared.size,count:doc.objects.length}
}

async function load(name){
 const serial=++request
 const root=new T.Group()
 message.hidden=false;message.classList.remove('error')
 message.textContent='Building '+name+'…'
 try{
   const text=await choices.get(name)()
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
   if(serial!==request)return
   const next=generate(text,root)
   if(current)dispose(current.root)
   current=next;active=name
   scene.add(root)
   current.lighting.set(night)
   const {count,geo,box,neighborhood:b,height,shared}=current
   const span=Math.max(box.right-box.x,box.end-box.z)
   controls.maxDistance=Math.max(span*6,200)
   camera.far=controls.maxDistance*3
   camera.updateProjectionMatrix()
   const r=Math.max(b.right-b.x,b.end-b.z)*.65+height+5
   sun.target.position.set((b.x+b.right)/2,0,(b.z+b.end)/2)
   sun.position.copy(sun.target.position).add(new T.Vector3(-.66,1,-.25).multiplyScalar(r*2))
   Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,far:r*5})
   sun.shadow.camera.updateProjectionMatrix()
   renderer.shadowMap.needsUpdate=true
   $('buildings').disabled=!count
   $('stats').textContent=count+' building'+(count===1?'':'s')+'  ·  '+geo.plots.length+' plot'+(geo.plots.length===1?'':'s')
   $('stats').title=shared+' pairs with shared walls'
   focus(count?'buildings':'full')
   message.hidden=true
 }catch(err){
   if(serial!==request)return
   dispose(root)
   if(active)maps.value=active
   message.classList.add('error')
   message.textContent='Cannot open '+name+'. '+err.message
 }
}

function list(){
 maps.replaceChildren(...Array.from(choices.keys(),name=>new Option(name.replace(/\.json$/i,''),name)))
 maps.disabled=!choices.size
}
maps.onchange=()=>load(maps.value)
$('open').onclick=()=>$('files').click()
function openFiles(files){
 const items=Array.from(files).filter(f=>/\.json$/i.test(f.name))
 if(!items.length)return
 for(const file of items)choices.set(file.name,()=>file.text())
 list()
 maps.value=items[0].name
 load(maps.value)
}
$('files').onchange=e=>{openFiles(e.target.files);e.target.value=''}
addEventListener('dragover',e=>e.preventDefault())
addEventListener('drop',e=>{e.preventDefault();openFiles(e.dataTransfer.files)})
for(const {name,data} of window.worldMaps||[]){
 choices.set(name,()=>new TextDecoder().decode(Uint8Array.from(atob(data),v=>v.charCodeAt(0))))
}
list()
if(choices.size)load(maps.value)
else message.textContent='Open a Map Maker JSON file or drop it here.'
