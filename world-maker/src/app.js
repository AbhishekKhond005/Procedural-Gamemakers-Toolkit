import {estimate,choose,templateKey} from './budget.js'
import {detailLevels,updateDistance} from './distance.js'
import {stageTransforms} from './incremental.js'
import {batchWorld} from './batches.js'
import {proxy} from './proxy.js'
import {profile} from './profile.js'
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
import {resources} from './resources.js'
import {layoutPairs} from './layout.js'
import {resolve,wallSites} from './walls.js'
import {outdoors,worldLighting,presets} from './lighting.js'
import {generate as grow} from '../../grove/src/tree.js'
import {plantGroup} from '../../grove/src/families.js'
import {walkMode} from './walk.js'
import {prepareTree} from './tree-picking.js'
import {buildAsset} from '../../asset-maker/src/assets.js'
import {subscribePlan} from '../../shared/preview.js'
import {unitPath} from '../../shared/core/units.js'
import {sceneEditor} from './editor.js'

const $=id=>document.getElementById(id)
const choices=new Map(),message=$('message'),maps=$('maps')
// Multisampling happens on the scene target, before the fullscreen passes.
const renderer=new T.WebGLRenderer({logarithmicDepthBuffer:true})
$('scene').append(renderer.domElement)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.08,10000)
const perf=profile(renderer,scene)
const environment=outdoors(scene,renderer)
const controls=new OrbitControls(camera,renderer.domElement)
controls.minDistance=2
controls.maxPolarAngle=Math.PI*.483
controls.screenSpacePanning=false
controls.zoomToCursor=true
const overview=$('overview'),ctx=overview.getContext('2d')
let pendingJob
let lost=false,interrupted=false
try{interrupted=!!sessionStorage.cityBuilding}catch{}
let current,frameId,active,failedFile,request=0
let selected=0,night=false
const walk=walkMode(camera,controls,renderer,render,()=>current,scene,exitPlay)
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
 if(current.overlay?.footprints!==footprints||current.overlay.night!==night){
   const layer=document.createElement('canvas')
   layer.width=w;layer.height=h
   const context=layer.getContext('2d')
   paint(context,geo.land,project,night?'#315358':'#85b583',night?'#6a9191':'#bfe1ba',2)
   paint(context,geo.footpaths,project,night?'#536171':'#c2c5bd')
   paint(context,geo.pavement,project,night?'#101e31':'#344c52')
   paint(context,geo.medians,project,night?'#536171':'#c2c5bd')
   paint(context,footprints,project,night?'#ffcf82':'#fff2c3','#fff2c3',1)
   current.overlay={footprints,night,layer}
 }
 ctx.drawImage(current.overlay.layer,0,0)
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
function draw(){
 if(!current||lost||interrupted)return
 const start=performance.now()
 const interval=start-current.lastDraw
 current.lastDraw=start
 updateDistance(current,camera,perf.stats,renderer)
 renderer.info.reset()
 environment.render(camera)
 perf.frame(start)
 if(current.settings.auto){
   const ms=Math.max(performance.now()-start,interval<250?interval:0)
   current.slow=Math.max(0,current.slow+(ms>33?2:-1))
   current.fast=ms<19?current.fast+1:0
   const pressure=Math.max(0,Math.min(3,current.pressure+(current.slow>=24?1:current.fast>=180?-1:0)))
   if(pressure!==current.pressure){
     current.pressure=pressure;current.fast=current.slow=0
     resize()
   }
 }
 $('north').firstElementChild.style.transform='rotate('+controls.getAzimuthalAngle()+'rad)'
 overviewMap()
}
function render(){
 if(!frameId)frameId=requestAnimationFrame(()=>{frameId=0;draw()})
}
function resize(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,Number($("ratio").value)||1)/(1+(current?.pressure||0)*.25))
 renderer.setSize(innerWidth,innerHeight,false)
 camera.aspect=innerWidth/innerHeight
 camera.updateProjectionMatrix()
 render()
}
resize()
addEventListener('resize',resize)
controls.addEventListener('change',render)

