import '../src/registry.js'
import '../types/tenements.js'
import {batch,empty,state} from '../src/catalogue.js'
import {build} from '../src/model.js'
import {silhouette} from '../src/map.js'
const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,
 fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop}),fillText:noop,arc:noop,rect:noop,save:noop,restore:noop,translate:noop,rotate:noop,scale:noop,drawImage:noop,strokeRect:noop,clearRect:noop,bezierCurveTo:noop,quadraticCurveTo:noop,roundRect:noop}
globalThis.document={createElement:()=>({getContext:()=>ctx,width:64,height:64,style:{}}) }
const t=houseTypes.get('tenements'),db=empty(),c=state(db,t)
batch(db,t,7)
for(const h of c.houses){
 const p=h.plan
 try{
  const t0=Date.now()
  const obj=build(p,h.seed)
  let meshes=0,tris=0
  obj.root.traverse(m=>{if(m.isMesh){meshes++;const g=m.geometry;const n=g.index?g.index.count:g.attributes.position.count;tris+=n/3*(m.isInstancedMesh?m.count:1)}})
  const map=silhouette(h,obj)
  console.log(h.label,p.title,'meshes',meshes,'tris',Math.round(tris),'ms',Date.now()-t0,'map',JSON.stringify({layers:Object.fromEntries(Object.entries(map.layers).map(([k,v])=>[k,v.length])),gates:map.gates.length,parking:map.parking}))
 }catch(e){console.log('ERR',h.label,p.title,e.stack)}
}
