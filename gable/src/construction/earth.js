import * as T from 'three'
import {parts} from './parts.js'

// Use a shared grid for soil normals across the lip and floor of the cut.
function surface(rows,cols,point,loop=false){
 const positions=[],uv=[],colors=[],index=[],stride=loop?cols:cols+1
 for(let j=0;j<=rows;j++)for(let i=0;i<stride;i++){
   const [x,y,z,shade]=point(i/cols,j/rows,i,j)
   positions.push(x,y,z);uv.push(x,z);colors.push(shade,shade,shade)
   if(j===0||!i&&!loop)continue
   const b=j*stride+i,a=j*stride+(i+stride-1)%stride
   index.push(a-stride,b-stride,a,b-stride,b,a)
 }
 const g=new T.BufferGeometry()
 for(const [name,data,size] of [['position',positions,3],['uv',uv,2],['color',colors,3]])
   g.setAttribute(name,new T.Float32BufferAttribute(data,size))
 g.setIndex(index);g.computeVertexNormals()
 return g
}

export function earthworks(ctx,p,r){
 const {pit,yard}=p.site,[half,edge]=p.plot.map(n=>n/2)
 const {box,mesh,face,rod}=parts(ctx)
 // Coordinates include both shoulders and a flat working bed. The smoothstep
 // ramp is shallow enough to descend with World Maker's walking controller.
 function axis(center,span,limit){
   const out=[]
   function segment(a,b){
     const count=Math.ceil((b-a)/.32)
     for(let i=0;i<count;i++)out.push(a+(b-a)*i/count)
   }
   const cuts=pit?[-limit,center-span/2,center-span/2+pit.run,center+span/2-pit.run,center+span/2,limit]:[-limit,limit]
   for(let i=1;i<cuts.length;i++)segment(cuts[i-1],cuts[i])
   return [...out,limit]
 }
 const xs=axis(pit?.x,pit?.w,half),zs=axis(pit?.z,pit?.d,edge).reverse()
 const ground=surface(zs.length-1,xs.length-1,(u,v,i,j)=>{
   const x=xs[i],z=zs[j]
   const distance=pit?Math.min(pit.w/2-Math.abs(x-pit.x),pit.d/2-Math.abs(z-pit.z)):0
   const t=pit?Math.max(0,Math.min(1,distance/pit.run)):0
   const level=t*t*(3-2*t)
   const stratum=.09*Math.cos(23*t+Math.sin(z*1.6+x))*Math.sin(t*Math.PI)
   const shade=.97-level*.26+stratum+.07*Math.sin(x*2+z)*Math.cos(z*.73)+.12*(r()-.5)
   return [x,pit?-pit.drop*level:0,z,shade]
 })
 mesh('Graded earth','soil',ground).castShadow=false
 for(const s of [-1,1]){
   box('Plot edge','soil',0,-.033,s*(edge-.007),2*half,.065,.014)
   box('Plot edge','soil',s*(half-.007),-.033,0,.014,.065,2*edge)
 }
 // A pair of interrupted loader tracks stops before the working face.
 for(const s of [-1,1])for(let i=0;i<24;i++){
   const z=edge-.24-i*.27
   const x=(yard?.entry??0)+s*.89+.255*Math.sin(z*.61)
   const m=box('Tyre tread','soil',x,.002,z,.31,.003,.085)
   m.rotation.y=s*.33+.13*Math.cos(z*.61)
   const shade=.61+.26*r()
   m.userData.tint=[shade,shade,shade]
 }
 if(!pit)return
 const {x,z,w,d,drop}=pit
 // Set-out stakes, tied cords and pinned corner flags leave a gap at the ramp.
 for(const s of [-1,1])for(const e of [-1,1]){
   const X=x+s*(w/2+.13),Z=z+e*(d/2+.13)
   box('Survey stake','trim',X,.416,Z,.053,.832,.053)
   box('Stake paint','safety',X,.808,Z,.059,.14,.059)
   face('Pennant','yellow',[[X,.78,Z],[X,.61,Z],[X-s*.285,.719,Z+.025]])
   if(e===1)rod('Set-out line','white',[X,.58,Z],[X,.58,z-d/2-.13],.009,5)
 }
 rod('Set-out line','yellow',[x-w/2-.13,.58,z-d/2-.13],[x+w/2+.13,.58,z-d/2-.13],.009,5)
 for(const s of [-1,1]){
   const X=x+s*((w-2*pit.run)/2-.64),Z=z-1.14
   box('Pad footing','drive',X,.125-drop,Z,1.04,.25,1.08)
   for(const a of [-1,1])for(const b of [-1,1]){
     rod('Starter bar','oxide',[X+a*.21,.23-drop,Z+b*.21],[X+a*.21,1.52-drop,Z+b*.21],.024,8)
     box('Rebar cap','safety',X+a*.21,1.52-drop,Z+b*.21,.074,.064,.074)
   }
   for(let i=0;i<5;i++)for(const a of [-1,1]){
     box('Cage tie','iron',X,.35+i*.205-drop,Z+a*.238,.487,.023,.023)
     box('Cage tie','iron',X+a*.238,.35+i*.205-drop,Z,.023,.023,.487)
   }
 }
}

export function heap(ctx,x,z,radius,material,r){
 const {mesh}=parts(ctx),gravel=material==='gravel'
 const phase=r()*Math.PI*2,height=radius*(gravel?.65:.73),shift=r()*.33-.18
 function sample(u,t){
   const a=u*Math.PI*2,wave=Math.sin(3*a+phase)+.6*Math.sin(7*a-phase)+.45*Math.sin(11*a)
   const radiusAt=radius*t*(1+.066*wave)
   const y=height*(1-Math.pow(t,1.23))*(1+.034*wave*t)
   return [x+radiusAt*Math.sin(a)+shift*(1-t),y,z+.86*radiusAt*Math.cos(a)]
 }
 mesh(gravel?'Gravel heap':'Sand heap',material,surface(15,48,(u,v)=>{
   const t=1-v*.999,[X,y,Z]=sample(u,t),rough=gravel?.107:.048
   return [X,y-.025+(r()-.5)*rough*Math.sin(Math.PI*t),Z,.84+.18*r()+.06*v]
 },true))
 const stone=new T.DodecahedronGeometry(1,0)
 for(let i=0;i<(gravel?154:26);i++){
   const u=r(),t=i%4?r()*.9+.1:1+r()*.16
   const [X,y,Z]=sample(u,t),size=.03+r()*(gravel?.089:.038)
   const m=mesh('Loose aggregate',material,stone)
   m.position.set(X,Math.max(.009,y-.016),Z)
   m.scale.set(size,size*.72,size*1.28)
   m.rotation.set(r(),r()*5,r())
   const shade=.45+r()*.78
   m.userData.tint=[shade,shade,shade]
 }
}
