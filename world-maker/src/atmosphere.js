import * as T from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'
import {screenVertex} from './sky.js'

// Extract bright reflections before display compression. A small, downsampled
// buffer keeps the halo narrow and avoids blurring the main image or the UI.
const highlights=`
 varying vec2 coord;
 uniform sampler2D beauty;
 uniform vec2 pixel;
 uniform float threshold;
 vec3 bright(vec2 uv){
   vec3 c=texture2D(beauty,uv).rgb;
   float peak=max(max(c.r,c.g),c.b);
   return min(c,vec3(3.))*smoothstep(threshold*.72,threshold*1.31,peak);
 }
 void main(){
   vec2 d=pixel*vec2(1.,-1.);
   gl_FragColor=vec4(.25*(bright(coord+pixel)+bright(coord-pixel)+bright(coord+d)+bright(coord-d)),1.);
 }`

const output=`
 #include <common>
 varying vec2 coord;
 uniform sampler2D beauty,depths,glow,sky;
 uniform mat3 orientation;
 uniform vec2 pixel,tanHalfFov;
 uniform float logFar,occlusion,halo,saturation,fogDensity,hazeStart;
 uniform vec3 fogTint,grade;

 // World Maker writes logarithmic depth. Reconstruct camera-space distances
 // so contact darkening has the same physical reach in walk and orbit views.
 float distanceAt(vec2 uv){
   return exp2(texture2D(depths,uv).r*logFar)-1.;
 }
 float slope(vec2 delta,float center,float run){
   float rise=center-distanceAt(coord+delta);
   return rise*inversesqrt(rise*rise+run*run)*(1.-smoothstep(.32,.86,abs(rise)));
 }
 float pairOcclusion(vec2 offset,float center,float unitsPerPixel){
   vec2 d=offset*pixel;
   float run=length(offset)*unitsPerPixel;
   // Opposite samples cancel on an uninterrupted sloping plane.
   return max(0.,slope(d,center,run)+slope(-d,center,run)-.075);
 }
 float contact(float z){
   float unitsPerPixel=max(.0001,2.*z*tanHalfFov.y*pixel.y);
   float span=clamp(.32/unitsPerPixel,1.6,16.);
   float sum=pairOcclusion(vec2(1.,0.)*span,z,unitsPerPixel);
   sum+=pairOcclusion(vec2(0.,1.)*span,z,unitsPerPixel);
   sum+=pairOcclusion(vec2(.4,.4)*span,z,unitsPerPixel);
   sum+=pairOcclusion(vec2(.4,-.4)*span,z,unitsPerPixel);
   return 1.-min(sum*occlusion,.41)*(1.-smoothstep(.18,.45,unitsPerPixel));
 }
 vec3 bloom(){
   vec2 d=pixel*4.6;
   vec3 b=texture2D(glow,coord).rgb*4.;
   b+=2.*(texture2D(glow,coord+vec2(d.x,0.)).rgb+texture2D(glow,coord-vec2(d.x,0.)).rgb);
   b+=2.*(texture2D(glow,coord+vec2(0.,d.y)).rgb+texture2D(glow,coord-vec2(0.,d.y)).rgb);
   b+=texture2D(glow,coord+d).rgb+texture2D(glow,coord-d).rgb;
   d.y=-d.y;
   b+=texture2D(glow,coord+d).rgb+texture2D(glow,coord-d).rgb;
   return b*(halo/16.);
 }
 void main(){
   vec4 sampleColor=texture2D(beauty,coord);
   vec3 viewRay=vec3((coord*2.-1.)*tanHalfFov,-1.);
   vec3 color=sampleColor.rgb;
   if(sampleColor.a>0.){
     float z=distanceAt(coord);
     float distanceInHaze=max(0.,z*length(viewRay)-hazeStart);
     float f=distanceInHaze*fogDensity;
     float haze=1.-exp(-f*f);
     color*=contact(z);
     color=mix(color,fogTint*sampleColor.a,haze);
   }
   if(sampleColor.a<1.){
     vec3 ray=normalize(orientation*viewRay);
     color+=texture2D(sky,equirectUv(ray)).rgb*(1.-sampleColor.a);
   }
   color=(color+bloom())*grade;
   color=mix(vec3(dot(color,vec3(.2126,.7152,.0722))),color,saturation);
   gl_FragColor=vec4(color,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`

export function atmosphere(renderer,type){
 const size=new T.Vector2()
 // Some GPUs multisample 8-bit buffers but lack multisampled HDR targets.
 const gl=renderer.getContext()
 const counts=format=>gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)
 const color=counts(type===T.HalfFloatType?gl.RGBA16F:gl.RGBA8),depth=counts(gl.DEPTH_COMPONENT24)
 const samples=Math.max(0,...color.filter(n=>n<=4&&depth.includes(n)))
 const beauty=new T.WebGLRenderTarget(1,1,{type,samples,
   depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)})
 const glow=new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
 const uniforms={
   beauty:{value:beauty.texture},depths:{value:beauty.depthTexture},glow:{value:glow.texture},
   sky:{value:null},pixel:{value:new T.Vector2()},tanHalfFov:{value:new T.Vector2()},
   orientation:{value:new T.Matrix3()},fogTint:{value:new T.Color()},grade:{value:new T.Vector3()}
 }
 for(const key of ['logFar','occlusion','halo','saturation','threshold','fogDensity','hazeStart'])
   uniforms[key]={value:0}
 const pass=(fragmentShader,toneMapped)=>new FullScreenQuad(new T.ShaderMaterial({
   uniforms,vertexShader:screenVertex,fragmentShader,depthTest:false,depthWrite:false,toneMapped
 }))
 const extract=pass(highlights,false),display=pass(output,true)
 renderer.setClearColor(0x000000,0)
 renderer.toneMapping=T.NeutralToneMapping
 return (scene,camera,preset,dome)=>{
   const {x:w,y:h}=renderer.getDrawingBufferSize(size)
   beauty.setSize(w,h)
   glow.setSize(Math.max(1,Math.ceil(w/4)),Math.max(1,Math.ceil(h/4)))
   renderer.targetBytes=(w*h*((type===T.HalfFloatType?8:4)+4)*(1+samples)+glow.width*glow.height*(type===T.HalfFloatType?8:4))
   renderer.setRenderTarget(beauty)
   renderer.render(scene,camera)
   const altitude=Math.abs(camera.position.y)
   const u=uniforms
   u.sky.value=dome
   u.pixel.value.set(1/w,1/h)
   u.orientation.value.setFromMatrix4(camera.matrixWorld)
   u.tanHalfFov.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5])
   u.logFar.value=Math.log2(camera.far+1)
   u.grade.value.fromArray(preset.grade)
   u.fogTint.value.set(preset.horizon)
   // Looking down through a shallow haze layer keeps map views clear.
   u.hazeStart.value=preset.id==='sunny'?Math.max(125,altitude*2.2+55):
     preset.id==='evening'?Math.max(10,altitude*.67):0
   u.fogDensity.value=preset.fog/(1+altitude*.018)
   for(const key of ['occlusion','halo','saturation','threshold'])u[key].value=preset[key]
   renderer.toneMappingExposure=preset.exposure
   renderer.setRenderTarget(glow)
   extract.render(renderer)
   renderer.setRenderTarget(null)
   display.render(renderer)
 }
}
