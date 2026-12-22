import * as T from '../../../gable/node_modules/three/build/three.module.js'
import {RoundedBoxGeometry} from '../../../gable/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries,mergeVertices} from '../../../gable/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js'
import {unitsPerMetre} from '../../../shared/units.js'
import {surfaces} from './surfaces.js'

export const tau=Math.PI*2
export const field=(label,choices,value=choices[0])=>({label,choices,default:value})
export function random(seed){
 return ()=>{
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  return seed/4294967296
 }
}

// Indexed patches. Coincident end columns need distinct UVs but a common normal.
export function grid(cols,rows,sample,wrap=false){
 const pos=[],uv=[],index=[],stride=cols+1
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const u=i/cols,v=j/rows,[x,y,z,s=u,t=v]=sample(u,v,i,j)
  pos.push(x,y,z);uv.push(s,t)
  if(i&&j){
   const a=j*stride+i-stride-1,b=a+1,c=b+stride,d=a+stride
   index.push(a,b,d,b,c,d)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(index)
 g.computeVertexNormals()
 if(wrap){
  const n=g.attributes.normal,l=new T.Vector3(),r=new T.Vector3()
  for(let j=0;j<=rows;j++){
   const a=j*stride,b=a+cols
   l.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,b)).normalize()
   n.setXYZ(a,l.x,l.y,l.z);n.setXYZ(b,l.x,l.y,l.z)
  }
 }
 return g
}

// Keep a continuous texture across separate bands and rolled seams.
export function turned(profile,segments=48,deform,planar=false){
 const repeats=Math.max(1,Math.round(tau*Math.max(...profile.map(p=>p[0]))))
 return grid(segments,profile.length-1,(u,v,i,j)=>{
  const [r,y]=profile[j],a=u*tau
  const radius=deform?deform(a,y,r):r
  const x=radius*Math.sin(a),z=radius*Math.cos(a)
  return planar?[x,y,z,x,z]:[x,y,z,u*repeats,y]
 },true)
}

export function workshop(record){
 const root=new T.Group(),parts=new Map(),material=surfaces(record)
 function add(key,g,tint=0xffffff){
  const c=new T.Color(tint),colors=new Float32Array(g.attributes.position.count*3)
  for(let i=0;i<colors.length;i+=3)c.toArray(colors,i)
  g.setAttribute('color',new T.BufferAttribute(colors,3))
  if(!parts.has(key))parts.set(key,[])
  if(!g.index)g=mergeVertices(g,.00001)
  parts.get(key).push(g)
  return g
 }
 function box(key,dimensions,center,bevel=0,tint){
  const [w,h,d]=dimensions
  const g=bevel?new RoundedBoxGeometry(w,h,d,1,bevel):new T.BoxGeometry(w,h,d)
  // Project in metres so a narrow rail has the same grain as the wide panels.
  const {uv,position:p}=g.attributes
  for(let face=0;face<6;face++)for(let i=face*uv.count/6;i<(face+1)*uv.count/6;i++){
   uv.setXY(i,face<2?p.getZ(i)+center[2]:p.getX(i)+center[0],
    face===2||face===3?p.getZ(i)+center[2]:p.getY(i)+center[1])
  }
  return add(key,g.translate(...center),tint)
 }
 function turn(key,profile,segments,shape){
  return add(key,turned(profile,segments,shape))
 }
 function disc(key,profile,segments){
  return add(key,turned(profile,segments,null,true))
 }
 function rod(key,r,start,end,tint,sides=12){
  const a=new T.Vector3(...start),b=new T.Vector3(...end),delta=b.clone().sub(a)
  const g=new T.CylinderGeometry(r,r,delta.length(),sides)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize()))
  return add(key,g.translate(...a.lerp(b,.5).toArray()),tint)
 }
 function tube(key,r,points,tint){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  return add(key,new T.TubeGeometry(path,points.length*3,r,8),tint)
 }
 function finish(){
  for(const [key,group] of parts){
   const mesh=new T.Mesh(group.length===1?group[0]:mergeGeometries(group),material(key))
   mesh.name=mesh.material.name
   mesh.castShadow=mesh.receiveShadow=true
   root.add(mesh)
  }
  root.scale.setScalar(unitsPerMetre)
  return {root,emitters:[],lights:[],setLighting(){}}
 }
 return {add,box,turn,disc,rod,tube,finish}
}
