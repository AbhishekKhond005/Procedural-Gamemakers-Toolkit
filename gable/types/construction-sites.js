(()=>{
// Dimensions in Gable scene units. Keep an unobstructed lane in front of
// the works, with the container doors facing the unloading end of the yard.
const colors=['#255ca2','#b24530','#327578','#be7430','#365984','#697451']

// Subtract occupied rectangles from the possible locations for the next
// delivery. The free strips may overlap, so remove contained strips.
function exclude(free,[left,back,right,front]){
 const next=[]
 for(const box of free){
   const [x,z,u,v]=box
   if(right<=x||left>=u||front<=z||back>=v){next.push(box);continue}
   if(x<left)next.push([x,z,left,v])
   if(right<u)next.push([right,z,u,v])
   if(z<back)next.push([x,z,u,back])
   if(front<v)next.push([x,front,u,v])
 }
 return next.filter(([x,z,u,v],i)=>!next.some(([a,b,c,d],j)=>
   i!==j&&x>=a&&z>=b&&u<=c&&v<=d&&(j<i||x>a||z>b||u<c||v<d)))
}

// Each slot replays this shuffle from the batch seed, even on a retry.
function shuffled(values,r){
 for(let i=values.length-1;i>0;i--){
   // Consecutive manual seeds have nearly identical first high bits.
   const j=Math.floor(r()*65536)%(i+1)
   ;[values[i],values[j]]=[values[j],values[i]]
 }
 return values
}

function yard(site,half,edge,slot,batchRandom,r){
 const {pit,frame,containers,toilets,side}=site
 const obstacles=[]
 function block(x,z,w,d){obstacles.push([x-w/2,z-d/2,x+w/2,z+d/2])}
 if(pit)block(pit.x,pit.z,pit.w+.8,pit.d+.8)
 if(frame)block(frame.x,frame.z,frame.w+1,frame.d+1)
 for(const c of containers)if(!c.y){
   if(c.yaw)block(c.x+side*.88,c.z,c.length+2.12,2.95)
   else block(c.x,c.z+.88,2.95,c.length+2.12)
 }
 for(const t of toilets)block(t.x,t.z+.86,1.64,3.25)
 // The entrance stays street-facing. Avoid directing the unloading lane
 // into a cabin or the doors of a transverse container.
 const approach=shuffled([-2,-1,1,2],batchRandom)[slot]
 const direction=Math.sign(approach)
 let reach=half-4.8
 for(const [x,,u,v] of obstacles){
   const near=direction>0?x:-u
   if(v>4.11&&near>0)reach=Math.min(reach,near-2.43)
 }
 const fraction=(Math.abs(approach)===1?0:.55)+r()*.45
 const entry=direction*(.72+fraction*(reach-.72))
 // Leave a walking route across the front of the cut and the steelwork.
 block(0,3.52,2*half,1.18)
 block(entry,(edge+4.11)/2,4.86,edge-4.11)
 block(entry-side*3.46,edge-.57,1.92,1.14)
 block(entry+side*2.83,edge-.86,1.18,1.72)
 let free=[[-half+.52,-edge+.52,half-.52,edge-.52]]
 for(const box of obstacles)free=exclude(free,box)

 // Vary long stock and aggregates independently of the entrance and stage.
 const count=shuffled([1,2,2,3],batchRandom)[slot]
 const aggregates=shuffled([['sand'],['gravel'],['sand','gravel'],['sand','gravel']],batchRandom)[slot]
 const orders=[],bundles=shuffled([['Pipe',5.06],['Rebar',5.65],['Timber',4.94]],r)
 for(const [kind,w] of bundles.slice(0,count)){
   orders.push({kind,w,d:1.46,bundle:true})
 }
 for(const kind of aggregates){
   const radius=1.28+r()*.44
   orders.push({kind,radius,w:2.56*radius+.26,d:2.2*radius+.3})
 }
 orders.sort((a,b)=>b.w*b.d-a.w*a.d)
 orders.push({kind:'Bench',w:2.58,d:1.42},{kind:'Reels',w:1.24,d:2.52})
 if(frame&&pit)orders.push({kind:'Cement',w:1.66,d:1.66})
 for(let i=0;i<4;i++)orders.push({kind:'Crate',w:1.06,d:1.06})

 const items=[]
 for(const order of orders){
   let best,score=-Infinity
   for(const [left,back,right,front] of free)for(const turn of order.bundle?[false,true]:[false]){
     const [w,d]=turn?[order.d,order.w]:[order.w,order.d]
     if(right-left<w||front-back<d)continue
     for(let i=0;i<3;i++){
       const x=left+w/2+r()*(right-left-w),z=back+d/2+r()*(front-back-d)
       let value=r()
       for(const a of items){
         if(order.radius&&a.radius||order.bundle&&a.bundle){
           const gap=Math.hypot(Math.max(0,Math.abs(a.x-x)-(a.w+w)/2),Math.max(0,Math.abs(a.z-z)-(a.d+d)/2))
           if(gap<(order.radius?1.25:.85)){value=-Infinity;break}
           value-=Math.max(0,(order.radius?4:2)-gap)
         }
       }
       if(value>score){best={...order,x,z,w,d,turn};score=value}
     }
   }
   // Let Gable retry this seed instead of dropping a delivery or blocking access.
   if(!best)return null
   items.push(best)
   const {x,z,w,d}=best
   free=exclude(free,[x-w/2-.21,z-d/2-.21,x+w/2+.21,z+d/2+.21])
 }
 return {entry,items}
}

function plan({slot,random:r,pick,noFence,batchRandom}){
 const side=r()<.5?-1:1
 const mixed=slot>=2
 const floors=[0,2,2+Math.floor(r()*2),4][slot]
 const width=[23,24,31,34][slot]+r()*1.6,depth=21+r()*1.8
 const half=width/2,edge=depth/2
 const pit=slot===1?null:{
   x:side*(mixed?4.6:-2.1),z:-2.6,w:(mixed?9.7:12)+r()*1.2,d:10.2+r(),
   drop:1.24+r()*.32,run:2.64+r()*.22
 }
 const frame=floors?{
   x:-side*(slot===3?7.95:mixed?7:2),z:-2.85,w:(slot===3?11.7:9.6)+r()*.8,d:9+r(),
   floors,rise:2.84,bays:slot===3?3:2
 }:null
 const long=slot===0||slot===2
 const length=long?10.9728:5.4522
 const cargoX=side*(half-2.05),start=-edge+1.02
 const color=slot===0?colors[0]:pick(colors)
 const container={x:cargoX,z:start+length/2,y:0,length,paint:'accent',serial:100000+Math.floor(899999*r())}
 const containers=[container]
 if(slot===3){
   containers.push({...container,y:2.331,paint:'shutter',serial:container.serial+1})
   containers.push({...container,x:-side*(half-3.95),z:4.02,yaw:side*Math.PI/2,paint:'shutter',serial:container.serial+2})
 }
 const toilets=slot===0?[-1.36,1.64].map(z=>({x:-side*(half-1.27),z})):
   Array.from({length:slot===3?2:1},(_,i)=>({x:side*(half-(slot===2?5.19:1.34)-i*1.29),z:4.05}))
 const site={side,pit,frame,containers,toilets,stage:['Excavation','Steel frame','Foundations and frame','Tower and service trench'][slot]}
 site.yard=yard(site,half,edge,slot,batchRandom,r)
 const title=site.stage+(floors?' · '+floors+' floors':'')
 // Open steel frames have no party walls. Keep them out of facade sharing.
 return {title,site,plot:[width,depth],w:width-1,d:depth-1,blocks:[],holes:[],
   parkX:null,parking:'none',fenceStyle:noFence?'none':'temporary',shutters:containers.length>1,
   palette:{wall:'#c2a47c',accent:color,trim:pick(['#c58b50','#cb985f','#bd885b']),
    roof:pick(['#535f67','#924b37','#435467']),shutter:pick(colors.filter(c=>c!==color))}}
}
registerHouseType({slug:'construction-sites',name:'Construction Sites',number:6,count:4,starter:true,plan,
 viable:p=>!!p.site.yard})
})()
