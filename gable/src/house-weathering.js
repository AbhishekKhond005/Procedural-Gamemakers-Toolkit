import * as T from 'three'
import {field} from './finishes.js'
import {rng} from './core.js'

// Four distances in scene units, measured before material batching removes
// the individual parts. Never use triangle edges or arbitrary UV tile seams.
export function partEdges(m){
 const {position:p,normal,uv}=m.geometry.attributes
 const out=new T.BufferAttribute(new Float32Array(4*p.count),4)
 const span=m.userData.wallSpan
 if(span){
   const {half,start=-half,end=half,height,left,right,sill,side}=span
   // Storefronts and motel walls use unit boxes in the elevation frame.
   const box=m.geometry.type==='BoxGeometry'
   for(let i=0;i<p.count;i++){
     const x=!box?p.getX(i):side?m.position.z+p.getZ(i)*m.scale.z:m.position.x+p.getX(i)*m.scale.x
     const y=box?m.position.y+p.getY(i)*m.scale.y:p.getY(i)
     // Negative fourth component marks a strip under a real window.
     if(sill)out.setXYZW(i,x-left,right-x,y,-(1+sill-y))
     else out.setXYZW(i,x-start,end-x,y,height-y)
   }
 }else if(m.geometry.type==='BoxGeometry'){
   for(let i=0;i<p.count;i++){
     const w=normal.getX(i)?m.scale.z:m.scale.x,h=normal.getY(i)?m.scale.z:m.scale.y
     const x=uv.getX(i)*w,y=uv.getY(i)*h
     out.setXYZW(i,x,w-x,y,h-y)
   }
 }else if(m.name==='Roof end'&&p.count===3){
   // Two triangles meet at the ridge. Only the sloping rake and skirt
   // are exposed, never the vertical join under the peak.
   const run=Math.hypot(p.getX(1)-p.getX(0),p.getZ(1)-p.getZ(0))
   const rise=p.getY(2)-p.getY(0)
   const ridge=p.getX(0)===p.getX(2)&&p.getZ(0)===p.getZ(2)?0:1
   for(let i=0;i<3;i++)out.setXYZW(i,2,2,p.getY(i)-p.getY(0),i===ridge?rise*run/Math.hypot(run,rise):0)
 }else{
   // Measure tapered roofs along the slope. Other faces, including glass
   // and the bevels of the canopy, may have normalized or rotated UVs.
   const profile=m.material.name==='roof'&&p.count>4&&uv
   const box=new T.Box3().setFromBufferAttribute(p)
   const dims=box.getSize(new T.Vector3()).toArray()
   const [a,b]=[0,1,2].sort((i,j)=>dims[j]-dims[i])
   let u0=Infinity,u1=-Infinity,v1=0,top=Infinity
   if(profile)for(let i=0;i<p.count;i++){
     u0=Math.min(u0,uv.getX(i));u1=Math.max(u1,uv.getX(i))
     if(uv.getY(i)>v1){v1=uv.getY(i);top=uv.getX(i)}
     else if(uv.getY(i)===v1)top=Math.min(top,uv.getX(i))
   }
   for(let i=0;i<p.count;i++){
     if(profile){
       const inset=(top-u0)*uv.getY(i)/Math.max(.001,v1)
       out.setXYZW(i,uv.getX(i)-u0-inset,u1-uv.getX(i)-inset,uv.getY(i),v1-uv.getY(i))
     }
     else{
       const x=p.getComponent(i,a)-box.min.getComponent(a)
       const y=p.getComponent(i,b)-box.min.getComponent(b)
       out.setXYZW(i,x,dims[a]-x,y,dims[b]-y)
     }
   }
   // Only the sides of a walk are edges. Adjacent bends meet end to end.
   if(m.name==='Walk')for(let i=0;i<4;i++){
     const width=p.getX(1)-p.getX(0),left=i===0||i===3
     out.setXYZW(i,left?0:width,left?width:0,2,2)
   }
 }
 return out
}

