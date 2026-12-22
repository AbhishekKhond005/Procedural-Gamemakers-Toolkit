import * as T from 'three'
import {rng} from './core.js'
import {finish} from './finishes.js'

// Keep the shared terrain textures available to World Maker.
const cache=new Map()
const spans={grass:8,concrete:3.6,pebble:2.2,paver:3.6,flagstone:3.6,cobble:2.8}
const paving=['paver','flagstone','pebble','cobble']
const finishes={stucco:'plaster',wall:'wall',roof:'roof',brick:'brick',stone:'stone',cedar:'timber',
 wood:'timber',edge:'timber',trim:'timber',accent:'timber',shutter:'timber',panel:'metal',
 floor:'cement',inside:'timber',joint:'cement',iron:'metal',zinc:'metal',safety:'metal',stripe:'metal'}

export function surface(key,seed){
 if(finishes[key])return finish(finishes[key])
 const kind=key==='path'?paving[seed&3]:key==='plot'?'grass':key==='drive'?'concrete':null
 if(!kind)return {}
 if(!cache.has(kind))cache.set(kind,paint(kind))
 const map=cache.get(kind)
 const bumpScale={concrete:.007,grass:.009,pebble:.016,paver:.016,flagstone:.018,cobble:.017}[kind]
 return {map,bumpMap:map,bumpScale}
}

