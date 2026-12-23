import * as T from 'three'
import {bounds} from '../../map-maker/src/tools/place.js'
import {plantGroup} from '../../grove/src/families.js'

// Map silhouettes use XZ. Extrude toward +Y and retain courtyards.
export function proxy({record,silhouette:s,category},deck=false){
 const group=new T.Group(),layers=s.layers
 const tree=category==='tree',house=category==='house'
 const h=s.height||record.height||Math.max(1,...(record.plan?.blocks||[]).map(b=>(b.base||0)+b.h))
 function mass(polys,base,height,color){
   if(!polys?.length)return
   const shapes=polys.map(([outer,...holes])=>{
     const points=ring=>ring.map(([x,z])=>new T.Vector2(x,-z))
     const shape=new T.Shape(points(outer))
     shape.holes=holes.map(r=>new T.Path(points(r)))
     return shape
   })
   const geo=new T.ExtrudeGeometry(shapes,{depth:height,bevelEnabled:false})
   geo.rotateX(-Math.PI/2)
   const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color}))
   mesh.position.y=base
   mesh.castShadow=mesh.receiveShadow=true
   group.add(mesh)
 }
 if(tree){
   const b=bounds(layers.plot)
   const habit=plantGroup(record.family)
   if(habit==='Grasses'||habit==='Shrubs'){
    const green=new T.Mesh(new T.SphereGeometry(1,6,4),new T.MeshStandardMaterial({
     color:habit==='Grasses'?0x93a557:0x518239,flatShading:true}))
    green.scale.set((b.right-b.x)/2,h*.53,(b.end-b.z)/2)
    green.position.y=h*.47
    group.add(green)
    return {group,h}
   }
   const crown=new T.Mesh(new T.SphereGeometry(1,8,5),new T.MeshStandardMaterial({color:0x568452,flatShading:true}))
   crown.scale.set((b.right-b.x)/2,h*.38,(b.end-b.z)/2)
   crown.position.set((b.right+b.x)/2,h*.62,(b.end+b.z)/2)
   crown.castShadow=true
   const trunk=new T.Mesh(new T.CylinderGeometry(.07,.14,h*.55,6),new T.MeshStandardMaterial({color:0x715343}))
   trunk.position.y=h*.275
   group.add(crown,trunk)
 }else{
   const shape=layers.footprint?.length?layers.footprint:layers.plot
   mass(shape,0,h,house?0xcab8a3:0x52616a)
   if(deck)mass(layers.plot,-.02,.025,record.plan.site?0xa6987f:0xb0a999)
   if(house)mass(shape,h,.18,0x75594b)
   else mass(layers.canopy,h*.94,h*.06,0x879494)
 }
 return {group,h}
}