// A single shared, seamless mask. The channels carry eroded patches,
// narrow runoff, fine pitting and slow variation in exposure.
let stains
function atlas(){
 if(stains)return stains
 const n=512,r=rng(0x812d2c7)
 const bytes=new Uint8ClampedArray(n*n*4)
 function layer(channel,...octaves){
   const sum=new Float32Array(n*n)
   for(const [x,y,weight] of octaves){
     const noise=field(n,x,y,r)
     for(let j=0;j<sum.length;j++)sum[j]+=noise[j]*weight
   }
   for(let j=0;j<sum.length;j++)bytes[j*4+channel]=128+sum[j]*255
 }
 layer(0,[9,9,.50],[19,19,.41],[42,42,.34],[95,95,.27],[196,196,.21],[512,512,.16])
 layer(1,[53,4,.53],[150,9,.48],[311,21,.28],[512,92,.2])
 layer(2,[60,52,.45],[130,159,.43],[256,283,.37],[512,512,.39])
 layer(3,[3,4,.69],[7,8,.49],[13,15,.35],[29,34,.18])
 stains=new T.DataTexture(new Uint8Array(bytes.buffer),n,n)
 stains.wrapS=stains.wrapT=T.RepeatWrapping
 stains.magFilter=T.LinearFilter
 stains.minFilter=T.LinearMipmapLinearFilter
 stains.generateMipmaps=true
 stains.needsUpdate=true
 return stains
}

// Width of grime at edges, patch span, strength, exposed color, roughness gain.
const paint=[.043,1.3,.84,0x997756,.21]
const timber=[.073,1.9,1,0x998e77,.19]
const metal=[.03,.8,.84,0xa75b31,.39]
const paving=[.24,3.4,1,0x817454,.14]
const sheltered=[.09,1.8,.24,0xb09e84,.1]
const glazing=[.095,1.25,.39,0x9ba7a0,.39]
const fabric=[.077,1.5,.78,0xc8b798,.09]
const stucco=[.18,2.55,.86,0xa69779,.15]
const enamel=[.032,1.05,.68,0x966b51,.32]
const response={
 stucco,canvas:fabric,
 wall:[.25,2.6,1,0x93775b,.16],trim:paint,shutter:paint,accent:paint,edge:paint,
 wood:timber,cedar:timber,inside:sheltered,floor:sheltered,plaster:sheltered,light:sheltered,
 iron:metal,zinc:[.043,.94,.8,0x92735a,.32],panel:[.051,1.68,.71,0x915f44,.29],
 gold:[.025,.47,.58,0x597662,.26],glass:glazing,clearGlass:glazing,frost:glazing,
 roof:[.37,3.6,.96,0x666346,.18],membrane:[.45,3.8,.97,0x7a7762,.13],
 brick:[.155,1.57,.99,0xbfac97,.13],stone:[.14,1.9,1,0x767449,.14],
 plot:[.59,4.1,.95,0x7a764c,.08],soil:[.09,.78,.76,0x65633b,.1],
 drive:paving,path:paving,joint:paving,line:paint,'fabric-accent':fabric,'fabric-trim':fabric
}

