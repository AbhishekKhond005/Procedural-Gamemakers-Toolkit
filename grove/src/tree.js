import * as T from '../../gable/node_modules/three/build/three.module.js'
import {rng} from '../../gable/src/core.js'

import {families,familyHabit,plantGroup} from './families.js'
export {families} from './families.js'

const V=T.Vector3,up=new V(0,1,0),tau=Math.PI*2
const radial=a=>new V(Math.cos(a),0,Math.sin(a))
// Longitudinal position and half-width along one side of a folded blade.
// A low shoulder gives redbud its heart shape, boxwood widens towards the tip.
const profiles={
 Dogwood:[[.25,.78],[.49,1],[.76,.61]],
 Redbud:[[.08,.73],[.32,1],[.64,.72]],
 Cypress:[[.22,.92],[.62,.67]],
 Boxwood:[[.31,.79],[.61,1],[.86,.73]],
 Spirea:[[.37,.94],[.68,.83]],
 Juniper:[[.18,.85],[.54,.95]]
}
// Fewer edge points inside the canopy, retaining the folded midrib.
const innerProfiles={
 Dogwood:[[.27,.94],[.61,.85]],
 Redbud:[[.18,.95],[.56,.88]],
 Boxwood:[[.32,.88],[.72,.94]]
}
// Reuse staging memory across synchronous builds. Finished meshes own compact copies.
const storage=new Map()
function grow(buffer){
 const larger=new buffer.constructor(buffer.length*2)
 larger.set(buffer)
 return larger
}
function batch(name,parent){
 const data=storage.get(name)||{p:new Float32Array(32768),c:new Float32Array(32768),i:new Uint32Array(65536)}
 storage.set(name,data)
 let {p,c,i}=data,used=0,count=0,highest=0
 return {
  get highest(){return highest},
  vertex(v,color,gain=1){
   if(used+3>p.length){data.p=p=grow(p);data.c=c=grow(c)}
   p[used]=v.x;p[used+1]=v.y;p[used+2]=v.z
   highest=Math.max(highest,p[used+1])
   c[used]=color.r*gain;c[used+1]=color.g*gain;c[used+2]=color.b*gain
   used+=3
   return used/3-1
  },
  face(a,b,d,e,f,g){
   if(count+6>i.length)data.i=i=grow(i)
   i[count++]=a;i[count++]=b;i[count++]=d
   if(e!==undefined){i[count++]=e;i[count++]=f;i[count++]=g}
  },
  finish(){
   if(!count)return
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.BufferAttribute(p.slice(0,used),3))
   g.setAttribute('color',new T.BufferAttribute(c.slice(0,used),3))
   const Index=used/3>65535?Uint32Array:Uint16Array
   g.setIndex(new T.BufferAttribute(new Index(i.subarray(0,count)),1))
   g.computeVertexNormals()
   const material=new T.MeshStandardMaterial({name,vertexColors:true,side:T.DoubleSide,roughness:.88})
   const mesh=new T.Mesh(g,material)
   mesh.name=name
   mesh.castShadow=mesh.receiveShadow=true
   parent.add(mesh)
  }
 }
}
export function generate(settings){
 const {family,seed,height,spread,density,size,season}=settings
 const [,radius,fork,length,width,dark,light]=families[family]
 const habit=familyHabit(family)
 const group=plantGroup(family)
 const pine=habit==='Pine',willow=habit==='Willow',column=habit==='Poplar',birch=habit==='Birch'
 const autumn=season==='Autumn'&&!pine&&!['Cypress','Boxwood','Juniper'].includes(family)
 const shade=new T.Color(autumn?(habit==='Maple'?0x901b19:0x9b4421):dark)
 const sun=new T.Color(autumn?(habit==='Maple'?0xff6325:0xffce39):light)
 const bark=new T.Color(birch?0xddd9c7:pine?0x674236:0x72503a)
 const tree=new T.Group()
 tree.name=family+' '+seed
 const wood=batch('Bark',tree),foliage=batch('Leaves',tree)
 const r=rng(seed),f=rng(seed^0x51aa2),jitter=()=>r()-.5
 const phase=r()*tau,lean=radial(r()*tau).multiplyScalar((.03+.11*r())*(pine||column?.4:1))
 const R=radius*spread*(.89+r()*.22)
 // Parallel transport keeps the bark ridges aligned through bends.
 function limb(points,radii,n=6,flare=null){
  let axis=radial(phase)
  const ridges=Array.from({length:n},(_,k)=>.91+.11*Math.sin(k*13+phase))
  points.forEach((center,t)=>{
   const tangent=flare&&center.y<.0625?up:points[Math.min(t+1,points.length-1)].clone().sub(points[Math.max(t-1,0)]).normalize()
   const across=tangent.clone().cross(axis).normalize()
   axis=across.clone().cross(tangent)
   const base=birch&&t>0&&radii[t]<.005?new T.Color(0x625349):bark
   const hub=flare&&!t?wood.vertex(center,bark):null
   let start
   for(let k=0;k<n;k++){
    const a=k*tau/n
    let d=radii[t]*(.6+.4*ridges[k])
    if(flare){
     // Broad buttresses blend into the stem, curving as they meet the soil.
     const h=center.y/thickness
     let swell=0
     for(const root of flare){
      const angle=a-root.angle-root.turn*h/(1+h)
      swell+=root.size*Math.exp((Math.cos(angle)-1)/root.variance-h/root.rise)
     }
     d+=thickness*(.24*Math.exp(-h*2.8)+swell)
    }
    const v=center.clone().addScaledVector(axis,Math.cos(a)*d).addScaledVector(across,Math.sin(a)*d)
    const id=wood.vertex(v,base,ridges[k]*(.72+.36*center.y))
    if(!k)start=id
    if(t){
     const next=start+(k+1)%n
     wood.face(id-n,next-n,id,id,next-n,next)
    }
    if(k>=2){
     if(!t&&!flare)wood.face(start,id,id-1)
     if(t===points.length-1)wood.face(start,id-1,id)
    }
   }
   if(flare&&!t){
    for(let k=0;k<n;k++)wood.face(hub,start+(k+1)%n,start+k)
   }
  })
 }
 // A folded blade with a bright ridge and a curved, pointed end.
 const d=new V(),side=new V(),normal=new V(),color=new T.Color(),tip=new V(),mid=new V(),edge=new V()
 const outline=group?profiles[family]:habit==='Maple'?[[.34,.94],[.5,.55],[.66,1],[.63,.32]]:
   willow||pine?[[.42,1]]:[[.23,.84],[.54,1],[.77,.57]]
 function blade(base,a,pitch,L,tone,inner=false){
  d.set(Math.cos(a),0,Math.sin(a)).multiplyScalar(Math.cos(pitch)).addScaledVector(up,Math.sin(pitch))
  side.set(Math.cos(a+Math.PI/2),0,Math.sin(a+Math.PI/2)).applyAxisAngle(d,(f()-.5)*1.45)
  normal.crossVectors(side,d)
  color.copy(shade).lerp(sun,Math.min(1,Math.max(0,tone+f()*.44-.25)))
  tip.copy(base).addScaledVector(d,L).addScaledVector(up,-.15*L)
  // Curve in the leaf's own plane on compact plants, including upright sprays.
  // Mature trees keep their original folds and random sequence.
  const curve=group?L*(.08+.1*f()):.14*L
  const half=group?L*width*(.4+.17*f()):0
  const skew=group?L*(f()-.5)*.17:0
  const first=foliage.vertex(base,color,group?.45:.52)
  mid.copy(base).lerp(tip,group?.46:.44).addScaledVector(group?normal:up,curve)
  const ridge=foliage.vertex(mid,color,group?1.39:1.17)
  const end=foliage.vertex(tip,color,group?1.05:1)
  const profile=inner?innerProfiles[family]:outline
  for(const sign of [-1,1]){
   let prev=first
   for(const [u,w] of profile){
    edge.copy(base).lerp(tip,u)
    let gain
    if(group){
     edge.addScaledVector(side,sign*half*w)
      .addScaledVector(normal,curve*4*u*(1-u)-half*w*.31)
      .addScaledVector(d,sign*skew*w)
     gain=(.75+.42*u)*(sign===1?.82:.66)
    }else{
     edge.addScaledVector(side,sign*L*width*w*.5)
      .addScaledVector(up,.09*L).addScaledVector(normal,-.06*L)
     gain=sign===1?.84:.68
    }
    const id=foliage.vertex(edge,color,gain)
    if(sign===1)foliage.face(prev,id,ridge)
    else foliage.face(prev,ridge,id)
    prev=id
   }
   if(sign===1)foliage.face(prev,end,ridge)
   else foliage.face(prev,ridge,end)
  }
 }
 const L=length*size
 function cluster(center,rad,flat){
  if(!density)return
  const count=Math.ceil(17*density*(rad/length)**2)
  const offset=f()*tau
  // Stratified ellipsoid shell, with a second layer inside for depth.
  for(let k=0;k<count;k++){
   const a=offset+k*2.39996+f()*.33,y=2*(k+f())/count-1
   const dist=rad*(.56+.49*Math.sqrt(f()))
   const base=center.clone().addScaledVector(radial(a),dist*Math.sqrt(1-y*y)).addScaledVector(up,y*dist*flat)
   blade(base,a+f()-.5,y*1.15-.34+f()*.63,L*(.74+.58*f()),.41+.35*y+.18*(center.y-.6))
  }
 }
 const trunk=[],radii=[],thickness=(pine||column||birch?.014:.027)*(.87+.26*r())
 if(group){
  compactPlant({family,group,R,fork,L,width,density,size,phase,lean,r,f,limb,blade,foliage,shade,sun})
 }else matureTree()
 function matureTree(){
 const steps=16
 for(let i=0;i<=steps;i++){
  const t=i/steps
  trunk.push(new V(0,t,0).addScaledVector(lean,t).addScaledVector(radial(phase+t*7),Math.sin(t*4)*.019))
  radii.push(thickness*(1-.94*t)**.79)
 }
 // Retain the twelve original random draws so saved canopies stay identical.
 const roots=Array.from({length:12},()=>r())
 const countRoots=3+Math.floor(roots[0]*3)
 const flare=Array.from({length:countRoots},(_,i)=>({
  angle:tau*(i+.65*roots[1+i])/countRoots,
  size:(.38+.83*roots[6+i])*(birch||column?.68:1),
  variance:.042+.069*roots[11-i],
  rise:.38+.65*roots[5-i],
  turn:.65*(roots[7+i]-.5)
 }))
 const levels=[0,.025,.075,.16,.3,.52,.78]
 limb([...levels.map(t=>trunk[1].clone().multiplyScalar(t)),...trunk.slice(1)],
      [...levels.map(t=>T.MathUtils.lerp(thickness,radii[1],t)),...radii.slice(1)],40,flare)
 const count=pine?47:column?24:birch?16:willow?12:11
 const twist=2.4+jitter()*.27
 for(let i=0;i<count;i++){
  const t=(i+r()*.52)/count,a=phase+i*twist+jitter()*.56
  const idx=Math.floor(steps*(fork+t*(.94-fork)))
  const origin=trunk[idx],out=radial(a),side=radial(a+tau/4)
  const reach=R*(pine?1-.93*t:column?.79-.34*t:Math.sqrt(1-t*t)*(.92+.1*Math.sin(t*5)))*(.74+.32*r())
  const rise=(pine?.035:column?.24:willow?.31:.18)+jitter()*(pine?.06:.15)
  const end=origin.clone().addScaledVector(out,reach).setY(Math.min(1,origin.y+rise))
  const bend=origin.clone().lerp(end,.42).addScaledVector(side,reach*jitter()*.48)
  bend.y+=pine?-.024:willow?.06:jitter()*.097
  const joint=bend.clone().lerp(end,.53).addScaledVector(out,.045*reach)
  const b=radii[idx]*(pine?.34:.71)
  limb([origin,bend,joint,end],[b,b*.73,b*.47,.001],8)
  const shoots=pine?9:willow?7:column?4:6
  for(let j=0;j<shoots;j++){
  const u=(j+1)/shoots,sign=j%2?1:-1
   const start=u<.5?origin.clone().lerp(bend,u*2):bend.clone().lerp(joint,(u-.5)*2)
   const point=start.clone().lerp(end,.24+.19*r()).addScaledVector(side,sign*reach*(.12+.23*r())*(1-.62*u))
   point.y+=pine?.01+r()*.024:(.025+r()*.095)*(1-.47*t)
   if(j===shoots-1)point.copy(end)
   else limb([start,start.clone().lerp(point,.5).addScaledVector(up,.014),point],[b*.43,b*.26,.0009],5)
   if(willow){
    const drop=Math.min(point.y-1.28*L,(.19+.37*r())*(1-.38*t))
    cluster(point,.065,.7)
    const arc=point.clone().addScaledVector(out,.045).addScaledVector(up,-drop*.26)
    const tail=arc.clone().addScaledVector(up,-drop*.74)
    limb([point,arc,tail],[.002,.0013,.0004],4)
    for(let k=0;k<100*density;k++){
     const h=f(),pos=h<.26?point.clone().lerp(arc,h/.26):arc.clone().lerp(tail,(h-.26)/.74)
     blade(pos,k*2.4,-.46-f()*.87,L*(.69+f()*.55),.68-.35*h)
    }
   }else if(pine){
    for(let k=0;k<34*density;k++){
     const pos=start.clone().lerp(point,f())
     blade(pos,a+(f()-.5)*3.8,f()*1.22-.37,L*(.55+.6*f())*(1-.48*t),.18+.52*f())
    }
   }else cluster(point,(column?.064:birch?.078:.121)*(.74+.52*r())*(1-.25*t),column?1.5:.81)
  }
 }
 if(pine){
  // Fill the terminal leader all the way up from the last whorl.
  for(let k=0;k<260*density;k++){
   const t=f()*2.5,i=Math.floor(t),a=k*2.4
   const base=trunk[steps-i].clone().lerp(trunk[steps-i-1],t-i)
   blade(base,a,1.18-.36*t+f()*.22,L*(.6+.48*t),.32+.26*f())
  }
 }else cluster(trunk[steps],column?.063:.09,1)
 }
 wood.finish()
 foliage.finish()
 // Bake the final scale into both meshes. The root stays at ground level.
 const scale=height/Math.max(wood.highest,foliage.highest)
 for(const m of tree.children){
  const p=m.geometry.attributes.position
  for(let i=0;i<p.count;i++)if(p.getY(i)<0)p.setY(i,0)
  m.geometry.scale(scale,scale,scale)
  m.geometry.computeBoundingBox()
 }
 tree.userData={...settings}
 return tree
}

