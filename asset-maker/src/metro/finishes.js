import * as T from '../../../gable/node_modules/three/build/three.module.js'
import {finish,glazing} from '../../../gable/src/finishes.js'
import {unitsPerMetre} from '../../../shared/units.js'
import {random} from '../props/kit.js'

const surfaces=new Map()
const clamp=v=>Math.min(1,Math.max(0,v))
const fract=v=>v-Math.floor(v)
const edge=v=>Math.abs(fract(v+.5)-.5)
function texture(bytes,n,srgb=false,repeat=true){
 const t=new T.DataTexture(new Uint8Array(bytes.buffer),n,bytes.length/4/n)
 if(srgb)t.colorSpace=T.SRGBColorSpace
 if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping
 t.anisotropy=4
 t.magFilter=T.LinearFilter
 t.minFilter=T.LinearMipmapLinearFilter
 t.generateMipmaps=t.needsUpdate=true
 return t
}

// Gable's material recipes store height, roughness and local cavity in RGB.
// Bake recessed colour and wrap the height derivatives so a standard GLB
// viewer gets the same joints, wood grain and roughness as the app.
function surface(kind){
 const gravel=kind==='ballast',cast=kind==='cast',tiles=kind==='paving',metal=kind==='metal'
 const base=finish(({wood:'timber',cast:'cement',body:'cement',paving:'cement',ballast:'aggregate'})[kind]??kind)
 const {width:n,data:source}=base.map.image
 const packed=base.bumpMap.image.data
 const size=gravel?1.48:cast?3.6:tiles?2.4:1/(unitsPerMetre*base.map.repeat.x)
 const pixels=new Uint8ClampedArray(source.length),heights=new Float32Array(n*n)
 const normals=new Uint8ClampedArray(source.length),orm=new Uint8ClampedArray(source.length)
 const rng=random(421+kind.length)
 const stains=Float32Array.from({length:n},()=>rng()**3)
 const tint=Float32Array.from({length:64},()=>rng()-.5)
 const cells=32
 const seeds=gravel?Array.from({length:cells*cells},()=>[rng(),rng(),rng()]):null
 for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++,k+=4){
  const u=i/n,v=j/n
  let light=packed[k+2]/255,warmth=0,height=base.bumpScale*(packed[k]/255-.5)
  let rough=packed[k+1],metallic=0
  if(gravel){
   // Distance to the next stone determines the chipped edge of this stone.
   const x=u*cells,y=v*cells
   let first=4,next=4,value
   for(let a=Math.floor(x)-1;a<=x+1;a++)for(let b=Math.floor(y)-1;b<=y+1;b++){
    const [dx,dy,t]=seeds[(a+cells)%cells+cells*((b+cells)%cells)]
    const d=(a+dx-x)**2+(b+dy-y)**2
    if(d<first){next=first;first=d;value=t}
    else next=Math.min(next,d)
   }
   const bevel=clamp((next-first)*5)
   light*=(.58+.7*value)*(.48+.52*bevel)
   height+=.014*bevel+.008*(value-first)
   warmth=22*(value-.5)
  }else if(tiles||cast){
   const x=u*(tiles?4:2),y=v*4
   const joint=clamp((.015-Math.min(edge(x),edge(y)))*105)
   const slab=tint[Math.floor(x)+4*Math.floor(y)]
   height-=.007*joint
   light*=1+slab*.11-joint*.41
   if(cast){
    const hole=clamp((.032-Math.hypot(edge(x*2-.5),edge(y-.5)))*92)
    const wash=(stains[i]+stains[(i+1)%n])*(.045+.094*fract(y))
    height-=.012*hole
    light*=1-.68*hole-wash
    warmth+=wash*28
   }else warmth+=slab*17
  }else if(metal){
   const brush=stains[j]-.25
   const wash=stains[i]*(.021+.018*Math.cos(2*Math.PI*v))
   light*=.975+.038*brush-wash
   rough=rough*.86+brush*19+wash*260
   metallic=132+16*brush
   height+=brush*.00015
  }else if(kind==='wood'||kind==='roof'){
   light*=1+(source[k]-222)*.0016
   warmth+=(source[k]-source[k+2])*.25
  }
  heights[k/4]=height
  pixels[k]=source[k]*light+warmth
  pixels[k+1]=source[k+1]*light
  pixels[k+2]=source[k+2]*light-warmth
  pixels[k+3]=255
  orm[k]=255;orm[k+1]=rough;orm[k+2]=metallic;orm[k+3]=255
 }
 const slope=n/(size*2),mask=n-1
 for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++,k+=4){
  const dx=(heights[((i-1)&mask)+j*n]-heights[((i+1)&mask)+j*n])*slope
  const dy=(heights[i+((j-1)&mask)*n]-heights[i+((j+1)&mask)*n])*slope
  const inv=127/Math.hypot(dx,dy,1)
  normals[k]=128+dx*inv;normals[k+1]=128+dy*inv;normals[k+2]=128+inv;normals[k+3]=255
 }
 const material=texture(orm,n)
 return {size,options:{map:texture(pixels,n,true),normalMap:texture(normals,n),metalness:metal?1:0,
  roughness:1,metalnessMap:material,roughnessMap:material}}
}

