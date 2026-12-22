import {registerType} from '../registry.js'
import {sceneUnits} from '../../../shared/units.js'
import {workshop,sides,shade,steel,dark} from './mesh.js'

export const span=24,rise=7.2,railTop=.4,railOffset=.7525
// The original swatch is part of saved v1 recipes. Compensate for the
// cast-concrete albedo in the mesh without changing stored records.
const finish='#a29e98',concrete=shade(finish,1.22),coping='#deddd2',ballast='#736e6a',half=2.1
const options=[
 ['metro-ground','Ground straight',span],
 ['metro-elevated','Elevated straight',span,true],
 ['metro-supported','Supported straight (4 m)',span,true,0,false,4],
 ['metro-supported-bend','Supported bend (4 m)',span*2,true,Math.PI/4,false,4],
 ['metro-bridge','Floating bridge (4 m)',span,true,0,false,4,true],
 ['metro-ramp','Ground to elevated',span*8,true,0,true],
 ['metro-bend','Ground bend · 45°',span*2,false,Math.PI/4],
 ['metro-elevated-bend','Elevated bend · 45°',span*2,true,Math.PI/4]
]

// Arc distance drives everything, including sleeper spacing and pier normals.
// A horizontal tangent at both ends of the vertical transition avoids a kink.
export function alignment(length,high=false,bend=0,ramp=false,z0=0,elevation=rise,floating=false){
 const radius=bend?length/bend:0
 const grade=t=>ramp?elevation*t*t*(3-2*t):high?elevation:0
 function at(t,y=0,z=0){
  const a=(t-.5)*bend
  return [bend?(radius+z)*Math.sin(a):(t-.5)*length,
   grade(t)+y,z0+(bend?(radius+z)*Math.cos(a)-radius*(1+Math.cos(bend/2))/2:z)]
 }
 const steps=bend?24:ramp?48:1
 const samples=Array.from({length:steps+1},(_,i)=>i/steps)
 const piers=high&&!floating?Array.from({length:length/span},(_,i)=>(i+.5)*span/length).filter(t=>grade(t)>2.2):[]
 return {length,high,bend,ramp,at,grade,samples,piers}
}
function polygon(points){
 const ring=points.map(([x,,z])=>[sceneUnits(x),sceneUnits(z)])
 return [[...ring,ring[0]]]
}
function strip({at,samples},left,right){
 return [polygon([...samples.map(t=>at(t,0,left)),...samples.slice().reverse().map(t=>at(t,0,right))])]
}
export function railPlan(path){
 const {at,bend,ramp,high,piers,length}=path
 const footprint=strip(path,-half,half)
 const layers={footprint,plot:footprint,canopy:footprint,
  rails:sides.flatMap(s=>strip(path,s*railOffset-.066,s*railOffset+.066))}
 if(high){
  layers.supports=piers.map(t=>polygon(sides.flatMap(s=>[at(t+s/length,0,-s*1.1),at(t+s/length,0,s*1.1)])))
  // Reserve the lower approach until there is headroom over a road.
  if(ramp)layers.supports.unshift(polygon([at(0,0,-half),at(.65,0,-half),at(.65,0,half),at(0,0,half)]))
 }
 const connectors=[0,1].map(t=>{
  const [x,y,z]=at(t)
  return {point:[sceneUnits(x),sceneUnits(z)],height:sceneUnits(y),yaw:(t?0:180)+(t-.5)*bend*180/Math.PI}
 })
 const rail={connectors}
 if(!bend&&!ramp){
  const [x,y,z]=at(.5)
  rail.berth={point:[sceneUnits(x),sceneUnits(z)],height:sceneUnits(y+railTop)}
 }
 return {rail,layers}
}

