import * as T from 'three'
import {sceneUnits} from '../../shared/units.js'
import {batchWorld} from './batches.js'
import {proxy} from './proxy.js'
import {templateKey} from './budget.js'

export function detailLevels(world,doc){
 const masses=new Map()
 const templates=new Map(),objects=new Map(doc.objects.map(o=>[o.instanceId,o]))
 for(const owner of world.manager.owners.values()){
   const o=objects.get(owner.path),asset=doc.assets[o.assetKey]
   if(asset.silhouette.rail)continue
   const plan=asset.record.plan,deck=plan&&(plan.parking==='basement'||plan.site||plan.station)
   const key=templateKey(asset,o.assetKey)
   if(!templates.has(key))templates.set(key,proxy(asset,deck).group)
   const mass=owner.mass=templates.get(key).clone()
   masses.set(owner.path,[mass])
   mass.position.copy(owner.model.position)
   mass.quaternion.copy(owner.model.quaternion)
   mass.traverse(m=>{m.raycast=()=>{};m.userData.visualBatch=true;m.castShadow=false})
   world.root.add(mass)
   owner.size=owner.box.getSize(new T.Vector3()).length()
 }
 world.distant=batchWorld(world.root,masses,world.moving,world.settings.batch)
}
const frustum=new T.Frustum(),matrix=new T.Matrix4()
export function updateDistance(world,camera,stats,renderer){
 camera.updateMatrixWorld()
 frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 const cells=new Set(),idle=[]
 const frame=++world.frame
 let visible=0,reduced=0,dirty=false
 const {auto,bias,range,shadows}=world.settings
 const {x,z}=camera.position,radius=sceneUnits(range)
 const nearby=auto&&world.settings.cells?new Set(world.manager.spatial.query({
   x:x-radius,z:z-radius,right:x+radius,end:z+radius
 })):null
 const thresholds=[15,50,range].map(n=>sceneUnits(n*bias/(1+world.pressure*.25)))
 for(const owner of world.manager.owners.values()){
   const {model,box,mass,id}=owner
   const pinned=world.pinned?.has(id)
   const distance=box.distanceToPoint(camera.position)
   if(model.visible&&frustum.intersectsBox(box)){cells.add(owner.key);visible++}
   if(!auto)continue
   const projected=distance/Math.max(1,Math.min(4,(owner.size||1)/10))
   let level=owner.level||0
   while(level<3&&projected>thresholds[level]*1.1)level++
   while(level>0&&projected<thresholds[level-1]*.9)level--
   if(pinned)level=0
   owner.level=level
   const show=!mass||level<2
   if(show!==owner.shown){
     model.traverse(m=>{
       if(!m.isMesh||m.userData.lightPool||world.manager.grouped.has(m))return
       if(!show){m.userData.beforeLOD=m.visible;m.visible=false}
       else m.visible=m.userData.beforeLOD
     })
     owner.shown=show;dirty=true
   }
   const entry=world.leases.entries.get(model)
   if(show||pinned||!nearby||nearby.has(owner))world.leases.pin(model,frame)
   else if(distance>radius+world.manager.spatial.edge&&entry.active&&frame-entry.last>60)idle.push([model,entry.last])
   if(mass){
     mass.visible=model.visible&&!show&&frustum.intersectsBox(box)&&(level<3||camera.position.y>sceneUnits(35))
     if(!show)reduced++
   }
   const cast=show&&(pinned||distance<sceneUnits(shadows)/(1+world.pressure))
   for(const mesh of owner.shadows)if(mesh.castShadow!==cast){mesh.castShadow=cast;dirty=true}
 }
 // Delay eviction across a second ring and release oldest cold uploads first.
 for(const [model] of idle.sort((a,b)=>a[1]-b[1]).slice(0,12)){
   world.leases.release(model)
   stats.evictions++
 }
 if(dirty||world.shadowsDirty)renderer.shadowMap.needsUpdate=true
 world.shadowsDirty=false
 const batches=world.manager.sync()
 world.distant?.sync()
 for(const {batch} of world.manager.batches){
   if(batch.count)world.leases.pin(batch,frame)
   else if(frame-world.leases.entries.get(batch).last>60)world.leases.release(batch)
 }
 Object.assign(stats,batches,{visibleObjects:visible,activeCells:cells.size,reduced,pressure:world.pressure})
}
