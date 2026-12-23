import {sceneUnits,characterUnits} from '../../shared/units.js'
import * as T from 'three'
import {moveLeaf} from '../../gable/src/fence.js'
import {pickDoor,toggleDoor} from '../../shared/door-controls.js'
import {followCamera} from './follow.js'

const V=T.Vector3,eye=characterUnits(1.62),step=sceneUnits(.26),radius=characterUnits(.19)
const $=id=>document.getElementById(id)
const groundNames=new Set(['Grass','Footpaths','Pavement'])

// Keep only nearby triangles for movement. Dynamic leaves are refreshed as they move.
import {Cells} from '../../shared/cells.js'
const xz=({min,max})=>({x:min.x,z:min.z,right:max.x,end:max.z})
function walkingSurface(world){
 const fixed=new Cells(),all=[],doors=[],trees=[]
 world.root.updateMatrixWorld(true)
 world.root.traverse(m=>{
   if(!m.isMesh||m.userData.visualBatch||m.userData.lightPool)return
   if(m.name==='Leaves')return
   if(m.name==='Bark'){
     trees.push({pos:m.getWorldPosition(new V()),r:m.parent.userData.height*.024})
     return
   }
   if(m.isInstancedMesh&&m.userData.parts?.includes('Shrub'))return
   let parent=m.parent
   while(parent&&!world.moving.has(parent))parent=parent.parent
   if(parent)doors.push(m)
   else{
     const box=new T.Box3().setFromObject(m)
     const item={m,box}
     fixed.add(item,xz(box));all.push(item)
   }
 })
 const region=new T.Box3(),center=new V(Infinity,0,0),local=[],dynamic=[]
 const a=new V(),b=new V(),c=new V(),bounds=new T.Box3(),matrix=new T.Matrix4()
 function collect(m,out){
   const {index,attributes:{position:p}}=m.geometry
   for(let j=0;j<(m.isInstancedMesh?m.count:1);j++){
     if(m.isInstancedMesh){
       m.getMatrixAt(j,matrix)
       matrix.premultiply(m.matrixWorld)
     }else matrix.copy(m.matrixWorld)
     const read=(v,i)=>v.fromBufferAttribute(p,index?index.getX(i):i).applyMatrix4(matrix)
     for(let i=0;i<(index?.count??p.count);i+=3){
       read(a,i);read(b,i+1);read(c,i+2)
       bounds.makeEmpty().expandByPoint(a).expandByPoint(b).expandByPoint(c)
       if(!bounds.intersectsBox(region))continue
       const tri=new T.Triangle().set(a,b,c)
       out.push({tri,box:bounds.clone(),floor:Math.abs(tri.getNormal(new V()).y)>.72})
     }
   }
 }
 let changed=true
 const down=new T.Ray(new V(),new V(0,-1,0)),hit=new V(),probe=new V()
 function move(p){
   if(center.distanceToSquared(p)>4){
     center.copy(p)
     region.setFromCenterAndSize(p,new V(6,10,6))
     local.length=0
     for(const {m,box} of world.settings?.cells===false?all:fixed.query(xz(region)))if(box.intersectsBox(region))collect(m,local)
     changed=true
   }
   if(changed){
     dynamic.length=0
     for(const m of doors){
       if(!m.geometry.boundingBox)m.geometry.computeBoundingBox()
       if(bounds.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld).intersectsBox(region))collect(m,dynamic)
     }
     changed=false
   }
   for(const {pos,r} of trees)if(Math.hypot(p.x-pos.x,p.z-pos.z)<radius+r)return false
   down.origin.copy(p).y+=step
   let floor=-Infinity
   for(const {tri,box,floor:flat} of local){
     if(!flat||p.x<box.min.x||p.x>box.max.x||p.z<box.min.z||p.z>box.max.z)continue
     if(down.intersectTriangle(tri.a,tri.b,tri.c,false,hit))floor=Math.max(floor,hit.y)
   }
   if(floor<p.y-.5)return false
   // Test the torso at several heights so low kerbs and individual steps are traversable.
   for(const list of [local,dynamic])for(const {tri,box} of list){
     if(box.max.y<=floor+step||box.min.y>floor+characterUnits(1.79)||
        p.x<box.min.x-radius||p.x>box.max.x+radius||p.z<box.min.z-radius||p.z>box.max.z+radius)continue
     for(const h of [.45,.74,1.03,1.32,1.6].map(characterUnits)){
       probe.set(p.x,floor+h,p.z)
       if(tri.closestPointToPoint(probe,hit).distanceToSquared(probe)<radius*radius)return false
     }
   }
   p.y=floor
   return true
 }
 return {move,invalidate(){changed=true}}
}

