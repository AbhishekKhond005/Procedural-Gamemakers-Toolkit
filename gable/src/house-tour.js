import {AmbientLight,AnimationMixer,MathUtils,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import character from '../../third_person_controller/character.glb'
import {dimensions,metres,sceneUnits,unitsPerMetre} from '../../shared/units.js'
import {height,locationAt,walkingSurface} from './house-walk.js'

// Load once on the first walk. The existing rig stands 1.80 m tall in its bind pose.
let visitor
function loadVisitor(){
 return visitor??=new GLTFLoader().parseAsync(character.buffer,'').then(({scene,animations})=>{
   scene.getObjectByName('Shotgun').visible=false
   scene.scale.setScalar(unitsPerMetre)
   const mixer=new AnimationMixer(scene),actions={}
   for(const clip of animations)if(['Idle','Walk','Jog'].includes(clip.name))
     actions[clip.name]=mixer.clipAction(clip)
   scene.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true})
   return {model:scene,mixer,actions}
 })
}

export function startTour({obj,plan,scene,camera,canvas,controls,hud,exit}){
 const {move,support}=walkingSurface(obj)
 const [x,z]=obj.anchors.frontDoor
 const feet=new Vector3(x,0,z+1.6),before=new Vector3(),delta=new Vector3()
 support(feet)
 const pivot=new Vector3(),away=new Vector3(),origin=new Vector3(),ray=new Raycaster()
 const keys=new Set(),events=new AbortController(),{signal}=events
 const light=new AmbientLight(0xfff4de,.48)
 scene.add(light)
 let avatar,playing,drag,target,lastRoom,first=false,changed=true
 let yaw=0,pitch=-.21,distance=2.45,limit=distance,actual=distance
 const {fov,near}=camera
 const glass=obj.mats.glass
 const glazing={transparent:glass.transparent,opacity:glass.opacity,depthWrite:glass.depthWrite}
 Object.assign(glass,{transparent:true,opacity:.2,depthWrite:false,needsUpdate:true})
 controls.enabled=false
 camera.fov=69;camera.near=.035;camera.updateProjectionMatrix()
 canvas.focus({preventScroll:true})
 loadVisitor().then(v=>{
   if(signal.aborted)return
   avatar=v
   avatar.model.rotation.y=Math.PI
   scene.add(avatar.model)
 }).catch(error=>{
   console.error(error)
   if(!signal.aborted)hud.room.textContent='Character unavailable'
 })
 function refreshRoom(){
   const {room,name,floor}=locationAt(plan,feet)
   if(lastRoom===name)return
   lastRoom=name
   hud.room.textContent=name
   const span=room&&!room.polygon?dimensions([room.rect[2]-room.rect[0],room.rect[3]-room.rect[1]])+' m':''
   hud.size.textContent=[room&&floor.name,span,metres(height).toFixed(2)+' m visitor'].filter(Boolean).join(' · ')
 }
 // Interact with the original doorway even after the panel swings out of sight.
 function findDoor(){
   let best=Infinity
   target=null
   origin.copy(feet).y+=1.02
   for(const door of obj.moving){
     const {inverse,w,h,garage,dir=1}=door.userData
     const point=delta.copy(origin).applyMatrix4(inverse)
     if(point.y<(garage?-h:0)||point.y>(garage?0:h))continue
     point.x=dir*MathUtils.clamp(dir*point.x,.12,w-.12)
     point.z=0
     point.applyMatrix4(inverse.clone().invert()).sub(origin)
     const d=point.length()
     if(d>1.85||d<.001)continue
     point.normalize()
     const facing=-point.x*Math.sin(yaw)-point.z*Math.cos(yaw)
     const score=d-.65*facing
     if(score>=best)continue
     ray.set(origin,point);ray.far=d-.09
     const hit=ray.intersectObject(obj.root)[0]
     let part=hit?.object
     while(part&&part!==door)part=part.parent
     if(hit&&!part)continue
     target=door;best=score
   }
   hud.action.hidden=!target
   if(target){
     const data=target.userData
     hud.action.textContent='E · '+((data.gate||data).open?'Close ':'Open ')+(data.gate?'gate':data.garage?'garage':'door')
   }
 }
 function interact(){
   if(!target)return
   const state=target.userData.gate||target.userData
   state.open=!state.open
   changed=true
 }
 hud.action.onclick=interact
 const motion=['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','ArrowLeft','ArrowRight','ArrowUp','ArrowDown']
 window.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey)return
   if(motion.includes(e.code)){e.preventDefault();keys.add(e.code)}
   if(e.repeat)return
   if(e.code==='KeyE')interact()
   if(e.code==='KeyV'){first=!first;changed=true}
   if(e.code==='Escape'){e.preventDefault();exit()}
 },{signal})
 window.addEventListener('keyup',e=>keys.delete(e.code),{signal})
 window.addEventListener('blur',()=>{keys.clear();drag=null},{signal})
 canvas.addEventListener('pointerdown',e=>{
   canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]
 },{signal})
 canvas.addEventListener('pointermove',e=>{
   if(!drag)return
   yaw-=(e.clientX-drag[0])*.005
   pitch=MathUtils.clamp(pitch-(e.clientY-drag[1])*.005,-1.22,.94)
   drag=[e.clientX,e.clientY];changed=true
 },{signal})
 canvas.addEventListener('lostpointercapture',()=>drag=null,{signal})
 canvas.addEventListener('wheel',e=>{
   e.preventDefault()
   distance=MathUtils.clamp(distance+e.deltaY*.002,1.1,4.2)
   changed=true
 },{signal,passive:false})
 function follow(dt){
   camera.rotation.set(pitch,yaw,0,'YXZ')
   away.set(0,0,1).applyQuaternion(camera.quaternion)
   pivot.copy(feet).y+=sceneUnits(1.65)
   if(changed){
     limit=first?0:distance
     // The shoulder camera must stay on the player's side of walls and lintels.
     for(const [u,v] of [[0,0],[-.08,.06],[.08,.06],[0,-.08]]){
       if(!limit)break
       origin.set(u*Math.cos(yaw),v,-u*Math.sin(yaw)).add(pivot)
       ray.set(origin,away);ray.far=limit+.12
       const hit=ray.intersectObject(obj.root)[0]
       if(hit)limit=Math.max(0,hit.distance-.12)
     }
     findDoor();refreshRoom()
   }
   actual=Math.min(limit,MathUtils.damp(actual,limit,9,dt))
   camera.position.copy(pivot).addScaledVector(away,actual)
   // In narrow spaces ease back to eye level until the camera clears the wall.
   if(avatar)avatar.model.visible=actual>.64
 }
 const pressed=k=>Number(keys.has(k))
 function update(dt,doorMoved){
   before.copy(feet)
   const turn=pressed('ArrowLeft')-pressed('ArrowRight'),tilt=pressed('ArrowUp')-pressed('ArrowDown')
   yaw+=turn*dt*2
   pitch=MathUtils.clamp(pitch+tilt*dt*1.5,-1.22,.94)
   const side=pressed('KeyD')-pressed('KeyA'),forward=pressed('KeyW')-pressed('KeyS')
   const fast=keys.has('ShiftLeft')||keys.has('ShiftRight')
   if(side||forward){
     delta.set(side*Math.cos(yaw)-forward*Math.sin(yaw),0,-side*Math.sin(yaw)-forward*Math.cos(yaw))
     delta.setLength(sceneUnits(fast?3:1.45)*dt)
     move(feet,delta.x,delta.z)
   }
   const moving=feet.distanceToSquared(before)>1e-9
   if(avatar){
     const {model,mixer,actions}=avatar
     const next=moving?(fast?actions.Jog:actions.Walk):actions.Idle
     if(next!==playing){
       playing?.fadeOut(.15)
       next.reset().fadeIn(.15).play();playing=next
     }
     const angle=moving?Math.atan2(feet.x-before.x,feet.z-before.z):yaw+Math.PI
     const turn=angle-model.rotation.y
     model.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-16*dt))
     model.position.copy(feet)
     mixer.update(dt)
   }
   changed=changed||moving||doorMoved||turn||tilt
   follow(dt);changed=false
 }
 function stop(){
   events.abort()
   hud.action.onclick=null;hud.action.hidden=true
   if(avatar){avatar.mixer.stopAllAction();scene.remove(avatar.model)}
   scene.remove(light)
   Object.assign(glass,glazing,{needsUpdate:true})
   camera.fov=fov;camera.near=near;camera.updateProjectionMatrix()
   controls.enabled=true
 }
 return {update,stop}
}
