import * as T from 'three'

// Accumulate static lamps once in world XZ. Only visit texels inside each
// fixture's reach. The fourth channel stores the local light height.
export function bakeLamps(sources,extentSources=sources,cap=2048){
 if(!sources.length)return
 let left=Infinity,near=Infinity,right=-Infinity,far=-Infinity
 for(const {x,z,distance:r} of extentSources){
  left=Math.min(left,x-r);near=Math.min(near,z-r)
  right=Math.max(right,x+r);far=Math.max(far,z+r)
 }
 const w=right-left,d=far-near
 const width=Math.min(cap,Math.ceil(w*4)),height=Math.min(cap,Math.ceil(d*4))
 const sx=width/w,sz=height/d
 const sum=new Float32Array(width*height*4)
 for(const {x,y,z,intensity,color,distance,street} of sources){
  const tint=new T.Color(color),cx=(x-left)*sx-.5,cz=(z-near)*sz-.5
  const radius=street?Math.min(distance,y*2.9):distance
  const x0=Math.max(0,Math.floor(cx-radius*sx)),x1=Math.min(width-1,Math.ceil(cx+radius*sx))
  const z0=Math.max(0,Math.floor(cz-radius*sz)),z1=Math.min(height-1,Math.ceil(cz+radius*sz))
  for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){
   const r2=((i-cx)/sx)**2+((j-cz)/sz)**2
   if(r2>=radius*radius)continue
   const dist2=r2+y*y
   const fade=Math.max(0,1-(dist2/(distance*distance))**2)
   const cone=street?Math.min(1,(1-r2/(radius*radius))*1.45):1
   const power=intensity*y*fade*fade*cone/(Math.PI*dist2*Math.sqrt(dist2))
   const k=(j*width+i)*4
   sum[k]+=power*tint.r;sum[k+1]+=power*tint.g;sum[k+2]+=power*tint.b
   sum[k+3]+=power*y*(tint.r+tint.g+tint.b)
  }
 }
 // Square-root encoding retains dim edges and supports bright overlaps
 // with a filterable, four-byte texture even on integrated GPUs.
 const bytes=new Uint8ClampedArray(sum.length)
 for(let i=0;i<sum.length;i+=4){
  const total=sum[i]+sum[i+1]+sum[i+2]
  if(!total)continue
  // Soften bright overlaps without changing the tint or dim outer spill.
  const peak=Math.max(sum[i],sum[i+1],sum[i+2])
  const gain=peak>3?(3+2*Math.log1p((peak-3)/2))/peak:1
  for(let c=0;c<3;c++)bytes[i+c]=255*Math.sqrt(sum[i+c]*gain/16)
  bytes[i+3]=255*sum[i+3]/(total*10)
 }
 const map=new T.DataTexture(bytes,width,height)
 map.magFilter=map.minFilter=T.LinearFilter
 map.needsUpdate=true
 return {map,bounds:new T.Vector4(left,near,1/w,1/d),enabled:{value:0}}
}
