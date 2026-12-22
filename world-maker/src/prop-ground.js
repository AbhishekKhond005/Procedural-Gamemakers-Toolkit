import * as T from 'three'
import {contains} from '../../map-maker/src/math.js'
import {kerbY} from './terrain.js'

// Cache bounds once after buildings exist. Only path materials support props.
export function propGround(root,geo){
 root.updateMatrixWorld(true)
 const walks=[]
 root.traverse(mesh=>{
  if(mesh.isMesh&&mesh.material?.name==='path')
   walks.push({mesh,box:new T.Box3().setFromObject(mesh)})
 })
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0)
 return ([x,z])=>{
  const p=[x,z]
  let y=contains(geo.footpaths,p)||contains(geo.medians,p)?kerbY:0
  for(const {mesh,box} of walks){
   if(x<box.min.x||x>box.max.x||z<box.min.z||z>box.max.z)continue
   ray.set(new T.Vector3(x,box.max.y+1,z),down)
   ray.far=box.max.y+1-y+.001
   for(const hit of ray.intersectObject(mesh,false))y=Math.max(y,hit.point.y)
  }
  return y
 }
}
