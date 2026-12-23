import * as T from 'three'
import {TransformControls} from 'three/addons/controls/TransformControls.js'
import {sceneUnits} from '../../shared/units.js'
import {wrap} from '../../shared/core/geometry.js'

const $=id=>document.getElementById(id)
const V=T.Vector3,up=new V(0,1,0)
const range=sceneUnits(.08),grid=sceneUnits(.25)
const rad=T.MathUtils.degToRad,deg=T.MathUtils.radToDeg

// Probe actual neighbouring triangles from the faces of the moving bounds.
// Both the probe length and the correction are in scene units.
export function surfaceCorrection(box,targets,vertical,ground){
 const center=box.getCenter(new V()),half=box.getSize(new V()).multiplyScalar(.5)
 const ray=new T.Raycaster()
 ray.far=2*range
 let best=range,delta=new V()
 if(vertical&&Math.abs(ground-box.min.y)<=best){
   delta.y=ground-box.min.y
   best=Math.abs(delta.y)
 }
 for(const axis of vertical?['y']:['x','z'])for(const sign of [-1,1]){
   const dir=new V();dir[axis]=sign
   ray.set(center.clone().addScaledVector(dir,half[axis]-range),dir)
   const hit=ray.intersectObjects(targets,true)[0]
   if(!hit||Math.abs(hit.distance-range)>best)continue
   if(hit.face&&Math.abs(hit.face.normal.clone().transformDirection(hit.object.matrixWorld).dot(dir))<.85)continue
   delta=dir.multiplyScalar(hit.distance-range)
   best=Math.abs(hit.distance-range)
 }
 return delta
}

