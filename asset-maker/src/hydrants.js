import * as T from '../../gable/node_modules/three/build/three.module.js'
import {mergeGeometries} from '../../gable/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js'
import {unitsPerMetre} from '../../shared/units.js'
import {registerType,types,assetOf} from './registry.js'

// The first pair in each group follows the reference paint scheme.
const palettes={
 Stars:['2257ae fffbec','b42639 ffeab2','147a94 fff4ce','633caf ffffef'],
 Dots:['fff0bb ed5294','1b887e ffd359','fc9960 852565','ec75a3 fff3ce'],
 Split:['ffc01d cd311b','ff9532 105591','3ab6bd e84927','f5da44 167062'],
 Patina:['b12724 285894','e58c21 234e6b','197088 ffad37','da6344 28898b'],
 Mint:['38c5ab ffe8be','19a599 ffda68','58bcd4 fff4dd','6cc68f 225987']
}
export const patterns=Object.keys(palettes)
export function randomHydrant(used,type='',pattern=''){
 const pick=list=>list[Math.floor(Math.random()*list.length)]
 type ||= pick([...types.values()].filter(t=>t.patterns)).id
 pattern ||= pick(patterns)
 let seed=Math.floor(Math.random()*1000000)
 while(used.has(type+'-'+seed))seed=(seed+1)%1000000
 const [finish,color]=pick(palettes[pattern]).split(' ').map(hex=>{
  const paint=new T.Color('#'+hex)
  paint.offsetHSL((Math.random()-.5)*.035,0,(Math.random()-.5)*.055)
  return '#'+paint.getHexString()
 })
 const aged=pattern==='Patina'||pattern==='Mint'
 const wear=Math.round(100*(aged?.54+.42*Math.random():.04+.43*Math.random()))/100
 return assetOf(type,{seed,pattern,finish,color,wear})
}

// Horizontal noise periods close exactly at the back of every turned part.
const width=512,height=1024
let lastSeed,field
function corrosion(seed){
 if(seed===lastSeed)return field
 lastSeed=seed
 field=new Uint8Array(width*height*3)
 function hash(x,y){
  let n=Math.imul(x,1597334677)^Math.imul(y,3812015801)^Math.imul(seed+1,1013904223)
  n=Math.imul(n^(n>>>16),0x45d9f3b)
  return ((n^(n>>>16))>>>0)/4294967296
 }
 function noise(x,y,s){
  const a=x%s/s,b=y%s/s,i=Math.floor(x/s),j=Math.floor(y/s),k=(i+1)%(width/s)
  return (1-b)*(hash(i,j)*(1-a)+hash(k,j)*a)+b*(hash(i,j+1)*(1-a)+hash(k,j+1)*a)
 }
 for(let y=0,i=0;y<height;y++){
  for(let x=0;x<width;x++){
   const grain=hash(x,y),cloud=noise(x,y,64),streak=noise(x,y/8,8)
   const chip=.32*cloud+.31*noise(x,y,16)+.22*noise(x,y,4)+.15*grain
   field[i++]=255*grain
   field[i++]=255*chip
   field[i++]=127*(cloud+streak)
  }
 }
 return field
}
// Only the barrel uses rows 120..500. Fit whole motif repeats around its circumference.
function decoration(pattern,seed,r,h){
 const count=Math.round(2*Math.PI*r/(.055+.007*(seed%4)))
 const pitch=width/count,dy=380/(h-.35)*2*Math.PI*r/count
 const center=217+seed%35
 const split=265+seed%85
 return (x,y)=>{
  if(y<120||y>500)return false
  if(pattern==='Split'||pattern==='Mint'||pattern==='Patina')
   return y>split+Math.sin(x*4*Math.PI/width)*2
  const row=Math.round((y-center)/dy)
  if(Math.abs(row)>1)return false
  const u=((x/pitch+(pattern==='Dots'&&row!==0?.5:0))%1)-.5
  const v=(y-center)/dy-row
  if(pattern==='Dots')return u*u+v*v<.066
  // Reflect into a 36 degree sector and test the line from tip to valley.
  const angle=Math.abs(Math.atan2(u,v))
  const sector=Math.abs((angle+Math.PI/5)%(2*Math.PI/5)-Math.PI/5)
  return Math.hypot(u,v)*(Math.cos(sector)+3.078*Math.sin(sector))<.45
 }
}
function enamel({finish,color,seed,wear,pattern:motif},r,h){
 const accent=motif&&decoration(motif,seed,r,h)
 const pixels=new Uint8ClampedArray(width*height*4)
 const pattern=corrosion(seed)
 const paints=[finish,color,'#48484a'].map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)))
 const rust=[104,51,28],primer=[157,120,87]
 for(let y=0,p=0,i=0;y<height;y++){
  const base=paints[y<512?0:y<832?1:2]
  const threshold=.93-wear*(.38+Math.max(0,1-y/96)*.15)
  for(let x=0;x<width;x++){
   const paint=accent&&accent(x,y)?paints[1]:base
   const grain=pattern[i++]/255,loss=pattern[i++]/255-threshold
   const shade=.89+.18*grain+wear*.24*(pattern[i++]/127-1.25)
   const blend=Math.min(1,Math.max(0,loss*36))
   for(let c=0;c<3;c++){
    const oxide=loss>.046?rust[c]*(.55+grain):primer[c]
    pixels[p++]=(paint[c]+blend*(oxide-paint[c]))*shade
   }
   pixels[p++]=255
  }
 }
 const map=new T.DataTexture(new Uint8Array(pixels.buffer),width,height)
 map.colorSpace=T.SRGBColorSpace
 map.wrapS=T.RepeatWrapping
 map.generateMipmaps=true
 map.minFilter=T.LinearMipmapLinearFilter
 map.magFilter=T.LinearFilter
 map.needsUpdate=true
 return map
}

