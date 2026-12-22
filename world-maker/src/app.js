import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {expandUnits} from '../../map-maker/src/units.js'
import {parse} from '../../map-maker/src/files.js'
import {trainHeight} from '../../map-maker/src/metro.js'
import {bounds} from '../../map-maker/src/tools/place.js'
import {paint,transform} from '../../map-maker/src/math.js'
import {build} from '../../gable/src/model.js'
import {terrain} from './terrain.js'
import {propGround} from './prop-ground.js'
import {resolve} from './walls.js'
import {outdoors,worldLighting,presets} from './lighting.js'
import {generate as grow} from '../../grove/src/tree.js'
import {walkMode} from './walk.js'
import {prepareTree} from './tree-picking.js'
import {buildAsset} from '../../asset-maker/src/assets.js'

const $=id=>document.getElementById(id)
const choices=new Map(),message=$('message'),maps=$('maps')
// Multisampling happens on the scene target, before the fullscreen passes.
const renderer=new T.WebGLRenderer({logarithmicDepthBuffer:true})
$('scene').append(renderer.domElement)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.08,10000)
const environment=outdoors(scene,renderer)
const controls=new OrbitControls(camera,renderer.domElement)
controls.minDistance=2
controls.maxPolarAngle=Math.PI*.483
controls.screenSpacePanning=false
controls.zoomToCursor=true
const overview=$('overview'),ctx=overview.getContext('2d')
let current,frameId,active,request=0
let selected=0,night=false
const walk=walkMode(camera,controls,renderer,render,()=>current,scene)
function setTime(index){
 selected=index
 const preset=presets[index],next=presets[(index+1)%presets.length]
 night=preset.id==='night'
 document.body.classList.toggle('night',night)
 const button=$('time')
 button.dataset.preset=preset.id
 button.querySelector('span').textContent=preset.label
 button.title='Switch to '+next.label+' (N)'
 button.setAttribute('aria-label',preset.label+', switch to '+next.label)
 environment.set(preset)
 current?.lighting.set(preset)
 render()
}
const cycleTime=()=>setTime((selected+1)%presets.length)
$('time').onclick=cycleTime
setTime(0)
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
 paint(ctx,geo.medians,project,night?'#536171':'#c2c5bd')
 paint(ctx,footprints,project,night?'#ffcf82':'#fff2c3','#fff2c3',1)
 const {x,z}=walk.active?walk.feet:controls.target,[u,v]=project([x,z])
 const extent=controls.getDistance()*Math.tan(camera.fov*Math.PI/360)*scale
 ctx.save()
 ctx.translate(u,v)
 ctx.rotate(walk.active?-walk.yaw:-controls.getAzimuthalAngle())
 ctx.fillStyle='#e0fff94d'
 ctx.strokeStyle='#fff'
 ctx.lineWidth=3
 if(walk.active){
   ctx.beginPath();ctx.moveTo(0,-21);ctx.lineTo(-9,0);ctx.lineTo(9,0);ctx.closePath()
   ctx.fillStyle='#116456';ctx.fill();ctx.stroke()
 }else{
   ctx.fillRect(-extent*camera.aspect,-extent,2*extent*camera.aspect,2*extent)
   ctx.strokeRect(-extent*camera.aspect,-extent,2*extent*camera.aspect,2*extent)
 }
 ctx.beginPath();ctx.arc(0,0,6,0,2*Math.PI);ctx.fillStyle='#183936';ctx.fill();ctx.stroke()
 ctx.restore()
 current.unproject=(x,y)=>[(x-dx)/scale,(y-dy)/scale]
}
function render(){
 if(frameId)return
 frameId=requestAnimationFrame(()=>{
   frameId=0
   if(!current)return
   environment.render(camera)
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
 walk.exit()
 const buildings=mode==='buildings'&&current.footprints.length
 const b=buildings?current.neighborhood:current.box
 const width=b.right-b.x,depth=b.end-b.z
 const axis=buildings?new T.Vector3(-.26,.88,1):new T.Vector3(0,1,.035)
 axis.normalize()
 const targetY=buildings?Math.min(3,current.height*.45):0
 const target=new T.Vector3((b.x+b.right)/2,targetY,(b.z+b.end)/2)
 const right=new T.Vector3().crossVectors(camera.up,axis).normalize()
 const up=new T.Vector3().crossVectors(axis,right)
 const tan=Math.tan(camera.fov*Math.PI/360)
 let distance=5
 for(const x of [-width/2,width/2])for(const z of [-depth/2,depth/2])for(const y of buildings?[-targetY,current.height-targetY]:[0]){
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
$('shops').onclick=()=>{
 const {shops,shopIndex}=current
 const {o,silhouette}=shops[shopIndex]
 const yaw=T.MathUtils.degToRad(o.rotation)
 const front=new T.Vector3(Math.sin(yaw),0,Math.cos(yaw))
 controls.target.set(o.position[0],2,o.position[1]).addScaledVector(front,silhouette.depth*.37)
 const distance=Math.max(10,silhouette.width*1.55/camera.aspect)
 camera.position.copy(controls.target).addScaledVector(front,distance)
 camera.position.y=4.5
 controls.update()
 for(const id of ['buildings','full'])$(id).setAttribute('aria-pressed','false')
 $('shops').querySelector('span').textContent='Shop '+(shopIndex+1)+'/'+shops.length
 current.shopIndex=(shopIndex+1)%shops.length
 render()
}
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
 if(walk.active||!current?.unproject)return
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
 if(!e.repeat&&e.key.toLowerCase()==='n')cycleTime()
})

function dispose(root){
 scene.remove(root)
 root.userData.contact?.map.dispose()
 root.userData.lampField?.map.dispose()
 root.userData.lampField?.eveningMap?.dispose()
 const materials=new Set(),geometries=new Set()
 root.traverse(o=>{
   if(o.isInstancedMesh)o.dispose()
   if(o.isMesh){materials.add(o.material);geometries.add(o.geometry)}
 })
 for(const g of geometries)g.dispose()
 for(const m of materials){
   if(m.name.startsWith('Metro ')&&!m.userData.sharedFinish)m.map?.dispose()
   m.dispose()
 }
}

function generate(text,root){
 const doc=expandUnits(parse(text.replace(/^\uFEFF/,'')))
 const geo=terrain(doc,root),box=bounds(geo.land)
 const lighting=worldLighting(root,scene)
 const {layouts,shared,wallBases}=resolve(doc,geo.roads)
 const shops=[],footprints=[],plots=[],moving=new Set()
 const trees=new Map(),lamps=new Map(),props=[]
 const tracks=doc.objects.filter(o=>o.category==='prop'&&doc.assets[o.assetKey].silhouette.rail?.berth)
 let treeCount=0,propCount=0,hydrants=0,lights=0
 let height=0
 for(const o of doc.objects){
    const {record,silhouette}=doc.assets[o.assetKey]
    if(o.category==='prop'){
      if(!lamps.has(o.assetKey)){
        const model=buildAsset(doc.assets[o.assetKey])
        lamps.set(o.assetKey,model)
        lighting.addAsset(model)
      }
      const model=lamps.get(o.assetKey),post=model.root.clone()
      post.position.set(o.position[0],o.elevation??0,o.position[1])
      if(o.elevation===undefined&&silhouette.rail?.train){
        const track=tracks.find(t=>trainHeight(o,t,doc.assets[t.assetKey])!==undefined)
        if(track)post.position.y=doc.assets[track.assetKey].silhouette.rail.berth.height
        else props.push(post)
      }else if(o.elevation===undefined&&!silhouette.rail)props.push(post)
      post.rotation.y=T.MathUtils.degToRad(o.rotation)
      post.name=o.assetId;root.add(post)
      if(model.bindDoors)for(const pivot of model.bindDoors(post))moving.add(pivot)
      lighting.place(post,model.emitters)
      height=Math.max(height,silhouette.height+post.position.y)
      footprints.push(...transform(silhouette.layers.footprint,o))
      plots.push(...transform(silhouette.layers.canopy,o))
      if(o.assetId.startsWith('hydrant-'))hydrants++
      if(model.emitters.length&&!silhouette.rail)lights++
      propCount++
      continue
    }
   if(o.category==='tree'){
     if(!trees.has(o.assetKey))trees.set(o.assetKey,grow(record))
     const tree=trees.get(o.assetKey).clone()
     tree.position.set(o.position[0],o.elevation??-.018,o.position[1])
     tree.rotation.y=T.MathUtils.degToRad(o.rotation)
     prepareTree(tree)
     root.add(tree)
     height=Math.max(height,record.height)
     const crown=transform(silhouette.layers.plot,o)
     plots.push(...crown)
     footprints.push(...crown)
     treeCount++
     continue
   }
   if(record.plan.shop)shops.push({o,silhouette})
   const model=build(record.plan,record.seed,layouts.get(o.instanceId))
   lighting.add(model,record.plan,record.seed)
   model.root.position.set(o.position[0],o.elevation??0,o.position[1])
   model.root.rotation.y=T.MathUtils.degToRad(o.rotation)
   model.root.name=o.assetId
   root.add(model.root)
   model.root.updateMatrixWorld(true)
   // Keep camera probes out of distant buildings, allowing for full door travel.
   const extent=new T.Box3().setFromObject(model.root)
   let travel=0
   for(const pivot of model.moving){
     const {w,h,slideDistance}=pivot.userData
     travel=Math.max(travel,w+h,Math.abs(slideDistance||0))
     moving.add(pivot)
     pivot.userData.inverse.copy(pivot.matrixWorld).invert()
   }
   extent.expandByScalar(travel)
   model.root.raycast=({ray,far})=>extent.distanceToPoint(ray.origin)<=far&&ray.intersectsBox(extent)
   height=record.plan.site?Math.max(height,extent.max.y):Math.max(height,...record.plan.blocks.map(b=>(b.base||0)+b.h+3))
   footprints.push(...transform(silhouette.layers.footprint,o))
   plots.push(...transform(silhouette.layers.plot,o))
 }
 const ground=propGround(root,geo)
 for(const prop of props){
  prop.position.y=ground([prop.position.x,prop.position.z])
  height=Math.max(height,new T.Box3().setFromObject(prop).max.y)
 }
 // Clipped shared walls and complete plots use the same world field.
 lighting.bake()
 environment.prepare(root,wallBases)
 return {geo,root,box,shops,shopIndex:0,footprints,height,lighting,moving,neighborhood:plots.length?bounds(plots):box,
    shared:shared.size,count:doc.objects.length,treeCount,propCount,hydrants,lights}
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
   walk.reset()
   $('walk').disabled=false
   if(current)dispose(current.root)
   current=next;active=name
   scene.add(root)
   current.lighting.set(presets[selected])
   const {count,geo,box,neighborhood:b,height,shared}=current
   const span=Math.max(box.right-box.x,box.end-box.z)
   controls.maxDistance=Math.max(span*6,200)
   camera.far=controls.maxDistance*3
   camera.updateProjectionMatrix()
   environment.frame(b,height)
   $('buildings').disabled=!count
   $('shops').hidden=!current.shops.length
   $('shops').querySelector('span').textContent='Shops ('+current.shops.length+')'
   const n=current.treeCount
    const {hydrants,lights,propCount}=current
    const props=propCount-hydrants-lights,bCount=count-n-propCount
    const tally=(value,name)=>value?' · '+value+' '+name+(value===1?'':'s'):''
    $('stats').textContent=bCount+' building'+(bCount===1?'':'s')+tally(n,'tree')+
     (hydrants?' / '+hydrants+' hydrant'+(hydrants===1?'':'s'):'')+tally(lights,'light')+tally(props,'prop')+
     '  ·  '+geo.plots.length+' plot'+(geo.plots.length===1?'':'s')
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
const requestedMap=new URLSearchParams(location.search).get('map')
if(choices.has(requestedMap))maps.value=requestedMap
if(choices.size)load(maps.value)
else message.textContent='Open a Map Maker JSON file or drop it here.'
