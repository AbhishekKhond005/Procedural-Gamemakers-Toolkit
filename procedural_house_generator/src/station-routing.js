// Station-local metres, measured along the rear axle path from the entry.
function length({start:a,end:b,center,radius}){
 return center?Math.abs(b-a)*radius:Math.hypot(b[0]-a[0],b[1]-a[1])
}
export function routeLength(route){
 return route.reduce((sum,part)=>sum+length(part),0)
}
function sample({start:a,end:b,center,radius,side},t){
 if(center){
   const angle=a+(b-a)*t
   return {angle,x:center[0]-side*radius*Math.cos(angle),z:center[1]-side*radius*Math.sin(angle)}
 }
 const dx=b[0]-a[0],dz=b[1]-a[1]
 return {angle:Math.atan2(dx,-dz),x:a[0]+t*dx,z:a[1]+t*dz}
}
export function routePose(route,distance,offset=0){
 let d=Math.max(0,distance)
 for(const part of route){
   const size=length(part)
   if(d<=size||part===route.at(-1)){
     const {x,z,angle}=sample(part,Math.min(1,d/size))
     return {x:x+offset*Math.sin(angle),z:z-offset*Math.cos(angle),angle}
   }
   d-=size
 }
}
export function routePoints(route,step){
 const points=[]
 let distance=0
 for(const part of route){
   const size=length(part),n=Math.ceil(size/step)
   for(let i=0;i<n;i++)points.push({...sample(part,i/n),distance:distance+size*i/n})
   distance+=size
 }
 points.push({...sample(route.at(-1),1),distance})
 return points
}

// One instance per station. A reservation covers the approach until the
// vehicle actually reaches its dispenser. Only departing cars join the FIFO.
export function stationRouter(flow){
 const slots=flow.lanes.map(lane=>({lane,queue:null,fuel:null}))
 const actors=new Map(),departures=[]
 function release(id){
   const slot=actors.get(id)
   if(!slot)return
   if(slot.queue===id)slot.queue=null
   if(slot.fuel===id)slot.fuel=null
   const i=departures.indexOf(id)
   if(i>=0)departures.splice(i,1)
   actors.delete(id)
 }
 return {
   reserve(id){
     if(id==null)throw new TypeError('Vehicle ID required')
     if(actors.has(id))return actors.get(id).lane
     const available=slots.filter(s=>s.queue===null)
     const slot=available.find(s=>s.fuel===null)||available[0]
     if(!slot)return null
     slot.queue=id
     actors.set(id,slot)
     return slot.lane
   },
   pullForward(id){
     const slot=actors.get(id)
     if(!slot||slot.queue!==id||slot.fuel!==null&&slot.fuel!==id)return false
     slot.fuel=id
     return true
   },
   atPump(id){
     const slot=actors.get(id)
     if(slot&&slot.queue===id&&slot.fuel===id)slot.queue=null
   },
   requestExit(id){
     const slot=actors.get(id)
     if(!slot||slot.fuel!==id||slot.queue===id)return false
     if(!slot.lane.merge)return true
     if(!departures.includes(id))departures.push(id)
     return departures[0]===id
   },
   departing(id,distance){
     const slot=actors.get(id)
     if(!slot||slot.fuel!==id||slot.queue===id)return
     if(slot.lane.merge&&departures[0]!==id)return
     if(distance>=slot.lane.clearAt)slot.fuel=null
   },
   release
 }
}
