import * as T from 'three'
import {bakeLamps} from './lamp-field.js'
import {skyAtlas} from './sky.js'
import {atmosphere} from './atmosphere.js'
import {bounds} from '../../map-maker/src/tools/place.js'

// Periodic noise at map scale. The same sample drives dust colour and
// moisture response on both sides of property and material boundaries.
function weatherField(){
 const size=256,data=new Uint8Array(size*size*4)
 let seed=0x7f352cf1
 function octave(n){
   const values=Float32Array.from({length:n*n},()=>{
     seed=(Math.imul(seed,1664525)+1013904223)>>>0
     return seed/4294967296
   })
   const smooth=t=>t*t*(3-2*t)
   return (x,z)=>{
     const u=x*n/size,v=z*n/size,i=Math.floor(u),j=Math.floor(v)
     const t=smooth(u-i),a=smooth(v-j)
     const lerp=y=>values[(y%n)*n+i]*(1-t)+values[(y%n)*n+(i+1)%n]*t
     return lerp(j)*(1-a)+lerp(j+1)*a
   }
 }
 const low=octave(5),medium=octave(17),fine=octave(63)
 for(let z=0;z<size;z++)for(let x=0;x<size;x++){
   const i=(x+size*z)*4
   data[i]=255*(.78*low(x,z)+.22*medium(x,z))
   data[i+1]=255*(.64*medium(x,z)+.36*fine(x,z))
   data[i+3]=255
 }
 const field=new T.DataTexture(data,size,size)
 field.wrapS=field.wrapT=T.RepeatWrapping
 field.magFilter=T.LinearFilter
 field.minFilter=T.LinearMipmapLinearFilter
 field.generateMipmaps=field.needsUpdate=true
 return field
}

export const presets=[
 {
   id:'sunny',label:'Sunny Day',elevation:50,azimuth:-48,sun:'#FFF7E6',power:3.48,radius:.95,
   zenith:'#087bcf',horizon:'#b2e2fa',cloudLight:'#fffefe',cloudShade:'#97b5d0',
   sky:'#bfe3ff',ground:'#c5b9a5',fill:2.05,floor:.24,environment:.43,reflection:1.75,
   fog:.00155,grade:[1,1,1],saturation:.99,exposure:1.04,threshold:1.02,halo:.072,occlusion:.132
 },
 {
   id:'evening',label:'Evening',elevation:15,azimuth:64,sun:'#FF9E57',power:5.05,radius:.98,
   zenith:'#505f86',horizon:'#ffc693',cloudLight:'#ffe0ac',cloudShade:'#876c7a',
   sky:'#a9b4e2',ground:'#79729a',fill:1.32,floor:.105,environment:.27,reflection:2.12,
   fog:.00395,grade:[1.064,1.012,.94],saturation:1.025,exposure:1.04,threshold:.82,halo:.162,occlusion:.159
 },
 {
   id:'night',label:'Night',elevation:39,azimuth:-112,sun:'#acc3ef',power:.48,radius:1.65,
   zenith:'#0d1830',horizon:'#263857',cloudLight:'#44516a',cloudShade:'#222e44',
   sky:'#a4bced',ground:'#908baa',fill:.65,floor:.046,environment:.062,reflection:.26,
   fog:.004,grade:[.965,.986,1.04],saturation:.93,exposure:1.08,threshold:.65,halo:.13,occlusion:.105
 }
]

