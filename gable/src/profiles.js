import {BufferGeometry,ExtrudeGeometry,Float32BufferAttribute,Shape,Vector3} from 'three'
import {lap,shingle} from './finishes.js'
import {boardTint} from './surfaces.js'

// A strip of pairs, from eave to ridge or from sill to head. Texture U runs
// along the course, even when the ends taper to a hip. Drop only the last
// triangle where both edges meet at a point.
function strip(){
 const xyz=[],uv=[],index=[],colors=[]
 function row(a,b,u,v,shade,tint){
   const j=xyz.length/3
   xyz.push(...a,...b)
   uv.push(u,v,u+a.distanceTo(b),v)
   for(let i=0;i<2;i++)for(const value of tint)colors.push(shade*value)
   if(j){
     index.push(j-2,j-1,j)
     if(a.distanceToSquared(b)>1e-10)index.push(j,j-1,j+1)
   }
 }
 function geometry(){
   const g=new BufferGeometry()
   g.setAttribute('position',new Float32BufferAttribute(xyz,3))
   g.setAttribute('uv',new Float32BufferAttribute(uv,2))
   g.setAttribute('color',new Float32BufferAttribute(colors,3))
   g.setIndex(index)
   // The top and the recessed return of each lap have independent normals.
   const split=g.toNonIndexed()
   split.computeVertexNormals()
   return split
 }
 return {row,geometry}
}

function siding(m,seed){
 const p=m.geometry.attributes.position
 const l=p.getX(0),r=p.getX(1),base=p.getY(0),top=p.getY(2)
 const {row,geometry}=strip()
 const {x,z}=m.parent.position
 const offset=Math.sin(x*23+z*13+(seed&255))*3
 const course=y=>Math.floor((y+.00001)/lap)
 // Keep all the pieces around an opening on one shared course grid.
 function edge(y,depth,light,i){
   row(new Vector3(l,y,depth),new Vector3(r,y,depth),l+offset,y,light,boardTint(x,i,z+offset))
 }
 const depth=y=>.004+.018*(1-(y/lap-course(y)))
 edge(base,depth(base),1,course(base))
 for(let i=course(base)+1;i*lap<top-.00001;i++){
   edge(i*lap,.004,.9,i-1)
   edge(i*lap,.022,1,i)
 }
 const last=Math.floor((top-.00001)/lap)
 edge(top,last<course(top)?.004:depth(top),1,last)
 return geometry()
}

function roofing(m,seed){
 const p=m.geometry.attributes.position
 const corner=i=>new Vector3().fromBufferAttribute(p,i)
 const reverse=p.getY(0)>p.getY(2)
 const a=corner(reverse?3:0),b=corner(reverse?2:1)
 const c=corner(reverse?1:2),d=corner(reverse?0:p.count-1)
 const axis=b.clone().sub(a).normalize()
 const inset=d.clone().sub(a).dot(axis)
 const run=Math.sqrt(Math.max(0,d.distanceToSquared(a)-inset*inset))
 const {row,geometry}=strip()
 const offset=Math.cos(a.x*11+a.z*7+(seed&255))*2
 function edge(v,depth,shade){
   const t=v/run,l=a.clone().lerp(d,t),r=b.clone().lerp(c,t)
   l.y+=depth;r.y+=depth
   row(l,r,offset+t*inset,v,shade,boardTint(a.x,Math.floor((v-.001)/shingle),a.z+offset))
 }
 edge(0,.023,1)
 for(let i=1;i*shingle<run-.001;i++){
   edge(i*shingle,.007,.89)
   edge(i*shingle,.023,.68)
 }
 edge(run,.01,1)
 return geometry()
}

// Put a narrow bevel on heavy sections, leaving the overall dimensions
// unchanged. Use a single segment so distant edges catch a thin highlight.
const bevels=new Set(['Balcony floor','Lobby canopy','Seat','Parapet','Coping','Planter',
 'Canopy','Column guard','Canopy column','Island curb','Display unit','Dispenser','Pump cap',
 'Pump toe','Price board','Brand board','Air cabinet','Service ledge','Counter base','Shop awning',
 'Roof plant','Wheel stop','Kiosk roof','Cap','Post shoe'])
export function bevel(m){
 const {x:w,y:h,z:d}=m.scale
 const cut=Math.min(.032,w*.15,h*.18,d*.15)
 const shape=new Shape(),a=w/2-cut,b=d/2-cut
 shape.moveTo(-a,-b);shape.lineTo(a,-b);shape.lineTo(a,b);shape.lineTo(-a,b);shape.closePath()
 const body=new ExtrudeGeometry(shape,{depth:h-2*cut,bevelSize:cut,bevelThickness:cut,bevelSegments:1})
 body.translate(0,0,cut-h/2).rotateX(-Math.PI/2)
 // Blend the bevel into each adjoining face without welding UV islands
 // or averaging the normals of perpendicular faces.
 const {normal,position}=body.attributes,at=new Map()
 for(let i=0;i<position.count;i++){
   const key=new Vector3().fromBufferAttribute(position,i).toArray().map(x=>Math.round(x*1e5)).join(',')
   if(!at.has(key))at.set(key,[])
   at.get(key).push([i,new Vector3().fromBufferAttribute(normal,i)])
 }
 for(const group of at.values())for(const [i,n] of group){
   const result=n.clone()
   for(const [,v] of group)if(n.dot(v)>.64)result.addScaledVector(v,.12)
   normal.setXYZ(i,...result.normalize().toArray())
 }
 m.scale.setScalar(1)
 // The projection pass already updated matrixWorld with the old unit cube.
 m.updateMatrixWorld(true)
 m.geometry=body
}

// Make the physical relief only after the flat construction faces have
// supplied their original contours to the map exporter.
export function dressSurfaces(root,seed){
 root.traverse(m=>{
   if(!m.isMesh)return
   if(!m.userData.boundary&&bevels.has(m.name)&&m.geometry.type==='BoxGeometry')bevel(m)
   if(m.name==='Clapboard'&&m.material.name==='wall')m.geometry=siding(m,seed)
   if((m.name==='Roof profile'||m.name==='Hip end')&&m.material.name==='roof')m.geometry=roofing(m,seed)
 })
}