export function track({box,sweep,face,rod},path){
 const {at,samples,length,bend,high,ramp,grade,piers}=path
 function run(color,profile,kind){
  sweep(color,samples.map(t=>profile.map(([y,z])=>at(t,y,z))),kind)
 }
 // Keep the sleeper tops and heads aligned with the pitch of the deck.
 run(['#877f76',ballast,'#877f76',dark],[[0,-1.82],[.165,-1.42],[.165,1.42],[0,1.82]],'ballast')
 for(let i=0;i<length/.75;i++){
  const t=(i+.5)*.75/length
  // Tapered precast ties. Omit the buried underside and wrap the raised
  // steel clips over the rail foot using three quads per side.
  const tie=i%3?'#acaa9e':'#969587'
  const section=[[-.137,.151],[-.104,.26],[.104,.26],[.137,.151]]
  sweep([shade(tie,.78),tie,shade(tie,.78),null],sides.map(s=>section.map(([u,y])=>at(t+u/length,y,-s*1.26))))
  for(const s of sides){
   const z=s*railOffset
   face('#372e29',[[1,-1],[-1,-1],[-1,1],[1,1]].map(([a,b])=>at(t+a*.103/length,.265,z+b*.212)),'metal')
   for(const dir of sides){
    const arc=[[.064,.287],[.102,.312],[.148,.312],[.182,.265]]
    for(let j=1;j<arc.length;j++){
     const corners=[[1,j-1],[-1,j-1],[-1,j],[1,j]]
     face(j===2?'#958677':'#645447',corners.map(([side,k])=>
      at(t+side*dir*.044/length,arc[k][1],z+dir*arc[k][0])),'metal')
    }
   }
  }
 }
 for(const s of sides){
  const z=s*railOffset
  run(['#58423a','#8a6552','#76564b','#9c8774',steel,'#d6dadd',steel,'#9c8774','#76564b','#8a6552','#58423a',dark],
   [[.26,z-.078],[.282,z-.078],[.297,z-.019],[.348,z-.019],[.354,z-.035],[.4,z-.035],
    [.4,z+.035],[.354,z+.035],[.348,z+.019],[.297,z+.019],[.282,z+.078],[.26,z+.078]],'metal')
 }
 if(!high)return
 // The ballast continues uninterrupted onto the concrete spine. Clip the
 // first few sections of the abutment at grade so nothing projects below Y=0.
 const deck=[[-1.08,-1.18],[-.44,-1.65],[-.28,-2.1],[.015,-2.1],[.015,2.1],[-.28,2.1],[-.44,1.65],[-1.08,1.18]]
 const rings=samples.map(t=>deck.map(([y,z])=>{
  const [x,h,d]=at(t,y,z)
  return [x,Math.max(0,h),d]
 }))
 sweep([concrete,shade(concrete,.68),concrete,coping,concrete,shade(concrete,.68),concrete,shade(concrete,.6)],rings,'cast',false)
 // At grade the underside flattens to a line. Cap only its four corners.
 face(concrete,(ramp?rings[0].slice(2,6):rings[0].slice()).reverse())
 face(concrete,rings.at(-1))
 if(ramp){
  const earth=samples.filter(t=>t<=.375&&grade(t)>1.08)
  sweep('#888681',earth.map(t=>[[0,-1.24],[grade(t)-1.03,-1.15],[grade(t)-1.03,1.15],[0,1.24]].map(([y,z])=>at(t,y-grade(t),z))))
 }
 for(const s of sides){
  const z=s*1.99
  const curb=(y,h,w,c)=>{
   const profile=[[y,-w],[y+h,-w],[y+h,w],[y,w]]
   sweep(c,samples.map(t=>profile.map(([dy,dz])=>at(t,dy*(ramp?Math.min(1,.02+t*8):1),z+dz))),'cast')
  }
  curb(.01,.65,.094,concrete)
  curb(.66,.075,.11,coping)
  curb(.47,.055,.1,'#655e55')
 }
 for(const t of piers){
  const yaw=(t-.5)*bend,h=grade(t)
  function block(c,y,w,height,d,kind='body',bevel=0){
   const [x,,z]=at(t)
   box(c,x,y,z,w,height,d,kind,[0,yaw,0],bevel)
  }
  block('#898680',.15,1.96,.3,2.12,'body',.065)
  block(concrete,.36,1.65,.16,1.81,'body',.04)
  block('#c9c6bd',(h-1.32)/2,1.24,h-1.68,1.4,'cast',.092)
  block('#83817d',.518,1.328,.159,1.493,'cast',.042)
  block('#827e79',h-2.033,1.36,.172,1.528,'cast',.04)
  const cap=[[-2.02,-.72],[-1.49,-1.63],[-1.26,-1.63],[-1.26,1.63],[-1.49,1.63],[-2.02,.72]]
  sweep(concrete,sides.map(s=>cap.map(([y,z])=>at(t+s*.78/length,y,z))),'cast')
  block('#49494a',h-1.17,1.27,.18,2.02,'metal')
  block(steel,h-1.268,1.55,.068,2.19,'metal')
  for(const s of sides){
   const a=t+s*.624/length
   const [x,,z]=at(a)
   box('#aba8a0',x,(h-1.48)/2,z,.014,h-2.62,.74,'cast',[0,yaw,0])
   for(const d of [-.386,.386]){
    const [u,,v]=at(a,0,d)
    box('#817e76',u,(h-1.48)/2,v,.018,h-2.62,.023,'body',[0,yaw,0])
   }
  }
  if(h>3.45){
   // Downpipe on the service side, with a swan neck under the bearing.
   const pipe=(y,z)=>at(t,y-h,z)
   const pts=[pipe(.37,.968),pipe(.602,.821),pipe(h-2.17,.821),pipe(h-1.41,1.758),pipe(h-.31,1.758)]
   for(let j=1;j<pts.length;j++)rod('#646d73',pts[j-1],pts[j],.067,'metal',8)
   for(const y of [.72,(h-1.63)/2,h-2.282]){
    box('#41494c',...pipe(y,.781),.24,.074,.277,'metal',[0,yaw,0])
   }
  }
 }
 for(let i=0;i<length/span;i++){
  const t=(i+.04)*span/length
  if(grade(t)<1.2)continue
  for(const s of sides){
   const yaw=(t-.5)*bend
   box('#565355',...at(t,.12,s*2.088),.052,.79,.023,'metal',[0,yaw,0])
   box('#ffba52',...at(t,.44,s*2.094),.24,.1,.012,'metal',[0,yaw,0])
  }
 }
}

for(const [id,name,length,high,bend,ramp,elevation,floating] of options){
 const path=alignment(length,high,bend,ramp,0,elevation,floating)
 const width=2*path.at(1,0,half)[0],depth=2*Math.max(path.at(.5,0,half)[2],-path.at(0,0,-half)[2])
 registerType({id,name,tab:'Metro Lines',fixed:true,finish,color:steel,
  dimensions:[width,high?path.grade(1)+.735:railTop,depth],footprint:()=>[width,depth],
  plan:()=>railPlan(path),length,build(record){
   const kit=workshop(record)
   track(kit,path)
   return kit.finish()
  }})
}
