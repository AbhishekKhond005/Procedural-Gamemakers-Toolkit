import {metres,squareMetres,sceneUnits,dimensions,unitMetadata,unitsPerMetre} from '../../shared/units.js'
import clip from 'polygon-clipping'
import {Vector3} from 'three'

// Every source primitive is convex. Project before batching, in closed-door pose.
function project(mesh){
 const a=mesh.geometry.attributes.position,v=new Vector3(),pts=[]
 for(let j=0;j<a.count;j++){
   v.fromBufferAttribute(a,j).applyMatrix4(mesh.matrixWorld)
   pts.push([Math.round(v.x*10000),Math.round(v.z*10000)])
 }
 pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1])
 function half(list){
   const chain=[]
   for(const c of list){
     while(chain.length>1){
       const a=chain.at(-2),b=chain.at(-1)
       if((b[0]-a[0])*(c[1]-a[1])>(b[1]-a[1])*(c[0]-a[0]))break
       chain.pop()
     }
     chain.push(c)
   }
   chain.pop();return chain
 }
 const ring=half(pts).concat(half(pts.reverse()))
 return ring.length<3?null:[ring]
}
export function projection(root){
 const layers={footprint:[],house:[],paths:[],driveway:[],plot:[]}
 root.traverse(m=>{
   if(!m.isMesh||m.userData.boundary||m.userData.landscape||['Boundary','Shrub','Bloom','Paver seam','Concrete joint'].includes(m.name))return
   const layer=m.userData.projection||({Lawn:'plot',Walk:'paths',Landing:'paths',Drive:'driveway',Floor:'footprint'})[m.name]
   const poly=project(m)
   if(poly)layers[layer||'house'].push(poly)
 })
 layers.house.push(...layers.footprint)
 return layers
}
export function silhouette(h,obj){
 const layers={}
 for(const [name,polys] of Object.entries(obj.projected)){
   layers[name]=polys.length?clip.union(...polys).map(poly=>poly.map(r=>r.map(pt=>pt.map(n=>n/10000)))):[]
 }
 const [width,depth]=h.plan.plot
 const {style,runs,gates}=obj.fence
 const rect=(a,b,c,d)=>[[[a,b],[c,b],[c,d],[a,d],[a,b]]]
 if(h.plan.station){
   // Remove raised islands, sign base and the pedestrian route from the paved apron.
   layers.driveway=clip.difference(layers.driveway,layers.footprint,layers.paths)
 }
 if(h.plan.motels?.finish){
   // Reserve the open court as part of the plot and keep the L-shaped footprint.
   layers.plot=[rect(-width/2,-depth/2,width/2,depth/2)]
   layers.driveway=clip.difference(layers.driveway,layers.footprint,layers.paths)
 }
 if(h.plan.apartments){
   // The ramp cuts the lawn, not the property. Stairs are inside the footprint.
   const {x,z,w,d}=h.plan
   layers.plot=[rect(-width/2,-depth/2,width/2,depth/2)]
   layers.footprint=[rect(x-w/2,z-d/2,x+w/2,z+d/2)]
 }
 if(h.plan.tenements){
   // The tenement fills its plot wall to wall. Projections and fire escapes
   // stay out of the placement outline and are trimmed on shared sides.
   const {x,z,w,d}=h.plan
   const block=rect(x-w/2,z-d/2,x+w/2,z+d/2)
   layers.plot=[rect(-width/2,-depth/2,width/2,depth/2)]
   layers.footprint=block
   layers.house=block
   layers.paths=[];layers.driveway=[]
 }
 layers.fence=!runs.length?[]:clip.union(...runs.map(([x,z,u,v,w])=>{
   const dx=x===u?w/2:0,dz=z===v?w/2:0
   return rect(x-dx,z-dz,u+dx,v+dz)
 }))
 layers.gates=gates.map(g=>rect(g.x-g.width/2,g.z-g.depth/2,g.x+g.width/2,g.z+g.depth/2))
 return {schema:'gable.silhouette/1',id:h.id,type:h.type,...unitMetadata,axes:['x','z'],front:[0,1],
   ...(h.plan.station?.flow?.lanes?{flow:h.plan.station.flow}:{}),
   fenceStyle:style,gates:gates.map(({kind,x,z,width,leaves})=>({kind,center:[x,z],width,leaves})),
   origin:'plot-center',width,depth,parking:h.plan.apartments||h.plan.motels?h.plan.parking:h.plan.garage?'garage':h.plan.parkX===null?'none':'pad',layers,anchors:obj.anchors,
   raster:{width:Math.round(width*48),height:Math.round(depth*48),topLeft:[-width/2,-depth/2]}}
}
export function drawMap(data){
 const c=document.createElement('canvas')
 c.width=data.raster.width;c.height=data.raster.height
 const ctx=c.getContext('2d')
 ctx.scale(c.width/data.width,c.height/data.depth);ctx.translate(data.width/2,data.depth/2)
 function paint(name,color,stroke){
   for(const poly of data.layers[name]){
     ctx.beginPath()
     for(const ring of poly){
       ctx.moveTo(...ring[0]);for(const point of ring.slice(1))ctx.lineTo(...point)
       ctx.closePath()
     }
     if(color){ctx.fillStyle=color;ctx.fill('evenodd')}
     if(stroke){ctx.lineWidth=.14;ctx.strokeStyle=stroke;ctx.stroke()}
   }
 }
 paint('driveway','#9ba6a7');paint('paths','#d9b993');paint('house','#74978d')
 paint('footprint','#2c554c');paint('plot',null,'#628479')
 if(data.layers.excavation){
   paint('excavation','#b28b60','#875e38');paint('bed','#886548')
   paint('stock','#bb976e','#997044')
 }
 paint('fence','#725446');paint('gates','#d38730')
 for(const [name,[x,z]] of Object.entries(data.anchors)){
   ctx.beginPath();ctx.arc(x,z,.26,0,Math.PI*2);ctx.fillStyle=name.endsWith('Edge')?'#2797e0':'#ffb12b'
   ctx.fill();ctx.lineWidth=.065;ctx.strokeStyle='white';ctx.stroke()
 }
 return c
}
