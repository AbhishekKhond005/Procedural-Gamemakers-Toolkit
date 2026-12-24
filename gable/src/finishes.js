import * as T from 'three'
import {rng} from './core.js'

// Dimensions are in model coordinates. The siding and roof meshes use these
// same repeats so every overlap lines up with its painted shadow.
export const lap=.19, shingle=.18
const repeats={wall:lap*24,timber:2.8,roof:shingle*18,brick:2.4,stone:3.2,
 plaster:3.7,cement:4.5,aggregate:5.8,metal:2.1,membrane:3.6,limewash:5.76,travertine:3.6}
const relief={wall:.009,timber:.004,roof:.012,brick:.012,stone:.016,plaster:.003,
 cement:.004,aggregate:.009,metal:.0007,membrane:.005,limewash:.0018,travertine:.003}
const cache=new Map()
const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>x*x*(3-2*x)

// Periodic value noise. Unequal frequencies along the two axes give sawn
// boards long fibres, while masonry uses isotropic fields at several scales.
export function field(size,nx,ny,r){
 const out=new Float32Array(size*size)
 const grid=Float32Array.from({length:nx*ny},()=>r()-.5)
 for(let y=0;y<size;y++){
   const v=y*ny/size,j=Math.floor(v),t=smooth(v-j),a=j*nx,b=(j+1)%ny*nx
   for(let x=0;x<size;x++){
     const u=x*nx/size,i=Math.floor(u),k=(i+1)%nx,s=smooth(u-i)
     out[x+y*size]=((1-s)*grid[a+i]+s*grid[a+k])*(1-t)+((1-s)*grid[b+i]+s*grid[b+k])*t
   }
 }
 return out
}

