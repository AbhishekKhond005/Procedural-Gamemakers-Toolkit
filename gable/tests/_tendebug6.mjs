import '../src/registry.js'
import '../types/tenements.js'
import {batch,empty,state} from '../src/catalogue.js'
import {tenementBuilding} from '../src/tenements.js'
import * as T from 'three'
const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:new Uint8ClampedArray(4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})}
globalThis.document={createElement:()=>({getContext:()=>ctx,width:64,height:64,style:{}})}
const t=houseTypes.get('tenements'),db=empty(),c=state(db,t)
batch(db,t,21)
const h=c.houses[0],p=h.plan
const root=new T.Group(),cube=new T.BoxGeometry(),mats={}
const mat=k=>(mats[k]??=new T.MeshStandardMaterial({name:k,side:T.DoubleSide}))
function mesh(name,geo,key,parent=root){const o=new T.Mesh(geo,mat(key));o.name=name;parent.add(o);return o}
function box(name,k,x,y,z,w,hh,d,parent){const m=mesh(name,cube,k,parent);m.position.set(x,y,z);m.scale.set(w,hh,d);return m}
function face(name,k,pts,parent=root){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));g.setIndex(pts.length===3?[0,1,2]:[0,1,2,0,2,3]);g.computeVertexNormals();return mesh(name,g,k,parent)}
function slab(name,k,x,z,w,d,y){return face(name,k,[[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]])}
for(const k of ['brick','gold','clearGlass'])mat(k)
const wall=()=>{}
tenementBuilding(p,h.seed,{root,box,slab,face,wall,mesh,beam:()=>{},doors:[],mats,world:undefined})
root.updateMatrixWorld(true)
const hw=p.w/2,hd=p.d/2
const v=new T.Vector3()
root.traverse(m=>{
 if(!m.isMesh)return
 const pos=m.geometry.attributes.position
 let any=false
 for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld)
  if((Math.abs(v.x)>hw+.9||Math.abs(v.z)>hd+.9)&&v.y<10){any=true;break}}
 if(!any)return
 // print bounds of this mesh
 const b=new T.Box3().setFromObject(m)
 console.log(m.name,m.material.name,'parent',m.parent.name||m.parent.type,'center',m.position.toArray().map(n=>+n.toFixed(2)),'bounds',b.min.toArray().map(n=>+n.toFixed(2)),b.max.toArray().map(n=>+n.toFixed(2)))
})
console.log('hw',hw,'hd',hd,'t',JSON.stringify({side:t.side,entry:t.entry,z:t.z,spine:t.spine,other:t.other,sign:t.sign,signPlace:t.signPlace}))
