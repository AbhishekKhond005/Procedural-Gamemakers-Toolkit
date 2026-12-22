import "../src/registry.js"
import "../types/tenements.js"
import {batch,empty,state} from "../src/catalogue.js"
import {build} from "../src/model.js"
import * as T from "three"
const noop=()=>{},ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})}
globalThis.document={createElement:()=>({getContext:()=>ctx,width:64,height:64,style:{}})}
const t=houseTypes.get("tenements"),db=empty(),c=state(db,t);batch(db,t,21)
const h=c.houses[0],p=h.plan,obj=build(p,h.seed),hw=p.w/2,hd=p.d/2
const pts=new Set(),mats={}
obj.root.updateMatrixWorld(true)
obj.root.traverse(m=>{if(!m.isMesh)return;const v=new T.Vector3(),pos=m.geometry.attributes.position
 for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld)
  if(Math.abs(v.x)>hw+.75&&v.y<8){const k=v.x.toFixed(2)+","+v.y.toFixed(2)+","+v.z.toFixed(2);if(!pts.has(k)){pts.add(k);mats[k]=m.material.name+":"+(m.userData.parts||[]).filter(n=>/Downpipe|Pipe|Shoe|Splash|Bracket|Lantern|Canopy|Sign|Rail|Wire|Conduit|Mural|Belt|Cornice|Quoin|Step|Stoop|Sill|Hood|Ladder/i.test(n)).slice(0,8).join(",")}}}})
for(const k of [...pts].sort((a,b)=>parseFloat(a.split(",")[1])-parseFloat(b.split(",")[1])).slice(0,80))console.log(k,mats[k])