function focus(mode){
 if(!current||live&&walk.active)return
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
 if(e.ctrlKey||e.altKey||e.metaKey||e.target.closest?.('input,textarea,select,[contenteditable]'))return
 if(e.key.toLowerCase()==='b')focus('buildings')
 if(e.key.toLowerCase()==='f')focus('full')
 if(!e.repeat&&e.key.toLowerCase()==='n')cycleTime()
})

function dispose(root){
 scene.remove(root)
 ;(root.leases||resources(root)).dispose()
}

async function generate(source,root,serial,signal){
 const doc=expandUnits(source)
 const cap=root.userData.cap=Number($('cap').value)
 const cost=estimate(doc,cap),mode=$('qualityMode').value
 const {safe,required}=choose(cost,mode,Number($('budget').value)-(current?.required||0))
 root.userData.safe=safe
 Object.assign(perf.stats,{cost,quality:safe?'Safe':mode})
 $('cost').textContent=perf.stats.quality+' / '+cost.placements+' placements / estimated '+required+' MiB'
 try{sessionStorage.cityBuilding='1'}catch{}
 let deadline=performance.now()+4
 const proxies=new Map()
 const owners=new Map(),models=new Map()
 for(const o of source.objects){
   models.set(o.instanceId,[])
   if(o.category==='unit')for(const child of source.assets[o.assetKey].record.doc.objects)
     owners.set(unitPath(o.instanceId,child.instanceId),o.instanceId)
 }
 function attach(model,o){
   const owner=owners.get(o.instanceId)??o.instanceId
   model.userData.instancePath=o.instanceId
   model.userData.ownerId=owner
   models.get(owner).push(model)
   root.add(model)
 }
 const geo=terrain(doc,root),box=bounds(geo.land)
 const lighting=worldLighting(root,scene)
 const sites=safe?[]:wallSites(doc)
 const pairs=params.has('noWorker')?null:await layoutPairs(sites,signal)
 signal.throwIfAborted()
 perf.stats.worker=!!pairs
 const {layouts,shared,wallBases}=resolve(doc,geo.roads,sites,pairs)
 const shops=[],footprints=[],plots=[],moving=new Set()
 const trees=new Map(),lamps=new Map(),props=[]
 const tracks=doc.objects.filter(o=>o.category==='prop'&&doc.assets[o.assetKey].silhouette.rail?.berth)
 let treeCount=0,lowCount=0,propCount=0,hydrants=0,lights=0
 let height=0
 const order=new Map(doc.objects.map((o,i)=>[o,i]))
 const target=current?controls.target:{x:(box.x+box.right)/2,z:(box.z+box.end)/2}
 const priority=o=>current?.pinned?.has(owners.get(o.instanceId)??o.instanceId)?-1:
   Math.hypot(o.position[0]-target.x,o.position[1]-target.z)
 const queue=doc.objects.length>250&&!params.has('noCells')?[...doc.objects].sort((a,b)=>priority(a)-priority(b)):doc.objects
 for(const o of queue){
    if(performance.now()>deadline){
      await new Promise(resolve=>requestAnimationFrame(resolve))
      if(serial!==request||lost)throw Error('Cancelled')
      deadline=performance.now()+4
    }
    const {record,silhouette}=doc.assets[o.assetKey]
    const template=templateKey(doc.assets[o.assetKey],o.assetKey)
    if(o.category==='tree'&&['Grasses','Shrubs'].includes(plantGroup(record.family)))lowCount++
    if(safe){
      if(!proxies.has(template))proxies.set(template,proxy(doc.assets[o.assetKey]))
      const {group,h}=proxies.get(template),model=group.clone()
      model.position.set(o.position[0],o.elevation??0,o.position[1])
      model.rotation.y=T.MathUtils.degToRad(o.rotation)
      model.userData.staticProp=o.category==='prop'&&!silhouette.rail
      attach(model,o)
      height=Math.max(height,h+model.position.y)
      footprints.push(...transform(silhouette.layers.footprint||silhouette.layers.plot,o))
      plots.push(...transform(silhouette.layers.plot,o))
      if(o.category==='tree')treeCount++
      if(o.category==='prop'){propCount++;if(o.elevation===undefined)props.push(model)}
      continue
    }
    if(o.category==='prop'){
      if(!lamps.has(template)){
        const model=buildAsset(doc.assets[o.assetKey])
        lamps.set(template,model)
        lighting.addAsset(model)
      }
      const model=lamps.get(template),post=model.root.clone()
      post.position.set(o.position[0],o.elevation??0,o.position[1])
      if(o.elevation===undefined&&silhouette.rail?.train){
        const track=tracks.find(t=>trainHeight(o,t,doc.assets[t.assetKey])!==undefined)
        if(track)post.position.y=doc.assets[track.assetKey].silhouette.rail.berth.height
        else props.push(post)
      }else if(o.elevation===undefined&&!silhouette.rail)props.push(post)
      post.rotation.y=T.MathUtils.degToRad(o.rotation)
      post.userData.staticProp=!silhouette.rail&&!model.bindDoors&&!model.emitters.length
      post.name=o.assetId;attach(post,o)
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
     if(!trees.has(template))trees.set(template,grow(record))
     const tree=trees.get(template).clone()
     tree.position.set(o.position[0],o.elevation??-.018,o.position[1])
     tree.rotation.y=T.MathUtils.degToRad(o.rotation)
     prepareTree(tree)
     attach(tree,o)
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
   attach(model.root,o)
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
   model.root.userData.travel=travel
   extent.expandByScalar(travel)
   model.root.raycast=({ray,far})=>extent.distanceToPoint(ray.origin)<=far&&ray.intersectsBox(extent)
   height=record.plan.site?Math.max(height,extent.max.y):Math.max(height,...record.plan.blocks.map(b=>(b.base||0)+b.h+3))
   footprints.push(...transform(silhouette.layers.footprint,o))
   plots.push(...transform(silhouette.layers.plot,o))
 }
 // Priority changes construction order only. Preserve logical child and shop order.
 const rank=new Map(doc.objects.map((o,i)=>[o.instanceId,i]))
 for(const roots of models.values())if(roots.length>1)
   roots.sort((a,b)=>rank.get(a.userData.instancePath)-rank.get(b.userData.instancePath))
 shops.sort((a,b)=>order.get(a.o)-order.get(b.o))
 const ground=propGround(root,geo)
 for(const prop of props){
  prop.position.y=ground([prop.position.x,prop.position.z])
  height=Math.max(height,new T.Box3().setFromObject(prop).max.y)
 }
 // Clipped shared walls and complete plots use the same world field.
 lighting.bake()
 environment.prepare(root,wallBases)
 const manager=batchWorld(root,models,moving,!params.has('noBatch'))
 const settings={cells:!params.has('noCells'),batch:!params.has('noBatch'),auto:!safe&&mode==='Auto'&&doc.objects.length>250,
   range:Number($('distance').value),bias:Number($('bias').value),shadows:Number($('shadows').value)}
 const world={settings,frame:0,pressure:0,slow:0,fast:0,manager,safe,required,source,models,ground,geo,root,box,shops,shopIndex:0,footprints,height,lighting,moving,neighborhood:plots.length?bounds(plots):box,
    shared:shared.size,count:doc.objects.length,treeCount,lowCount,propCount,hydrants,lights}
 if(settings.auto)detailLevels(world,doc)
 world.leases=root.leases=resources(root)
 return world
}

const status=$('revision'),retry=$('retry')
let acknowledge,accepted,queued,editing,latest
function receiveSnapshot(snapshot){
 latest=snapshot
 editing?.cancel()
 if(walk.active){
   queued=snapshot
   status.textContent='Playing '+accepted.revision+' · Queued '+snapshot.revision
 }else if(accepted?.text===snapshot.text&&message.hidden){
   accepted=snapshot
   editing.update(current,accepted)
   status.textContent='Current revision '+accepted.revision
   acknowledge(accepted.revision)
 }else loadSnapshot(snapshot.text,snapshot.revision)
}
function exitPlay(){
 if(!live||lost)return
 // Rebuild to discard transient door and gate state, even without an edit.
 const next=queued||accepted
 queued=null
 loadSnapshot(next.text,next.revision,undefined,true)
}
function load(name){
 return loadSnapshot(Promise.resolve().then(choices.get(name)),null,name)
}

/** @param {string|Promise<string>} text Map Maker JSON
 * @param {number|null} revision Editor sequence number, or null for standalone files */
async function loadSnapshot(text,revision,name='revision '+revision,resetPlay=false,force=false){
 const serial=++request,started=performance.now()
 pendingJob?.abort()
 pendingJob=new AbortController()
 perf.stats.pending=1
 const live=revision!==null
 retry.hidden=true
 retry.onclick=null
 if(live){
   $('walk').disabled=true
   status.textContent='Building '+name
 }
 message.hidden=false;message.classList.remove('error')
 message.textContent='Building '+name+'…'
 let root
 try{
   text=await text
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
   if(serial!==request)return
   if(lost){perf.stats.pending=0;return}
   if(interrupted)$('quality').open=true
   if(interrupted)throw Error('Preview interrupted. Stay in Plan or choose Safe preview.')
   if($('quality').querySelector('input:invalid'))throw Error('Check preview settings.')
   const began=performance.now(),source=parse(text.replace(/^\uFEFF/,''))
   const patch=live&&current&&!force&&!resetPlay&&!params.has('noDiff')&&stageTransforms(current,source)
   root=patch?current.root:new T.Group()
   const next=patch?current:await generate(source,root,serial,pendingJob.signal)
   perf.stats.rebuilt=patch?0:next.count
   perf.stats.moved=patch?patch.changed:0
   if(serial!==request||lost)throw Error("Cancelled")
   perf.elapsed("generate",began)
   next.lighting.set(presets[selected])
   const previous=current
   const keepView=live&&previous
   const {count,geo,box,neighborhood:b,height,shared}=next
   const span=Math.max(box.right-box.x,box.end-box.z)
   walk.reset()
   const oldLimit=controls.maxDistance,oldFar=camera.far
   const position=camera.position.clone(),target=controls.target.clone()
   if(previous)scene.remove(previous.root)
   current=next
   scene.add(root)
   try{
     controls.maxDistance=Math.max(span*6,200,keepView?controls.getDistance():0)
     camera.far=controls.maxDistance*3
     camera.updateProjectionMatrix()
     environment.frame(b,height)
     if(!keepView)focus(count?'buildings':'full')
     // Commit only after the candidate has produced its first frame.
     draw()
   }catch(error){
     if(patch)patch.rollback()
     current=previous
     controls.maxDistance=oldLimit
     camera.far=oldFar
     camera.updateProjectionMatrix()
     controls.target.copy(target)
     camera.position.copy(position)
     controls.update()
     if(previous){
       scene.add(previous.root)
       environment.frame(previous.neighborhood,previous.height)
       render()
     }
     throw error
   }
   if(previous&&!patch){
     dispose(previous.root)
     if(previous.pressure)resize()
   }
   perf.elapsed("open",started)
   Object.assign(perf.stats,{name,placements:count,seed:next.source.seed,pending:0})
   try{sessionStorage.removeItem('cityBuilding')}catch{}
   failedFile=null
   active=name
   $('walk').disabled=next.safe
   $('buildings').disabled=!count
   $('shops').hidden=!current.shops.length
   $('shops').querySelector('span').textContent='Shops ('+current.shops.length+')'
   const n=current.treeCount
    const {hydrants,lights,propCount}=current
    const props=propCount-hydrants-lights,bCount=count-n-propCount
    const tally=(value,name)=>value?' · '+value+' '+name+(value===1?'':'s'):''
    const low=next.lowCount
    $('stats').textContent=bCount+' building'+(bCount===1?'':'s')+tally(n-low,'tree')+tally(low,'low plant')+
     (hydrants?' / '+hydrants+' hydrant'+(hydrants===1?'':'s'):'')+tally(lights,'light')+tally(props,'prop')+
     '  ·  '+geo.plots.length+' plot'+(geo.plots.length===1?'':'s')
   $('stats').title=shared+' pairs with shared walls'
   message.hidden=true
   if(live){
     accepted={text,revision,editor:latest?.revision===revision?latest.editor:accepted?.editor}
     editing.update(current,accepted)
     status.textContent='Current revision '+revision
     acknowledge(revision)
   }
 }catch(err){
   if(root&&root!==current?.root)dispose(root)
   if(serial!==request)return
   perf.stats.pending=0
   if(!interrupted)try{sessionStorage.removeItem('cityBuilding')}catch{}
   if(live){
     if(current)$('walk').disabled=current.safe||interrupted
     if(resetPlay&&accepted&&revision!==accepted.revision){
       await loadSnapshot(accepted.text,accepted.revision)
       if(request!==serial+1)return
     }
     status.textContent='Failed '+name+(accepted?' · Showing '+accepted.revision:'')
     retry.hidden=false
     retry.onclick=()=>loadSnapshot(text,revision,undefined,false,true)
   }else{
     failedFile=name
     if(active)maps.value=active
   }
   message.classList.add('error')
   message.textContent='Cannot open '+name+'. '+err.message
 }
}

function reloadQuality(){
 if(lost||walk.active)return
 interrupted=false
 resize()
 if(live&&latest)loadSnapshot(latest.text,latest.revision,undefined,false,true)
 else if(choices.has(failedFile||maps.value)){
   maps.value=failedFile||maps.value
   load(maps.value)
 }
}
function setQualityMode(mode){
 $('qualityMode').value=mode
 $('fullScene').checked=mode==='Full'
 $('fullHint').hidden=mode!=='Full'
 for(const id of ['distance','bias','shadows'])$(id).disabled=mode!=='Auto'
}
$('qualityMode').onchange=()=>setQualityMode($('qualityMode').value)
$('fullScene').onchange=()=>{
 setQualityMode($('fullScene').checked?'Full':'Auto')
 reloadQuality()
}
$('applyQuality').onclick=reloadQuality
$('safePreview').onclick=()=>{setQualityMode('Safe');reloadQuality()}
renderer.domElement.addEventListener('webglcontextlost',e=>{
 e.preventDefault()
 pendingJob?.abort()
 lost=true
 walk.reset()
 request++
 perf.stats.pending=0
 message.hidden=false
 message.textContent='Graphics context lost. Waiting for restoration.'
})
renderer.domElement.addEventListener('webglcontextrestored',()=>{
 lost=false
 interrupted=true
 $('walk').disabled=true
 $('quality').open=true
 message.textContent='Graphics restored. Choose Safe preview to resume.'
})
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
addEventListener('drop',e=>{e.preventDefault();if(!live)openFiles(e.dataTransfer.files)})
for(const {name,data} of window.worldMaps||[]){
 choices.set(name,()=>new TextDecoder().decode(Uint8Array.from(atob(data),v=>v.charCodeAt(0))))
}
if(globalThis.cityProject?.world){
 choices.set('Project',()=>JSON.stringify(globalThis.cityProject.world))
}
list()
if(choices.has('Project'))maps.value='Project'
const params=new URLSearchParams(location.search)
setQualityMode(params.has('safe')?'Safe':$('qualityMode').value)
const requestedMap=params.get('map')
if(choices.has(requestedMap))maps.value=requestedMap
const live=subscribePlan(receiveSnapshot,(ack,send)=>{
 acknowledge=ack
 editing=sceneEditor({scene,camera,controls,canvas:renderer.domElement,render,send})
},data=>{
 if(data.error)return editing.reject(data.error)
 if(latest?.revision===data.revision)latest.editor=data.editor
 if(accepted?.revision===data.revision){
   accepted.editor=data.editor
   editing.update(current,accepted)
 }
})
if(live){
 document.body.classList.add('live')
 $('walk').querySelector('span').textContent='Play'
 $('walk').title='Play from a safe point (P)'
 status.hidden=false
 status.textContent='Live Scene'
 message.textContent='Connecting to Map Maker…'
}
else if(choices.size)load(maps.value)
else message.textContent='Open a Map Maker JSON file or drop it here.'