const vertex=`
  varying vec4 vPart;
  varying vec3 vHome;
  varying vec3 vPlane;
  #if !defined(USE_INSTANCING) || defined(HOUSE_FLUSH)
    attribute vec4 wearEdges;
  #endif
  #ifndef USE_INSTANCING
    attribute vec3 wearPoint;
  #endif
`
const place=`
  // Coordinates in the baked house or moving leaf, never world space.
  vHome=position;
  vPlane=normal;
  #ifdef USE_INSTANCING
    vec3 dims=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    vec2 size=vec2(abs(normal.x)>.5?dims.z:dims.x,abs(normal.y)>.5?dims.z:dims.y);
    vPart=vec4(uv.x,1.-uv.x,uv.y,1.-uv.y)*size.xxyy;
    #ifdef HOUSE_FLUSH
      // Flush doors are the only moving instances. Use their hinge frame.
      vPart=wearEdges;
      vHome+=instanceMatrix[3].xyz;
    #else
      vHome=(instanceMatrix*vec4(position,1.)).xyz;
      vPlane=normalize(mat3(instanceMatrix)*normal);
    #endif
  #else
    vPart=wearEdges;
    vHome=wearPoint;
  #endif
`
const fragment=`
  varying vec4 vPart;
  varying vec3 vHome;
  varying vec3 vPlane;
  uniform sampler2D houseStains;
  uniform vec4 wearSpec;
  uniform vec3 wearShape;
  uniform vec3 wornColor;
  uniform vec2 wearShift;
  uniform float ageAmount;
  #ifdef HOUSE_GROUND
    uniform vec4 houseBases[8];
    uniform vec2 fenceExtent;
  #endif
`
const apply=`
  float grimeRoughness;
  {
  vec3 plane=abs(normalize(vPlane));
  bool up=plane.y>.68;
  vec2 faceUV=up?vHome.xz:vec2(plane.z>plane.x?vHome.x:vHome.z,vHome.y);
  // Offset parallel elevations independently, keeping adjacent boards in register.
  float depth=up?vHome.y:(plane.z>plane.x?vHome.z:vHome.x);
  vec2 phase=wearShift+depth*(up?vec2(.017,.024):vec2(.12,.217));
  vec4 cloud=texture2D(houseStains,faceUV/6.3+phase);
  vec2 coord=faceUV*wearShape.xy/wearSpec.y;
  vec4 marks=texture2D(houseStains,coord+phase.yx+.085*cloud.ra);
  vec4 chips=texture2D(houseStains,coord/.39+phase);
  float age=ageAmount*wearSpec.z*.88;
  float roughPatch=marks.r*.61+chips.r*.28+chips.b*.11;
  float variation=cloud.a*.64+cloud.r*.36;
  float wet=smoothstep(.25,.69,variation);
  float streak=smoothstep(.51,.81,marks.g+.21*(chips.g-.5));
  vec4 sides=max(vPart,vec4(0.));
  float across=min(sides.x,sides.y);
  float down=min(sides.z,sides.w);
  float runoff=0.;
  if(vPart.w<-.5){
    // Fan-shaped drips beginning just inside each sill end. Fade out
    // before the cut to avoid outlining a rectangular construction patch.
    float drop=-1.-vPart.w;
    float width=.085+drop*.18;
    runoff=smoothstep(0.,.04,across)*(1.-smoothstep(.025,width,abs(across-.075)));
    runoff*=1.-smoothstep(.04,.38+marks.a*.82,drop);
    runoff*=.48+1.65*streak+roughPatch*.5;
    sides=vec4(1.,1.,sides.z,1.);
    across=1.;down=sides.z;
  }
  float shortSide=min(sides.x+sides.y,sides.z+sides.w);
  float spread=min(wearSpec.x,shortSide*.32);
  float width=max(.003,spread*(.24+1.5*roughPatch)*(.58+.86*age));
  float rim=1.-smoothstep(.0,width,min(across,down));
  float ends=1.-smoothstep(.0,width*2.6,max(across,down));
  float splash=up?0.:1.-smoothstep(.01,.12+variation*.66+marks.r*.19,max(0.,vHome.y));
  float contact=0.;
  #ifdef HOUSE_GROUND
    float dBase=9.;
    for(int j=0;j<8;j++){
      vec4 rect=houseBases[j];
      dBase=min(dBase,length(max(abs(vHome.xz-rect.xy)-rect.zw,vec2(0.))));
    }
    vec2 fence=abs(abs(vHome.xz)-fenceExtent);
    contact=1.-smoothstep(.0,.18+roughPatch*.69,min(dBase,min(fence.x,fence.y)*1.8));
    splash=0.;
    #ifdef HOUSE_DRIVE
      float track=abs(across-.72);
      float rubber=(1.-smoothstep(.06,.24,track))*smoothstep(.28,.72,variation);
      float spill=1.-smoothstep(.07,.51,length(vec2(sides.x-1.36,sides.w-1.47))+.26*(marks.r-.5));
      contact+=.53*rubber+spill*smoothstep(.32,.69,roughPatch);
    #endif
  #endif
  float leaks=up?0.:streak*wet;
  float exposure=clamp(.84*rim+.48*ends+.86*splash+.91*contact+runoff+.57*leaks,0.,1.5);
  float dirt=exposure*(.32+.79*roughPatch+.32*streak)*(.56+.63*wet);
  float broken=roughPatch+.41*(variation-.5)+.11*exposure;
  float patina=smoothstep(.64,.85,broken+.095*age);
  float specks=smoothstep(.69,.83,chips.b*.5+chips.r*.5+.14*rim+.09*age);
  float flake=smoothstep(.67,.8,marks.r*.48+chips.r*.32+chips.b*.20+.214*rim+.085*age);
  // Broken edges expose the substrate. Washes and streaks darken it again.
  float reveal=(.34*patina+.67*flake+.18*specks)*age*wearShape.z*(.29+.83*wet);
  float shade=clamp(age*(.73*dirt+.31*patina+.14*specks),0.,.76);
  vec3 pigment=diffuseColor.rgb;
  pigment*=1.+age*(.37*(variation-.5)+.19*(marks.r-.5));
  pigment=mix(pigment,wornColor,clamp(reveal,0.,.76));
  diffuseColor.rgb=pigment*(vec3(1.)-shade*vec3(.98,.98,1.07));
  grimeRoughness=wearSpec.w*min(1.,shade+reveal);
  }
`

