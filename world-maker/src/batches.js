import * as T from 'three'
import {Cells} from '../../shared/cells.js'
import {sceneUnits} from '../../shared/units.js'

const edge=sceneUnits(64)
const bounds=box=>({x:box.min.x,z:box.min.z,right:box.max.x,end:box.max.z})
const cell=p=>Math.floor(p.x/edge)+','+Math.floor(p.z/edge)
export function batchWorld(root,models,moving,enabled){
 root.updateMatrixWorld(true)
 const spatial=new Cells()
 const grouped=new Set(),groups=new Map(),batches=[],reverse=new Map(),owners=new Map()
 for(const [id,roots] of models)for(const model of roots){
   const key=cell(model.position)
   const box=new T.Box3().setFromObject(model).expandByScalar(model.userData.travel||0)
   const owner={model,id,key,parts:[],box,shown:true,path:model.userData.instancePath,shadows:[]}
   owners.set(model,owner)
   spatial.add(owner,bounds(box))
   model.traverseVisible(mesh=>{
     if(!mesh.isMesh||mesh.userData.lightPool)return
     if(mesh.castShadow)owner.shadows.push(mesh)
     if(!enabled||mesh.isInstancedMesh||mesh.isSkinnedMesh||mesh.morphTargetInfluences||
       mesh.matrixWorld.determinant()<=0||Array.isArray(mesh.material)||mesh.material.transparent||
       mesh.material.transmission||mesh.customDepthMaterial||mesh.customDistanceMaterial)return
     for(let p=mesh;p;p=p.parent)if(moving.has(p))return
     const state=[mesh.geometry.uuid,mesh.material.uuid,mesh.castShadow,mesh.receiveShadow,
       mesh.renderOrder,mesh.layers.mask,mesh.frustumCulled].join('/')
     const signature=key+"/"+state
     const members=groups.get(signature)||[]
     const entry={mesh,owner,state}
     owner.parts.push(entry)
     members.push(entry)
     groups.set(signature,members)
   })
 }
 const lookup=new Map()
 function rebuild(signature){
   const old=lookup.get(signature)
   if(old){
     root.remove(old.batch)
     root.leases.release(old.batch)
     root.leases.entries.delete(old.batch)
     batches.splice(batches.indexOf(old),1)
     lookup.delete(signature)
   }
   const members=groups.get(signature)
   if(!members.length)groups.delete(signature)
   if(members.length<2){
     for(const {mesh,owner} of members){
       grouped.delete(mesh)
       reverse.delete(mesh)
       mesh.visible=owner.shown
       if(!owner.shown)mesh.userData.beforeLOD=true
     }
     return
   }
   const {mesh}=members[0]
   const batch=new T.InstancedMesh(mesh.geometry,mesh.material,members.length)
   for(const k of ['castShadow','receiveShadow','renderOrder','frustumCulled'])batch[k]=mesh[k]
   batch.layers.mask=mesh.layers.mask
   // Walk and snap probes use the exact logical copies. Editor hits map back to them.
   batch.raycast=(ray,hits)=>{
     if(!ray.editorBatches||!batch.visible)return
     const found=[]
     T.InstancedMesh.prototype.raycast.call(batch,ray,found)
     for(const hit of found){
       const slot=record.slots[hit.instanceId]
       if(slot)hits.push({...hit,object:slot.mesh})
     }
   }
   batch.userData.visualBatch=true
   for(const m of members){grouped.add(m.mesh);m.mesh.visible=false}
   root.add(batch)
   const record={batch,members,slots:[]}
   batches.push(record)
   lookup.set(signature,record)
   if(root.leases)root.leases.add(batch,new Set([batch,mesh.geometry,mesh.material]))

 }
 for(const signature of groups.keys())rebuild(signature)
 function move(model){
   const owner=owners.get(model)
   const next=cell(model.position)
   if(next!==owner.key){
     const affected=new Set()
     for(const entry of owner.parts){
       const before=owner.key+'/'+entry.state,after=next+'/'+entry.state
       const list=groups.get(before)
       list.splice(list.indexOf(entry),1)
       if(!groups.has(after))groups.set(after,[])
       groups.get(after).push(entry)
       affected.add(before);affected.add(after)
       reverse.delete(entry.mesh)
     }
     owner.key=next
     for(const signature of affected)rebuild(signature)
   }
   spatial.remove(owner,bounds(owner.box))
   owner.box.setFromObject(model)
   spatial.add(owner,bounds(owner.box))
   owner.dirty=true
   if(owner.mass){
     owner.mass.position.copy(model.position)
     owner.mass.quaternion.copy(model.quaternion)
     owner.mass.updateMatrixWorld(true)
   }
 }
 function sync(){
   let used=0,capacity=0
   for(const {batch,members,slots} of batches){
     let count=0,changed=false,shadow=false
     for(const entry of members){
       const {mesh,owner}=entry
       if(!owner.model.visible||!owner.shown){reverse.delete(mesh);continue}
       shadow||=mesh.castShadow
       if(owner.dirty||slots[count]!==entry){
         slots[count]=entry
         batch.setMatrixAt(count,mesh.matrixWorld)
         batch.instanceMatrix.addUpdateRange(count*16,16)
         reverse.set(mesh,{batch,index:count})
         changed=true
       }
       count++
     }
     if(changed||batch.count!==count){
       batch.count=slots.length=count
       batch.instanceMatrix.needsUpdate=true
       batch.computeBoundingSphere()
     }
     batch.visible=!!count
     batch.castShadow=shadow
     used+=count;capacity+=members.length
   }
   for(const owner of owners.values())owner.dirty=false
   return {batchCount:batches.length,batchFill:capacity?used/capacity:0,batched:used}
 }
 return {spatial,move,grouped,owners,batches,reverse,sync}
}