// Chain after Gable's local cavity pass. Every placement, including instanced
// fence parts, is sampled in the final world frame. No plot-local UVs change.
function weatherMaterial(material,field,floor,contact,lamps){
 const surface=material.isMeshStandardMaterial&&!['glass','clearGlass','frost','Metro glass','Metro windshield'].includes(material.name)
 const previous=material.onBeforeCompile,baseKey=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>baseKey+'-world-'+surface+'-'+!!lamps
 material.onBeforeCompile=function(shader,renderer){
   previous.call(this,shader,renderer)
   if(surface){
     shader.uniforms.weatherField={value:field}
     shader.uniforms.wallContact={value:contact.map}
     shader.uniforms.contactBounds={value:contact.bounds}
     shader.uniforms.bounceFloor=floor
     if(lamps){
       shader.uniforms.lampMap=lamps.activeMap
       shader.uniforms.lampBounds={value:lamps.bounds}
       shader.uniforms.lampsOn=lamps.enabled
       shader.fragmentShader=`
         uniform sampler2D lampMap;
         uniform vec4 lampBounds;
         uniform float lampsOn;
       `+shader.fragmentShader.replace('#include <opaque_fragment>',`
         if(lampsOn>0.0){
           vec2 uvLamp=(weatherPosition.xz-lampBounds.xy)*lampBounds.zw;
           vec4 lightSample=texture2D(lampMap,uvLamp);
           float rise=weatherPosition.y/max(.1,10.0*lightSample.a);
           float attenuation=1.0-smoothstep(.18,1.06,rise);
           float upFacing=dot(normal,viewMatrix[1].xyz);
           attenuation*=clamp(.24+.76*upFacing,0.0,1.0);
           outgoingLight+=diffuseColor.rgb*16.0*lightSample.rgb*lightSample.rgb*attenuation;
         }
         #include <opaque_fragment>`)
     }
     shader.vertexShader='varying vec3 weatherPosition;\n'+shader.vertexShader.replace(
       '#include <project_vertex>',`#include <project_vertex>
         vec4 weatherPoint = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           weatherPoint = instanceMatrix * weatherPoint;
         #endif
         weatherPosition = (modelMatrix * weatherPoint).xyz;`)
     shader.fragmentShader=`
       varying vec3 weatherPosition;
       uniform sampler2D weatherField;
       uniform sampler2D wallContact;
       uniform vec4 contactBounds;
       uniform float bounceFloor;
     `+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
       vec2 pWeather = weatherPosition.xz + weatherPosition.y * vec2(0.34, -0.28);
       vec2 field = texture2D(weatherField, pWeather / 143.0).rg;
       float mottling = texture2D(weatherField, (pWeather.yx + vec2(7.3, 3.1)) / 36.0).g;
       float damp = smoothstep(0.25, 0.76, field.r);
       float splash = 1.0 - smoothstep(0.0, 0.84 + field.g * 0.9, abs(weatherPosition.y));
       float wear = (field.g - 0.5) * 0.21 + (mottling - 0.5) * 0.12;
       vec3 dust = vec3(1.07, 1.024, 0.946);
       vec3 moisture = vec3(0.82, 0.858, 0.884);
       diffuseColor.rgb *= mix(dust,moisture,damp) * (1.0 + wear - splash * damp * 0.095);
       vec2 contactUV = (weatherPosition.xz - contactBounds.xy) * contactBounds.zw;
       float groundShade = texture2D(wallContact, contactUV).r;
       float groundBand = 1.0 - smoothstep(0.0, 0.83, abs(weatherPosition.y));
       diffuseColor.rgb *= 1.0 - groundShade * groundBand * 0.48;
       roughnessFactor = clamp(roughnessFactor + 0.038 - 0.095*damp + wear*0.27, 0.23, 0.985);`)
       .replace('#include <opaque_fragment>',`
         outgoingLight = max(outgoingLight, diffuseColor.rgb * bounceFloor);
         #include <opaque_fragment>`)
   }
 }
}

