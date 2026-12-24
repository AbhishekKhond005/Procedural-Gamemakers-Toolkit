import {slideGarage} from './garage.js'
import {Group} from 'three'
import {boardTint} from './surfaces.js'

// Leave room for the side fence and for the neighbouring pedestrian gate.
function drivewayPanels(x,width,half,walk){
 const left=x-width/2,right=x+width/2
 const roomLeft=left-(walk.x<x?walk.x+walk.width/2:-half)-.25
 const roomRight=(walk.x>x?walk.x-walk.width/2:half)-right-.25
 if(Math.min(roomLeft,roomRight)>=width/2){
   return [1,-1].map(dir=>({dir,start:x-dir*width/2,travel:-dir*width/2,track:0}))
 }
 // Telescoping panels travel different distances to park beside the same post.
 const dir=roomLeft>roomRight?1:-1
 const count=Math.max(2,Math.ceil(width/Math.max(roomLeft,roomRight)))
 const w=width/count
 return Array.from({length:count},(_,i)=>({
   dir,start:x-dir*width/2+dir*i*w,travel:-dir*(i+1)*w,track:i
 }))
}

// Snapshots saved before types specified their own fence.
function legacyStyle(p,seed){
 if(p.station)return 'concrete'
 if(p.apartments)return p.apartments.compound?'iron':'none'
 return p.w>=13?(seed&1?'iron':'cedar'):(seed&1?'rail':'picket')
}

