import {registerType} from '../registry.js'
import {field,grid,random,workshop} from './kit.js'

const sizes={Small:[.32,.23,.245],Medium:[.50,.36,.36],Large:[.72,.56,.51]}
const conditions=['Good','Torn','Squished']

function layout(record){
 const rng=random(record.seed+60),[w,h,d]=sizes[record.size]
 const torn=record.condition==='Torn',crushed=record.condition==='Squished',open=record.flaps==='Open'
 const phase=rng()*6.28,lean=rng()>.5?1:-1
 const angles=Array.from({length:4},()=>open?.28+rng()*.94:0)
 const severity=torn?.24:crushed?.68:.012
 // Deform in box space so the four vertical seams and the tape stay joined.
 function warp(x,y,z){
  const t=Math.min(1,y/h),u=x/w,v=z/d
  const fold=Math.exp(-((t-.54-u*.18+v*.11)**2)/.009)
  const squash=crushed?.5+.24*u*lean-.12*v:1
  const crease=severity*(.039*Math.sin(phase+u*9+v*7+5*t)-.096*fold)*t
  return [x+w*(u*crease+severity*(.11*t*t*lean-.064*fold*Math.cos(v*5))),
   y*squash+h*severity*t*(.056*Math.sin(phase+u*6-v*4)+.024*Math.cos(10*v)),
   z+d*(v*crease*2.5+severity*.092*fold*Math.sin(u*5+phase))]
 }
 function panel(side,u,v,flap=false,offset=0){
  const span=side%2?d:w,half=(side%2?w:d)/2,a=angles[side]
  let x=(u-.5)*span,y=v*h,z=half
  if(flap){
   const gap=.002
   const cut=torn?Math.max(0,1-Math.abs(u-(.33+.19*Math.sin(phase+side)))*7):0
   const ragged=torn?.07*(.5+.5*Math.sin(phase+u*423+side*7)):0
   const length=(d/2-gap)*v*(1-cut*(side===0?.8:.43)-ragged)
   x*=1-2*gap/span
   z+=open?length*Math.cos(a):-length
   y=h+(open?length*Math.sin(a):side%2?-.013:0)
   if(open||torn)y+=severity*h*v*(.085*Math.sin(phase+side+u*5)+cut*.18)
  }
  z+=offset
  switch(side){
   case 0:return warp(x,y,z)
   case 1:return warp(z,y,-x)
   case 2:return warp(-x,y,-z)
   case 3:return warp(-z,y,x)
  }
 }
 return {w,h,d,open,torn,panel,warp}
}

function boxModel(record){
 const {w,h,d,open,torn,panel,warp}=layout(record)
 const {add,finish}=workshop(record)
 const cols=torn?44:16,thick=.0032
 for(let k=0;k<4;k++){
  const span=k%2?d:w
  add('paper',grid(16,14,(u,v)=>[...panel(k,u,v),u*span+k*.27,v*h]))
  if(!open&&!torn&&k%2)continue
  // Cut edges expose a darker corrugated core along all three free sides.
  const flap=(u,v)=>panel(k,u,v,true)
  add('paper',grid(cols,7,(u,v)=>[...flap(u,v),u*span+k*.27,h+v*d*.5]),k%2?0xdac8b7:0xffffff)
  for(const side of [-1,0,1]){
   add('paper',grid(side?7:cols,1,(u,v)=>{
    const [x,y,z]=side?flap(side<0?0:1,u):flap(u,1)
    return [x,y-v*thick,z,u,v*thick]
   }),0x8f6a48)
  }
 }
 add('paper',grid(12,10,(u,v)=>[...warp((u-.5)*w,.001,(.5-v)*d),u*w,v*d]),0xb59774)
 // Packing tape wraps over the two short walls. Follow each deformed flap.
 const tape=Math.min(.056,w*.125)
 for(const k of [1,3]){
  add('tape',grid(3,5,(u,v)=>panel(k,.5+(u-.5)*tape/d,.72+.28*v,false,.0012)))
 }
 if(!open){
  for(const k of [0,2]){
   add('tape',grid(cols,3,(u,v)=>{
    const [x,y,z]=panel(k,u,1-(1-v)*tape/d,true)
    return [x,y+.002,z-(k===0?1:-1)*v*.002]
   }))
  }
 }
 // Print the handling arrows and a barcode label directly on the buckled walls.
 function ink(side,x,y,width,height,tint,offset=.0014){
  add('label',grid(Math.max(1,Math.ceil(width*16)),Math.max(1,Math.ceil(height*14)),
   (u,v)=>panel(side,x+width*u,y+height*v,false,offset)),tint)
 }
 const black=0x382e24
 ink(0,.079,.182,.171,.014,black)
 for(const x of [.121,.207]){
  ink(0,x-.008,.207,.016,.123,black)
  add('label',grid(1,1,(u,v)=>panel(0,x+(u-.5)*(.071-.07*v),.321+.062*v,false,.0014)),black)
 }
 const side=record.seed%2?0:1
 const rng=random(record.seed)
 ink(side,.555,.454,.287,.29,0xeae4d7)
 for(let i=0;i<3;i++)ink(side,.578,.688-i*.032,.1+rng()*.113,.012,0x574a3e,.002)
 for(let x=.58;x<.81;){
  const l=.002+rng()*.007
  ink(side,x,.485,l,.089,black,.002)
  x+=l+.004+rng()*.006
 }
 return finish()
}

// Use the same bent flap edges for map clearance and the preview camera.
function dimensions(record){
 const {panel,w,d,torn}=layout(record)
 let width=w,depth=d,height=0
 for(let k=0;k<4;k++)for(let j=0;j<=(torn?44:16);j++){
  const u=j/(torn?44:16)
  for(const [x,y,z] of [panel(k,u,1),panel(k,u,1,true),panel(k,u,.5)]){
   width=Math.max(width,Math.abs(x)*2)
   height=Math.max(height,y)
   depth=Math.max(depth,Math.abs(z)*2)
  }
 }
 // Keep JSON validation stable across engines with different trig rounding.
 return [width+.006,height+.002,depth+.006].map(x=>Number(x.toFixed(6)))
}
registerType({
 id:'cardboard-box',name:'Cardboard box',tab:'Cardboard Boxes',seed:714,wear:.18,
 finish:'#bf8a52',color:'#ae773c',colors:['Kraft paper','Tape'],
 fields:{size:field('Size',Object.keys(sizes),'Medium'),flaps:field('Flaps',['Closed','Open']),condition:field('Condition',conditions)},
 palette:['bf8a52 ac753c','ba8b52 835331','ac7843 d5b06e','c99f6a 9b6f41'],
 examples:[{},{size:'Small',seed:644,flaps:'Open',condition:'Torn',wear:.73},
  {size:'Large',seed:79,condition:'Squished',wear:.82},{seed:317,flaps:'Open',finish:'#ad7b47'}],
 dimensions,footprint:r=>{const [w,,d]=sizes[r.size];return [w,d]},
 label:r=>[r.size,r.flaps.toLowerCase(),r.condition.toLowerCase()].join(' · '),build:boxModel
})
