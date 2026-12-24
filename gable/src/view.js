import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {build} from './model.js'
import {sectionHeight} from './house-walls.js'
import {startTour} from './house-tour.js'
import {moveLeaf} from './fence.js'
import {trafficPreview} from './station-traffic.js'
import {paintColor} from './finishes.js'
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
const canvas=renderer.domElement,scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,400)
canvas.tabIndex=-1
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
// Neutral inspection lights only. The outdoor sky, fog and grade belong
// to World Maker. Night is a temporary fixture preview on this local model.
const sun=new T.DirectionalLight(0xffffff),sky=new T.HemisphereLight(0xffffff,0xdadada)
sun.position.set(-21,29,17);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:90})
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0001;sun.shadow.normalBias=.012
scene.add(sun,sky)
const controls=new OrbitControls(camera,canvas)
controls.minDistance=2;controls.maxDistance=87;controls.maxPolarAngle=Math.PI*.497
let current,dirty=true
controls.addEventListener('change',()=>dirty=true)
export function lighting(on){
 sky.intensity=on?.45:1.63;sun.intensity=on?.55:2.73
 const warm='#ffcc77'
 for(const lamp of current.lamps||[])lamp.visible=on
 for(const key of ['glass','frost','light','floor','inside','brick','wall','wood','gold']){
   const m=current.mats[key]
   if(key==='light')m.color.set(on?warm:'#292b2c')
   else{
     m.emissive.set(warm);m.emissiveIntensity=on?({glass:1.42,frost:.46,gold:1,inside:.44,floor:.15}[key]||0):0
   }
 }
 dirty=true
}
export function recolor(k,v){
 current.mats[k].color.copy(paintColor(k,v,current.site||current.mats.glass.userData.commercial))
 dirty=true
}
export function weathering(percent){
 current.weathering.value=percent/100
 dirty=true
}
function load(house,interior){
 renderer.localClippingEnabled=!!interior
 if(current){
   scene.remove(current.root)
   const geometries=new Set()
   current.root.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.isInstancedMesh)o.dispose()})
   geometries.forEach(g=>g.dispose());Object.values(current.mats).forEach(m=>m.dispose())
 }
 current=build(house.plan,house.seed,undefined,interior)
 if(house.plan.site){
   current.site=house.plan.site
   const [x,z]=current.anchors.frontDoor
   const lamp=new T.PointLight('#fff0d0',44,10)
   lamp.position.set(x,3.51,z-.27)
   current.root.add(lamp);current.lamps=[lamp]
 }
 if(house.plan.station){
   if(house.plan.station.flow){
     current.traffic=trafficPreview(house.plan,current.mats)
     current.root.add(current.traffic)
     for(const leaf of current.fence.leaves){
       leaf.userData.gate.open=true
       moveLeaf(leaf,1)
     }
   }
   current.lamps=house.plan.station.pumps.map(({x,z})=>{
     const lamp=new T.PointLight(0xfff4dd,34,8)
     lamp.position.set(x,4,z+(house.plan.station.across?1.5:.55))
     current.root.add(lamp)
     return lamp
   })
 }
 const radius=Math.max(12,Math.hypot(...house.plan.plot)/2)
 // Keep the shadow offset in proportion to one texel on wide forecourts.
 sun.shadow.normalBias=.00096*radius
 sun.shadow.bias=-.000007*radius
 Object.assign(sun.shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius})
 sun.shadow.camera.updateProjectionMatrix()
 scene.add(current.root);lighting(false)
 return current
}
function frame(house,w,h,preview,rear=false,basement=false){
 renderer.setSize(w,h,false)
 camera.aspect=w/h;camera.updateProjectionMatrix()
 const {apartments,station,site,shop,tenements,plot,z,medical,motels}=house.plan
 const deep=house.plan.frontYard
 controls.target.set(0,preview?.9:1,rear?-1:preview?1.75:1.25)
 if(apartments)controls.target.set(0,apartments.height*.43,z*.47)
 if(tenements)controls.target.set(0,tenements.height*.42,z*.3)
 let distance=Math.max((plot[0]+6)*1.83/camera.aspect,preview?30:37,plot[1]*1.44)
 const backAngle=house.plan.yard?-.37*Math.sign(house.plan.yard.door):.33
 const frontAngle=apartments?apartments.side*.54:tenements?tenements.side*.54:deep?.35*Math.sign(house.plan.entry):-.42
 const axis=new T.Vector3(rear?backAngle:frontAngle,deep&&!rear?.68:tenements?.2:preview?.47:rear?.61:.54,rear?-1:1).normalize()
 if(station){
   controls.target.set(0,1.2,2)
   axis.set(-station.side*.63,rear?.66:preview?.35:.32,rear?-1:1).normalize()
   if(station.across){
     controls.target.set(0,3,0)
     if(!rear)axis.set(-station.side*(station.layout==='Tandem'?.12:.29),station.layout==='Roadside'?.35:.21,1).normalize()
   }
   if(!rear&&station.layout==='Corner')axis.set(-station.side*.79,.53,1).normalize()
   if(!rear&&station.flow){
     const compact=station.pumps.length<4
     axis.set(-station.side*(station.across?.2:compact?.32:.4),station.across?.48:compact?.53:.35,1).normalize()
     controls.target.set(0,2,1)
   }
 }
 if(basement){
   controls.target.set(0,-1.5,0)
   axis.set(-apartments.side*.43,1.7,1).normalize()
 }
 if(site){
   const f=site.frame
   controls.target.set(0,f?f.floors*1.05:0,0)
   axis.set(-site.side*.42,f?.78:1.04,rear?-1:1).normalize()
 }
 if(shop){
   controls.target.set(0,1.48,rear?-1.2:1.25)
   axis.set(rear?.47:-.36,rear?.43:.26,rear?-1:1).normalize()
 }
 if(medical){
   controls.target.set(0,1.8,rear?-1.1:1.1)
   axis.set(rear?.43:-.35,rear?.38:.25,rear?-1:1).normalize()
 }
 if(motels){
   controls.target.set(0,1.9,rear?-1.1:1.1)
   const angle=motels.finish?-Math.sign(motels.mainDoor.x)*.48:-.35
   axis.set(rear?.43:angle,rear?.38:motels.finish?.36:.25,rear?-1:1).normalize()
 }
 if(apartments||station||site||shop||tenements||medical||motels){
   // Fit the nearest plot corner and the roof, including asymmetric parking lots.
   const right=new T.Vector3().crossVectors(camera.up,axis).normalize()
   const up=new T.Vector3().crossVectors(axis,right)
   const tan=Math.tan(camera.fov*Math.PI/360)*.92
   distance=0
   for(const i of [-1,1])for(const j of [-1,1]){
     const corners=[new T.Vector3(i*plot[0]/2,house.plan.parking==='basement'?-2.85:0,j*plot[1]/2),
       motels?new T.Vector3(i*(house.plan.w/2+.5),Math.max(motels.signTop||0,6.5),j*(house.plan.d/2+.5)):
        medical?new T.Vector3(i*house.plan.w/2,medical.signTop||house.plan.blocks[0].h+4.2,z+j*house.plan.d/2):
        shop?new T.Vector3(i*house.plan.w/2,house.plan.blocks[0].h+.65,z+j*house.plan.d/2):
       site?new T.Vector3(i*plot[0]/2,1.55,j*plot[1]/2):
       station?new T.Vector3(station.sign.x+i*1.85,9.2,station.sign.z+j*.42):
       tenements?new T.Vector3(house.plan.x+i*plot[0]/2,tenements.height+3.4,z+j*plot[1]/2):
       basement?new T.Vector3(i*plot[0]/2,0,j*plot[1]/2):new T.Vector3(house.plan.x+i*house.plan.w/2,apartments.height+2.5,z+j*house.plan.d/2)]
     if(station||tenements)corners.push(new T.Vector3(i*plot[0]/2,0,j*plot[1]/2))
     if(site?.frame){
       const f=site.frame
       corners.push(new T.Vector3(f.x+i*f.w/2,f.rise*f.floors+3.16,f.z+j*f.d/2))
     }
     for(const v of corners){
       v.sub(controls.target)
       distance=Math.max(distance,v.dot(axis)+Math.max(Math.abs(v.dot(right))/camera.aspect,Math.abs(v.dot(up)))/tan)
     }
   }
 }
 camera.position.copy(controls.target).addScaledVector(axis,distance)
 controls.maxDistance=Math.max(87,distance+10);controls.update()
 renderer.render(scene,camera)
}
export function preview(house,exportPlan){
 const obj=load(house)
 if(exportPlan){
   exportPlan(obj)
   frame(house,300,182,true)
   return canvas.toDataURL('image/webp',.9)
 }
 frame(house,720,436,true)
 return canvas.toDataURL()
}
export function show(house,container,interior){
 const obj=load(house,interior);container.append(canvas)
 let basement=false
 let floor,tour
 function resize(rear){
   if(!container.clientWidth)return
   frame(house,container.clientWidth*devicePixelRatio,container.clientHeight*devicePixelRatio,false,rear,basement)
   if(!floor)return
   const {w,d,entryDepth,frontYard,setback,blocks}=house.plan
   const b=blocks.find(b=>(b.base||0)===floor.base)
   if(house.plan.medical){
     controls.target.set(0,floor.base,house.plan.z)
     const distance=Math.max(house.plan.d+.8,house.plan.w/camera.aspect)*2.2+2.4
     camera.position.copy(controls.target).addScaledVector(new T.Vector3(-.07,1.02,rear?-.34:.34).normalize(),distance)
     controls.update();dirty=true;return
   }
   if(house.plan.motels){
     const rects=floor.rooms.map(r=>r.rect)
     const x0=Math.min(...rects.map(r=>r[0])),x1=Math.max(...rects.map(r=>r[2]))
     const z0=Math.min(...rects.map(r=>r[1])),z1=Math.max(...rects.map(r=>r[3]))
     controls.target.set((x0+x1)/2,floor.base,(z0+z1)/2)
     const distance=Math.max(z1-z0+.8,(x1-x0)/camera.aspect)*2.2+2.4
     camera.position.copy(controls.target).addScaledVector(new T.Vector3(-.07,1.02,rear?-.34:.34).normalize(),distance)
     controls.update();dirty=true;return
   }
   const depth=floor.base?b.d:d+entryDepth
   const span=floor.base?b.w:w+house.plan.garage
   controls.target.set(floor.base?b.x:0,floor.base,b.z+(floor.base?0:entryDepth/2)-(frontYard?setback:0))
   const distance=Math.max(depth,span/camera.aspect)*2.2+2
   camera.position.copy(controls.target).addScaledVector(new T.Vector3(-.065,1,rear?-.36:.36).normalize(),distance)
   controls.update();dirty=true
 }
 function section(level){
   floor=level
   // Clip the shadow pass and picking rays at the same height as the walls.
   obj.section=level?new T.Plane(new T.Vector3(0,-1,0),level.base+sectionHeight):null
   for(const m of Object.values(obj.mats)){
     m.clippingPlanes=level?[obj.section]:null
     m.clipShadows=!!level
   }
   resize(false)
 }
 const observer=new ResizeObserver(()=>{
   if(!container.clientWidth)return
   const w=container.clientWidth*devicePixelRatio,h=container.clientHeight*devicePixelRatio
   renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true
 })
 observer.observe(container);resize()
 let id,last=performance.now()
 function tick(now){
   const dt=Math.min(.05,(now-last)/1000);last=now
   let moved=false
   for(const pivot of obj.moving)if(moveLeaf(pivot,dt)){
     pivot.updateMatrixWorld(true)
     moved=true
   }
   if(tour)tour.update(dt,moved)
   if(tour||moved)dirty=true
   if(dirty){renderer.render(scene,camera);dirty=false}
   id=requestAnimationFrame(tick)
 }
 tick(last)
 function cutaway(enabled){
   basement=enabled
   for(const m of obj.root.children)m.visible=!enabled||!!m.userData.underground
   resize(false)
 }
 function traffic(visible){
   obj.traffic.visible=visible
   dirty=true
 }
 function inspectCargo(){
   const {containers,side}=house.plan.site,c=containers[0]
   const front=c.z+c.length/2
   controls.target.set(c.x,1.2,front-.36)
   camera.position.set(c.x-side*1.57,1.99,front+5.48)
   controls.update();dirty=true
 }
 function walk(hud,exit){
   tour?.stop()
   tour=hud?startTour({obj,plan:house.plan,scene,camera,canvas,controls,hud,exit}):null
   if(!tour)resize(false)
 }
 return {obj,reset:resize,section,walk,cutaway,traffic,inspectCargo,close(){
   tour?.stop();cancelAnimationFrame(id);observer.disconnect();canvas.remove()
 }}
}
let start
canvas.addEventListener('pointerdown',e=>start=[e.clientX,e.clientY])
canvas.addEventListener('click',e=>{
 if(!controls.enabled||!current.doors[0]?.visible||!start||Math.hypot(start[0]-e.clientX,start[1]-e.clientY)>5)return
 const rect=canvas.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera({x:(e.clientX-rect.left)*2/rect.width-1,y:1-(e.clientY-rect.top)*2/rect.height},camera)
 const visible=point=>!current.section||current.section.distanceToPoint(point)>=0
 const hit=ray.intersectObject(current.root).find(hit=>visible(hit.point))
 let o=hit?.object
 while(o&&!current.moving.includes(o))o=o.parent
 // Also accept a click in the empty doorway when the leaf is edge-on.
 if(!o){
   let limit=hit?.distance??Infinity
   for(const door of current.moving){
     const {open,w,h,garage,gate,dir=1}=door.userData
     if(!open&&!gate&&!(garage&&door.userData.t>0))continue
     const local=ray.ray.clone().applyMatrix4(door.userData.inverse)
     const point=local.intersectPlane(new T.Plane(new T.Vector3(0,0,1),0),new T.Vector3())
     if(!point||dir*point.x<0||dir*point.x>w||point.y<(garage?-h:0)||point.y>(garage?0:h))continue
     const dist=point.distanceTo(local.origin)
     if(dist<limit&&visible(ray.ray.at(dist,new T.Vector3()))){limit=dist;o=door}
   }
 }
 if(o){
   const target=o.userData.gate||o.userData
   target.open=!target.open
 }
})

