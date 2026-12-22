import * as T from '../gable/node_modules/three/build/three.module.js'

const plane=new T.Plane(new T.Vector3(0,0,1),0)

// A door remains clickable in its closed frame when the leaf slides away.
// Compare distances in world units even under a scaled asset root.
export function pickDoor(ray,root,moving){
 const hit=ray.intersectObject(root)[0]
 let result=hit?.object,limit=Math.min(ray.far,hit?.distance??Infinity)
 while(result&&!moving.has(result))result=result.parent
 for(const pivot of moving){
  const {inverse,t,gate,pair,w,h,garage,dir=1}=pivot.userData
  if(!gate&&!pair&&!t)continue
  const local=ray.ray.clone().applyMatrix4(inverse)
  const point=local.intersectPlane(plane,new T.Vector3())
  if(!point||point.x*dir<0||point.x*dir>w||point.y<(garage?-h:0)||point.y>(garage?0:h))continue
  const d=point.applyMatrix4(inverse.clone().invert()).distanceTo(ray.ray.origin)
  if(d<limit){limit=d;result=pivot}
 }
 return result
}

export function toggleDoor(pivot,moving,animated){
 const data=pivot.userData,state=data.gate||data
 state.open=!state.open
 for(const part of moving){
  const other=part.userData
  if(data.pair&&other.pair===data.pair)other.open=state.open
  else if((other.gate||other)!==state)continue
  animated.add(part)
 }
}
