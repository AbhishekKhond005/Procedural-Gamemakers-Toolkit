import * as T from '../../../gable/node_modules/three/build/three.module.js'

// One metre of tileable grain. The seed offsets the tile, and wear controls
// where the enamel breaks through to bare steel, then to rough oxidized pits.
const N=512,mask=N-1
const clamp=x=>Math.min(1,Math.max(0,x))
let grain
function makeGrain(){
 const data=new Float32Array(N*N*4)
 function hash(x,y){
  let n=Math.imul(x+17,1597334677)^Math.imul(y,3812015801)
  n=Math.imul(n^(n>>>16),0x45d9f3b)
  return ((n^(n>>>16))>>>0)/4294967296
 }
 function noise(x,y,w,h=w){
  const i=Math.floor(x/w),j=Math.floor(y/h),a=x/w-i,b=y/h-j
  const k=(i+1)%(N/w),l=(j+1)%(N/h)
  return (1-b)*((1-a)*hash(i,j)+a*hash(k,j))+b*((1-a)*hash(i,l)+a*hash(k,l))
 }
 for(let y=0,p=0;y<N;y++)for(let x=0;x<N;x++){
  const fine=hash(x,y),cloud=noise(x,y,64),flake=noise(x,y,8)
  data[p++]=fine
  data[p++]=.31*cloud+.25*noise(x,y,16)+.19*flake+.15*noise(x,y,2)+.1*fine
  data[p++]=.52*cloud+.31*noise(x,y,4,128)+.17*noise(x,y,2,32)
  data[p++]=0
 }
 // Short abrasions with tapered ends and a few parallel tool marks.
 for(let i=0;i<135;i++){
  const x=hash(i,1)*N,y=hash(i,2)*N,a=hash(i,3)*Math.PI
  const n=6+Math.floor(88*hash(i,4)**3)
  for(let j=0;j<n;j++){
   const u=Math.floor(x+j*Math.cos(a))&mask,v=Math.floor(y+j*Math.sin(a))&mask
   const p=4*(v*N+u)+3
   data[p]=Math.min(1,j/4,(n-j)/4)*(.55+.45*hash(i,j))
   if(i%7===0)data[4*(((v+3)&mask)*N+u)+3]=.65*data[p]
  }
 }
 return data
}
function texture(bytes,srgb=false){
 const map=new T.DataTexture(new Uint8Array(bytes.buffer),N,N)
 if(srgb)map.colorSpace=T.SRGBColorSpace
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.generateMipmaps=true
 map.minFilter=T.LinearMipmapLinearFilter
 map.magFilter=T.LinearFilter
 map.needsUpdate=true
 return map
}
function coating({seed,wear},kind){
 grain??=makeGrain()
 const size=N*N,bytes=()=>new Uint8ClampedArray(size*4)
 const metal=kind==='paint',paper=kind==='paper'
 const rough=bytes(),normals=bytes(),height=new Float32Array(size)
 const shades=new Float32Array(size),chips=new Float32Array(size)
 const dx=seed*73&mask,dy=seed*137&mask
 for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){
  const p=4*(((y+dy)&mask)*N+((x+dx)&mask))
  const fine=grain[p]-.5,loss=grain[p+1],streak=grain[p+2]-.5,scratch=grain[p+3]
  const chip=metal?clamp((loss-.91+.32*wear)*44+scratch*wear*21):0
  const rust=metal?clamp((loss-.98+.32*wear)*34):0
  const stain=clamp((streak-.38+.32*wear)*5)
  const fiber=paper?Math.sin(x*.94)*.014:0
  shades[i]=.96+fine*(paper?.13:.085)-streak*wear*(paper?.16:.44)-stain*wear*(paper?.09:.24)+fiber+scratch*.1
  chips[i]=chip+rust
  height[i]=fiber+fine*(paper?.14:metal?.055:.022)+loss*.12-chip*.18+rust*fine*.33
  rough[4*i]=255
  rough[4*i+1]=255*((paper?.86:metal?.33:.27)+fine*.08+streak*.14+wear*.17-chip*.08+rust*.38)
  rough[4*i+2]=metal?255*(.54+.4*chip-.88*rust):0
  rough[4*i+3]=255
 }
 for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){
  normals[4*i]=128+165*(height[y*N+((x-1)&mask)]-height[y*N+((x+1)&mask)])
  normals[4*i+1]=128+165*(height[((y-1)&mask)*N+x]-height[((y+1)&mask)*N+x])
  normals[4*i+2]=normals[4*i+3]=255
 }
 const normalMap=texture(normals),roughnessMap=texture(rough)
 return hex=>{
  const rgb=[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16)),pixels=bytes()
  for(let i=0;i<size;i++){
   const c=chips[i],oxide=Math.max(0,c-1),paint=1-Math.min(1,c)
   const steel=1-oxide-paint,s=shades[i]
   pixels[4*i]=(rgb[0]*paint+steel*178+oxide*139)*s
   pixels[4*i+1]=(rgb[1]*paint+steel*170+oxide*63)*s
   pixels[4*i+2]=(rgb[2]*paint+steel*155+oxide*28)*s
   pixels[4*i+3]=255
  }
  // glTF packs both channels in one texture, including zero metal for paper and film.
  return {map:texture(pixels,true),normalMap,roughnessMap,metalnessMap:roughnessMap,
   roughness:1,metalness:metal?1:0}
 }
}
export function surfaces(record){
 let coat
 return key=>{
  let options
  switch(key){
   case 'paint':case 'stripe':case 'film':case 'paper':
    coat??=coating(record,key==='stripe'?'paint':key)
    options=coat(key==='stripe'?record.color:record.finish)
    break
   case 'steel':options={color:'#b0b6ba',metalness:.89,roughness:.29+.24*record.wear};break
   case 'lid':options={color:record.color,metalness:.38,roughness:.42+.19*record.wear};break
   case 'tape':options={color:record.color,roughness:.37};break
   case 'tie':options={color:record.color,roughness:.31};break
   case 'label':options={roughness:.82};break
   default:throw Error('Unknown surface '+key)
  }
  const m=new T.MeshStandardMaterial({name:key,vertexColors:true,side:T.DoubleSide,...options})
  m.addEventListener('dispose',()=>{
   m.map?.dispose();m.normalMap?.dispose();m.roughnessMap?.dispose()
  })
  return m
 }
}
