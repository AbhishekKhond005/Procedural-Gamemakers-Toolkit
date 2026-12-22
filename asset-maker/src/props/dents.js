import {field,random,tau} from './kit.js'

export const denting=field('Denting',['None','Light','Heavy'],'Light')
export const dentLabel=r=>r.denting==='None'?'undented':r.denting.toLowerCase()+' dents'

// A broad depression, a sharp diagonal crease and a raised lip. Wrap the
// angular distance across the UV seam and fade to zero at both rolled rims.
export function dents({seed,denting},height){
 const rng=random(seed+241),heavy=denting==='Heavy'
 const hits=Array.from({length:heavy?5:2},(_,i)=>({
  angle:i===0?(rng()-.35)*1.45:rng()*tau,
  level:.23+.54*rng(),tilt:rng()-.5,
  width:.34+.45*rng(),length:.11+.12*rng(),
  depth:(i===0?1:.4+.45*rng())*(heavy?.095:.037)
 }))
 return (a,y)=>{
  if(denting==='None')return 0
  let amount=0
  const t=y/height
  for(const h of hits){
   const u=Math.atan2(Math.sin(a-h.angle),Math.cos(a-h.angle))/h.width
   const v=(t-h.level)/h.length+u*h.tilt
   const d=u*u+v*v
   amount+=h.depth*(.15*Math.exp(-6*(d-1)**2)-.76*Math.exp(-2*d)-.31*Math.exp(-3*u*u-28*v*v))
  }
  return amount*Math.max(0,Math.min(1,(t-.09)*9,(.91-t)*9))
 }
}