// All sides are drawn in local X, keeping the fence just inside the plot edge.
export function enclose(p,seed,anchors,plot,box,world){
 const style=p.fenceStyle??legacyStyle(p,seed)
 if(style==='none')return {style,runs:[],gates:[],leaves:[]}
 const iron=style==='iron',cedar=style==='cedar',picket=style==='picket',concrete=style==='concrete'
 const large=iron||cedar||concrete
 const height=concrete?1.58:iron?1.48:cedar?1.37:picket?.87:.95
 const post=concrete?.28:iron?.32:cedar?.18:.14
 const half=p.plot[0]/2-.24,edge=p.plot[1]/2-.24
 const gates=[],runs=[],leaves=[]
 const group=new Group()
 group.name='Perimeter';plot.add(group)
 const front=new Group()
 front.position.z=edge;group.add(front)
 const part=(parent,name,key,...args)=>{
   const m=box(name,key,...args,parent)
   if(['Cedar slat','Picket','Timber rail','Picket rail'].includes(name)){
     const {x,y,z}=m.position
     m.userData.tint=boardTint(x+parent.position.x,y,z+parent.position.z+(seed&255))
   }
   // The continuous rail and gate envelopes below define the map barrier.
   m.userData.boundary=true
   return m
 }
 function column(parent,x,entry=false){
   const h=height+(entry?.16:.06),size=post+(entry?.05:0)
   const material=concrete?'stucco':iron?'stone':cedar?'iron':picket?'trim':'wood'
   part(parent,'Fence post',material,x,h/2,0,size,h,size)
   part(parent,'Post cap',iron?'trim':cedar?'cedar':'shutter',x,h+.025,0,size+.065,.07,size+.065)
   if(entry){
     part(parent,'Gate collar',large?'iron':'shutter',x,h-.12,0,size+.024,.075,size+.024)
     if(large){
       part(parent,'Gate lantern','gold',x,h+.16,0,.13,.2,.13)
       part(parent,'Lantern cap','iron',x,h+.275,0,.21,.04,.21)
     }
   }
 }
 function panel(parent,a,b){
   const w=b-a,x=(a+b)/2
   if(concrete){
     part(parent,'Perimeter wall','stucco',x,.74,0,w,1.48,.18)
     part(parent,'Wall base','shutter',x,.14,0,w,.28,.2)
     part(parent,'Wall cap','roof',x,1.525,0,w,.09,.23)
   }else if(iron){
     part(parent,'Garden wall','stone',x,.39,0,w,.78,.22)
     part(parent,'Wall footing','shutter',x,.085,0,w,.17,.25)
     part(parent,'Coping','trim',x,.8,0,w,.09,.27)
     for(const y of [.93,1.37])part(parent,'Iron rail','iron',x,y,0,w,.047,.065)
     const n=Math.ceil(w/.24)
     for(let j=0;j<n;j++){
       const u=a+w*(j+.5)/n
       part(parent,'Baluster','iron',u,1.165,0,.046,.66,.046)
     }
   }else if(cedar){
     for(let j=0;j<7;j++)
       part(parent,'Cedar slat',j===0||j===5?'wood':'cedar',x,.16+j*.184,0,w,.158,.085)
     part(parent,'Top rail','iron',x,1.33,0,w,.065,.12)
   }else if(picket){
     for(const y of [.24,.63])part(parent,'Picket rail','trim',x,y,-.042,w,.088,.06)
     const n=Math.max(1,Math.round(w/.235))
     for(let j=0;j<n;j++){
       const u=a+w*(j+.5)/n
       const h=.78+.08*Math.cos((j+.5)*Math.PI*2/n)
       part(parent,'Picket','trim',u,h/2+.035,.01,.128,h-.07,.055)
     }
   }else{
     for(const y of [.23,.53,.83])part(parent,'Timber rail',y===.83?'shutter':'cedar',x,y,0,w,.145,.086)
   }
 }
 function run(x,z,angle,length,startPost,endPost){
   if(length<=0)return
   if(world){
     const dx=Math.round(Math.cos(angle)),dz=-Math.round(Math.sin(angle))
     function connect(u,n,span){
       segment(x+dx*u,z+dz*u,Math.atan2(-n[1],n[0]),span,false,false)
     }
     for(const [a,b] of world.fence([x,z],[dx,dz],length,connect)){
       segment(x+a*dx,z+a*dz,angle,b-a,a>0||startPost,b<length||endPost)
     }
   }else segment(x,z,angle,length,startPost,endPost)
 }
 function segment(x,z,angle,length,startPost,endPost){
   const parent=new Group()
   parent.position.set(x,0,z);parent.rotation.y=angle;group.add(parent)
   const n=Math.max(1,Math.ceil(length/(large?2.65:2.15)))
   for(let j=0;j<=n;j++){
     const u=length*j/n
     if(j===0?startPost:j===n?endPost:true)column(parent,u)
     if(j<n)panel(parent,u,length*(j+1)/n)
   }
   const dx=Math.round(Math.cos(angle))*length,dz=-Math.round(Math.sin(angle))*length
   runs.push([x,z,x+dx,z+dz,post])
 }
 function gate(kind,x,width){
   const double=kind==='driveway',sliding=double&&!p.station
   // The walk gate hinges away from the bend in the path.
   const panels=sliding?drivewayPanels(x,width,half,entries.find(e=>e.kind==='walk')):
     (double?[1,-1]:[Math.sign(p.entry)||1]).map(dir=>({dir,start:x-dir*width/2}))
   const w=width/panels.length
   const trackGap=.062,offset=post/2+.105
   const spread=sliding?panels.at(-1).track*trackGap:0
   const gate={kind,x,z:sliding?edge-offset-spread/2:edge,width,open:false,
     leaves:panels.length,depth:sliding?spread+.08:.11}
   gates.push(gate)
   for(const side of [-1,1])column(front,x+side*(width+post+.05)/2,true)
   for(const {dir,start,travel,track} of panels){
     const pivot=new Group()
     pivot.name=kind+' gate';pivot.position.set(start,0,edge)
     pivot.userData={gate,dir,w,h:height+.12,t:0}
     group.add(pivot);leaves.push(pivot)
     // Slim the sliding frames to clear each other on parallel tracks.
     const thickness=sliding?.28:1
     const add=(name,key,u,y,z,ww,hh,dd)=>part(pivot,name,key,dir*u,y,z*thickness,ww,hh,dd*thickness)
     const frame=large?'iron':picket?'shutter':'wood'
     if(sliding){
       const dz=-offset-track*trackGap
       pivot.position.z+=dz
       pivot.userData.slideDistance=travel
       part(front,'Gate track',frame,start+(dir*w+travel)/2,.015,dz,w+Math.abs(travel),.024,.042)
       for(const u of [.064,w-.064])add('Gate roller',frame,u,.059,0,.11,.064,.15)
     }
     const top=height-.11
     for(const u of [.064,w-.064])add('Gate stile',frame,u,(top+.16)/2,0,.074,top,.09)
     for(const y of [.19,top])add('Gate rail',frame,w/2,y,-.015,w-.066,.083,.095)
     if(concrete){
       for(let i=0;i<3;i++)add('Gate bar',i===2?'accent':'zinc',w/2,.48+i*.34,0,w-.12,.13,.078)
       add('Reflector','line',w/2,1.16,.044,.34,.075,.014)
     }else if(cedar){
       for(let j=0;j<6;j++)add('Cedar gate','cedar',w/2,.32+j*.165,.018,w-.19,.137,.065)
     }else if(iron||picket){
       const n=Math.ceil(w/(iron?.21:.19))
       for(let j=0;j<n;j++){
         const f=(j+.5)/n,u=.11+(w-.22)*f
         const across=sliding?(start+dir*u-x)/width+.5:f
         const crown=Math.sin(across*Math.PI)*.16
         const end=height+crown
         add('Gate upright',iron?'iron':'trim',u,(end+.09)/2,.046,iron?.05:.112,end-.09,.05)
         if(iron)add('Brass detail','gold',u,top-.18,.047,.072,.072,.072).rotation.z=Math.PI/4
       }
     }else{
       add('Gate rail','cedar',w/2,.5,0,w-.15,.12,.06)
       const span=w-.21,rise=top-.19
       add('Gate brace','shutter',w/2,(top+.19)/2,.07,Math.hypot(span,rise),.085,.055).rotation.z=dir*Math.atan2(rise,span)
     }
     if(!spread||track===panels.length-1)add('Latch',large?'gold':'iron',w-.105,top-.095,.098,.12,.085,.07)
   }
 }
 const entries=p.station?[...p.station.entrances]:[{kind:'walk',x:anchors.pathEdge[0],width:p.apartments?1.98:1.56}]
 if(!p.station&&anchors.drivewayEdge)entries.push({kind:'driveway',x:anchors.drivewayEdge[0],width:p.apartments?(p.parking==='front'?5.6:3.98):p.garage?p.garage-.34:3.2})
 const flow=p.station?.flow
 if(flow?.version===2&&p.station.gated)entries.push(...flow.exits)
 const exits=flow?.through?flow.exits:[]
 let back=-half
 for(const {x,width} of [...exits].sort((a,b)=>a.x-b.x)){
   run(back,-edge,0,x-width/2-back,true,true)
   back=x+width/2
 }
 run(back,-edge,0,half-back,true,true)
 for(const x of [-half,half])run(x,-edge,-Math.PI/2,2*edge,false,true)
 if(p.station&&!p.station.gated)return {style,runs,gates,leaves}
 let left=-half
 for(const {kind,x,width} of entries.sort((a,b)=>a.x-b.x)){
   run(left,edge,0,x-width/2-left,false,false)
   gate(kind,x,width)
   left=x+width/2
 }
 run(left,edge,0,half-left,false,false)
 return {style,runs,gates,leaves}
}

export function moveLeaf(pivot,dt){
 const a=pivot.userData,open=a.gate?a.gate.open:a.open
 if(a.t===+open)return false
 a.t=Math.min(1,Math.max(0,a.t+dt*(open?1:-1)*(a.garage?.56:a.gate?1.12:1.48)))
 const progress=a.t*a.t*(3-2*a.t)
 pivot.quaternion.copy(a.closed)
 if(a.slideDistance){
   pivot.position.copy(a.origin)
   pivot.translateX(a.slideDistance*progress)
 }else if(a.garage)slideGarage(pivot,progress)
 else pivot.rotateY(progress*(a.swing??Math.PI/2)*(a.dir||1))
 pivot.syncLeaf?.()
 return true
}