function generate(kind){
 const wood=kind==='wall'||kind==='timber',roof=kind==='roof'
 const brick=kind==='brick',stone=kind==='stone',metal=kind==='metal'
 const lime=kind==='limewash',slab=kind==='travertine'
 const n=kind==='wall'||roof||lime?1024:512
 const r=rng(1327+kind.charCodeAt(0)*37+kind.length)
 const broad=field(n,5,5,r),wear=field(n,wood?9:31,wood?107:31,r)
 const grain=field(n,wood?19:121,wood?359:121,r)
 const streaks=lime?field(n,213,16,r):slab?field(n,12,176,r):null
 const albedo=new Uint8ClampedArray(n*n*4),reliefMap=new Uint8ClampedArray(n*n*4)
 const rows=roof?18:brick?24:stone?12:lime?16:slab?8:24,cols=roof?11:brick?10:stone?6:lime?8:slab?5:1
 const tiles=Array.from({length:rows*cols},()=>r()-.5)
 const offsets=Array.from({length:rows},()=>r())
 const hues=tiles.map(()=>r()-.5)
 const chroma=tiles.map(()=>r()-.5)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const i=x+y*n,u=x/n,v=y/n,cloud=broad[i],stain=wear[i],fine=grain[i],dust=r()-.5
   let tone=226+cloud*27+stain*15+fine*14+dust*22
   let warmth=cloud*8+stain*4,height=.5+fine*.18+dust*.15,rough=.89+stain*.1
   let piece=-1,cavity=1,ridge=0
   if(wood){
     const j=Math.floor(v*rows),t=v*rows-j,shift=Math.abs(u-offsets[j])
     const gap=Math.min(shift,1-shift)*repeats[kind]
     const knot=clamp(1-Math.hypot((gap-.22)*10,(t-.46)*5))
     const fibre=Math.sin(Math.PI*2*(v*135+stain*.62+cloud*.78+knot*.65))
     const bare=clamp((Math.abs(stain+fine*.34)-.31)*4)
     tone=233+cloud*18+stain*26+fine*35+dust*16+fibre*5-knot*48-bare*25
     warmth+=bare*14
     height=.53+fine*.26+fibre*.07+dust*.11
     rough=.87+bare*.08+fine*.074
     height-=.27*clamp((-fine-.24)*5)
     if(kind==='wall'){
       piece=j
       const shade=clamp((t-.77)/.23)
       tone+=tiles[j]*37-54*shade*shade
       ridge=clamp(1-Math.abs(t-.046)*32)
       const cut=Math.max(clamp((.009-gap)*180),clamp((t-.924)*18))
       if(t<.048)tone+=14
       if(Math.hypot(gap-.032,(t-.23)*lap)<.006)tone*=.52
       height+=.17*(1-t)-.58*cut+.06*ridge
       cavity=1-cut*.55
     }else{
       // Shallow checks follow timber grain. Keep trim joints darker than
       // the raised fibres without painting highlights into the wood.
       const check=clamp((-fine-.28)*6)*clamp((stain+.08)*5)
       cavity=1-check*.32
       height-=check*.15
       ridge=clamp((fine-.27)*5)
     }
   }else if(roof||brick||stone){
     const row=v*rows+(stone?fine*.032:0),j=Math.floor(row),t=row-j
     const idx=(j+rows)%rows
     const col=u*cols+(idx%2)*.5+(stone?offsets[idx]*.62+stain*.066:0)
     piece=idx*cols+(Math.floor(col)+cols)%cols
     const s=col-Math.floor(col),tile=tiles[piece]
     const dx=Math.min(s,1-s)*repeats[kind]/cols
     warmth+=tile*10
     if(roof){
       const seam=clamp((.005-dx)*250),edge=clamp((t-.92)*19)
       tone=217+tile*41+cloud*26+stain*21+fine*28+dust*43
       tone-=33*t**5+24*seam+19*edge
       if(t<.047)tone+=20
       ridge=clamp(1-Math.abs(t-.045)*25)
       height=.56+fine*.2+dust*.16-seam*.43-edge*.48+.08*ridge
       cavity=1-.53*Math.max(seam,edge)
     }else{
       const dy=Math.min(t,1-t)*repeats[kind]/rows
       const joint=clamp((Math.min(dx,dy)-.003+fine*.004)*(stone?92:180))
       tone=(stone?154:185)+joint*((stone?66:32)+tile*49+stain*23)+cloud*21+fine*26+dust*28
       warmth+=(stone?2:6)*joint
       height=.12+joint*(.55+tile*.14+fine*.2)+dust*.11
       cavity=.78+.22*joint
       if(brick){
         // Light lime mortar and iron-rich fired clay share one neutral tint.
         albedo[4*i+1]=tone*(.96-joint*.32)
         albedo[4*i+2]=tone*(.91-joint*.43)
       }
     }
   }else if(lime||slab){
     // Limewashed ashlar and vein-cut plinths. Let the render fill most
     // of the bed joints, leaving intermittent edges and worn patches.
     const row=v*rows,j=Math.floor(row),col=u*cols+(lime?j%2*.5:0)
     piece=j*cols+Math.floor(col)%cols
     const distance=Math.min(Math.abs(row-Math.round(row))/rows,
       Math.abs(col-Math.round(col))/cols)*repeats[kind]
     const seam=clamp((.012-distance+fine*.005)*120)
     const vein=streaks[i]
     if(lime){
       const thin=clamp(.44+cloud+stain*.7+fine*.36)
       const chip=clamp((cloud+stain*.56+fine*.38+dust*.19-.33)*16)
       const cut=seam*thin
       tone=237+tiles[piece]*18+cloud*27+stain*11+fine*10+dust*10-cut*30-chip*34
       warmth=cloud*9+chip*9
       height=.52+fine*.09+dust*.06-cut*.33-chip*.16
       rough=.84+thin*.1
       cavity=1-cut*.23
     }else{
       const pore=clamp((vein+fine*.44+dust*.26-.36)*9)
       tone=230+tiles[piece]*24+cloud*14+vein*23+fine*8+dust*9-seam*51-pore*29
       height=.53+vein*.11-pore*.18-seam*.41
       rough=.78+seam*.15
       cavity=1-seam*.31
     }
   }else if(kind==='aggregate'){
     tone=213+cloud*16+stain*16+fine*39+dust*69
     height=.5+fine*.28+dust*.39
     warmth*=.42
   }else if(kind==='membrane'){
     const seam=clamp(1-Math.abs((u*4)%1-.5)*74)
     tone-=seam*61
     height-=seam*.34
     cavity-=seam*.23
   }else if(metal){
     tone=245+cloud*12+stain*10+fine*11+dust*9
     height=.5+fine*.11+dust*.08
     rough=.47+stain*.28+fine*.12
   }else if(kind==='plaster'){
     tone+=9+fine*12
     height+=dust*.19
   }
   if(piece>=0){
     warmth+=hues[piece]*(lime||slab?5:17)
     rough+=tiles[piece]*.062
   }
   albedo[4*i]=tone+warmth
   if(!brick){
     albedo[4*i+1]=tone+(piece<0?0:chroma[piece]*(lime||slab?4:12))
     albedo[4*i+2]=tone-warmth
   }
   // Linear packed data. Red is height, green roughness and blue cavity.
   rough+=cloud*.045+fine*.06+dust*.032-ridge*.071
   reliefMap[4*i]=255*height
   reliefMap[4*i+1]=255*(metal?rough:Math.max(.75,Math.min(.95,rough)))
   reliefMap[4*i+2]=255*cavity
   // A broken runoff mask, modulated by distance from the cornice in shop space.
   reliefMap[4*i+3]=lime?255*clamp(.5+streaks[i]*.54+cloud*.8+fine*.24):255
   albedo[4*i+3]=255
 }
 // Compare the height to its wrapped neighbourhood. Deep cuts retain
 // less ambient light, independently of hue and scene illumination.
 const mask=n-1
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const k=(i+j*n)*4
   const mean=(reliefMap[4*(((i+3)&mask)+n*j)]+reliefMap[4*(((i-3)&mask)+n*j)]+
     reliefMap[4*(i+n*((j-3)&mask))]+reliefMap[4*(i+n*((j+3)&mask))])*.25
   const valley=Math.max(0,mean-reliefMap[k]-14)
   reliefMap[k+2]*=1-Math.min(.35,valley*.0028)
 }
 function texture(data){
   const tex=new T.DataTexture(new Uint8Array(data.buffer),n,n)
   tex.wrapS=tex.wrapT=T.RepeatWrapping
   tex.repeat.setScalar(1/repeats[kind])
   tex.generateMipmaps=true
   tex.minFilter=T.LinearMipmapLinearFilter
   tex.magFilter=T.LinearFilter
   tex.anisotropy=4
   tex.needsUpdate=true
   return tex
 }
 const map=texture(albedo),bumpMap=texture(reliefMap)
 map.colorSpace=T.SRGBColorSpace
 return {map,bumpMap,bumpScale:relief[kind],roughnessMap:bumpMap,roughness:1}
}

