import "../src/registry.js"
import "../types/tenements.js"
import {batch,empty,state} from "../src/catalogue.js"
import {build} from "../src/model.js"
const noop=()=>{},ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})}
globalThis.document={createElement:()=>({getContext:()=>ctx,width:64,height:64,style:{}})}
const t=houseTypes.get("tenements"),db=empty(),c=state(db,t);batch(db,t,21)
const h=c.houses[0],p=h.plan,obj=build(p,h.seed),hw=p.w/2
obj.root.traverse(m=>{if(!m.isMesh)return;const pos=m.geometry.attributes.position;let hits=0
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
  if((x<-hw-.75||x>hw+.75)&&y<1&&hits<12){hits++;const parts=m.userData.parts||[m.name];const frac=i/pos.count;const idx=Math.floor(frac*parts.length)
   console.log(m.material.name,"v",i,"/",pos.count,"frac",frac.toFixed(3),"xyz",x.toFixed(2),y.toFixed(2),z.toFixed(2),"near parts:",parts.slice(Math.max(0,idx-3),idx+4).join(" | "))}}
})
