import * as T from '../../../gable/node_modules/three/build/three.module.js'
import {moveLeaf} from '../../../gable/src/fence.js'
import {sides,shade} from './mesh.js'

export const halfDoor=.93
const height=2.22

// Mount the runners inside the hall, clear of the window casings. Each pair
// shares a centre line, which is also the origin of the closed hit planes.
export function slidingDoors({part,box,panel,frame},x,y,front,s,trim,paint,kind){
 const z=front-s*.295,entrance=s>0?'Platform':'Rear'
 box(trim,x,y+2.273,front-s*.105,2.013,.127,.373,kind)
 box(trim,x,y+2.3,z,3.956,.136,.187,kind)
 box('#393e41',x,y+2.253,z-s*.098,3.802,.044,.018,kind)
 box('#b9b3a8',x,y+.035,front-s*.137,1.91,.07,.553,'body',null,.016)
 box('#686960',x,y+.062,z,3.827,.038,.085,'metal')
 for(const dir of sides){
  box(trim,x+dir*.965,y+1.145,front-s*.075,.092,2.29,.265,kind)
  const name=entrance+'Door'+(dir>0?'Right':'Left')
  const data={entrance,w:halfDoor,h:height,dir,slideDistance:dir*.951}
  part(name,[x,y,z],data,()=>{
   const a=x+dir*halfDoor/2
   for(const k of sides)box(trim,a+k*.424,y+1.151,z,.082,2.138,.078,kind)
   box(trim,a,y+2.176,z,.773,.088,.074,kind)
   box(trim,a,y+.374,z,.773,.584,.066,kind)
   box(paint,a,y+.369,z,.694,.41,.071,kind)
   box(trim,a,y+1.39,z,.037,1.481,.044,kind)
   for(const h of [.937,1.736])box(trim,a,y+h,z,.786,.049,.051,kind)
   panel('#8fa6a4',a,y+1.393,z,.779,1.479,'Z','glass')
   for(const k of sides){
    const view=k>0?'Z':'-Z'
    frame(shade(trim,.82),a,y+1.397,z+k*.042,.805,1.516,view,.033,.036,0,kind)
    frame(shade(trim,.76),a,y+.369,z+k*.048,.738,.458,view,.027,.013,0,kind)
    box('#403b32',x+dir*.052,y+1.052,z+k*.044,.054,.357,.018,kind)
    box('#d8b26c',x+dir*.052,y+1.052,z+k*.063,.032,.289,.035,kind)
   }
  })
 }
}

// World Maker clones the meshes of repeated assets. Only the two leaves at
// one entrance of one instance should respond to a click.
export function bindDoors(root){
 const pairs=new Map(),moving=new Set()
 root.updateWorldMatrix(true,true)
 for(const pivot of root.children){
  const a=pivot.userData
  if(!a.entrance)continue
  if(!pairs.has(a.entrance))pairs.set(a.entrance,Symbol(a.entrance))
  Object.assign(a,{pair:pairs.get(a.entrance),open:false,t:0,closed:pivot.quaternion.clone(),
   origin:pivot.position.clone(),inverse:pivot.matrixWorld.clone().invert()})
  moving.add(pivot)
 }
 return moving
}

// Sample Gable's own easing for two independently playable glTF clips.
// Only the export copy is sampled. It remains closed in the default pose.
export function doorAnimations(root){
 const tracks=new Map()
 for(const leaf of bindDoors(root)){
  const a=leaf.userData,times=[0],points=leaf.position.toArray()
  a.open=true
  while(moveLeaf(leaf,1/30)){
   times.push(times.length/30)
   leaf.position.toArray(points,points.length)
  }
  a.open=false
  moveLeaf(leaf,1)
  if(!tracks.has(a.entrance))tracks.set(a.entrance,[])
  tracks.get(a.entrance).push(new T.VectorKeyframeTrack(leaf.name+'.position',times,points))
  const {entrance,w,h,dir,slideDistance}=a
  leaf.userData={entrance,w,h,dir,slideDistance}
 }
 return Array.from(tracks,([side,keys])=>new T.AnimationClip('Open '+side+' doors',-1,keys))
}