export function finish(kind){
 if(!cache.has(kind))cache.set(kind,generate(kind))
 return cache.get(kind)
}

// Use the same finish on a live colour edit and on a restored house.
export function paintColor(key,value,station){
 const color=new T.Color(value)
 if(station){
   if(['roof','accent','stripe'].includes(key)){
     const {h,s,l}=color.getHSL({})
     color.setHSL(h,s*.81,l*.92)
   }
   return color
 }
 if(key==='roof'||key==='accent'||key==='shutter'){
   const hsl=color.getHSL({})
   color.setHSL(hsl.h,hsl.s*(key==='roof'?.39:.75),hsl.l*(key==='roof'?.91:.95))
 }
 return color
}

// Window-local coordinates, with a deep recess and pale pleated sheers
// behind the outer edges. Only opaque residential glazing uses the sheers.
function glassMap(){
 const n=256,data=new Uint8ClampedArray(n*n*4)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const u=x/n,v=y/n,i=4*(x+n*y)
   const border=Math.min(u,1-u,v,1-v)
   const light=.32+.68*clamp(border*23)
   const shift=u+.008*Math.sin(v*5+u*21)
   const fabric=clamp((.135-Math.min(shift,1-shift))*90)
   const fold=.68+.24*Math.cos(shift*161)+.08*Math.sin(shift*302)
   const pane=(170+47*v+9*Math.sin(12*u+v))*(1-.29*clamp((v-.86)*9))
   for(let k=0;k<3;k++)data[i+k]=light*(pane+fabric*fold*(k===0?143:k===1?98:55))
   data[i+3]=255
 }
 const map=new T.DataTexture(new Uint8Array(data.buffer),n,n)
 map.generateMipmaps=true
 map.minFilter=T.LinearMipmapLinearFilter
 map.magFilter=T.LinearFilter
 map.colorSpace=T.SRGBColorSpace
 map.needsUpdate=true
 return map
}

export function glazing(){
 if(!cache.has('glass'))cache.set('glass',glassMap())
 const map=cache.get('glass')
 return {map,emissiveMap:map,roughness:.092,metalness:0,envMapIntensity:1.65}
}
