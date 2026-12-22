import * as T from 'three'
import {finish} from '../finishes.js'
import {localCavities} from '../surfaces.js'

export function siteMaterials(mats){
 for(const [name,color,kind,metalness=0] of [
  ['soil','#ad8966','aggregate'],['sand','#e8bb73','aggregate'],['gravel','#92928e','aggregate'],
  ['steel','#53616b','metal',.58],['oxide','#995131','metal',.36],
  ['safety','#f36d1d','metal',.15],['yellow','#ffbf17','metal',.18],
  ['white','#e4e3d7','metal',.16],['seal','#232828','membrane'],
  ['poly','#178d91','plaster'],['sole','#93735a','timber']
 ]){
   const m=new T.MeshStandardMaterial({name,color,metalness,side:T.DoubleSide,
     ...finish(kind),vertexColors:true})
   m.onBeforeCompile=localCavities
   mats[name]=m
 }
}

const up=new T.Vector3(0,1,0)
export function parts(ctx,parent=ctx.root){
 function box(name,k,...args){return ctx.box(name,k,...args,parent)}
 function beam(name,key,a,b,w,d=w){
   const start=new T.Vector3(...a),end=new T.Vector3(...b)
   const m=box(name,key,...start.clone().lerp(end,.5).toArray(),w,start.distanceTo(end),d)
   m.quaternion.setFromUnitVectors(up,end.sub(start).normalize())
   return m
 }
 function rod(name,key,a,b,r,n=10,open=false){
   const start=new T.Vector3(...a),end=new T.Vector3(...b)
   const g=new T.CylinderGeometry(r,r,start.distanceTo(end),n,1,open)
   const m=ctx.mesh(name,g,key,parent)
   m.position.lerpVectors(start,end,.5)
   m.quaternion.setFromUnitVectors(up,end.sub(start).normalize())
   return m
 }
 function group(name,x,y,z,angle=0){
   const g=new T.Group()
   g.name=name;g.position.set(x,y,z);g.rotation.y=angle;parent.add(g)
   return g
 }
 function face(name,key,points){return ctx.face(name,key,points,parent)}
 function mesh(name,key,g){return ctx.mesh(name,g,key,parent)}
 return {box,beam,rod,group,face,mesh}
}

// A shared decal sheet keeps all yard markings in one static draw call.
// Moving doors keep their own batch so their serials travel with the steel.
export function markings({mats,mesh},site){
 const c=document.createElement('canvas')
 c.width=1024;c.height=512
 const g=c.getContext('2d'),white='#f5f3df',ink='#16222b',yellow='#ffbe13'
 function rect(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function text(label,x,y,size,color=white){
   g.font='bold '+size+'px Arial, sans-serif';g.fillStyle=color;g.textBaseline='top'
   g.fillText(label,x,y)
 }
 const regions={}
 for(const [i,item] of site.containers.entries()){
   const y=i*128
   text('GTU  '+item.serial+'  '+(item.serial%10),8,y+2,50)
   text(item.length>6?'42G1':'22G1',8,y+64,45)
   text('IC  87',252,y+66,37)
   regions[item.serial]=[0,y,480,126]
 }
 regions.weight=[520,0,490,244]
 ;['MAX GROSS     30 480 KG','TARE                 3 800 KG','PAYLOAD         26 680 KG','CU. CAP.             67.7 M³'].forEach((line,i)=>text(line,530,12+57*i,34))
 regions.hazard=[0,265,185,170]
 g.beginPath();g.moveTo(92,270);g.lineTo(177,427);g.lineTo(7,427);g.closePath()
 g.fillStyle=yellow;g.fill();g.lineWidth=6;g.strokeStyle=ink;g.stroke()
 text('!',74,314,97,ink)
 regions.site=[206,272,500,224]
 rect(208,274,496,220,white);rect(216,282,480,83,ink)
 text('SITE ACCESS',242,286,63);text('HARD HATS REQUIRED',231,378,38,ink)
 rect(216,438,480,44,yellow)
 for(let i=0;i<9;i++){
   g.beginPath()
   for(const [x,y] of [[0,0],[26,0],[9,44],[-17,44]])g.lineTo(234+54*i+x,438+y)
   g.closePath();g.fillStyle=ink;g.fill()
 }
 regions.wc=[735,270,268,157]
 rect(738,273,262,151,white);rect(746,281,246,135,ink);text('WC',776,289,110)
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 mats.stencil=new T.MeshStandardMaterial({name:'stencil',map,alphaTest:.42,roughness:.72})
 mats.stencil.addEventListener('dispose',()=>map.dispose())
 return (parent,id,x,y,z,w,h,angle=0)=>{
   const [u,v,a,b]=regions[id],geometry=new T.PlaneGeometry(w,h),uv=geometry.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setXY(i,(u+a*uv.getX(i))/1024,1-(v+b*(1-uv.getY(i)))/512)
   const m=mesh('Stencil '+id,geometry,'stencil',parent)
   m.position.set(x,y,z);m.rotation.y=angle;m.castShadow=false
 }
}