export function houseWeathering(mats,plan,seed){
 const amount={value:(plan.weathering??55)/100}
 const random=rng(seed^0xaa521769)
 const shift=new T.Vector2(random()*17,random()*17)
 const blocks=plan.blocks.filter(b=>!b.base)
 const bases=Array.from({length:8},(_,i)=>{
   const b=blocks[i]
   return b?new T.Vector4(b.x,b.z-(plan.setback||0),b.w/2,b.d/2):new T.Vector4(0,0,-10,-10)
 })
 // Use the actual facade finish. Keep the showroom glazing and polished
 // metal readable, and reserve tyre tracks for vehicle access.
 const finishes={...response}
 if(plan.shop||plan.medical||plan.apartments||plan.motels){
   finishes.accent=enamel
   finishes.trim=plan.shop?enamel:stucco
   finishes.shutter=enamel
 }
 if(plan.shop)finishes.roof=enamel
 if(plan.motels){
   const surface={plaster:stucco,cement:response.stone,brick:response.brick,stone:response.stone,
     timber,wall:response.wall}
   const style=plan.motels.finish
   finishes.wall=surface[style?.wall]??stucco
   finishes.brick=surface[style?.base]??response.brick
   finishes.shutter=surface[style?.office]??enamel
 }
 for(const [key,material] of Object.entries(mats)){
   const spec=finishes[key]
   if(!spec)continue
   const [width,span,intensity,tint,rough]=spec
   // Elongate washes on glass and iron, follow the grain on boards,
   // and let ground stains spread out across the paving.
   const shape=spec===glazing?[1.85,.54,.31]:
     spec===enamel||['iron','zinc','panel'].includes(key)?[1.52,.74,1.15]:
     spec===timber||spec===response.wall?[.88,1.34,.83]:
     spec===paving||key==='plot'?[.81,.93,.78]:
     key==='roof'?[1.13,.8,.74]:[1,1,1]
   const previous=material.onBeforeCompile,base=material.customProgramCacheKey()
   const flush=plan.motels?key==='accent':key==='wood'
   const flags=key==='drive'&&!plan.shop&&!plan.medical?'#define HOUSE_GROUND\n#define HOUSE_DRIVE\n':
     key==='drive'||key==='plot'||key==='path'?'#define HOUSE_GROUND\n':flush?'#define HOUSE_FLUSH\n':''
   material.customProgramCacheKey=()=>base+'-suburban-wear-'+flags
   material.onBeforeCompile=function(shader,renderer){
     previous.call(this,shader,renderer)
     Object.assign(shader.uniforms,{
       ageAmount:amount,wearShift:{value:shift},houseStains:{value:atlas()},
       wearShape:{value:new T.Vector3(...shape)},
       wearSpec:{value:new T.Vector4(width,span,intensity,rough)},wornColor:{value:new T.Color(tint)},
       houseBases:{value:bases},
       fenceExtent:{value:plan.shop||plan.medical||plan.motels||plan.fenceStyle==='none'?new T.Vector2(1000,1000):new T.Vector2(...plan.plot).multiplyScalar(.5).addScalar(-.24)}
     })
     shader.vertexShader=flags+vertex+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+place)
     shader.fragmentShader=flags+fragment+shader.fragmentShader
       .replace('#include <color_fragment>','#include <color_fragment>\n'+apply)
       .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=min(1.,roughnessFactor+grimeRoughness);')
   }
 }
 return amount
}
