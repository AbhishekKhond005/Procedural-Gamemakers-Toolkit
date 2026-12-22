(() => {
const brands=[
 ['Rush','#ec2437','#970d29','#ffb919','#fff4e8'],
 ['Orbit','#7238c9','#321a64','#ed84ff','#f0edff'],
 ['Grove','#078358','#064936','#b5e54a','#f9efd9']
]
function plan({slot,random:r,batchRandom:batch,noFence}){
 // Vary the brand assignment independently of capacity and frontage.
 batch();batch()
 const order=[...brands]
 const [brand,accent,roof,stripe,wall]=[
   order.splice(Math.floor(batch()*3),1)[0],
   order.splice(Math.floor(batch()*2),1)[0],order[0]
 ][slot]
 const count=[1,2,4][slot],side=r()<.5?-1:1
 // Each batch gets both front-return and front-to-rear circulation.
 batch();batch()
 const pattern=[1,3,2,4,6,5][Math.floor(batch()*6)]
 const through=!!(pattern&(1<<slot)),market=count===4
 const fenceStyle=noFence?'none':'concrete'
 const gated=market&&!through&&batch()>.45&&fenceStyle!=='none'
 const across=count===1&&!through
 const layout=through?'Drive-through':across?'Street loop':'Return loop'
 const [width,depth]=through?[[16.35,19.2],[22.8,20.2],[40.5,25.6]][slot]:
   [[26.5,14.5],[30.4,22.7],[39.45,38.6]][slot]
 const half=width/2+r()*.7,edge=depth/2+r()*.8
 // u is measured from the pedestrian side, v from the street into the site.
 const X=u=>side*(u-half),Z=v=>edge-v
 const sign={x:X(2*half-2.48),z:Z(across?7.55:2.2)}
 const w=market?(through?9.6:12.8)+r()*.7:3.1+r()*.42
 const d=market?5.3+r()*.4:2.26+r()*.2
 const x=X((market?1.45:across?7.65:1.1)+w/2)
 const shopFront=market?2*edge-1.1-d:across?10.45:through?7.6+r()*2.4:3.65
 const z=Z(shopFront+d/2)
 const entry=market?-side*w*.18:0
 const shop={name:market?'Market':'Counter',x,z,w,d,h:market?3.35:2.68}
 const blocks=[shop],holes=[]
 function opening(block,face,u,kind,w,h,y=0,room){
   const o={block:block.name,face,u,kind,w,h,y,room}
   if(kind==='door'&&block.name==='Market')o.style='glass'
   if(room==='bathroom')o.style='picture'
   holes.push(o)
 }
 if(market){
   opening(shop,'front',entry,'door',1.2,2.28)
   for(const dir of [-1,1]){
     const start=entry+dir*.93,end=dir*(w/2-.48)
     const n=dir===side?3:1
     const span=(end-start)/n
     for(let i=0;i<n;i++)opening(shop,'front',start+(i+.5)*span,'window',Math.abs(span)-.31,1.95,.36)
   }
   opening(shop,side===1?'left':'right',0,'window',2.6,1.65,.63)
   opening(shop,'back',-side*w*.24,'window',1.2,.8,1.53,'bathroom')
   const block={name:'Restrooms',x:x+side*(w/2+2.48),z:z+d/2-2.2,w:3.3,d:4.4,h:3}
   blocks.push(block)
   opening(block,'front',0,'door',1.04,2.15)
   opening(block,'back',0,'window',1,.8,1.46,'bathroom')
 }else opening(shop,'back',side*w*.25,'door',.9,2.08)
 const bays=[]
 if(market){
   const n=through?3:Math.floor((2*half-1.45-w-4.13-1)/2.72)
   for(let i=0;i<n;i++)bays.push(X(through?4.5+i*2.72:2*half-2.36-i*2.72))
 }

 const pumps=[],routes=[],places=[],entrances=[],exits=[],lanes=[]
 const point=(u,v)=>[X(u),Z(v)]
 function space(kind,u,v,heading){
   places.push({kind,pumpId:pumps.length+1,x:X(u),z:Z(v),angle:side*heading})
 }
 function port(u,v=0,width=4.8){
   return {kind:'driveway',x:X(u),z:Z(v),width}
 }
 // Route segments track the rear axle. Straight sections join circular arcs
 // tangentially. Angles start at the inward street normal and increase toward +X.
 function line(u,v,a,b){
   return {start:point(u,v),end:point(a,b)}
 }
 function arc(u,v,radius,start,end){
   return {center:point(u,v),radius,start:side*start,end:side*end,side}
 }
 const pi=Math.PI
 let canopy
 if(across){
   // The queue and the filling position both fit between the two corner arcs.
   entrances.push(port(4.55))
   exits.push(port(22.45))
   routes.push([line(4.55,0,4.55,.45),arc(9.75,.45,5.2,0,pi/2),
     line(9.75,5.65,17.25,5.65),arc(17.25,.45,5.2,pi/2,pi),line(22.45,.45,22.45,0)])
   space('queue',11.25,5.65,pi/2)
   space('fuel',17.35,5.65,pi/2)
   pumps.push({id:1,x:X(16.35),z:Z(8.2)})
   const bend=.45+5.2*pi/2
   lanes.push({pumpId:1,route:0,entry:0,exit:0,queue:0,fuel:1,
     queueAt:bend+.1,fuelAt:bend+6.2})
   canopy={x:X(16.25),z:Z(7.25),yaw:0,w:9.2,d:7.85}
 }else{
   // On each two-pump island the near dispenser serves the walk side,
   // the far one serves the opposite side. No lane has two fuel stops.
   const first=through?(market?20.75:6.9):market?8.7:4.6
   const pitch=through&&!market?6.55:10.2
   const stop=gated?11.8:10.65
   const turn=market?20.5:13.7,radius=5.4
   const outlet=market?32.65:23.45
   if(!through)exits.push(port(outlet))
   for(let i=0;i<count;i++){
     const column=market?Math.floor(i/2):i
     const far=market&&i%2===1
     const island=first+pitch*column
     const walkSide=market?!far:!through&&i===1
     const lane=island+(walkSide?-2.55:2.55)
     const v=stop+(far?6.5:0)
     entrances.push(port(lane,0,market?4:4.8))
     if(through){
       exits.push(port(lane,2*edge,market?4:4.8))
       routes.push([line(lane,0,lane,2*edge)])
     }else{
       // Only the collector beyond the last fuel stop is shared.
       routes.push([line(lane,0,lane,turn),
         arc(lane+radius,turn,radius,0,pi/2),
         line(lane+radius,turn+radius,outlet-radius,turn+radius),
         arc(outlet-radius,turn,radius,pi/2,pi),line(outlet,turn,outlet,0)])
     }
     lanes.push({pumpId:i+1,route:i,entry:i,exit:through?i:0,queue:places.length,fuel:places.length+1,
       queueAt:stop-6.15-1.4,fuelAt:v-1.4,...(through?{}:{yieldAt:turn-3,merge:'return'})})
     space('queue',lane,stop-6.15,0)
     space('fuel',lane,v,0)
     pumps.push({id:i+1,x:X(island),z:Z(v-1),serviceSide:Math.sign(X(lane)-X(island))})
   }
   const span=count===1?0:pitch
   canopy={x:X(first+span/2+(market||!through?0:1.25)),z:Z(stop-.68+(market?3.25:0)),
     yaw:0,w:span+(market?9.4:8.4),d:market?14.1:7.65}
 }
 entrances.push({kind:'walk',x:X(1.68),z:edge,width:1.66})
 // The next car can pull up while its predecessor is still using the outlet.
 for(const lane of lanes)lane.clearAt=lane.fuelAt+6
 const flow={version:2,through,entries:entrances.slice(0,-1),exits,routes,places,lanes,reference:'rear-axle',axleToCenter:1.4}
 return {title:brand+' · '+count+(count===1?' pump':' pumps')+' · '+layout+(gated?' · Gated':''),
   fenceStyle,doorStyle:'flush',windowStyle:brand==='Grove'?'transom':'picture',
   station:{brand,layout,across,pumps,canopy,sign,side,gated,entrances,bays,flow},plot:[2*half,2*edge],
   blocks,holes,w,d,x,z,entry,parking:'pad',parkX:entrances[0].x,parkZ:places[1].z,
   palette:{wall,accent,roof,stripe,trim:'#fffdf6',shutter:'#263644',safety:'#ffb928'}}
}
function viable(p){
 const {pumps,canopy,flow,gated,across,side}=p.station
 const [half,edge]=p.plot.map(n=>n/2)
 if(gated&&(pumps.length!==4||flow.through)||Math.abs(canopy.x)+canopy.w/2>half-.32||
    Math.abs(canopy.z)+canopy.d/2>edge-.5)return false
 const hx=across?2.04:.81,hz=across?.81:2.04
 return pumps.every(({x,z},i)=>{
   const u=across?x+side*.32:x,v=across?z:z-.32
   return p.blocks.every(b=>Math.abs(u-b.x)>hx+b.w/2+.4||Math.abs(v-b.z)>hz+b.d/2+.4)&&
     pumps.slice(i+1).every(o=>Math.hypot(x-o.x,z-o.z)>6)
 })&&flow.places.every(({x,z},i,all)=>Math.abs(z)+2.4<edge&&Math.abs(x)+2.4<half&&
   all.slice(i+1).every(other=>Math.abs(x-other.x)>(across?5.5:2.4)||Math.abs(z-other.z)>(across?2.4:5.5)))
}
registerHouseType({number:4,slug:'petrol-pumps',name:'Petrol Pumps',starter:true,count:3,plan,viable})
})()