// Window-local layers keep the cabin silhouettes behind the frame even on
// short door panes. A separate light mask preserves dark seats after sunset.
function cabin(windshield){
 const n=512,rows=256,rng=random(5)
 const rgb=new Uint8ClampedArray(n*rows*4),lights=new Uint8ClampedArray(rgb.length)
 for(let j=0,p=0;j<rows;j++)for(let i=0;i<n;i++,p+=4){
  const u=i/n,v=j/rows
  const rim=clamp(Math.min(u,1-u,v*.75,(1-v)*.75)*25)
  const post=Math.abs(u-.735)<.008
  const strap=Math.hypot((fract(u*3)-.5)*.43,v-.76)
  const loop=Math.abs(strap-.041)<.007||(edge(u*3-.5)<.012&&v>.8)
  const recess=1-.66*clamp((v-.77)*4.3)
  const seat=v<.19+.032*Math.cos(6.28*u*3)
  const skylight=clamp((v-.32)*3.4)
  const glint=clamp(1-Math.abs(u-.32*v-.25)*9)*.16+.14*clamp(1-Math.abs(u-.32*v-.61)*30)
  let shade=.43+.38*skylight+.11*v+.05*Math.cos(u*5)
  if(windshield){
   if(v<.15+.034*Math.sin(u*11))shade*=.46
  }else{
   if(seat)shade=.28+.035*Math.cos(u*56)
   if(post)shade=.34
   if(loop||Math.abs(v-.895)<.012)shade=1.24
  }
  const val=255*rim*(shade*recess+glint+.023*rng())
  rgb[p]=val*.87;rgb[p+1]=val*.974;rgb[p+2]=val;rgb[p+3]=255
  const lit=255*rim*recess*(seat?.14:post?.23:loop?.37:.87+.12*v)
  lights[p]=lit;lights[p+1]=lit;lights[p+2]=lit;lights[p+3]=255
 }
 return {size:1,options:{map:texture(rgb,n,true,false),emissiveMap:windshield?null:texture(lights,n,true,false),
  roughness:windshield?.105:.155,metalness:.18,envMapIntensity:1.25}}
}

export function metroFinish(kind){
 if(!surfaces.has(kind)){
  const data=kind==='glass'?{size:1,options:{...glazing(),transparent:true,opacity:.34,
    side:T.DoubleSide,forceSinglePass:true,depthWrite:false}}:
    kind==='passenger'||kind==='windshield'?cabin(kind==='windshield'):surface(kind)
  surfaces.set(kind,data)
 }
 return surfaces.get(kind)
}
