import {metres,squareMetres,sceneUnits,dimensions,unitMetadata,unitsPerMetre} from '../../shared/units.js'
import {routePoints,routePose,routeLength} from './station-routing.js'

// Ground-level circulation diagram. Keep sample traffic out of map exports.
export function trafficPlan(p,{width,depth,layers},active){
 const {flow,pumps,bays,sign,side}=p.station
 const c=document.createElement('canvas'),ctx=c.getContext('2d')
 const scale=active?32:48,pad=active?4.1:1.55
 c.width=Math.ceil((width+pad*2)*scale)
 c.height=Math.ceil((depth+pad*2)*scale)
 ctx.translate(c.width/2,c.height/2)
 ctx.scale(scale,scale)
 function layer(key,color){
   ctx.fillStyle=color
   for(const polygon of layers[key]){
     ctx.beginPath()
     for(const ring of polygon){
       ctx.moveTo(...ring[0])
       for(const point of ring.slice(1))ctx.lineTo(...point)
       ctx.closePath()
     }
     ctx.fill('evenodd')
   }
 }
 const ink='#203d42',blue='#1273a0'
 function label(text,x,z,size,color='#ffffff'){
   ctx.fillStyle=color
   ctx.font='bold '+size+'px Arial'
   ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillText(text,x,z)
 }
 function at({x,z,angle},draw){
   ctx.save();ctx.translate(x,z);ctx.rotate(angle)
   draw()
   ctx.restore()
 }
 function rect(x,z,w,h,color,r=0){
   ctx.fillStyle=color;ctx.beginPath()
   ctx.roundRect(x-w/2,z-h/2,w,h,r);ctx.fill()
 }
 layer('plot','#d9dfd4')
 layer('driveway','#e7eaeb')
 layer('paths','#f4cc87')
 layer('footprint','#658780')
 layer('fence',ink)
 for(const b of p.blocks){
   const name=({Restrooms:'WC',Counter:'KIOSK',Market:'MARKET'})[b.name]
   label(name,b.x,b.z,b.name==='Counter'?.62:.9)
 }
 const front=p.z+p.d/2
 rect(p.x+p.entry,front,1.24,.2,ink)
 for(const x of bays){
   const z=front+(flow.through?4.6:-1.68)
   rect(x,z,2.6,5.08,'#c6d4d4')
   label('P',x,z,.9,ink)
 }
 label('SIGN',sign.x,sign.z,.53)
 pumps.forEach(({x,z},i)=>label(String(i+1),x,z,.78))
 const tracks=flow.routes.map(route=>routePoints(route,.12))
 function line(points,color,width){
   ctx.beginPath()
   for(const {x,z} of points)ctx.lineTo(x,z)
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 const green='#007e60'
 for(const points of tracks)line(points,'#b7dbea',2.4)
 for(const [i,points] of tracks.entries()){
   const lane=flow.lanes?.[i]
   const color=active?active===lane?green:'#738e9d':blue
   if(!active||lane===active)line(points,color,.13)
   for(let j=8;j<points.length;j+=20){
     if(active&&active!==lane)break
     if(!active&&lane?.merge&&i>0&&Math.abs(points[j].angle)>=Math.PI/2)break
     at(points[j],()=>{
       ctx.fillStyle=color;ctx.beginPath()
       ctx.moveTo(0,-.52);ctx.lineTo(.42,.36);ctx.lineTo(-.42,.36);ctx.fill()
     })
   }
   if(lane?.merge){
     const {x,z}=routePose(flow.routes[i],lane.yieldAt+3.95)
     for(let j=-3;j<=3;j++)rect(x+j*.38,z,.25,.23,ink)
   }
   const ports=[[lane?'IN '+lane.pumpId:'IN',points[0]]]
   if(!lane?.merge||i===(active?.route??0))ports.push(['OUT',points.at(-1)])
   for(const [name,{x,z}] of ports){
     rect(x,z+Math.sign(z)*.75,2.7,1.1,color,.27)
     label(name,x,z+Math.sign(z)*.75,.7)
   }
 }
 function car(place,moving=false){
   const queue=place.kind==='queue'
   at(place,()=>{
     rect(0,0,1.9,4.8,moving?green:queue?'#ffb438':'#d7e6ed',.36)
     rect(0,-1.1,1.52,.62,ink,.12)
     rect(0,1.41,1.46,.38,ink,.09)
     for(const i of [-1,1]){
       rect(i*.59,2.23,.49,.12,'#cc524a')
       rect(i*.59,-2.21,.49,.14,'#ffffff')
     }
   })
   const tag=place.pumpId?(queue?'Q':'P')+place.pumpId:queue?'WAIT':'FUEL'
   label(moving?String(active.pumpId):tag,place.x,place.z,
     moving ? .89 : place.pumpId ? .76 : .54,moving?'white':ink)
 }
 for(const place of flow.places){
   const queue=place.kind==='queue'
   at(place,()=>{
     rect(0,0,2.95,5.32,queue?'#ec9829':blue,.16)
     rect(0,0,2.72,5.1,queue?'#ffe2a4':'white',.09)
   })
   if(!active||place.pumpId!==active.pumpId)car(place)
 }
 label('WALK',side*(1.68-width/2),depth/2+.73,.51,ink)
 if(active){
   const route=flow.routes[active.route],length=routeLength(route)
   const background=document.createElement('canvas')
   background.width=c.width;background.height=c.height
   background.getContext('2d').drawImage(c,0,0)
   c.seek=fraction=>{
     // Snap briefly to each decision point so a drag can inspect the exact stop.
     let distance=fraction*length
     let stage=distance<active.queueAt?'Approach':distance<active.fuelAt?'Pull in':'Exit'
     for(const [stop,name] of [[active.queueAt,'Queue'],[active.fuelAt,'Fuel'],[active.yieldAt,'Yield']]){
       if(stop!=null&&Math.abs(distance-stop)<.48){
         distance=stop;stage=name
       }
     }
     ctx.save();ctx.resetTransform();ctx.clearRect(0,0,c.width,c.height)
     ctx.drawImage(background,0,0);ctx.restore()
     if(distance>=active.fuelAt)car(flow.places[active.queue])
     car(routePose(route,distance,flow.axleToCenter),true)
     return stage+' · '+metres(distance).toFixed(1)+' / '+metres(length).toFixed(1)+' m'
   }
 }
 return c
}