// Cavity travels with the material. Reuse the packed roughness sample, so
// no extra sampler or global shadow multiplier is required.
export function localCavities(shader){
 shader.fragmentShader=shader.fragmentShader
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     float cavity = texelRoughness.b;
     diffuseColor.rgb *= cavity;`)
   .replace('#include <aomap_fragment>',`#include <aomap_fragment>
     reflectedLight.directSpecular *= cavity;
     reflectedLight.indirectSpecular *= cavity;`)
}

// Stable variation within a single painted colour, in linear space. Never
// advance the plan generator when adding boards or moving a gate.
export function boardTint(x,y,z){
 const f=x*9.71+y*37.39+z*15.13
 const value=.96+.082*Math.sin(f*13.19)
 const hue=.035*Math.sin(f*5.29),sat=.027*Math.cos(f*8.37)
 return [value+hue,value+sat,value-hue]
}

function paint(kind){
 const canvas=document.createElement('canvas'),N=512
 canvas.width=canvas.height=N
 const ctx=canvas.getContext('2d'),r=rng(532+kind.length)
 const rect=(color,...args)=>{ctx.fillStyle=color;ctx.fillRect(...args)}
 const ink=a=>'rgba(69,42,40,'+a+')'
 function path(points,color,width=0){
   ctx.beginPath()
   points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
   if(width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
   else{ctx.closePath();ctx.fillStyle=color;ctx.fill()}
 }
 function oval(x,y,a,b,c,angle=0){
   ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,a,b,angle,0,Math.PI*2);ctx.fill()
 }
 function wrap(x,y,rad,draw){
   for(const dx of [0,x<rad?N:-N])for(const dy of [0,y<rad?N:-N])
     if(x+dx>=-rad&&x+dx<N+rad&&y+dy>=-rad&&y+dy<N+rad)draw(x+dx,y+dy)
 }
 rect('#ffffff',0,0,N,N)
 if(kind==='paver'||kind==='cobble'){
   const cobble=kind==='cobble'
   const w=N/(cobble?11:6),h=N/(cobble?15:10)
   rect('#8f8582',0,0,N,N)
   for(let j=0;j<Math.round(N/h);j++)for(let i=0;i<Math.round(N/w);i++){
     const x=(i+j%2*.5)*w,y=j*h, shade=ink(.02+r()*.23),bevel=cobble?6:3
     for(const a of x+w>N?[x,x-N]:[x]){
       const tile=[[a+bevel,y+1],[a+w-bevel,y+1],[a+w-1,y+bevel],[a+w-2,y+h-bevel],
         [a+w-bevel,y+h-2],[a+bevel,y+h-2],[a+1,y+h-bevel],[a+1,y+bevel]]
       path(tile,'#fff');path(tile,shade)
       path(tile.slice(0,3),'#ffffff80',2)
     }
   }
 }else if(kind==='pebble'){
   rect('#b9a998',0,0,N,N)
   const stones=['#fff5df','#ede9e4','#aba197','#dad6cf','#bcbac2','#fff','#d8c3ac']
   for(let i=0;i<4700;i++){
     const a=(i<1400?5:2)+r()*(i<1400?11:5),b=a*(.55+r()*.38)
     const tilt=r()*Math.PI,fill=stones[Math.floor(r()*stones.length)]
     wrap(r()*N,r()*N,a+2,(x,y)=>{
       oval(x,y+1,a+1,b+1,'#85796d',tilt)
       oval(x,y,a,b,fill,tilt)
       oval(x-a*.18,y-b*.31,a*.42,b*.2,'#ffffff70',tilt)
     })
   }
 }else if(kind==='flagstone'){
   const n=7,step=N/n
   rect('#968777',0,0,N,N)
   // Shared jittered corners keep neighboring stones fitted together.
   const grid=Array.from({length:n*n},()=>[r()-.5,r()-.5])
   function corner(i,j){
     const [u,v]=grid[(j%n)*n+i%n]
     return [(i+u*.59)*step,(j+v*.59)*step]
   }
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
     const pts=[corner(i,j),corner(i+1,j),corner(i+1,j+1),corner(i,j+1)]
     const cx=(i+.5)*step,cy=(j+.5)*step
     const stone=pts.flatMap(([x,y],k)=>[pts[(k+3)%4],pts[(k+1)%4]].map(([a,b])=>{
       const t=.06+r()*.14
       return [(x-cx)*(1-t)+(a-cx)*t,(y-cy)*(1-t)+(b-cy)*t]
     }))
     const tint=['#fff9ea','#e0d9ce','#dadce0','#fff','#c9bdb3','#ece7de'][Math.floor(r()*6)]
     wrap(cx,cy,step,(x,y)=>{
       const poly=stone.map(([u,v])=>[x+u*.94,y+v*.94])
       path(poly,tint);path(poly.slice(0,4),'#ffffffa0',2)
     })
   }
 }else{
   const grass=kind==='grass'
   // Broad irregular tonal patches underneath fine flecks.
   for(let i=0;i<(grass?0:240);i++){
     const a=r()*58+10,b=a*(.4+r()*.45),angle=r()*Math.PI
     const color=ink(.023)
     wrap(r()*N,r()*N,a,(x,y)=>oval(x,y,a,b,color,angle))
   }
   for(let i=0;i<(grass?2200:1200);i++){
     const x=r()*N,y=r()*N,s=1+r()*3
     if(grass){
       path([[x-s,y-s],[x,y],[x+s,y-s*1.4]],i%3?'#3b755854':'#fff8bba0',1.2)
     }else oval(x,y,s,s*.53,ink(.04+r()*.17))
   }
 }
 // Fine pigment grain is baked once, never regenerated per frame.
 const pixels=ctx.getImageData(0,0,N,N)
 if(kind==='grass'){
   // Periodic value noise avoids a hard border between neighboring lawn tiles.
   for(const n of [4,9,23,57]){
     const grid=Array.from({length:n*n},()=>r()-.5)
     const smooth=t=>t*t*(3-2*t)
     const sample=(x,y)=>grid[(x%n)+(y%n)*n]
     for(let y=0;y<N;y++)for(let x=0;x<N;x++){
       const u=x*n/N,v=y*n/N,a=Math.floor(u),b=Math.floor(v)
       const s=smooth(u-a),t=smooth(v-b)
       const mix=j=>sample(a,j)*(1-s)+sample(a+1,j)*s
       const shade=(mix(b)*(1-t)+mix(b+1)*t)*(n<10?29:14)
       const i=4*(x+y*N)
       pixels.data[i]+=shade*1.5-5
       pixels.data[i+1]+=shade*.7-2
       pixels.data[i+2]-=shade*.5
     }
   }
 }
 for(let i=0;i<pixels.data.length;i+=4){
   const amount=(r()-.5)*(kind==='concrete'?34:17)
   for(let k=0;k<3;k++)pixels.data[i+k]+=amount
 }
 ctx.putImageData(pixels,0,0)
 const t=new T.CanvasTexture(canvas)
 t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping
 t.repeat.setScalar(1/spans[kind]);t.anisotropy=4
 return t
}
