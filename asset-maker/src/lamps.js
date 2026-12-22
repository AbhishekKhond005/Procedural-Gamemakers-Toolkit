import {RoundedBoxGeometry} from '../../gable/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from '../../gable/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js'
import * as T from '../../gable/node_modules/three/build/three.module.js'
import {registerType} from './registry.js'
import {unitsPerMetre} from '../../shared/units.js'
// Author models in physical metres; the shared builder converts once at the root.
function lamp(record){
 const lantern=record.type.startsWith('lantern'),heritage=record.type==='lantern-heritage',twin=record.type==='street-t'
 const root=new T.Group(),emitters=[],lights=[]
 const metal=new T.MeshStandardMaterial({color:record.finish,metalness:.58,roughness:.3})
 const glow=new T.MeshStandardMaterial({color:'#fff5d7',emissive:record.color,emissiveIntensity:0,roughness:.25})
 const glass=new T.MeshPhysicalMaterial({color:'#ffe9bc',transparent:true,opacity:.29,side:T.DoubleSide,roughness:.16,metalness:.1,depthWrite:false})
 function mesh(g,m,x=0,y=0,z=0){
  const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=m===metal;o.receiveShadow=true;root.add(o);return o
 }
 const cyl=(r1,r2,h,y,n=24)=>mesh(new T.CylinderGeometry(r1,r2,h,n),metal,0,y)
 function bar(a,b,r=.025){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),o=mesh(new T.CylinderGeometry(r,r,A.distanceTo(B),12),metal)
  o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return o
 }
 function tube(points,r=.055){
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),28,r,10,false),metal)
 }
 function emitter(x,y,z,street){
  emitters.push({position:[x*unitsPerMetre,y*unitsPerMetre,z*unitsPerMetre],color:record.color,intensity:(street?600:36)*record.power,distance:(street?34:9)*unitsPerMetre,street})
 }
 const trim=new T.MeshStandardMaterial({color:heritage?'#bc8c52':lantern?'#bba271':'#a1adb4',metalness:.72,roughness:.33})
 const gasket=new T.MeshStandardMaterial({color:'#171b20',roughness:.64})
 function turned(profile,m=metal,n=24){
  return mesh(new T.LatheGeometry(profile.map(([y,r])=>new T.Vector2(r,y)),n),m)
 }
 function band(y,r,h=.016,m=trim){
  return mesh(new T.CylinderGeometry(r,r,h,24),m,0,y)
 }
 function block(w,h,d,x,y,z,m=metal,r=.006){
  return mesh(new RoundedBoxGeometry(w,h,d,1,r),m,x,y,z)
 }
 function bolt(x,y,z){
  mesh(new T.CylinderGeometry(.027,.027,.006,16),trim,x,y+.003,z)
  mesh(new T.CylinderGeometry(.018,.018,.022,6),metal,x,y+.016,z)
 }
 if(lantern){
  const h=heritage?3.1:2.55,y=h-(heritage?.91:.72)
  // Bell foot, stepped mouldings and tapered column.
  turned([[0,0],[0,.198],[.024,.198],[.034,.185],[.05,.178],[.064,.158],[.12,.126],[.21,.098],[.32,.087],[.34,.1],[.365,.1],[.38,.079],[.405,.069],[y-.22,.046],[y-.18,.067],[y-.15,.067],[y-.13,.054],[y-.1,.056],[y-.055,.101],[y,.137],[y,0]])
  for(const [level,r] of [[.042,.184],[.354,.103],[.398,.078],[y-.17,.07],[y-.059,.102]])band(level,r,.011)
  if(heritage)for(let i=0;i<12;i++){
   const a=i*Math.PI/6
   bar([.067*Math.sin(a),.41,.067*Math.cos(a)],[.046*Math.sin(a),y-.21,.046*Math.cos(a)],.005)
  }
  const n=heritage?6:4,lo=heritage?.18:.217,hi=heritage?.263:.23,H=heritage?.55:.43
  function facet(bottom,top,level,height,m=metal,open=false){
   mesh(new T.CylinderGeometry(top,bottom,height,n,1,open,Math.PI/n),m,0,y+level+height/2)
  }
  facet(.126,lo+.022,-.045,.053)
  facet(lo+.022,lo+.022,.008,.014,trim)
  facet(lo+.012,lo+.012,.022,.029)
  facet(lo-.005,hi-.005,.05,H-.05,heritage?glass:glow,true)
  for(let j=0;j<n;j++){
   const a=(2*j+1)*Math.PI/n
   const corner=(r,v)=>[r*Math.sin(a),y+v,r*Math.cos(a)]
   bar(corner(lo,.038),corner(hi,H),heritage?.012:.016)
   if(heritage)bar(corner(.293,H+.065),corner(.066,H+.231),.008)
  }
  if(heritage){
   band(y+.096,.045,.092,gasket)
   for(let i=0;i<4;i++)band(y+.071+i*.018,.049,.008)
   turned([[y+.14,0],[y+.14,.032],[y+.207,.046],[y+.257,.081],[y+.31,.09],[y+.35,.08],[y+.38,.058],[y+.397,0]],glow)
  }else{
   facet(lo+.016,hi+.016,H-.085,.017)
   facet(lo+.018,hi+.018,.102,.013,trim)
  }
  facet(hi+.008,hi+.01,H-.009,.04)
  facet(hi+.032,hi+.032,H+.031,.012,trim)
  facet(hi+.046,hi+.046,H+.043,.022)
  if(heritage){
   facet(.303,.063,H+.065,.167)
   band(h-.116,.067,.026,metal)
   band(h-.098,.05,.012)
   mesh(new T.SphereGeometry(.041,16,10),metal,0,h-.053)
   cyl(.004,.022,.025,h-.0125)
  }else{
   facet(.29,.145,H+.065,.088)
   facet(.145,.145,H+.153,.047,gasket)
   facet(.175,.175,H+.2,.014,trim)
   facet(.19,.045,H+.214,.076)
  }
  emitter(0,y+.29,0,false)
 }else{
  block(.48,.048,.48,0,.024,0,metal,.014)
  for(const x of [-.186,.186])for(const z of [-.186,.186])bolt(x,.048,z)
  const top=twin?6.84:7.54
  turned([[.048,0],[.048,.157],[.088,.157],[.109,.124],[1.34,.113],[1.382,.1],[1.4,.087],[top,.055],[top,0]])
  band(.105,.131,.014,gasket)
  band(1.34,.116,.02)
  block(.113,.424,.017,0,.748,.112,gasket)
  block(.102,.407,.018,0,.748,.119)
  for(const y of [.58,.916])block(.015,.015,.01,0,y,.129,trim)
  if(twin){
   // Separate curved arms clamp to the mast at two cross bolts.
   cyl(.079,.056,.14,6.86)
   for(const y of [6.46,6.655]){
    bar([-.194,y,0],[.194,y,0],.03)
    band(y,.071,.059)
   }
   tube([[-1.56,8.19,0],[-.78,8.036,0],[0,7.986,0],[.78,8.036,0],[1.56,8.19,0]],.038)
   for(const s of [-1,1]){
    tube([[s*.18,6.346,0],[s*.194,6.72,0],[s*.318,7.26,0],[s*.72,7.815,0],[s*1.29,8.108,0],[s*2.24,8.38,0]],.051)
    bar([s*1.93,8.293,0],[s*2.22,8.375,0],.074)
    const head=mesh(new T.SphereGeometry(1,28,14),metal,s*2.676,8.431)
    head.scale.set(.687,.146,.271);head.rotation.z=s*.103
    const bezel=mesh(new T.SphereGeometry(1,24,10),trim,s*2.737,8.36)
    bezel.scale.set(.506,.077,.234);bezel.rotation.z=s*.103
    const lens=mesh(new T.SphereGeometry(1,24,10),glow,s*2.737,8.331)
    lens.scale.set(.467,.078,.209);lens.rotation.z=s*.103
    emitter(s*2.737,8.233,0,true)
   }
  }else{
   band(7.41,.069,.26)
   tube([[0,7.48,0],[0,7.8,0],[.039,7.95,0],[.16,8.071,0],[.342,8.13,0],[2.205,8.407,0]],.049)
   bar([1.879,8.359,0],[2.218,8.409,0],.072)
   block(1.4,.133,.453,2.667,8.425,0,metal,.063)
   block(1.35,.027,.446,2.689,8.378,0,trim)
   block(1.045,.047,.401,2.829,8.351,0,gasket,.021)
   for(const z of [-.088,.088])block(.951,.028,.15,2.83,8.321,z,glow,.012)
   for(let i=0;i<11;i++)block(.024,.068,.34,2.409+i*.083,8.508,0,metal)
   for(const x of [2.347,3.308])for(const z of [-.222,.222])block(.069,.093,.019,x,8.395,z,trim)
   cyl(.043,.065,.117,8.541).position.x=2.211
   emitter(2.83,8.287,0,true)
  }
 }
 // Batch static parts by finish so rows of posts stay inexpensive to draw.
 const batches=new Map()
 for(const part of root.children){
  part.updateMatrix()
  const g=part.geometry.applyMatrix4(part.matrix)
  if(!batches.has(part.material))batches.set(part.material,[])
  batches.get(part.material).push(g.index?g.toNonIndexed():g)
 }
 root.clear()
 for(const [m,parts] of batches)mesh(mergeGeometries(parts),m)
 root.scale.setScalar(unitsPerMetre)
 root.userData.assetMaker=true
 function setLighting(on){
  glow.emissiveIntensity=on?(lantern?5:16)*record.power:0
  for(const l of lights){l.visible=on;l.intensity=l.userData.power}
 }
 return {root,emitters,glow,lights,setLighting}
}
for(const def of [
 {id:'lantern-heritage',name:'Heritage lantern',dimensions:[.8,3.1,.8],base:.42,finish:'#57402d',color:'#ffcb81'},
 {id:'lantern-garden',name:'Garden lantern',dimensions:[.65,2.55,.65],base:.42,finish:'#253c38',color:'#ffdaa2'},
 {id:'street-l',name:'L-arm street light',dimensions:[6.9,8.6,.7],base:.52,finish:'#343f49',color:'#fff0d1'},
 {id:'street-t',name:'T-arm street light',dimensions:[6.9,8.6,.7],base:.52,finish:'#26343d',color:'#fff0d1'}
])registerType({...def,tab:'Lighting',build:lamp})
