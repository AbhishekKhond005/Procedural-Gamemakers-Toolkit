import '../src/registry.js'
import '../types/tenements.js'
import {batch,empty,state} from '../src/catalogue.js'
import {build} from '../src/model.js'
import * as T from 'three'
const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})}
globalThis.document={createElement:()=>({getContext:()=>ctx,width:64,height:64,style:{}}) }
const t=houseTypes.get('tenements'),db=empty(),c=state(db,t)
batch(db,t,21)
for(const h of c.houses.slice(0,2)){
 const p=h.plan,obj=build(p,h.seed)
 const hw=p.w/2,hd=p.d/2
 const out=new Map()
 obj.root.updateMatrixWorld(true)
 obj.root.traverse(m=>{
  if(!m.isMesh)return
  const v=new T.Vector3(),pos=m.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
   v.fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld)
   const ox=Math.abs(v.x)-hw
   if(ox>.4&&v.y<8){
    const k=m.material.name+' y='+v.y.toFixed(1)+' over='+ox.toFixed(2)+' sign='+(v.x>0?'+':'-')+' z='+v.z.toFixed(1)
    if(!out.has(k))out.set(k,new Set())
    const s=out.get(k);for(const n of (m.userData.parts||[m.name]))s.add(n)
   }
  }
 })
 console.log('====',h.label,p.title,'w',p.w,'d',p.d)
 const rows=[...out.entries()].sort((a,b)=>a[0].localeCompare(b[0]))
 for(const [k,s] of rows){
  const a=[...s]
  console.log(k,'|',a.length>12?a.slice(0,12).join(',')+',...('+a.length+')':a.join(','))
 }
}
