// Coordinates relative to the header. Distance zero is the start of the bend.
const radius=.4,arc=radius*Math.PI/2
function point(s){
 if(s<=0)return [s,-.12]
 if(s>=arc)return [radius,-.12-radius-(s-arc)]
 return [radius*Math.sin(s/radius),-.12-radius*(1-Math.cos(s/radius))]
}
export function garageTrack(h){
 return [point(-h),...Array.from({length:9},(_,i)=>point(arc*i/8)),point(arc+h+.1)]
}

export function slideGarage(pivot,progress){
 const {h}=pivot.userData,length=h/pivot.children.length
 let s=-h+(h+arc)*progress
 for(const section of pivot.children){
   const [y,z]=point(s)
   section.position.set(0,y,z)
   // Hinge spacing is a straight chord, so a rigid panel travels slightly
   // farther along the curved rail than it does along either straight run.
   if(s+length>0&&s<arc){
     let lo=s+length,hi=lo+arc
     for(let i=0;i<22;i++){
       const mid=(lo+hi)/2,[my,mz]=point(mid)
       if(Math.hypot(my-y,mz-z)<length)lo=mid
       else hi=mid
     }
     s=(lo+hi)/2
   }else s+=length
   const [nextY,nextZ]=point(s)
   section.rotation.x=Math.atan2(nextZ-z,nextY-y)
 }
}
