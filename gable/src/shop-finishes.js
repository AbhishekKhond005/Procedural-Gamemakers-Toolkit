import {Vector3} from 'three'
import {finish} from './finishes.js'
import {bevel} from './profiles.js'
import {localCavities} from './surfaces.js'

// The optimizer bakes stationary parts into shop space. Sample the same wall
// courses across the piers, arch segments and lintels, even on rotated lots.
function masonry(mat,kind,bounds,offset,height){
 Object.assign(mat,finish(kind))
 const lime=kind==='limewash'
 mat.customProgramCacheKey=()=>kind
 mat.onBeforeCompile=shader=>{
   localCavities(shader)
   if(lime)shader.uniforms.shopHeight={value:height}
   shader.uniforms.shopBounds={value:bounds}
   shader.uniforms.courseOffset={value:offset}
   shader.vertexShader=`
     uniform vec3 shopBounds;
     uniform float courseOffset;
     varying vec3 shopPoint;
     varying float exposed;
   `+shader.vertexShader.replace('#include <uv_vertex>',`
     #include <uv_vertex>
     shopPoint = position - vec3(0.,0.,shopBounds.z);
     exposed = step(0.,dot(normal.xz,shopPoint.xz));
     float run = abs(normal.x) > .7 ? shopPoint.z : shopPoint.x;
     vec2 course = vec2(run + courseOffset, position.y);
     vMapUv = vRoughnessMapUv = vBumpMapUv = (mapTransform * vec3(course,1.)).xy;
   `)
   shader.fragmentShader=`
     varying vec3 shopPoint;
     varying float exposed;
     uniform float shopHeight;
     uniform vec3 shopBounds;
   `+shader.fragmentShader.replace('#include <map_fragment>',`
     vec3 paint = diffuseColor.rgb;
     #include <map_fragment>
     diffuseColor.rgb = mix(paint*.84,diffuseColor.rgb,exposed);
   `).replace('#include <normal_fragment_begin>',`
     float edge = length(max(vec2(0.), shopBounds.xy - abs(shopPoint.xz)));
     float foot = 1. - smoothstep(.01,.34,shopPoint.y);
     float corner = 1. - smoothstep(0.,.22,edge);
     float shade = .29*corner + .36*foot;
     ${lime?`
       float streak = texelRoughness.a;
       float runoff = smoothstep(.55,.92,streak);
       float ledge = 1. - smoothstep(0.,.18+.27*runoff,abs(shopPoint.y-shopHeight));
       float base = 1. - smoothstep(.29,.42,shopPoint.y);
       shade += exposed*(ledge*(.24+.12*runoff) + (base+corner)*runoff*.17);
     ` : ''}
     diffuseColor.rgb *= 1. - vec3(1.,.96,.88)*min(.64,shade);
     #include <normal_fragment_begin>
   `)
 }
}

// Contact at the pavement and inner parapet, without a sun direction.
function perimeter(mat,bounds,inset){
 mat.onBeforeCompile=shader=>{
   localCavities(shader)
   shader.uniforms.shopBounds={value:bounds}
   shader.uniforms.inset={value:inset}
   shader.vertexShader='varying vec2 slabPoint;\n'+shader.vertexShader.replace(
     '#include <begin_vertex>','#include <begin_vertex>\nslabPoint = position.xz;')
   shader.fragmentShader=`
     varying vec2 slabPoint;
     uniform vec3 shopBounds;
     uniform float inset;
   `+shader.fragmentShader.replace('#include <normal_fragment_begin>',`
     vec2 q = abs(slabPoint - vec2(0.,shopBounds.z)) - shopBounds.xy;
     float dist = length(max(q,vec2(0.))) + min(max(q.x,q.y),0.);
     diffuseColor.rgb *= .52 + .48*smoothstep(0.,.27,abs(dist+inset));
     #include <normal_fragment_begin>
   `)
 }
}

