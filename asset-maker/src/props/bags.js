import * as T from '../../../gable/node_modules/three/build/three.module.js'
import {registerType} from '../registry.js'
import {field,grid,random,tau,workshop} from './kit.js'

const sizes={Small:.4,Medium:.59,Large:.79}
function dimensions({seed,size,shape}){
 const rng=random(seed+663),scale=sizes[size]*(.88+.25*rng())
 const [width,height]=({Slumped:[1.22,.83],Stuffed:[1,1.1],Tall:[.79,1.3]})[shape]
 return [scale*width,scale*height,scale*width*(.78+.28*rng())]
}

function bag(record){
 const {add,finish}=workshop(record),rng=random(record.seed+192)
 const phase=tau*rng(),twist=(rng()-.5)*1.5,pleats=10+Math.floor(rng()*8)
 const lean=(.11+rng()*.24)*(record.shape==='Slumped'?1.36:1)
 const dx=Math.cos(phase)*lean,dz=Math.sin(phase)*lean
 // Uneven pressure from the contents and narrow, oblique tension wrinkles.
 const bulges=Array.from({length:10},()=>({
  a:rng()*tau,y:.14+.52*rng(),width:.24+.44*rng(),height:.08+.17*rng(),
  depth:(rng()-.32)*.27
 }))
 const folds=Array.from({length:15},()=>({
  a:rng()*tau,y:.12+.56*rng(),slope:rng()-.5,width:.016+rng()*.034
 }))
 const levels=[[.001,0],[.38,0],[.67,.009],[.78,.044],[.86,.13],[.93,.28],
  [.9,.42],[.81,.55],[.64,.65],[.39,.73],[.12,.81],[.078,.84]]
 function skin(u,v,i,j){
  const n=j/5,k=Math.min(levels.length-2,Math.floor(n)),t=n-k
  const [ra,ya]=levels[k],[rb,yb]=levels[k+1],y=ya+(yb-ya)*t
  const a=tau*u,angle=a+twist*y,peak=Math.min(1,y/.825)**2
  let r=ra+(rb-ra)*t
  let shape=.06*Math.sin(3*a+phase+y*5)+.033*Math.sin(5*a-8*y)+.018*Math.cos(7*a+phase)
  for(const b of bulges){
   const d=2*Math.sin((a-b.a)*.5)/b.width
   shape+=b.depth*Math.exp(-d*d-((y-b.y)/b.height)**2)
  }
  for(const f of folds){
   const d=Math.atan2(Math.sin(a-f.a),Math.cos(a-f.a))
   if(Math.abs(d)>.92)continue
   const k=(y-f.y-f.slope*d-.13*d*d)/f.width
   shape+=.044*Math.exp(-4*d*d)*(.45*Math.exp(-((k-1)**2)) -Math.exp(-2*k*k))
  }
  const ridge=pleats*angle+1.3*Math.sin(4*a+phase+3*y)+.55*Math.cos(6*a-7*y)
  r*=1+shape+(.012+.145*peak)*(Math.sin(ridge)+.36*Math.sin(2*ridge+.3))
  const sag=.026*Math.sin(2*a+phase)*Math.sin(y*Math.PI/.84)
  return [dx*peak+r*Math.sin(a),Math.max(0,y+sag),dz*peak+r*Math.cos(a),u*2,y]
 }
 add('film',grid(112,(levels.length-1)*5,skin,true))
 // Gathered collar, compressed knot and an irregular flared end above the tie.
 add('film',grid(80,12,(u,v)=>{
  const a=tau*u,ruffle=Math.sin(8*a+phase+v)
  const r=(.073+.134*v*v)*(1+.26*ruffle+.14*Math.cos(5*a-v))
  return [dx*(1+v*.38)+r*Math.sin(a),.829+v*(.156+.026*Math.cos(3*a)+.015*ruffle),
   dz*(1+v*.38)+r*Math.cos(a),u,v*.12]
 },true))
 add('tie',grid(48,10,(u,v)=>{
  const a=tau*u,r=.085+.034*Math.sin(v*Math.PI)+.007*Math.cos(3*a+v*3)
  return [dx+r*Math.sin(a),.807+.053*v+.009*Math.sin(a*2),dz+r*Math.cos(a)]
 },true))
 const model=finish(),bounds=new T.Box3()
 for(const mesh of model.root.children){
  mesh.geometry.computeBoundingBox()
  bounds.union(mesh.geometry.boundingBox)
 }
 const c=bounds.getCenter(new T.Vector3()),s=bounds.getSize(new T.Vector3())
 const [w,h,d]=dimensions(record)
 for(const mesh of model.root.children)mesh.geometry.translate(-c.x,-bounds.min.y,-c.z).scale(w/s.x,h/s.y,d/s.z)
 return model
}
registerType({
 id:'garbage-bag',name:'Black garbage bag',tab:'Garbage Bags',seed:731,wear:.08,
 finish:'#111319',color:'#26272d',colors:['Plastic','Tie'],
 fields:{size:field('Size',Object.keys(sizes),'Medium'),shape:field('Fill',['Stuffed','Slumped','Tall'])},
 palette:['101116 23252c','111214 15171b','16181b 303133','090a0d 272830'],
 examples:[{},{size:'Large',seed:689,shape:'Slumped'},{size:'Small',seed:268,shape:'Tall'},
  {size:'Large',seed:126,finish:'#090a0d'}],
 dimensions,footprint:r=>{const [w,,d]=dimensions(r);return [w,d]},
 label:r=>r.size+' · '+r.shape.toLowerCase(),build:bag
})
