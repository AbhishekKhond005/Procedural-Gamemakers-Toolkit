import {routePoints,routePose} from './station-routing.js'

export function forecourt(p,{box,slab,paint,detail,face,mesh,leaf,label}){
 const {pumps,side,flow,gated,entrances,bays,across}=p.station
 const [width,depth]=p.plot,edge=depth/2,half=width/2
 const X=u=>side*(u-half),front=p.z+p.d/2,walk=entrances.at(-1)
 const market=pumps.length===4
 const start=flow.through?-edge+.55:market?front:-edge+.52
 const end=gated?edge-.5:edge
 slab('Lawn','zinc',0,0,width,depth,-.018)
 slab('Drive','drive',X((width+1.18)/2),(start+end)/2,width-2.18,end-start,0)
 if(flow.through)for(const port of flow.exits)slab('Drive','drive',port.x,-edge+.275,port.width-.4,.55,0)
 if(gated)for(const port of flow.entries?[...flow.entries,...flow.exits]:entrances.slice(0,2))
   slab('Drive','drive',port.x,edge-.25,port.width-.32,.5,0)
 for(let z=start+4;z<end;z+=4.5)paint('Concrete joint','joint',side*.6,z,width-2.2,.034,.004)
 for(let x=-half+4;x<half-2;x+=4.4)paint('Concrete joint','joint',x,(end+start)/2,.034,end-start,.005)

 // The shop walk stays outside the swept vehicle path, including the
 // approach to the horizontal pull-in. A kerb and posts protect the edge.
 const outer=Math.min(1.68,side*p.x+half-p.w/2-.22)
 const inner=market&&!flow.through?side*bays.at(-1)+half-1.36:
   side*p.x+half+p.w/2+(market?4.65:.22)
 const landing=1.9
 slab('Walk','path',walk.x,(front+edge)/2,1.62,edge-front,.025)
 slab('Landing','path',X((inner+outer)/2),front+landing/2,inner-outer,landing,.028)
 function post(x,z){
   detail('Footway bollard','shutter',x,.44,z,.14,.88,.14)
   detail('Reflector','safety',x,.73,z,.15,.09,.15)
 }
 const stop=gated?edge-2:edge-.3
 const begin=front+landing+.05
 if(stop>begin){
   detail('Kerb','trim',X(2.5),.068,(begin+stop)/2,.14,.136,stop-begin)
   for(let z=begin+.4;z<stop;z+=2.45)post(X(2.5),z)
 }
 for(let u=2.95;u<inner;u+=1.85)post(X(u),front+landing-.1)
 detail('Safety kerb','trim',X((inner+2.5)/2),.07,front+landing-.03,inner-2.5,.14,.14)

 // The market's front apron links parking and the shop without crossing a pump queue.
 for(const x of bays){
   const z=flow.through?front+4.6:front-1.68
   if(!flow.through)slab('Drive','drive',x,front-2.14,2.72,4.28,0)
   for(const s of [-1,1])paint('Bay stripe','line',x+s*1.31,z,.085,5.12)
   detail('Wheel stop','safety',x,.08,z-1.86,1.74,.16,.2)
 }
 function bed(u,z,w,d){
   const x=X(u)
   box('Floor','stucco',x,.17,z,w,.34,d)
   detail('Soil','iron',x,.34,z,w-.15,.04,d-.15)
   const length=Math.max(w,d),n=Math.floor(length/.93)
   for(let j=0;j<n;j++){
     const shrub=mesh('Shrub',leaf,j%3?'leaf':'lime')
     const offset=((j+.5)/n-.5)*length
     shrub.position.set(x+(w>d?offset:0),.62,z+(d>w?offset:0))
     shrub.scale.set(w>d?.59:w*.45,j%2?.7:.54,d>w?.59:d*.46)
   }
 }
 if(across)bed(17.8,-edge+1.16,9.4,1.22)
 else if(flow.through){
   if(!market)bed(3.45,-edge+1.17,4.55,1.2)
   if(market)bed(14.1,edge-6.45,1.75,9.4)
 }else if(flow.lanes)bed(flow.exits[0].x*side+half-5.5,edge-6.1,2.45,8.5)
 else if(!market)bed(11.9,edge-5,4.15,1.6)

 function arrow({x,z,angle}){
   const a=Math.sin(angle),b=-Math.cos(angle)
   const point=(u,v)=>[x+v*a-u*b,.022,z+v*b+u*a]
   paint('Lane arrow','line',x-a*.35,z-b*.35,.23,1.54,.021).rotation.y=-angle
   const head=face('Lane arrow','line',[point(-.64,.4),point(.64,.4),point(0,1.26)])
   head.castShadow=false;head.userData.landscape=true
 }
 for(const [i,route] of flow.routes.entries()){
   const lane=flow.lanes?.[i]
   const curve=routePoints(route,.32)
   if(lane&&flow.lanes.length>1){
     const [x,z]=route[0].start
     paint('Lane number','accent',x,z-1.06,1.24,1.36,.02)
     label(lane.pumpId,x,.029,z-1.06,.95,1.24).rotation.x=-Math.PI/2
     arrow(routePose(route,2.98))
     if(lane.merge){
       const line=routePose(route,lane.yieldAt+3.95)
       for(let j=-3;j<=3;j++)paint('Yield line','line',line.x+j*.38,line.z,.25,.23,.018)
     }
   }else arrow(curve[5])
   if(!lane?.merge||i===0)arrow(curve.at(-6))
   for(const part of route)if(part.center){
     if(lane?.merge&&i>0&&part===route.at(-2))continue
     const points=routePoints([part],.85)
     arrow(points[Math.floor(points.length/2)])
     for(const {x,z,angle} of points){
       const u=Math.cos(angle)*part.side,v=Math.sin(angle)*part.side
       paint('Turning guide','line',x+u*1.93,z+v*1.93,.105,.49,.016).rotation.y=-angle
     }
   }
 }
 for(const {x,z,angle,kind} of flow.places){
   const waiting=kind==='queue',key=waiting?'safety':'line'
   const a=Math.sin(angle),b=-Math.cos(angle)
   function mark(u,v,w,d){
     paint(waiting?'Queue marking':'Fuel bay',key,x+v*a-u*b,z+v*b+u*a,w,d,.016).rotation.y=-angle
   }
   // 5.2 m stop boxes. Amber corners and a hold line identify the queue.
   for(const s of [-1,1])for(const t of [-1,1]){
     mark(s*1.42,t*2.1,.105,1.05)
     mark(s*1.1,t*2.58,.7,.1)
   }
   if(waiting)mark(0,2.58,1.6,.105)
 }
}
