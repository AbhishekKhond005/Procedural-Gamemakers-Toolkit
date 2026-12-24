import {rng,bathroomOpenings} from './core.js'

// Derive the plan on inspection. The catalogue hashes the entire saved shape,
// and older houses must keep both their ID history and their original envelope.
export function houseInterior(house){
 const p=house.plan
 if(house.type!=='suburban'||p.floorPlans)return p
 const holes=p.yard?bathroomOpenings(p):p.holes
 const random=rng(house.seed^0x5ab37e21)
 const block=name=>p.blocks.find(b=>b.name===name)
 const main=block('Main'),upper=block('Upper floor')
 const floors=[]
 let bedrooms=0
 function level(b,name){
   const rooms=[],doors=[],walls=[],fixtures=[]
   floors.push({name,base:b.base||0,height:b.h,rooms,doors,walls,fixtures})
   function room(name,use,rect,label,polygon){
     rooms.push({name,use,rect,label,polygon})
   }
   function bedroom(rect,label){
     room('Bedroom '+(++bedrooms),'private',rect,label)
   }
   // One record drives both the plan symbol and the opening in the 3D wall.
   function wall(face,line,a,c,at,w=.84,open=false){
     const side=face==='left'||face==='right'
     const door=at==null?null:{face,w,open,x:side?line:at,z:side?at:line}
     if(door)doors.push(door)
     walls.push({side,line,a,c,door})
   }
   const bath=holes.find(o=>o.block===b.name&&o.room==='bathroom')
   const sign=-Math.sign(bath?.u||p.yard?.door||1)
   return {room,bedroom,wall,fixtures,sign}
 }
 const {x,w,d}=main,l=x-w/2,r=x+w/2,back=-d/2,front=d/2
 const {room,bedroom,wall,fixtures,sign}=level(main,'Ground floor')
 const compact=(w<10||d<7.9)&&!upper
 const edge=sign<0?l:r,far=sign<0?r:l
 const between=(a,b,z,t)=>[Math.min(a,b),z,Math.max(a,b),t]
 const bath=holes.find(o=>o.block===main.name&&o.room==='bathroom')
 const minBath=bath?w/2-Math.abs(bath.u)+bath.w/2+.18:2.05
 const bathWidth=Math.max(minBath,Math.min(3.05,w*.235+random()*.14))
 const bathX=edge-sign*bathWidth,bathZ=back+2.78+random()*.065
 const rear=compact?bathZ:-.63-random()*.12
 const wing=block('Rear wing')
 const start=upper&&Math.max(upper.z-upper.d/2+.16,back+1.35)
 const stair=upper&&[upper.x-.94,start,upper.x+.94,start+2.9]
 const street=compact?rear:Math.max(.65+random()*.22,stair?stair[3]+1.16:0)
 room('Bathroom','service',between(edge,bathX,back,bathZ))
 wall('front',bathZ,Math.min(edge,bathX),Math.max(edge,bathX),(edge+bathX)/2,.8)
 wall('left',bathX,back,rear)

 // The hall returns round the bath, leaving the high privacy window in
 // the wet room and the next side window in the passage.
 if(!compact){
   const outline=[[far,rear],[bathX,rear],[bathX,bathZ],[edge,bathZ],[edge,street],[far,street]]
   room('Hall','circulation',[l,bathZ,r,street],[x-sign*w*.245,(rear+street)/2],outline)
 }
 const kitchenEdge=upper?far:far+sign*Math.max(3.12,w*.37+.18+random()*.22)
 if(!upper){
   bedroom(between(far,kitchenEdge,back,rear))
   wall('left',kitchenEdge,back,rear)
   const width=Math.abs(far-kitchenEdge)
   wall('front',rear,Math.min(far,kitchenEdge),Math.max(far,kitchenEdge),
     kitchenEdge-sign*width*(.26+random()*.13))
 }
 const [ka,,kb]=between(kitchenEdge,bathX,back,rear)
 if(stair){
   fixtures.push({kind:'stairs',name:'Up',rect:stair})
   room('Kitchen / dining','work',[ka,back,kb,rear],[(far+upper.x-sign*.94)/2,(back+rear)/2])
   // Keep the full width of the stair flight open to the hall.
   const a=Math.min(x-1.6,stair[0]-1.1),c=Math.max(x+1.6,stair[2]+1.1)
   wall('front',rear,ka,kb,(a+c)/2,c-a,true)
 }else{
   room('Kitchen','work',[ka,back,kb,rear])
   wall('front',rear,ka,kb,(ka+kb)/2,Math.min(1.85,(kb-ka)*.62),true)
 }

 // Front guides already respect the entire entry and bay recesses. Give
 // the entry bay to the living room and keep private rooms off the hall.
 const guides=p.partitionGuides?.find(g=>g.block==='Main')?.front||[]
 const cuts=compact?[]:guides.map(u=>x+u)
 const bounds=[l,...cuts,r],entry=block('Entry'),bay=block('Bay')
 const living=cuts.filter(v=>v<entry.x).length
 const dining=living===0?1:living===cuts.length?living-1:living+(random()<.5?-1:1)
 const extra=upper?['Guest room','Office','Library']:['Study','Library']
 for(const [i,cut] of cuts.entries()){
   // A direct connection lets the social rooms share daylight.
   const link=i===Math.min(living,dining)
   wall('left',cut,street,front,link?(street+front)/2:null,1.65,true)
 }
 for(let i=0;i<bounds.length-1;i++){
   const a=bounds[i],c=bounds[i+1],rect=[a,street,c,front]
   const social=i===living||i===dining
   if(i===living)room(cuts.length?'Living room':'Living / dining','public',rect)
   else if(i===dining)room(upper?'Family room':'Dining room','public',rect)
   else if(upper||bedrooms>=3)room(extra.shift(),'private',rect)
   else bedroom(rect)
   if(!compact)wall('back',street,a,c,(a+c)/2,social?Math.min(2.5,(c-a)*.68):.84,social)
   if(bay&&bay.x>a&&bay.x<c){
     room(social?'Sunroom':'Reading nook',social?'public':'private',
       [bay.x-bay.w/2,front,bay.x+bay.w/2,front+bay.d])
     wall('back',front,bay.x-bay.w/2,bay.x+bay.w/2,bay.x,bay.w-.36,true)
   }
 }
 room('Foyer','circulation',[entry.x-entry.w/2,front,entry.x+entry.w/2,front+entry.d],
   [entry.x+.975,front+entry.d/2])
 wall('back',front,entry.x-entry.w/2,entry.x+entry.w/2,entry.x,2.28,true)
 if(wing){
   const a=wing.x-wing.w/2,c=wing.x+wing.w/2
   room('Garden room','public',[a,back-wing.d,c,back])
   wall('front',back,a,c,wing.x,1.5,true)
 }
 const garage=block('Garage')
 if(garage){
   const side=garage.x<x?-1:1
   room('Garage','storage',[garage.x-garage.w/2,back,garage.x+garage.w/2,garage.z+garage.d/2])
   wall(side<0?'right':'left',x+side*w/2,back,front,compact?rear+1:(street+rear)/2,.86)
 }
 if(upper){
   const {room,bedroom,wall,fixtures,sign}=level(upper,'Upper floor')
   const {x,z,w,d}=upper,back=z-d/2,front=z+d/2
   const wide=w>=12,half=wide?w/4:Math.min(2.23,w/2-2.78)
   const end=wide?front-3:front
   fixtures.push({kind:'stairs',name:'Down',rect:stair})
   room('Landing','circulation',[x-half,back,x+half,end],[x,(stair[3]+end)/2])
   if(wide){
     room('Study','private',[x-half,end,x+half,front])
     wall('back',end,x-half,x+half,x)
   }
   for(const dir of [-1,1]){
     const edge=x+dir*w/2,line=x+dir*half
     const face=dir<0?'right':'left'
     const windows=holes.filter(o=>o.block===upper.name&&o.face===(dir<0?'left':'right'))
     const divide=windows.some(o=>Math.abs(o.u)<.8)?z-.88:z
     const rear=between(edge,line,back,divide)
     const labelX=(edge+line)/2+dir*.32
     const rearLabel=[labelX,(back+divide)/2]
     if(dir===sign)room('Bathroom','service',rear,rearLabel)
     else bedroom(rear,rearLabel)
     bedroom(between(edge,line,divide,front),[labelX,(divide+front)/2])
     wall('front',divide,Math.min(edge,line),Math.max(edge,line))
     wall(face,line,back,divide,divide-.89)
     wall(face,line,divide,end,divide+.87)
     if(wide)wall(face,line,end,front)
   }
 }
 return {...p,holes,floorPlans:floors}
}