export function walkMode(camera,controls,renderer,render,getWorld,scene,onExit){
 const follow=followCamera(scene,camera)
 const canvas=renderer.domElement,keys=new Set(),animated=new Set(),feet=new V()
 const ray=new T.Raycaster(),help=$('help'),original=help.innerHTML
 // Use the closed doorway frame so detection follows rotated shops.
 const sensorPoint=new V()
 function updateEntrances(){
   for(const door of getWorld().moving){
     const data=door.userData
     if(!data.automatic)continue
     const local=sensorPoint.copy(feet).applyMatrix4(data.inverse)
     const reach=data.open?1.9:1.58
     const nearby=active&&Math.abs(local.z)<reach&&Math.abs(local.x-data.w/2)<data.w/2+.33&&
       local.y>-.25&&local.y<data.h
     if(nearby!==data.open)toggleDoor(door,getWorld().moving,animated)
   }
 }
 let active=false,placing=false,third=false,yaw=0,pitch=0,saved,surface,drag,last=0,frame,dirty=false
 function aim(x=0,y=0){
   camera.updateMatrixWorld()
   ray.setFromCamera({x,y},camera)
   if(active&&third)ray.ray.origin.copy(follow.pivot)
   ray.far=active?3.4:Infinity
   return ray
 }
 function target(){
   const world=getWorld()
   const door=pickDoor(ray,world.root,world.moving)
   if(active&&door?.userData.automatic)return
   return door
 }
 function toggle(pivot){
   if(!pivot)return
   toggleDoor(pivot,getWorld().moving,animated)
   schedule()
 }
 function prompt(){
   aim()
   const pivot=target()
   $('action').hidden=!pivot
   if(!pivot)return
   const info=pivot.userData
   $('action').textContent='E  ·  '+((info.gate||info).open?'Close ':'Open ')+(info.gate?'gate':info.garage?'garage':'door')
 }
 function tick(now){
   frame=0
   const dt=Math.min(.1,(now-last)/1000)
   last=now
   if(active)updateEntrances()
   if(animated.size){
     // Reverse a closing pair before the two panels can trap the walker.
     if(active)for(const pivot of animated){
       const {pair,open,inverse,w,h}=pivot.userData
       if(!pair||open)continue
       const p=feet.clone().applyMatrix4(inverse)
       if(Math.abs(p.x)<w&&Math.abs(p.z)<.3&&p.y>-.2&&p.y<h){
         toggleDoor(pivot,getWorld().moving,animated)
       }
     }
     for(const pivot of animated){
       if(!moveLeaf(pivot,dt))animated.delete(pivot)
       pivot.updateMatrixWorld(true)
     }
     surface?.invalidate()
     renderer.shadowMap.needsUpdate=true
     dirty=true
   }
   if(active){
     const before=feet.clone()
     const side=+keys.has('KeyD')-keys.has('KeyA'),forward=+keys.has('KeyW')-keys.has('KeyS')
     if(side||forward){
       const delta=new V(side,0,-forward).normalize().applyAxisAngle(new V(0,1,0),yaw)
       const length=dt*sceneUnits(keys.has('ShiftLeft')||keys.has('ShiftRight')?5:2.6)
       const steps=Math.max(1,Math.ceil(length/.085))
       delta.multiplyScalar(length/steps)
       for(let i=0;i<steps;i++){
         const next=feet.clone().add(delta)
         if(surface.move(next))feet.copy(next)
         else for(const axis of ['x','z']){
           next.copy(feet)[axis]+=delta[axis]
           if(surface.move(next))feet.copy(next)
         }
       }
       dirty=true
     }
     if(third){
       follow.update(getWorld().root,feet,before,yaw,pitch,dt,dirty)
     }else if(dirty){
       camera.position.copy(feet).y+=eye
       camera.rotation.set(pitch,yaw,0,'YXZ')
     }
     if(dirty)prompt()
     if(third)dirty=true
   }
   if(dirty)render()
   dirty=false
   if(animated.size||(active&&(third||keys.size)))frame=requestAnimationFrame(tick)
 }
 function schedule(){
   if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 function updateUI(){
   document.body.classList.toggle('walking',active)
   document.body.classList.toggle('third',third)
   document.body.classList.toggle('placing',placing)
   $('walk').setAttribute('aria-pressed',active||placing)
   const live=document.body.classList.contains('live')
   const mode=live?'Play':'Walk'
   $('walk').querySelector('span').textContent=active?'Exit '+mode.toLowerCase():placing?'Cancel':mode
   $('aim').hidden=!active
   $('viewMode').hidden=!active
   $('viewMode').textContent=third?'First person (V)':'Third person (V)'
   if(!active)$('action').hidden=true
   if(placing)help.textContent='Click open ground or a station platform'+(live?' · Enter below camera':'')+' · Esc to cancel'
   else if(active)help.textContent='WASD move · Shift run · '+(document.pointerLockElement===canvas?'Mouse':'Drag')+' look · E interact · V camera'+(third?' · Scroll zoom':'')+' · Esc exit'
   else help.innerHTML=original
 }
 function exit(){
   if(!active&&!placing)return
   const played=active
   placing=active=false
   if(getWorld()){
     updateEntrances()
     if(animated.size)schedule()
   }
   third=false
   follow.hide()
   keys.clear()
   drag=null
   if(document.pointerLockElement===canvas)document.exitPointerLock()
   if(saved){
     camera.position.copy(saved.pos)
     camera.fov=saved.fov
     camera.updateProjectionMatrix()
     controls.target.copy(saved.target)
     controls.enabled=true
     controls.update()
     saved=null
   }
   updateUI()
   render()
   if(played)onExit?.()
 }
 function choose(){
   if(!getWorld()||$('walk').disabled)return
   if(placing||active)return exit()
   placing=true
   updateUI()
 }
 function enter(){
   if($('walk').disabled)return
   const world=getWorld()
   const hit=ray.intersectObject(world.root)[0]
   const platform=hit?.object.name==='Metro paving'&&hit.face.normal.y>.99
   if(!platform&&(!hit||hit.point.y>.25||(!groundNames.has(hit.object.name)&&Math.abs(hit.face.normal.y)<.8))){
     help.textContent='Choose open ground, a path, a road or a station platform · Esc to cancel'
     return
   }
   surface??=walkingSurface(world)
   feet.copy(hit.point)
   if(!surface.move(feet)){
     help.textContent='Too close to an obstacle or edge · Click a clear spot'
     return
   }
   saved={pos:camera.position.clone(),target:controls.target.clone(),fov:camera.fov}
   yaw=controls.getAzimuthalAngle()
   pitch=-.08
   controls.enabled=false
   camera.fov=72
   camera.updateProjectionMatrix()
   placing=false
   active=dirty=true
   updateUI()
   schedule()
   // Keep the pointer available to edit the plan without ending live Play.
   if(!document.body.classList.contains('live'))canvas.requestPointerLock?.()?.catch(()=>{})
 }
 $('walk').onclick=choose
 function switchView(){
   if(!active)return
   third=!third
   if(third)follow.start(yaw)
   else follow.hide()
   dirty=true
   updateUI()
   schedule()
 }
 $('viewMode').onclick=switchView
 canvas.addEventListener('wheel',e=>{
   if(!active||!third)return
   e.preventDefault()
   follow.zoom(Math.sign(e.deltaY)*.4)
   dirty=true
 },{passive:false})
 canvas.addEventListener('pointerdown',e=>{
   if(e.button===0)drag={x:e.clientX,y:e.clientY}
 })
 canvas.addEventListener('click',e=>{
   if(!getWorld())return
   if(active&&document.pointerLockElement===canvas){aim();toggle(target());return}
   if(!drag||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)return
   drag=null
   if(active){aim();toggle(target());return}
   aim(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight)
   if(placing)enter()
   else toggle(target())
 })
 document.addEventListener('pointerlockchange',()=>{
   if(!active)return
   if(document.pointerLockElement!==canvas)exit()
   else updateUI()
 })
 document.addEventListener('mousemove',e=>{
   if(!active||(!(e.buttons&1)&&document.pointerLockElement!==canvas))return
   yaw-=e.movementX*.0024
   pitch=T.MathUtils.clamp(pitch-e.movementY*.0024,-1.53,1.53)
   dirty=true
   schedule()
 })
 addEventListener('keydown',e=>{
   if(e.ctrlKey||e.altKey||e.metaKey||e.target.closest?.('input,textarea,select,[contenteditable]'))return
   if(e.code==='Escape')return exit()
   if(placing&&e.code==='Enter'&&document.body.classList.contains('live')){
     e.preventDefault()
     ray.ray.origin.copy(camera.position)
     ray.ray.direction.set(0,-1,0)
     ray.far=Infinity
     enter()
     return
   }
   if(!e.repeat&&e.code==='KeyP')return choose()
   if(!active)return
   if(e.code==='KeyV'&&!e.repeat)switchView()
   if(e.code==='KeyE'&&!e.repeat){aim();toggle(target())}
   if(['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight'].includes(e.code)){
     e.preventDefault()
     keys.add(e.code)
     schedule()
   }
 })
 addEventListener('keyup',e=>keys.delete(e.code))
 addEventListener('blur',()=>keys.clear())
 return {feet,get active(){return active},get yaw(){return yaw},exit,reset(){exit();surface=null;animated.clear()}}
}