function hydrant(record,r,h,style){
 const parts=[],variant=record.seed%3
 const detailed=!!record.pattern
 const roll=n=>Math.floor(record.seed/n)%4
 const up=new T.Vector3(0,1,0),origin=new T.Vector3()
 // Profiles use metres. Map V by distance along the casting, including bevels.
 function turn(profile,paint=0,n=32,axis=up,offset=origin,barrel=false){
  const points=profile.map(p=>new T.Vector2(...p))
  const g=new T.LatheGeometry(points,n),{uv}=g.attributes
  let length=0
  const distances=points.map((p,i)=>i?length+=p.distanceTo(points[i-1]):0)
  const start=[5,261,421][paint],span=[246,150,86][paint]
  const scale=Math.min(span/length,256/(2*Math.PI*Math.max(r*.65,...profile.map(p=>p[0]))))
  for(let i=0;i<uv.count;i++)uv.setY(i,(start+distances[i%points.length]*scale)/512)
  if(detailed&&paint===0){
   for(let i=0;i<uv.count;i++){
    const y=points[i%points.length].y
    const row=barrel?(y<.105?10+110*y/.105:120+380*(y-.105)/(h-.35)):12+94*distances[i%points.length]/length
    uv.setY(i,row/height)
   }
  }
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,axis)).translate(...offset.toArray())
  parts.push(g)
 }
 function nut(axis,offset,y,size,sides=6){
  const g=new T.CylinderGeometry(size*.94,size,size*1.18,sides)
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setY(i,(430+uv.getY(i)*60)/512)
  g.translate(0,y+size*.55,0).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,axis)).translate(...offset.toArray())
  parts.push(g)
 }
 const flange=r+.053,neck=h-.245,foot=detailed?.066+.038*roll(3):style===1?.19:.066
 turn([[0,0],[flange-.008,0],[flange,.009],[flange,.037],[flange-.009,.045],[r+.017,.045],[r,.105],[r,neck],[0,neck]],0,32,up,origin,true)
 function collar(y,paint,count){
  turn([[r-.005,y-.045],[r+.012,y-.016],[flange-.006,y-.016],[flange,y-.01],[flange,y+.012],[flange-.006,y+.018],[r+.01,y+.018],[r-.003,y+.042]],paint)
  for(let i=0;i<count;i++){
   const a=(i+.5)*2*Math.PI/count
   nut(up,new T.Vector3(Math.sin(a)*(r+.031),0,Math.cos(a)*(r+.031)),y+.017,.014)
  }
 }
 collar(foot,style===1?1:0,detailed?6+2*roll(12):8)
 collar(neck-.015,1,8)
 const dome=detailed?roll(48)>1:style===1||variant===2
 turn([[r-.01,neck],[r+.022,neck],[r+.028,neck+.011],[r+.025,neck+.025],
  [r+.012,neck+.032],[r*.96,neck+(dome?.105:.06)],[r*.78,neck+(dome?.147:.096)],
  [r*.45,h-.083],[.056,h-.078],[.055,h-.056],[.047,h-.05],[0,h-.05]],1)
 nut(up,origin,h-.05,.05/1.14,5)
 if(detailed?roll(192)===0&&!['Dots','Stars'].includes(record.pattern):style===2||variant===1){
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8
   turn([[.001,.12],[.009,.145],[.009,.448],[.001,.476]],0,6,up,new T.Vector3(r*Math.sin(a),0,r*Math.cos(a)))
  }
 }
 function outlet(angle,size,open){
  const axis=new T.Vector3(Math.sin(angle),0,Math.cos(angle))
  const offset=new T.Vector3(0,neck-.19+variant*.012,0)
  const end=r+.079
  const spin=(profile,paint)=>turn(profile,paint,24,axis,offset)
  spin([[size*1.08,.025],[size,r+.01],[size*.88,r+.027],[size*.88,end-.029],
    [size,end-.026],[size,end-.014],[size*.89,end-.01]],0)
  if(open){
   spin([[size*.89,end-.011],[size*.89,end+.012],[size*.82,end+.019],[size*.68,end+.019],
    [size*.64,end+.012],[size*.64,r+.004],[0,r+.004]],2)
  }else{
   spin([[size*.82,end-.014],[size*1.02,end-.005],[size*1.02,end+.023],[size*.96,end+.032],
    [size*.65,end+.047],[size*.48,end+.049],[size*.46,end+.056],[0,end+.056]],1)
   nut(axis,offset,end+.055,size*.33,5)
  }
 }
 outlet(0,r*.28+.069,variant===2)
 for(const sign of [-1,1])outlet(sign*Math.PI/2,r*.18+.046,false)
 const material=new T.MeshStandardMaterial({map:enamel(record,r,h),roughness:.47+.38*record.wear,metalness:.28})
 material.addEventListener('dispose',()=>material.map.dispose())
 const mesh=new T.Mesh(mergeGeometries(parts),material)
 mesh.castShadow=mesh.receiveShadow=true
 const root=new T.Group()
 root.add(mesh)
 root.scale.setScalar(unitsPerMetre)
 return {root,emitters:[],lights:[],setLighting(){}}
}

for(const [id,name,r,h,style,finish,color,seed] of [
 ['municipal','Municipal red',.135,1.04,0,'#b51e22','#303c50',0],
 ['coastal','Coastal teal',.145,1.02,1,'#169990','#efe3bd',5],
 ['heritage','Fluted heritage',.154,1.06,2,'#444e55','#bfa05c',7],
 ['industrial','Industrial yellow',.218,1.05,0,'#edab22','#a62921',3],
 ['foundry','Foundry blue',.247,1.06,2,'#245891','#d3d3be',4]
]){
 registerType({id:'hydrant-'+id,name,tab:'Fire Hydrants',patterns,finish,color,seed,base:2*(r+.053),
  dimensions:[2*(r+.17),h,2*(r+.19)],build:record=>hydrant(record,r,h,style)})
}
