import {enclose} from './fence.js'

// Horizontal circulation and parking geometry share the same plot coordinates as the export.
export function site(p,anchors,{root,box,slab,face,mesh,leaf,world}){
 const {parking,parkX:px,parkZ:pz,plot:[pw,pd],x,z,w,d,entry}=p
 const {bays,side,premium}=p.apartments
 const edge=pd/2,front=z+d/2,back=z-d/2,fx=x+entry
 anchors.frontDoor=[fx,front];anchors.pathEdge=[fx,edge]
 if(px!==null){
   anchors.parkingEntrance=[px,pz]
   anchors.drivewayEdge=[px,edge]
 }
 let underground=false
 const fence=enclose(p,0,anchors,root,box,world)
 function detail(...args){
   const m=box(...args)
   m.userData.landscape=true
   m.userData.underground=underground
   return m
 }
 function lane(cx,a,b,width){
   slab('Drive','drive',cx,(a+b)/2,width,b-a,.004).userData.underground=underground
 }
 slab('Walk','path',fx,(front+edge)/2,1.78,edge-front,.012)
 if(!world&&parking!=='basement')slab('Lawn','plot',0,0,pw,pd,-.02)
 // Link the rear or side bays to the main walk on the building side of the aisle.
 if(parking==='side'||parking==='back'){
   const dir=parking==='back'?-side:side
   const sx=x+dir*(w/2+(parking==='back'?1.04:.55)),turn=front+1.61
   const start=parking==='back'?back-1.38:back-.15
   slab('Walk','path',sx,(start+turn+.45)/2,.9,turn+.45-start,.012)
   const a=fx+dir*.89,b=sx-dir*.45
   slab('Walk','path',(a+b)/2,turn,Math.abs(b-a),.9,.012)
   if(parking==='back')slab('Walk','path',sx-dir*.495,back-.96,.09,.84,.012)
 }
 if(parking==='front')lane(px,pz,edge,5.45)
 if(parking==='side'){
   const inner=x+side*(w/2+1.05)
   const outer=px+side*2.9
   lane((inner+outer)/2,back-.6,front+.6,Math.abs(outer-inner))
   lane(px,front+.6,edge,3.65)
 }
 if(parking==='back'){
   const left=x-side*(w/2+.5),right=px+side*1.85
   lane((left+right)/2,back-11.9,back-.65,Math.abs(right-left))
   lane(px,back-.65,edge,3.7)
 }
 if(parking==='basement'){
   const start=edge-2.5,end=pz-6.35,drop=2.75
   // Both the topsoil and the structural slab must leave the stairwell open.
   const opening=back+4.2
   function deck(a,b,c,e){
     const cx=(a+c)/2,cz=(b+e)/2
     slab('Lawn','plot',cx,cz,c-a,e-b,-.02)
     detail('Basement soffit','drive',cx,-.13,cz,c-a,.18,e-b)
   }
   const low=side>0?-pw/2:px+1.85,high=side>0?px-1.85:pw/2
   deck(low,-edge,fx-1.4,edge)
   deck(fx+1.4,-edge,high,edge)
   deck(fx-1.4,-edge,fx+1.4,back)
   deck(fx-1.4,opening,fx+1.4,edge)
   deck(Math.min(px+side*1.85,side*pw/2),-edge,Math.max(px+side*1.85,side*pw/2),edge)
   deck(px-1.85,-edge,px+1.85,end)
   deck(px-1.85,start,px+1.85,edge)
   detail('Plot base','stone',0,-1.43,edge-.07,pw,2.81,.14)
   detail('Plot base','stone',0,-1.43,-edge+.07,pw,2.81,.14)
   for(const dir of [-1,1])detail('Plot base','stone',dir*(pw/2-.07),-1.43,0,.14,2.81,pd)
   underground=true
   lane(px,start,edge,3.7)
   const ramp=face('Ramp','drive',[[px-1.85,.004,start],[px+1.85,.004,start],
     [px+1.85,-drop,pz],[px-1.85,-drop,pz]])
   ramp.userData.projection='driveway'
   ramp.userData.underground=true
   slab('Drive','drive',px,(pz+end)/2,3.7,pz-end,-drop).userData.underground=true
   const inside=px-side*1.85,far=x-side*w/2
   const floor=slab('Basement','drive',(inside+far)/2,(end+front)/2,Math.abs(inside-far),front-end,-drop)
   floor.userData.landscape=true
   floor.userData.underground=true
   for(const sign of [-1,1]){
     const sx=px+sign*1.92,limit=sign===side?end:pz
     detail('Retaining wall','stucco',sx,-1.36,(start+limit)/2,.15,2.8,start-limit)
     detail('Guard curb','stone',sx,.18,(start+end)/2,.22,.36,start-end)
     for(const h of [.62,1.06])detail('Ramp rail','iron',sx,h,(start+end)/2,.07,.06,start-end)
     for(let i=0;i<=13;i++)detail('Guard post','iron',sx,.69,start-(start-end)*i/13,.06,.78,.06)
   }
   detail('Garage end wall','stucco',(px+side*1.95+far)/2,-1.38,end,Math.abs(px+side*1.95-far),2.75,.16)
   detail('Ramp barrier','stone',px,.51,end,4.01,1.05,.18)
   detail('Garage wall','stucco',far,-1.39,(end+front)/2,.16,2.75,front-end)
   detail('Garage wall','stucco',(inside+far)/2,-1.39,front,Math.abs(inside-far),2.75,.16)
   // Delineate the turn into the covered aisle at the foot of the ramp.
   for(let j=0;j<3;j++){
     const cx=px+side*(.9-j*.78)
     for(const dir of [-1,1]){
       const arrow=detail('Turn marker','line',cx,-drop+.018,pz-3+dir*.25,.61,.025,.15)
       arrow.rotation.y=-side*dir*.78
     }
   }
   for(const dir of [-1,1]){
     const start=fx+dir*1.88,wall=dir===side?inside:far
     detail('Store room','stone',(start+wall)/2,-1.49,back+3.3,Math.abs(start-wall),2.53,.15)
     detail('Store return','stone',start,-1.49,back+(d+3.3)/2,.15,2.53,d-3.3)
     detail('Store door','shutter',start-dir*.08,-1.66,front-1.8,.12,2.18,1.26)
     detail('Garage light','gold',fx+dir*4.7,-.26,back-5,.32,.065,2.4)
     detail('Garage column','stone',fx+dir*1.66,-1.46,back,.32,2.58,.32)
   }
   for(let i=1;i<17;i++){
     const y=.004-(.004+drop)*i/17
     detail('Traction strip','zinc',px,y+.012,start-i,3.56,.018,.075).rotation.x=-.16
   }
   for(const offset of [-1,1]){
     const arrow=detail('Ramp arrow','line',px+offset*.22,.014,start+.85,.12,.016,.78)
     arrow.rotation.y=offset*.65
   }
   for(let i=-5;i<=5;i++)detail('Drain grate','iron',px+i*.31,-drop+.01,pz,.265,.02,.24)
 }
 for(const b of bays){
   const {x:cx,z:cz,across,y}=b
   const facing=across?-side:parking==='basement'?1:-1
   function mark(name,k,u,v,width,depth,h=.016){
     return detail(name,k,cx+(across?v*facing:u),y+.01+h/2,cz+(across?u:v*facing),
       across?depth:width,h,across?width:depth)
   }
   // Front bays face the building. Side and rear bays face away from the aisle.
   for(const sign of [-1,1])mark('Parking stripe','line',sign*1.30,0,.048,5.08)
   mark('Wheel stop','stone',0,1.86,1.74,.17,.135)
 }
 underground=false
 // Keep planting low beneath the kitchens and away from paths and car bays.
 for(const dir of [-1,1]){
   const cx=x+dir*(w/2-2.16)
   detail('Planter','stone',cx,.205,front+.66,3.16,.41,.82)
   for(let j=-3;j<=3;j++){
     const bush=mesh('Shrub',leaf,j%2?'leaf':'lime')
     bush.position.set(cx+j*.412,.53,front+.66)
     bush.scale.set(.39,.32+.085*Math.cos(j*4),.36)
     if(premium){
       const flower=mesh('Bloom',leaf,j%2?'flower':'gold')
       flower.position.set(cx+j*.41,.81,front+.75);flower.scale.setScalar(.093)
     }
   }
   if(edge-front>4&&!(parking==='front'&&dir===side)){
     const tx=cx,tz=edge-1.95
     detail('Garden tree','wood',tx,1.32,tz,.17,2.64,.17)
     for(const [dx,h,r] of [[0,3,1.02],[-.55,2.38,.84],[.52,2.43,.77]]){
       const crown=mesh('Shrub',leaf,dx<0?'leaf':'lime')
       crown.position.set(tx+dx,h,tz);crown.scale.set(r,r*1.23,r)
     }
   }
 }
 return fence
}

