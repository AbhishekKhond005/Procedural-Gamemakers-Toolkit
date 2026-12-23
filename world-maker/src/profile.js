import {metrics} from '../../shared/metrics.js'

// Approximate GPU storage. Count shared attributes and texture identities once.
export function storage(scene){
 const buffers=new Set(),maps=new Set()
 let bufferBytes=0,textureBytes=0,shadowBytes=0
 function attribute(a){
   const data=a?.array
   if(data&&!buffers.has(data)){buffers.add(data);bufferBytes+=data.byteLength}
 }
 function texture(t){
   if(!t?.isTexture||maps.has(t))return
   maps.add(t)
   const i=t.image
   textureBytes+=(i?.width||0)*(i?.height||0)*4*(t.generateMipmaps?4/3:1)
 }
 scene.traverse(o=>{
   if(o.shadow?.map)shadowBytes+=o.shadow.map.width*o.shadow.map.height*8
   texture(o.userData.contact?.map)
   texture(o.userData.lampField?.map)
   texture(o.userData.lampField?.eveningMap)
   if(!o.geometry)return
   attribute(o.geometry.index);attribute(o.instanceMatrix);attribute(o.instanceColor)
   Object.values(o.geometry.attributes).forEach(attribute)
   for(const m of [o.material].flat())Object.values(m).forEach(texture)
 })
 return {bufferBytes,textureBytes:Math.ceil(textureBytes),shadowBytes}
}
export function profile(renderer,scene){
 const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
 const gpu=gl.getParameter(ext?.UNMASKED_RENDERER_WEBGL??gl.RENDERER)
 let previous=0
 const frames=[],stats={gpu,pending:0,evictions:0}
 renderer.info.autoReset=false
 const elapsed=metrics('Scene',()=>{
   const sorted=frames.slice().sort((a,b)=>a-b)
   return {...stats,seed:stats.seed??stats.name?.match(/-(\d+)\.json$/)?.[1]??null,pixelRatio:renderer.getPixelRatio(),...renderer.info.memory,
    estimatedGPU:{...storage(scene),targetBytes:renderer.targetBytes},
    medianMs:sorted[Math.floor(sorted.length/2)],p95Ms:sorted[Math.ceil(sorted.length*.95)-1]}
 })
 return {stats,elapsed,frame(start){
   const now=performance.now()
   const cadence=now-previous
   previous=now
   frames.push(cadence<250?cadence:now-start)
   if(frames.length>180)frames.shift()
   const {calls,triangles}=renderer.info.render
   Object.assign(stats,{calls,triangles})
   stats.firstFrameMs??=performance.now()
 }}
}
