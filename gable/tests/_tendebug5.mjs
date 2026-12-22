import "../src/registry.js"
import "../types/tenements.js"
import {batch,empty,state} from "../src/catalogue.js"
import {build} from "../src/model.js"
const noop=()=>{},ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})}
globalThis.document={createElement:()=>({getContext:()=>ctx,width:64,height:64,style:{}})}
const t=houseTypes.get("tenements"),db=empty(),c=state(db,t);batch(db,t,21)
const h=c.houses[0],p=h.plan,obj=build(p,h.seed)
obj.root.traverse(m=>{if(!m.isMesh)return;if(m.material.name==="gold"){const parts=m.userData.parts||[];console.log("gold parts",parts.length);console.log(parts.slice(-70).join(" | "))}
 if(m.material.name==="edge"){const parts=m.userData.parts||[];console.log("edge parts",parts.length);console.log(parts.slice(-90,-40).join(" | "))}})