export function transformTool({scene,camera,controls,canvas,render,issue,enabled}){
 const gizmo=new TransformControls(camera,canvas),pivot=new T.Group(),ghost=new T.Group()
 const copies=new Map()
 const origin=new V(),outlines=[],selected=new Set()
 scene.add(gizmo.getHelper(),pivot,ghost)
 let mode='move',world,objects=[],yaw=0,dragging=false,delta,alt=false
 gizmo.enabled=false
 gizmo.size=.85
 // Snap and axis preferences are local to this editor, independent of Play.
 const key='world-maker.edit-controls.1'
 const options=['grid','steps','surface']
 function saveSettings(){
   const settings={space:gizmo.space}
   for(const id of options)settings[id]=$(id).checked
   try{localStorage.setItem(key,JSON.stringify(settings))}catch{}
 }
 try{
   const saved=JSON.parse(localStorage.getItem(key)||'{}')
   for(const id of options)if(typeof saved[id]==='boolean')$(id).checked=saved[id]
   if(saved.space==='local'){gizmo.setSpace('local');$('axes').textContent='Local'}
 }catch{}
 for(const id of options)$(id).onchange=saveSettings
 function configure(){
   gizmo.setMode(mode==='turn'?'rotate':'translate')
   gizmo.showX=gizmo.showZ=mode==='move'
   gizmo.showY=mode!=='move'
   for(const id of ['move','turn','lift'])$(id).setAttribute('aria-pressed',mode===id)
   render()
 }
 for(const id of ['move','turn','lift'])$(id).onclick=()=>{mode=id;configure()}
 $('axes').onclick=()=>{
   gizmo.setSpace(gizmo.space==='world'?'local':'world')
   $('axes').textContent=gizmo.space==='world'?'World':'Local'
   saveSettings()
   render()
 }
 function cancel(){
   if(!dragging)return
   for(const [model,copy] of copies){
     ghost.remove(copy)
     model.visible=true
   }
   copies.clear()
   world.shadowsDirty=true
   dragging=false;gizmo.dragging=false;gizmo.axis=null
   controls.enabled=true
   pivot.position.copy(origin);pivot.rotation.set(0,rad(yaw),0)
   ghost.position.copy(origin);ghost.rotation.y=0
   delta=null
   render()
 }
 function attach(next,list,lift){
   cancel()
   world=next;objects=list
   gizmo.detach();gizmo.enabled=false
   for(const helper of outlines){ghost.remove(helper);helper.dispose()}
   outlines.length=0;selected.clear()
   if(!objects.length)return
   const first=objects[0],roots=world.models.get(first.instanceId)
   origin.set(first.position[0],first.elevation??(first.category==='unit'?0:roots[0]?.position.y??0),first.position[1])
   yaw=first.rotation
   pivot.position.copy(origin);pivot.rotation.set(0,rad(yaw),0)
   ghost.position.copy(origin);ghost.rotation.y=0
   for(const o of objects){
     const box=new T.Box3()
     for(const root of world.models.get(o.instanceId)){
       selected.add(root)
       if(root.visible)box.expandByObject(root)
     }
     if(box.isEmpty())continue
     const outline=new T.Box3Helper(box.translate(origin.clone().negate()),0x5fffd1)
     outline.material.depthTest=false;outline.material.transparent=true
     outline.renderOrder=100
     outlines.push(outline);ghost.add(outline)
   }
   if(!lift&&mode==='lift')mode='move'
   if(outlines.length){
     gizmo.attach(pivot);gizmo.enabled=true
     configure()
   }
 }
 function preview(){
   if(!dragging)return
   const pos=pivot.position.clone()
   // Extract the full signed yaw. Euler Y alone folds back past 90 degrees.
   let turn=mode==='turn'?wrap(deg(2*Math.atan2(pivot.quaternion.y,pivot.quaternion.w))-yaw):0
   if(mode==='turn'&&!alt&&$('steps').checked)turn=Math.round(turn/15)*15
   if(mode!=='turn'&&!alt){
     if($('grid').checked){
       if(mode==='lift')pos.y=Math.round(pos.y/grid)*grid
       else if(gizmo.space==='world'){
         for(const a of ['x','z'])if(gizmo.axis?.includes(a.toUpperCase()))pos[a]=Math.round(pos[a]/grid)*grid
       }else{
         pos.sub(origin).applyAxisAngle(up,-rad(yaw))
         pos.x=Math.round(pos.x/grid)*grid;pos.z=Math.round(pos.z/grid)*grid
         pos.applyAxisAngle(up,rad(yaw)).add(origin)
       }
     }
     if($('surface').checked){
       const targets=world.root.children.filter(o=>o.visible&&!o.userData.visualBatch&&!selected.has(o))
       let correction
       for(const helper of outlines){
         const box=helper.box.clone().translate(pos)
         const c=surfaceCorrection(box,targets,mode==='lift',world.ground([pos.x,pos.z]))
         if(c.lengthSq()&&(!correction||c.lengthSq()<correction.lengthSq()))correction=c
       }
       if(correction)pos.add(correction)
     }
   }
   ghost.position.copy(pos);ghost.rotation.y=rad(turn)
   delta={offset:[pos.x-origin.x,pos.z-origin.z],yaw:turn}
   if(mode==='lift')delta.elevation=pos.y
   render()
 }
 gizmo.addEventListener('change',render)
 gizmo.addEventListener('mouseDown',()=>{
   if(!enabled())return
   controls.enabled=false;dragging=true;delta=null
   for(const model of selected){
     const owner=world.manager.owners.get(model)
     if(!model.visible||!owner?.parts.some(({mesh})=>world.manager.grouped.has(mesh)))continue
     const copy=new T.Group()
     model.traverse(mesh=>{
       if(!mesh.isMesh||mesh.isInstancedMesh||!mesh.visible&&!world.manager.grouped.has(mesh))return
       const part=new T.Mesh(mesh.geometry,mesh.material)
       part.applyMatrix4(mesh.matrixWorld)
       part.position.sub(origin)
       copy.add(part)
     })
     copies.set(model,copy)
     ghost.add(copy)
     model.visible=false
   }
   world.shadowsDirty=true
   render()
 })
 gizmo.addEventListener('objectChange',preview)
 gizmo.addEventListener('mouseUp',()=>{
   if(!dragging)return
   const change=delta
   cancel()
   if(change&&(change.yaw||change.offset.some(v=>Math.abs(v)>1e-8)||change.elevation!==undefined))
     issue('transform',change)
 })
 for(const name of ['pointerdown','pointermove','pointerup'])canvas.addEventListener(name,e=>{
   if(alt!==e.altKey){alt=e.altKey;preview()}
 },true)
 for(const name of ['keydown','keyup'])window.addEventListener(name,e=>{
   if(e.key==='Alt'&&dragging){alt=e.altKey;preview();e.preventDefault()}
 })
 window.addEventListener('blur',cancel)
 canvas.addEventListener('pointercancel',cancel)
 return {attach,cancel,get dragging(){return dragging}}
}
