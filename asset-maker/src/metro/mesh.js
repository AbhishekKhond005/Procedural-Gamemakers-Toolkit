import * as T from '../../../gable/node_modules/three/build/three.module.js'
import {unitsPerMetre} from '../../../shared/units.js'
import {metroFinish} from './finishes.js'
import {boardTint} from '../../../gable/src/surfaces.js'
import {signs} from './signs.js'

export const sides=[-1,1]
export const dark='#212a32',rubber='#101820',steel='#849098',cream='#fff4d7'
export const shade=(c,f)=>new T.Color(c).multiplyScalar(f)
export const mix=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t)

// Direct indexed batches keep individual panes, bolts and sleepers out of
// the scene graph. Each flat face owns its normals and four UV corners.
export function workshop(record){
 const root=new T.Group(),sections=new Map([[root,new Map()]])
 let batches=sections.get(root)
 // Keep moving parts in local coordinates while sharing the static finishes.
 function part(name,origin,metadata,draw){
  const group=new T.Group()
  group.name=name
  group.position.fromArray(origin)
  group.userData=metadata
  batches=new Map()
  sections.set(group,batches)
  draw()
  batches=sections.get(root)
 }
 let atlas
 const train=record.type==='metro-train',wear=record.wear??.45
 function face(c,points,kind='body',uv){
  if(!batches.has(kind)){
   const surface=kind==='print'||kind==='lamps'?{size:1}:metroFinish(train&&kind==='glass'?'passenger':kind)
   batches.set(kind,{positions:[],colors:[],indices:[],uvs:[],surface})
  }
  const {positions,colors,indices,uvs,surface}=batches.get(kind),offset=positions.length/3
  const a=new T.Vector3(...points[0]),b=new T.Vector3(...points[1]),d=new T.Vector3(...points.at(-1))
  const n=b.sub(a).cross(d.sub(a))
  const top=Math.abs(n.y)>Math.max(Math.abs(n.x),Math.abs(n.z))
  const side=Math.abs(n.x)>Math.abs(n.z)
  const color=new T.Color(c)
  const span=p=>Math.max(...points.map(q=>q[p]))-Math.min(...points.map(q=>q[p]))
  const upright=kind==='wood'&&!top&&span(1)>span(side?2:0)
  if(kind==='wood'){
   const [x,y,z]=points[0]
   color.multiply(new T.Color(...boardTint(x,y,z+record.seed%256)))
  }
  for(const [i,p] of points.entries()){
   const [x,y,z]=p
   positions.push(x,y,z)
   let f=1
   if(kind!=='lamps'&&kind!=='glass'&&kind!=='windshield'&&kind!=='print'){
    if(train){
     if(y<1.95)f*=1-(.16+.48*wear)*Math.min(1,1.95-y)
     if(kind==='metal'){
      f*=1-.11*wear*(.5+.5*Math.cos(x*2.44+y+record.seed))
      f*=1+.082*Math.sin((y-.82)*3.8)
     }
    }else if(record.type==='metro-station'){
     if(y>=1.4&&y<1.65&&kind!=='paving')f*=.65+(y-1.4)*1.4
     if(Math.abs(x+3.24)<4.1&&z<0&&y>3.15&&y<4.22)f*=1-.35*(y-3.15)
    }
    if(y<.36)f*=.58+1.16*y
   }
   colors.push(color.r*f,color.g*f,color.b*f)
   if(uv)uvs.push(...uv[i])
   else{
    const u=!top&&side?z:x,v=top?-z:y
    if(upright)uvs.push(v/surface.size,u/surface.size)
    else uvs.push(u/surface.size,v/surface.size)
   }
   if(i>=2)indices.push(offset,offset+i-1,offset+i)
  }
 }
 // Rings are counterclockwise looking toward -X. A palette can be
 // supplied for alternating bands such as the head and web of a rail.
 function sweep(c,rings,kind='body',caps=true){
  for(let i=1;i<rings.length;i++){
   const a=rings[i-1],b=rings[i]
   for(let j=0;j<a.length;j++){
    const k=(j+1)%a.length
    const tint=Array.isArray(c)?c[j]:c
    if(tint)face(tint,[a[j],a[k],b[k],b[j]],kind)
   }
  }
  if(caps){
   const tint=Array.isArray(c)?c[0]:c
   face(tint,rings[0].slice().reverse(),kind)
   face(tint,rings.at(-1),kind)
  }
 }
 function box(c,x,y,z,w,h,d,kind,rotate,bevel=0){
  if(bevel){
   // Octagonal plan, with a narrow sloping rim that catches the light.
   const k=Math.min(w*.22,d*.22,h*.24,bevel)
   const rings=[[-h/2,0],[h/2-k,0],[h/2,k*.65]].map(([v,inset])=>{
    const a=w/2-inset,b=d/2-inset,t=k-inset*.5
    return [[-a,-b+t],[-a,b-t],[-a+t,b],[a-t,b],[a,b-t],[a,-b+t],[a-t,-b],[-a+t,-b]].map(([u,q])=>{
     const p=new T.Vector3(u,v,q)
     if(rotate)p.applyEuler(new T.Euler(...rotate))
     return [x+p.x,y+p.y,z+p.z]
    })
   })
   sweep(c,rings,kind)
   return
  }
  const rings=sides.map(s=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{
   const p=[s*w/2,a*h/2,b*d/2]
   if(rotate)new T.Vector3(...p).applyEuler(new T.Euler(...rotate)).toArray(p)
   return [x+p[0],y+p[1],z+p[2]]
  }))
  sweep(c,rings,kind)
 }
 function rod(c,a,b,r,kind='metal',count=8){
  const dir=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize()
  const up=new T.Vector3(Math.abs(dir.y)>.9?1:0,Math.abs(dir.y)>.9?0:1,0)
  const u=dir.clone().cross(up).normalize(),v=dir.clone().cross(u)
  sweep(c,[a,b].map(p=>Array.from({length:count},(_,i)=>{
   const t=i*2*Math.PI/count
   return new T.Vector3(...p).addScaledVector(u,r*Math.cos(t)).addScaledVector(v,r*Math.sin(t)).toArray()
  })),kind)
 }
 function contour(x,y,z,w,h,dir,cut){
  const s=dir.startsWith('-')?-1:1,end=dir.endsWith('X')
  const p=w/2,q=h/2,t=Math.min(cut,p*.95,q*.95)
  const corners=t?[[-p+t,-q],[p-t,-q],[p,-q+t],[p,q-t],[p-t,q],[-p+t,q],[-p,q-t],[-p,-q+t]]:
    [[-p,-q],[p,-q],[p,q],[-p,q]]
  const points=corners.map(([u,v])=>end?[x,y+v,z-s*u]:[x+s*u,y+v,z])
  return {points,corners,end}
 }
 // The outer edge stands proud of the inset pane, casting a real shadow
 // under the head and leaving the sill angled toward the light.
 function frame(c,x,y,z,w,h,dir,border,depth,cut=0,kind='metal'){
  const sign=dir.startsWith('-')?-1:1,end=dir.endsWith('X')
  const outer=contour(x,y,z,w,h,dir,cut).points
  const inner=contour(x-(end?sign*depth:0),y,z-(end?0:sign*depth),
   w-2*border,h-2*border,dir,cut?Math.max(.003,cut-border*.55):0).points
  sweep(c,[outer,inner],kind,false)
 }
 function panel(c,x,y,z,w,h,dir='Z',kind='body',cut=0,yaw=0){
  const {points,corners,end}=contour(x,y,z,w,h,dir,cut)
  if(yaw)for(const p of points){
   const u=p[0]-x,v=p[2]-z
   p[0]=x+Math.cos(yaw)*u+Math.sin(yaw)*v
   p[2]=z-Math.sin(yaw)*u+Math.cos(yaw)*v
  }
  if(kind==='print'){
   atlas??=signs(record)
   const [u,v,du,dv]=atlas.areas[c]
   face('#ffffff',points,kind,corners.map(([a,b])=>[u+du*(.5+a/w),v+dv*(.5+b/h)]))
  }else if(kind==='glass'){
   const window=train&&end?'windshield':'glass'
   const flip=train&&Math.sin(x*38+record.seed)<0?-1:1
   const crop=train?Math.min(1,w/h):1
   face(c,points,window,corners.map(([a,b])=>[.5+flip*crop*a/w,.5+b/h]))
  }else face(c,points,kind)
 }
 function finish(){
  const materials=new Map()
  for(const [parent,section] of sections){
   if(parent!==root)root.add(parent)
   for(const [key,{positions,colors,indices,uvs,surface}] of section){
    const g=new T.BufferGeometry()
    for(const [k,data,n] of [['position',positions,3],['color',colors,3],['uv',uvs,2]])g.setAttribute(k,new T.Float32BufferAttribute(data,n))
    const p=parent.position
    if(parent!==root)g.translate(-p.x,-p.y,-p.z)
    g.setIndex(indices);g.computeVertexNormals()
    if(!materials.has(key)){
     const options=key==='lamps'?{roughness:.24,emissive:0xffe8b4}:
      key==='print'?{roughness:.59,map:atlas.texture,emissiveMap:atlas.texture}:surface.options
     const m=new T.MeshStandardMaterial({name:'Metro '+key,vertexColors:true,...options})
     m.userData.sharedFinish=!!surface.options
     materials.set(key,m)
    }
    const mesh=new T.Mesh(g,materials.get(key))
    mesh.name=mesh.material.name;mesh.receiveShadow=true;mesh.castShadow=!['lamps','print','glass','windshield'].includes(key)
    parent.add(mesh)
   }
  }
  root.scale.setScalar(unitsPerMetre)
  const lights=[]
  function setLighting(on){
   for(const l of lights)l.visible=on
   for(const m of materials.values()){
    if(m.name==='Metro glass')m.emissive.set(on?'#ffe4af':'#000000').multiplyScalar(train?.83:.41)
    if(m.name==='Metro lamps')m.emissiveIntensity=on?3:.22
    if(m.name==='Metro print')m.emissive.setScalar(on?.85:.08)
   }
  }
  setLighting(false)
  return {root,emitters:[],lights,setLighting}
 }
 return {box,face,rod,panel,frame,sweep,finish,part}
}