// Keep the showroom visible straight on. At grazing angles the reflected
// sky takes over. World Maker supplies its own environment and weather.
function glazing(shader){
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye = normalize(vViewPosition);
   float glancing = pow(1. - abs(dot(eye,normal)), 3.);
   diffuseColor.a = mix(opacity,.82,glancing);
   #ifndef USE_ENVMAP
     vec3 ray = inverseTransformDirection(reflect(-eye,normal),viewMatrix);
     float sky = smoothstep(-.16,.14,ray.y);
     float light = dot(outgoingLight,vec3(.33));
     float band = ray.x - ray.y*.65;
     float glint = smoothstep(.15,.165,band) - smoothstep(.26,.285,band);
     glint += smoothstep(.29,.295,band) - smoothstep(.31,.32,band);
     glint += .52*(smoothstep(.60,.61,band) - smoothstep(.69,.72,band));
     outgoingLight = light * mix(vec3(.09,.21,.41),vec3(.55,1.51,2.56),sky);
     outgoingLight += light * glint * .64;
   #endif
   #include <opaque_fragment>
 `)
}

function finishes(p,seed,mats){
 if(p.shop.style==='Lune'){
   mats.canvas=mats.stucco.clone()
   mats.canvas.name='canvas'
   mats.canvas.bumpScale=.00065
   mats.canvas.onBeforeCompile=localCavities
 }
 const bounds=new Vector3(p.w/2,p.d/2,p.z)
 const offset=(seed%997)*.017
 masonry(mats.stucco,'limewash',bounds,offset,p.blocks[0].h)
 masonry(mats.stone,'travertine',bounds,offset)
 mats.stone.color.set('#b39e88')
 mats.stone.roughness=.78
 Object.assign(mats.trim,finish('metal'),{bumpScale:.0002})
 Object.assign(mats.roof,finish('metal'),{metalness:.33})
 perimeter(mats.drive,bounds,0)
 perimeter(mats.membrane,bounds,.17)
 mats.drive.bumpScale=.0008
 Object.assign(mats.gold,finish('metal'),{metalness:.47,roughness:.56,bumpScale:.0002})
 mats.gold.onBeforeCompile=shader=>{
   localCavities(shader)
   // Keep the night preview's warm accent without making every rail glow.
   shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
     '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= .24;')
 }
 mats.gold.color.set('#ffcb7d')
 mats.accent.roughness=.76
 mats.accent.metalness=.21
 mats.accent.bumpScale=.00025
 mats.clearGlass.opacity=.42
 mats.clearGlass.color.set('#739dc0')
 mats.clearGlass.onBeforeCompile=glazing
}

const polished=new Set(['Sill','Mullion','Reveal','Fluting','Portal','Door motor','Edge rail',
 'Arch bead','Cornice','Threshold','Shoe','Inlay'])

export function finishShop(p,seed,{box,mats,root}){
 finishes(p,seed,mats)
 const {w,d,z,entry,shop:{style}}=p,front=z+d/2,back=z-d/2,h=p.blocks[0].h
 const [door,rear,...windows]=p.holes
 const trim=(name,k,x,y,dz,width,height,depth)=>box(name,k,x,y,front+dz,width,height,depth)
 // A drip edge with a recessed dark joint under the cornice.
 const lip=(x,width)=>{
   trim('Cornice bed','accent',x,h+.022,.016,width,.042,.053)
   trim('Drip moulding','trim',x,h+.054,.043,width,.045,.092)
   trim('Gilt edge','gold',x,h+.042,.093,width,.014,.013)
 }
 if(style==='Iris'){
   const edge=(door.w+.39)/2
   for(const s of [-1,1]){
     const end=entry+s*edge
     lip((end+s*w/2)/2,w/2-s*end)
     const x=end-s*.076
     trim('Portal inlay','gold',x,1.19,.425,.018,2.2,.018)
     trim('Portal foot','gold',x,.107,.196,.164,.048,.47)
   }
 }else if(style!=='Muse')lip(0,w)
 for(const s of [-1,1]){
   box('Return moulding','trim',s*w/2,h+.054,z,.066,.045,d)
   box('Return joint','accent',s*w/2,h+.022,z,.035,.042,d)
   box('Plinth cap','trim',s*w/2,.295,z,.067,.036,d)
   const x=-rear.u+s*.54
   box('Hood bracket','iron',x,2.165,back-.152,.036,.413,.035).rotation.x=-.81
 }
 box('Rear moulding','trim',0,h+.054,back,w,.045,.054)
 // Stepped glazing beads, sill noses and a pair of shoes at the entrance.
 for(const o of windows){
   const head=style==='Ora'?1.93:o.y+o.h
   trim('Sill shadow','accent',o.u,o.y-.043,.04,o.w,.05,.061)
   trim('Sill nose','gold',o.u,o.y-.021,.081,o.w+.05,.028,.025)
   for(const s of [-1,1]){
     const x=o.u+s*o.w/2
     trim('Window bead','gold',x,(head+o.y)/2,.026,.017,head-o.y,.016)
   }
 }
 for(const s of [-1,1]){
   const x=entry+s*door.w/2
   trim('Entrance bead','gold',x,1.16,.027,.016,2.32,.015)
   trim('Jamb shoe','gold',x,.086,-.042,.077,.13,.15)
   if(style==='Ora'){
     trim('Canopy stay','gold',entry+s*.92,2.385,.19,.031,.437,.031).rotation.x=1.04
   }
 }
 if(style==='Lune'){
   trim('Valance piping','gold',0,2.417,.773,w-.4,.013,.016)
   trim('Awning rail','accent',0,2.50,.696,w-.44,.04,.04)
   for(const s of [-1,1])
     trim('Awning stay','accent',s*(w/2-.31),2.31,.34,.033,.79,.036).rotation.x=1.05
 }
 // Short mounting pins hold the lettering off the stone. Iris is mounted
 // directly to its projecting board.
 if(style!=='Iris'){
   const strokes=root.children.filter(m=>m.name==='Inlay')
   for(const [i,part] of strokes.entries()){
     if(part.scale.x<.075&&i%4)continue
     const {x,y,z}=part.position
     const depth=z-front-.016
     trim('Letter pin','accent',x,y,depth/2,.012,.012,depth)
   }
 }
 root.traverse(m=>{
   if(!m.isMesh)return
   // End the skirting just short of the coplanar front and rear walls.
   if(m.name==='Skirting'){
     m.scale.z-=.008
     m.scale.x-=.006
   }
   if(m.name==='Canvas'||m.name==='Hem'){
     // Keep the painted stripes free of masonry courses.
     if(m.material===mats.stucco)m.material=mats.canvas
   }
   if(polished.has(m.name)&&m.geometry.type==='BoxGeometry')bevel(m)
 })
 root.updateMatrixWorld(true)
}