function compactPlant({family,group,R,fork,L,width,density,size,phase,lean,r,f,limb,blade,foliage,shade,sun}){
 if(group==='Grasses'){
  // Tapered ribbons follow the arch, with an extra bend on the long sedge blades.
  const arch=family==='Sedge',tall=family==='Switchgrass'
  const count=Math.ceil(9+(arch?36:tall?45:52)*density)
  const offsets=[new V(),radial(phase).multiplyScalar(.17*R),radial(phase+2.35).multiplyScalar(.21*R)]
  const sections=arch?[0,.34,.5,.69]:[0,1/3,2/3]
  for(let i=0;i<count;i++){
   const a=phase+i*2.39996+r()*.35,out=radial(a),side=radial(a+tau/4)
   const t=Math.sqrt(r()),reach=R*(.12+.88*t)
   const h=(.82+.24*r())*(1-t*t*(arch?.8:tall?.27:.46))*(density?1:.14)
   const base=out.clone().multiplyScalar(reach*(density?.21:.17))
   const root=offsets[i%3]
   base.add(root)
   const tip=out.clone().multiplyScalar(reach*(density?1:.29)).add(root).setY(h).addScaledVector(lean,h)
   const w=width*size*(.29+.26*f())
   const tint=shade.clone().lerp(sun,.12+.72*f())
   const roll=(f()-.5)*1.7
   const bow=density?(arch?.355:tall?.09:.14)*t:0
   let left,right
   for(const u of sections){
    const center=base.clone().lerp(tip,u).addScaledVector(up,4*bow*u*(1-u))
     .addScaledVector(out,-reach*u*(1-u)*(density?.43:0))
    const axis=side.clone().applyAxisAngle(up,roll*(u-.32))
    const radius=w*(1-.82*u*u)
    const l=foliage.vertex(center.clone().addScaledVector(axis,-radius),tint,.21+.67*u)
    const rightEdge=foliage.vertex(center.addScaledVector(axis,radius),tint,.32+1.06*u)
    if(left!==undefined)foliage.face(left,right,l,l,right,rightEdge)
    left=l
    right=rightEdge
   }
   const end=foliage.vertex(tip,tint,1.25)
   foliage.face(left,right,end)
   if(tall&&density&&i%7===0){
    // Slender alternating awns rise along the panicle.
    const straw=new T.Color(0xdab77a)
    let start=end
    for(let j=0;j<6;j++){
     const node=tip.clone().addScaledVector(up,.027*j).addScaledVector(out,.004*j)
     const next=foliage.vertex(node.clone().addScaledVector(up,.027).addScaledVector(out,.004),straw,1.06)
     const awn=node.addScaledVector(radial(a+j*2.4),.047-.005*j).addScaledVector(up,.067)
     const peak=foliage.vertex(awn,straw,1.28)
     foliage.face(start,peak,next)
     start=next
    }
   }
  }
  return
 }
 const shrub=group==='Shrubs',spire=family==='Cypress',tier=family==='Dogwood'
 const trailing=family==='Juniper',arching=family==='Spirea'
 const n=spire?16:shrub?10:8
 const shoots=spire?3:shrub?5:6
 const count=Math.ceil((shrub?7:spire?13:11)*density)
 const innerCount=innerProfiles[family]?Math.floor(count*(shrub?.72:.64)):0
 const conifer=spire||trailing
 const stem=t=>lean.clone().multiplyScalar(t).setY(t)
 const thick=shrub?.045:spire?.019:.028
 const flare=[0,2,4].map(angle=>({angle:angle+phase,size:.83,variance:.21,rise:.78,turn:.23}))
 const top=shrub?fork:.93
 limb([stem(0),stem(.034),stem(top)],[thick,thick*.88,shrub?.027:.004],8,flare)
 for(let i=0;i<n;i++){
  const t=(i+r()*.57)/n,a=phase+i*2.4+r()*.4,out=radial(a),side=radial(a+tau/4)
  const origin=stem(shrub?fork:fork+(.86-fork)*t)
  const reach=R*(.78+.28*r())*(spire?1-.66*t:Math.sqrt(1-t*t))
  const y=shrub?(arching?.38+.51*t:.17+.73*Math.sqrt(t)):Math.min(.94,origin.y+(tier?.11:spire?.17:.32))
  const end=origin.clone().addScaledVector(out,reach).setY(y+.12*(r()-.5))
  const bend=origin.clone().lerp(end,arching?.43:.53).addScaledVector(side,reach*(r()-.5)*.34)
  bend.y+=arching?.31:trailing?-.105:shrub?-.06:tier?-.045:.04
  const b=(shrub?.019:spire?.007:.016)*(1-.55*t)
  limb([origin,bend,end],[b,b*.62,.002],5)
  for(let j=0;j<shoots;j++){
   const u=(j+1)/shoots
   const base=u<.5?origin.clone().lerp(bend,2*u):bend.clone().lerp(end,2*u-1)
   const tip=base.clone().addScaledVector(side,(j%2?1:-1)*R*(.14+.22*r())*(1-.6*t))
    .addScaledVector(out,reach*.18).addScaledVector(up,(tier?.035:spire?.16:.11)*(.6+.75*r()))
   if(j===shoots-1){
    tip.copy(end)
    base.lerpVectors(bend,end,.45)
   }else limb([base,tip],[b*.49,.001],3)
   // Alternate along both flanks of each shoot, with shorter leaves near the tip.
   const direction=Math.atan2(tip.z-base.z,tip.x-base.x)
   const rotation=f()*tau
   for(let k=0;k<count;k++){
    const v=(k+.55+.45*f())/count,pos=base.clone().lerp(tip,v)
    const angle=conifer?rotation+k*2.4:direction+(k%2?1:-1)*(1.84-1.25*v)+1.3*(f()-.5)
    const pitch=spire?.78+.75*f():trailing?.04+.96*f():(f()-.4)*(tier?1.66:1.9)
    blade(pos,angle,pitch,L*(.88+.49*f())*(1-.13*v),.01+.44*v+.31*pos.y,k<innerCount)
   }
  }
 }
 // Wrap the exposed end of the leader in a loose terminal spray.
 if(!shrub){
  const count=Math.ceil((spire?18:28)*density)
  for(let i=0;i<count;i++){
   const v=(i+1)/count
   blade(stem(top-.15*(1-v)),phase+i*2.4,spire?1.06+.48*f():v-.5+f()*.48,
    L*(.8+.33*f()),.32+.39*v)
  }
 }
}