// One soft contact mask per map. No geometry, decals or changes to facade UVs.
function wallContact(polygons,cap){
 const canvas=document.createElement('canvas')
 const b=polygons.length?bounds(polygons):{x:0,z:0,right:0,end:0}
 const x=b.x-3,z=b.z-3,w=b.right+3-x,d=b.end+3-z
 const scale=Math.min(10,Math.min(1536,cap)/Math.max(w,d))
 canvas.width=Math.ceil(w*scale);canvas.height=Math.ceil(d*scale)
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='black';ctx.fillRect(0,0,canvas.width,canvas.height)
 ctx.fillStyle=ctx.shadowColor='white'
 ctx.shadowBlur=scale*1.28
 for(const polygon of polygons){
   ctx.beginPath()
   for(const ring of polygon){
     for(const [i,[u,v]] of ring.entries()){
       const X=(u-x)*canvas.width/w,Y=(v-z)*canvas.height/d
       if(i===0)ctx.moveTo(X,Y)
       else ctx.lineTo(X,Y)
     }
     ctx.closePath()
   }
   ctx.fill('evenodd')
 }
 const map=new T.CanvasTexture(canvas)
 map.flipY=false
 return {map,bounds:new T.Vector4(x,z,1/w,1/d)}
}

export function outdoors(scene,renderer){
 const sun=new T.DirectionalLight(),sky=new T.HemisphereLight()
 const field=weatherField(),floor={value:0}
 const hdr=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float')
 const type=hdr?T.HalfFloatType:T.UnsignedByteType
 const getSky=skyAtlas(renderer,type),draw=atmosphere(renderer,type)
 const direction=new T.Vector3()
 let preset,skyMap,extent
 scene.add(sun,sun.target,sky)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.autoUpdate=false
 sun.castShadow=true
 const resolution=Math.min(3072,renderer.capabilities.maxTextureSize)
 sun.shadow.mapSize.set(resolution,resolution)
 // Fit the orthographic light frustum in the sun's frame. A low sun needs
 // enough depth for casters on the opposite side of the neighbourhood.
 function fit(){
   if(!extent)return
   const {center,half}=extent
   const right=new T.Vector3().crossVectors(sun.up,direction).normalize()
   const up=new T.Vector3().crossVectors(direction,right)
   const reach=v=>Math.abs(v.x)*half.x+Math.abs(v.y)*half.y+Math.abs(v.z)*half.z+4
   const x=reach(right),y=reach(up),z=reach(direction)
   sun.target.position.copy(center)
   sun.position.copy(center).addScaledVector(direction,z+2)
   Object.assign(sun.shadow.camera,{left:-x,right:x,top:y,bottom:-y,near:1,far:2*z+4})
   sun.shadow.camera.updateProjectionMatrix()
   const texel=2*Math.max(x,y)/resolution
   // Cover the PCF footprint plus the nearest texel offset. This matters on
   // walls lit at grazing angles, where the taps can hit the wall itself.
   sun.shadow.normalBias=Math.max(.009,texel*(preset.radius+.45))
   sun.shadow.bias=-.13*texel/(2*z+3)
   renderer.shadowMap.needsUpdate=true
 }
 const prepared=new WeakSet()
 return {
   sun,
   prepare(root,polygons=[]){
     root.userData.contact??=wallContact(polygons,root.userData.cap||1536)
     root.traverse(mesh=>{
       if(!mesh.isMesh)return
       for(const m of [mesh.material].flat()){
         if(prepared.has(m)||(!m.isMeshStandardMaterial&&!m.isMeshBasicMaterial))continue
         prepared.add(m)
         weatherMaterial(m,field,floor,root.userData.contact,root.userData.lampField)
       }
     })
   },
   frame(b,height){
     extent={
       center:new T.Vector3((b.x+b.right)/2,height/2,(b.z+b.end)/2),
       half:new T.Vector3((b.right-b.x)/2,height/2,(b.end-b.z)/2)
     }
     fit()
   },
   set(value){
     preset=value
     direction.setFromSphericalCoords(1,T.MathUtils.degToRad(90-preset.elevation),T.MathUtils.degToRad(preset.azimuth))
     skyMap=getSky(preset,direction)
     // Three's environment prefilter requires a renderable half-float target.
     scene.environment=hdr?skyMap.probe:null
     scene.environmentIntensity=preset.environment
     sun.color.set(preset.sun)
     sun.intensity=preset.power
     sun.shadow.radius=preset.radius
     sky.color.set(preset.sky)
     sky.groundColor.set(preset.ground)
     sky.intensity=preset.fill
     floor.value=preset.floor
     fit()
   },
   render(camera){draw(scene,camera,preset,skyMap.dome)}
 }
}

