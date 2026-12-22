import {site} from './apartment-site.js'

export function apartmentBuilding(p,anchors,kit){
 const {box,wall,slab,profileRoof,drain}=kit
 const {x,z,w,d,entry,roofForm,blocks}=p
 const {height,core,premium,style,storey}=p.apartments
 const front=z+d/2,back=z-d/2,fx=x+entry
 const fence=site(p,anchors,kit)
 const terrace=roofForm==='terrace'
 const top={...blocks[0],h:height}
 const fascia=premium?'trim':'shutter'
 function trim(name,k,cx,y,cz,width,h,depth){
   const m=box(name,k,cx,y,cz,width,h,depth)
   // Decorative details within the building envelope need no separate map polygons.
   m.userData.landscape=true
   return m
 }
 function balcony(o,y){
   const cx=x+o.u,bw=style===3?3.85:style===2?3.48:3.05
   const depth=premium?1.47:1.09,edge=front+depth-.08
   box('Balcony floor','trim',cx,y-.065,front+depth/2,bw,.19,depth)
   trim('Balcony fascia',style===3?'shutter':'stone',cx,y-.055,edge+.084,bw,.12,.048)
   trim('Balcony nosing','zinc',cx,y+.012,edge+.08,bw+.035,.039,.085)
   trim('Rail cap',premium?'cedar':'zinc',cx,y+1.124,edge,bw-.05,.046,.088)
   for(const dir of [-1,1]){
     const u=cx+dir*(bw/2-.21)
     trim('Balcony bracket','iron',u,y-.198,front+depth*.42,.093,.082,depth*.84)
     trim('Bracket return','iron',u,y-.35,front+.26,.08,.072,.627).rotation.x=-.56
     trim('Railing foot','iron',cx+dir*(bw/2-.075),y+.055,edge,.123,.066,.13)
   }
   for(const h of [.16,1.08]){
     trim('Handrail','iron',cx,y+h,edge,bw-.09,.06,.06)
     for(const dir of [-1,1])trim('Return rail','iron',cx+dir*(bw/2-.075),y+h,(edge+front)/2,.055,.06,depth-.08)
   }
   for(const dir of [-1,1]){
     for(let j=0;j<7;j++)trim('Baluster','iron',cx+dir*(bw/2-.075),y+.57,edge-j*(depth-.1)/7,.044,1.04,.044)
   }
   if(style===3){
     trim('Privacy panel','shutter',cx,y+.56,edge,bw-.12,.87,.075)
     for(let j=-8;j<=8;j++)trim('Screen rib','cedar',cx+j*.21,y+.56,edge+.065,.095,.84,.058)
   }else{
     const n=Math.ceil(bw/.16)
     for(let j=0;j<=n;j++)trim('Baluster','iron',cx+(j/n-.5)*(bw-.15),y+.57,edge,.037,1.04,.037)
   }
   if(premium){
     const px=cx+Math.sign(o.u)*.92
     trim('Flower box','accent',px,.83+y,edge+.125,1.08,.23,.26)
     trim('Box liner','inside',px,.947+y,edge+.125,.99,.01,.19)
     for(const i of [-1,1])trim('Box strap','iron',px+i*.36,.83+y,edge+.26,.036,.24,.025)
   }
 }
 // Dog-leg stairs occupy the rear of the shared core. Keep upper slabs open here.
 const stairWidth=2.8,landing=back+4.2
 function floor(y){
   if(y===0&&p.parking!=='basement'){
     slab('Floor','inside',x,z,w,d,0)
     return
   }
   const name=y===0?'Floor':'Upper floor',finish=y===height?'drive':'inside'
   for(const dir of [-1,1]){
     const edge=x+dir*w/2,start=fx+dir*stairWidth/2
     slab(name,finish,(edge+start)/2,z,Math.abs(edge-start),d,y)
   }
   slab(name,finish,fx,(landing+front)/2,stairWidth,front-landing,y)
 }
 function stairs(y,rise){
   for(let i=0;i<9;i++){
     const h=rise/18
     for(const dir of [-1,1]){
       const step=dir===-1?i:17-i
       trim('Stair tread','floor',fx+dir*.69,y+(step+.5)*h,landing-(i+.5)*.3,1.34,h,.3)
     }
   }
   trim('Half landing','floor',fx,y+rise/2-.09,back+.75,stairWidth,.18,1.5)
   for(const dir of [-1,1]){
     const rail=trim('Stair rail','iron',fx+dir*.046,y+rise*(dir<0?.25:.75)+.93,landing-1.35,.055,.055,Math.hypot(2.7,rise/2))
     rail.rotation.x=-dir*Math.atan2(rise/2,2.7)
     for(let i=0;i<=4;i++)trim('Newel','iron',fx+dir*.046,y+rise*(dir<0?i/8:1-i/8)+.46,landing-i*.675,.053,.94,.053)
   }
 }
 for(const b of blocks){
   for(const side of ['front','back','left','right'])wall(b,side)
   floor(b.base)
   if(b.base+storey<height-.01||terrace)stairs(b.base,storey)
   // Lobby and flat demising walls leave an opening onto each unit's passage.
   for(const dir of [-1,1]){
     const xx=fx+dir*core/2
     for(const [a,c] of [[back,back+4.9],[back+5.95,front]])
       trim('Party wall','stucco',xx,b.base+storey/2,(a+c)/2,.15,storey,c-a)
     trim('Unit lintel','stucco',xx,b.base+2.65,back+5.425,.15,.9,1.05)
     trim('Flat entrance','wood',xx,b.base+1.1,back+5.425,.08,2.2,1.05)
     trim('Unit handle','gold',xx-dir*.08,b.base+1,back+5.75,.1,.08,.12)
   }
   const y=b.base
   if(y>0)for(const o of p.holes.filter(o=>o.block===b.name&&o.room==='balcony'))balcony(o,y)
   for(const dir of [-1,1]){
     const xx=fx+dir*(core/2-.18)
     if(style===2){
       // Full-height fins screen adjacent balconies from kitchen windows.
       const slider=p.holes.find(o=>o.block===b.name&&o.face==='front'&&o.u*dir>1&&['hall','balcony'].includes(o.room))
       const end=x+slider.u+dir*1.79
       trim('Balcony fin','trim',end,y+storey/2,front+.73,.15,storey,1.49)
       trim('Fin reveal','cedar',end,y+storey/2,front+1.49,.1,storey,.035)
     }
     trim('Portal pier',style===3?'cedar':fascia,xx,y+storey/2,front+.12,.33,storey,.27)
     trim('Floor course',fascia,x,y+.055,z+dir*d/2,w+.16,.14,.17)
     trim('Side course',fascia,x+dir*w/2,y+.055,z,.17,.14,d)
     if(premium){
       const edge=x+dir*(w/2-.36)
       trim('Corner pilaster','shutter',edge,y+storey/2,front+.072,.24,storey,.16)
       trim('Window shade','trim',edge-dir*1.03,y+2.55,front+.27,2,.11,.6)
       trim('Side shade','trim',x+dir*(w/2+.24),y+2.55,z+d/2-2.36,.5,.1,1.76)
     }
   }
   trim('Spandrel','shutter',fx,y+2.82,front+.04,core-.5,.54,.115)
   trim('Spandrel flashing','zinc',fx,y+2.57,front+.124,core-.33,.042,.098)
   if(style===3)for(let j=-4;j<=4;j++)trim('Timber strip','cedar',fx+j*.29,y+2.82,front+.12,.098,.54,.08)
 }
 if(p.parking==='basement'){
   const first=kit.root.children.length
   stairs(-2.75,2.75)
   for(const m of kit.root.children.slice(first))m.userData.underground=true
 }
 const canopy=style===0?1.07:1.68
 box('Lobby canopy','shutter',fx,2.59,front+canopy/2,core+.12,.19,canopy)
 trim('Canopy lip','trim',fx,2.59,front+canopy,core+.13,.085,.048)
 trim('Entrance strip light','gold',fx,2.49,front+canopy-.17,core-.55,.026,.093)
 for(const dir of [-1,1]){
   trim('Sconce','iron',fx+dir*1.07,1.82,front+.08,.18,.48,.165)
   trim('Entry light','gold',fx+dir*1.07,1.82,front+.18,.135,.36,.065)
   if(premium)trim('Canopy support','shutter',fx+dir*1.64,1.27,front+canopy-.16,.14,2.54,.14)
 }
 if(!terrace){
   profileRoof(top,roofForm)
   slab('Ceiling','light',x,z,w,d,height-.01)
 }else{
   // Roof access over the same stair opening as the residential floors.
   floor(height)
   for(const dir of [-1,1]){
     box('Parapet','trim',x,height+.51,z+dir*d/2,w+.18,1.02,.18)
     box('Parapet','trim',x+dir*w/2,height+.51,z,.18,1.02,d)
     trim('Coping','membrane',x,height+1.04,z+dir*d/2,w+.3,.095,.28)
     trim('Coping','membrane',x+dir*w/2,height+1.04,z,.28,.095,d)
     trim('Parapet flashing','zinc',x,height+.938,z+dir*(d/2+.093),w+.18,.043,.04)
     trim('Parapet flashing','zinc',x+dir*(w/2+.093),height+.938,z,.04,.043,d)
     trim('Stair enclosure','stucco',fx+dir*1.65,height+1.23,back+2.85,.13,2.46,5.7)
     trim('Stair return','stucco',fx+dir*1.11,height+1.23,back+5.7,1.12,2.46,.14)
   }
   trim('Stair enclosure','stucco',fx,height+1.23,back,3.3,2.46,.14)
   trim('Terrace door','accent',fx,height+1.08,back+5.7,1.12,2.16,.09)
   trim('Door handle','gold',fx+.42,height+1,back+5.81,.08,.09,.14)
   trim('Headwall','stucco',fx,height+2.31,back+5.7,1.12,.3,.14)
   trim('Stair cap','membrane',fx,height+2.5,back+2.85,3.72,.18,6.1)
   const cx=x+w*.285
   if(premium){
     for(const i of [-1,1])for(const j of [-1,1])
       trim('Pergola post','cedar',cx+2*i,height+1.21,z+1.73*j,.14,2.42,.14)
     for(const j of [-1,1])trim('Pergola beam','cedar',cx,height+2.45,z+1.73*j,4.48,.18,.19)
     for(let i=-6;i<=6;i++)trim('Pergola slat','cedar',cx+i*.355,height+2.61,z,.17,.14,4.16)
   }
   for(const dir of [-1,1]){
     trim('Seat','cedar',cx,height+.44,z+dir*1.16,2.7,.11,.53)
     for(const i of [-1,1])trim('Seat base','stone',cx+i,height+.19,z+dir*1.16,.22,.38,.44)
     trim('Roof planter','stone',x-w*.31,height+.28,z+dir*2.23,3.4,.56,.92)
     trim('Gravel','plot',x-w*.31,height+.566,z+dir*2.23,3.24,.02,.76)
     for(const i of [-1,1])trim('Stone rim','stone',x-w*.31,height+.59,z+dir*2.23+i*.42,3.42,.08,.09)
   }
 }
 for(const side of ['front','back']){
   drain(top,side,-w/2,0)
   drain(top,side,0,w/2,0,true)
   if(terrace)for(const dir of [-1,1])
     trim('Scupper','zinc',x+dir*(w/2-.18),height+.04,z+(side==='front'?1:-1)*(d/2+.16),.21,.17,.38)
 }
 if(roofForm==='hip')for(const side of ['left','right'])drain(top,side,-d/2,d/2)
 return fence
}
