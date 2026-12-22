import {unitsPerMetre} from '../../shared/units.js'
import * as T from 'three'
import {optimize} from './optimize.js'

// Viewer-only scale references. Build separately from the station so the
// vehicles and people never become obstacles in a saved silhouette.
export function trafficPreview(p,mats){
 const root=new T.Group()
 const cube=new T.BoxGeometry(),round=new T.SphereGeometry(1,10,7)
 const wheel=new T.CylinderGeometry(1,1,1,16)
 const colors={tire:0x212331,rim:0xabb4bf,window:0x263e52,body:0xf1f2f2,
   blue:0x487ea0,red:0xb24a36,amber:0xf39f23,skin:0xb47655,hair:0x342932,tail:0xeb3925}
 for(const [name,color] of Object.entries(colors)){
   const key='sample-'+name
   mats[key]=new T.MeshStandardMaterial({color,flatShading:true,side:T.DoubleSide})
   mats[key].name=key
 }
 function part(parent,geo,k,x,y,z,w=1,h=1,d=1){
   const m=new T.Mesh(geo,mats['sample-'+k])
   m.name='Scale reference'
   m.position.set(x,y,z);m.scale.set(w,h,d)
   m.castShadow=m.receiveShadow=true
   parent.add(m)
   return m
 }
 function car({x,z,angle},index){
   const g=new T.Group()
   g.position.set(x,0,z);g.rotation.y=-angle
   root.add(g)
   const finish=['blue','body','red','body','blue','amber','body','red'][index%8]
   // Octagonal belt lines taper from the sill to the glazed cabin and roof.
   function section(y,w,front,rear,bevel){
     return [[-w+bevel,y,front],[w-bevel,y,front],[w,y,front+bevel],[w,y,rear-bevel],
       [w-bevel,y,rear],[-w+bevel,y,rear],[-w,y,rear-bevel],[-w,y,front+bevel]]
   }
   function join(k,a,b,cap=false){
     const geometry=new T.BufferGeometry(),tri=[]
     for(let i=0;i<8;i++){
       const j=(i+1)%8
       tri.push(i,i+8,j,j,i+8,j+8)
       if(cap&&i>0&&i<7)tri.push(8,9+i,8+i)
     }
     geometry.setAttribute('position',new T.Float32BufferAttribute([...a,...b].flat(),3))
     geometry.setAttribute('uv',new T.Float32BufferAttribute(new Array(32).fill(0),2))
     geometry.setIndex(tri);geometry.computeVertexNormals()
     part(g,geometry,k,0,0,0)
   }
   const base=section(.2,.84,-2.26,2.25,.26)
   const bumper=section(.46,.91,-2.4,2.4,.2)
   const belt=section(.88,.88,-2.28,2.3,.22)
   const glass=section(.9,.84,-1.4,1.86,.15)
   const roof=section(1.48,.68,-.62,1.18,.16)
   join('tire',base,bumper)
   join(finish,bumper,belt)
   join(finish,belt,glass)
   join('window',glass,roof)
   join(finish,roof,section(1.54,.65,-.57,1.13,.16),true)
   for(const s of [-1,1]){
     for(const t of [-1,1]){
       part(g,wheel,'tire',s*.84,.35,t*1.4,.34,.22,.34).rotation.z=Math.PI/2
       part(g,wheel,'rim',s*.95,.35,t*1.4,.215,.018,.215).rotation.z=Math.PI/2
       part(g,wheel,'window',s*.962,.35,t*1.4,.108,.015,.108).rotation.z=Math.PI/2
       part(g,cube,'rim',s*.895,.81,.3+t*.59,.03,.036,.2)
     }
     part(g,cube,'tire',s*.765,1.19,.25,.06,.63,.09).rotation.z=s*.27
     part(g,cube,finish,s*.85,1.01,-.96,.18,.105,.2)
     part(g,cube,'body',s*.49,.68,-2.348,.42,.115,.052)
     part(g,cube,'tail',s*.49,.71,2.35,.4,.135,.065)
   }
   part(g,cube,'tire',0,.56,-2.39,.71,.18,.047)
   part(g,cube,'body',0,.57,2.39,.48,.14,.024)
 }
 function person(x,z,angle,shirt){
   const g=new T.Group()
   g.position.set(x,.03,z);g.rotation.y=angle;g.scale.setScalar(unitsPerMetre);root.add(g)
   function limb(k,a,b,r){
     const v=new T.Vector3(...b).sub(new T.Vector3(...a))
     const mid=new T.Vector3(...a).addScaledVector(v,.5)
     const m=part(g,round,k,...mid.toArray(),r,v.length()/2+.042,r)
     m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
   }
   part(g,round,'window',0,.91,0,.18,.16,.14)
   part(g,round,shirt,0,1.19,0,.218,.348,.152)
   part(g,round,'skin',0,1.58,0,.119,.159,.126)
   part(g,round,'hair',0,1.666,-.02,.125,.096,.128)
   for(const s of [-1,1]){
     limb('window',[s*.094,.9,0],[s*.11,.49,s*.05],.095)
     limb('window',[s*.11,.49,s*.05],[s*.118,.105,s*.1],.072)
     part(g,round,'tire',s*.118,.065,.055+s*.1,.083,.062,.15)
     limb(shirt,[s*.172,1.385,0],[s*.251,1.116,-s*.07],.074)
     limb('skin',[s*.251,1.116,-s*.07],[s*.246,.87,.06-s*.12],.055)
   }
 }
 p.station.flow.places.forEach(car)
 const front=p.z+p.d/2,side=p.station.side
 person(p.x+p.entry+side*.55,front+.82,Math.PI,'amber')
 person(p.station.entrances.at(-1).x,(front+p.plot[1]/2)/2,Math.PI,'blue')
 root.updateMatrixWorld()
 return optimize(root,[]).root
}