// A soft pool on each path keeps entry lighting affordable on dense maps.
function entrancePool(){
 const geometry=new T.RingGeometry(0,1,32,12)
 const p=geometry.attributes.position,colors=[]
 for(let i=0;i<p.count;i++){
   const radius=Math.hypot(p.getX(i),p.getY(i))
   colors.push(1,1,1,Math.max(0,1-radius)**2)
 }
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,4))
 const material=new T.MeshBasicMaterial({color:'#ffc468',transparent:true,opacity:.62,
   depthWrite:false,vertexColors:true,blending:T.AdditiveBlending})
 const pool=new T.Mesh(geometry,material)
 pool.rotation.x=-Math.PI/2
 pool.scale.set(3.6,3.3,1)
 return pool
}

export function worldLighting(root,scene){
 const changes=[],fixtures=[],sources=[]
 let pool
 function glow(material,color,intensity){
   const original=material.emissive.clone(),strength=material.emissiveIntensity
   changes.push(night=>{
     material.emissive.set(night?color:original)
     material.emissiveIntensity=night?intensity:strength
   })
 }
 for(const mesh of root.children){
   if(mesh.name==='Centre lines'||mesh.name==='Lane dividers')glow(mesh.material,mesh.material.color,.36)
 }
  return {
    place(post,emitters){
      for(const e of emitters){
        // The recipe already expresses emitter offsets in scene units.
        const {x,y,z}=new T.Vector3(...e.position).applyQuaternion(post.quaternion).add(post.position)
        sources.push({...e,x,y,z})
      }
    },
    bake(){
      const field=bakeLamps(sources,sources,root.userData.cap)
      if(field){
        field.eveningMap=bakeLamps(sources.filter(e=>!e.street),sources,root.userData.cap)?.map
        field.activeMap={value:field.map}
      }
      root.userData.lampField=field
      sources.length=0
    },
    addAsset(model){
      const street=model.emitters.some(e=>e.street)
      changes.push((night,preset)=>model.setLighting(street?night:preset.id!=='sunny'))
    },
    add(model,plan,seed){
     const {mats,anchors,root}=model
     for(const pane of [mats.glass,mats.clearGlass]){
       changes.push((night,preset)=>{
         pane.envMap=scene.environment
         pane.envMapIntensity=preset.reflection
       })
     }
     const tint=plan.station?'#ddf5ff':['#ffbd71','#ffda9d','#ffe8bc','#ffcc86'][seed&3]
     glow(mats.glass,tint,.96)
     glow(mats.frost,tint,.5)
     glow(mats.gold,'#ffb449',.6)
     const day=mats.light.color.clone()
     changes.push(night=>mats.light.color.set(night?tint:day))
     if(plan.site){
       const [x,z]=anchors.frontDoor
       const lamp=new T.PointLight('#fff0d0',44,10)
       lamp.position.set(x,3.51,z-.27)
       root.add(lamp)
       fixtures.push(lamp)
     }else if(plan.station){
       for(const {x,z} of plan.station.pumps){
         const lamp=new T.PointLight('#fff2de',38,8)
         lamp.position.set(x,4,z+.6)
         root.add(lamp)
         fixtures.push(lamp)
       }
     }else{
       const [x,z]=anchors.frontDoor
       pool??=entrancePool()
       const light=pool.clone()
       light.raycast=()=>{}
       light.userData.lightPool=true
       light.position.set(x,.033,z+.6)
       root.add(light)
       fixtures.push(light)
     }
   },
   set(preset){
     const field=root.userData.lampField
     if(field){
       field.activeMap.value=preset.id==='evening'?(field.eveningMap||field.map):field.map
       field.enabled.value=Number(preset.id==='night'||preset.id==='evening'&&!!field.eveningMap)
     }
     const night=preset.id==='night'
     for(const change of changes)change(night,preset)
     for(const fixture of fixtures)fixture.visible=night
   }
 }
}
