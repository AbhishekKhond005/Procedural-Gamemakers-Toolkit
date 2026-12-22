import * as T from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'

export const screenVertex=`
 varying vec2 coord;
 void main(){
   coord=uv;
   gl_Position=vec4(position.xy,0.,1.);
 }`

// Integrate a shallow slab of cloud over the whole sky once per time of day.
// Both the visible sky and the environment reflections use these same rays.
const skyFragment=`
 varying vec2 coord;
 uniform highp sampler3D turbulence;
 uniform vec3 lightDir,zenith,horizon,cloudLight,cloudShade;
 uniform float dusk,night;
 const float PI=3.14159265;

 float noiseAt(vec3 p){
   return textureLod(turbulence,p/64.,0.).r;
 }
 float billows(vec3 p){
   return noiseAt(p)*.55+noiseAt(p*2.12)*.24+noiseAt(p*4.26)*.13
     +noiseAt(p*8.8)*.055+noiseAt(p*18.1)*.025;
 }
 vec3 clouds(vec3 ray,vec3 sky,float mu){
   if(ray.y<.006||night>.5)return sky;
   // Distance compresses the cloud deck into soft banks near the horizon.
   vec3 stepRay=ray/(ray.y+.085);
   vec3 light=vec3(0.);
   float transmittance=1.;
   for(int i=0;i<14;i++){
     float h=(float(i)+.5)/14.;
     vec3 p=stepRay*(1.88+h*.56)+vec3(11.,2.,27.);
     p.y=h*.9;
     float threshold=.526+.14*pow(abs(h*2.-.82),2.);
     float density=smoothstep(threshold,threshold+.09,billows(p));
     if(density>.003){
       float shadow=noiseAt(p+lightDir*.36)*.7+noiseAt((p+lightDir*.36)*2.12)*.3;
       float direct=smoothstep(.38,.72,.92-shadow+.28*h);
       float bounce=.12+.45*h;
       vec3 tint=mix(cloudShade,cloudLight*1.16,clamp(bounce+.69*direct,0.,1.));
       tint+=cloudLight*pow(max(0.,mu),9.)*(1.-density)*.52;
       float alpha=1.-exp(-density*.75);
       light+=transmittance*alpha*tint;
       transmittance*=1.-alpha;
       if(transmittance<.012)break;
     }
   }
   return mix(sky,sky*transmittance+light,smoothstep(.006,.13,ray.y));
 }
 void main(){
   vec2 a=(coord-.5)*vec2(2.*PI,PI);
   vec3 ray=vec3(cos(a.x)*cos(a.y),sin(a.y),sin(a.x)*cos(a.y));
   float mu=clamp(dot(ray,lightDir),0.,1.);
   float altitude=max(ray.y,0.);
   float slope=1.-exp(-altitude*mix(4.4,5.1,dusk));
   vec3 sky=mix(horizon,zenith,slope);
   vec3 solar=mix(vec3(1.,.92,.72),vec3(1.,.45,.12),dusk);
   solar=mix(solar,vec3(.46,.62,1.),night);
   sky+=solar*(.22*pow(mu,6.)+1.35*pow(mu,140.))*(1.-night*.96);
   sky+=solar*(1.-smoothstep(.007,.011,length(ray-lightDir)))*mix(12.,1.2,night);
   sky=clouds(ray,sky,mu);
   sky=mix(sky,zenith,smoothstep(0.,.85,-ray.y)*mix(.5,.75,dusk));
   gl_FragColor=vec4(sky,1.);
 }`

export function skyAtlas(renderer,type){
 const dimension=64,voxels=new Uint8Array(dimension**3)
 let seed=38195
 for(let i=0;i<voxels.length;i++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   voxels[i]=seed>>>24
 }
 const noise=new T.Data3DTexture(voxels,dimension,dimension,dimension)
 noise.format=T.RedFormat
 noise.wrapS=noise.wrapT=noise.wrapR=T.RepeatWrapping
 noise.minFilter=noise.magFilter=T.LinearFilter
 noise.needsUpdate=true
 const cache=new Map()
 const uniforms={turbulence:{value:noise},lightDir:{value:new T.Vector3()},dusk:{value:0},night:{value:0}}
 for(const name of ['zenith','horizon','cloudLight','cloudShade'])uniforms[name]={value:new T.Color()}
 const sky=new FullScreenQuad(new T.ShaderMaterial({uniforms,vertexShader:screenVertex,
   fragmentShader:skyFragment,depthTest:false,depthWrite:false,toneMapped:false}))
 const reduce=new FullScreenQuad(new T.ShaderMaterial({
   uniforms:{panorama:{value:null}},vertexShader:screenVertex,depthTest:false,depthWrite:false,toneMapped:false,
   fragmentShader:`varying vec2 coord;
   uniform sampler2D panorama;
   void main(){
     vec3 L=texture2D(panorama,coord).rgb;
     // A darker ground hemisphere keeps reflected light on soffits subdued.
     gl_FragColor=vec4(L*mix(.16,1.,smoothstep(.46,.52,coord.y)),1.);
   }`
 }))
 return (preset,direction)=>{
   if(cache.has(preset))return cache.get(preset)
   const previous=renderer.getRenderTarget()
   const target=w=>new T.WebGLRenderTarget(w,w/2,{type,depthBuffer:false,wrapS:T.RepeatWrapping})
   const dome=target(2048),probe=target(512)
   uniforms.lightDir.value.copy(direction)
   uniforms.dusk.value=Number(preset.id==='evening')
   uniforms.night.value=Number(preset.id==='night')
   for(const name of ['zenith','horizon','cloudLight','cloudShade'])uniforms[name].value.set(preset[name])
   renderer.setRenderTarget(dome)
   sky.render(renderer)
   reduce.material.uniforms.panorama.value=dome.texture
   renderer.setRenderTarget(probe)
   reduce.render(renderer)
   renderer.setRenderTarget(previous)
   probe.texture.mapping=T.EquirectangularReflectionMapping
   const entry={dome:dome.texture,probe:probe.texture}
   cache.set(preset,entry)
   return entry
 }
}
