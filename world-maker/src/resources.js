// @ts-check
// Each model, visual batch and terrain layer has one lease. CPU geometry stays
// available for collision queries. Three uploads released buffers on next use.
/** @type {Map<any,number>} */
const references=new Map()
export class Leases{
 /** @type {Map<any,{resources:Set<any>,active:boolean,last:number}>} */
 entries=new Map()
 /** @param {any} owner @param {Set<any>} resources */
 add(owner,resources){
   this.entries.set(owner,{resources,active:false,last:0})
   this.pin(owner,0)
 }
 /** @param {any} owner @param {number} frame */
 pin(owner,frame){
   const entry=this.entries.get(owner)
   if(!entry)return
   entry.last=frame
   if(entry.active)return
   entry.active=true
   for(const resource of entry.resources)references.set(resource,(references.get(resource)||0)+1)
 }
 /** @param {any} owner */
 release(owner){
   const entry=this.entries.get(owner)
   if(!entry?.active)return
   entry.active=false
   for(const resource of entry.resources){
     const left=Number(references.get(resource))-1
     if(left)references.set(resource,left)
     else{references.delete(resource);resource.dispose()}
   }
 }
 dispose(){
   for(const owner of this.entries.keys())this.release(owner)
   this.entries.clear()
 }
}
/** @param {any} root */
export function resources(root){
 const leases=new Leases()
 for(const owner of root.children){
   const set=new Set()
   owner.traverse((/** @type {any} */ mesh)=>{
     if(!mesh.isMesh)return
     if(mesh.isInstancedMesh)set.add(mesh)
     set.add(mesh.geometry)
     for(const m of [mesh.material].flat()){
       set.add(m)
       for(const t of Object.values(m))if(t?.isTexture&&!t.isRenderTargetTexture&&t!==m.envMap)set.add(t)
     }
   })
   leases.add(owner,set)
 }
 leases.add(root,new Set([root.userData.contact?.map,root.userData.lampField?.map,
   root.userData.lampField?.eveningMap].filter(Boolean)))
 return leases
}
