(() => {
const palettes=[
 ['#ead0a4','#824535','#fff4db','#21675f','#34585a'],
 ['#e2e3d6','#354961','#fff8eb','#b75537','#334457'],
 ['#c48466','#384958','#ffe7c5','#326373','#393e4e'],
 ['#f0e3cf','#526567','#fffaf2','#b8763b','#425d54'],
 ['#b3c9c5','#724844','#fff3da','#a84532','#365065'],
 ['#dfb18a','#454453','#fff5d9','#65434a','#47445a']
]
const styles=['Garden walk-up','Brick court','Park terraces','Skyline residences']
function plan({slot,random:r,batchRandom:batch,noFence}){
 // Shuffle features separately to keep batches varied even for consecutive seeds.
 function shuffle(values){
   for(let i=values.length-1;i>0;i--){
     const j=Math.floor(batch()*(i+1))
     ;[values[i],values[j]]=[values[j],values[i]]
   }
   return values
 }
 batch();batch();batch()
 const parking=shuffle(['none',...shuffle(['front','side','back','basement']).slice(0,3)])[slot]
 const style=shuffle([0,1,2,3])[slot],premium=style>=2
 const terrace=shuffle([true,true,false,false])[slot]
 const [wall,roof,trim,accent,shutter]=shuffle([...palettes])[slot]
 const compound=shuffle([true,false,false,true])[slot]&&!noFence
 const floors=slot+2,storey=3.1,height=storey*floors
 const side=r()<.5?-1:1
 const unitWidth=6.8+slot*.36+r()*.25,core=3.6
 const entry=(r()<.5?-1:1)*(.28+.18*r())
 const w=2*unitWidth+core,d=10.3+slot*.2+r()*.28
 const extra=({none:0,front:0,side:10.9,back:4.4,basement:4.6})[parking]
 const front=parking==='front'?8.7:parking==='basement'?7.2:compound?5.2:2.25
 const rear=parking==='back'?12.6:parking==='basement'?10.2:3.2
 const plot=[w+4+extra,d+front+rear]
 const x=-side*extra/2,z=(rear-front)/2,fx=x+entry
 const parkX=parking==='none'?null:parking==='front'?x+side*(w/2-3.45):
    x+side*(w/2+(parking==='side'?9.15:3.25))
 const parkZ=parking==='front'?z+d/2+1.85:parking==='back'?z-d/2-4.5:
   parking==='basement'?plot[1]/2-19.5:z-d/2+.25
 const roofForm=terrace?'terrace':r()<.5?'hip':'gable'
 const blocks=[],holes=[],units=[]
 // Room rectangles are [west, rear, east, front] in plot coordinates.
 const back=z-d/2,street=z+d/2
 for(const dir of [-1,1]){
   const inner=fx+dir*core/2,outer=x+dir*w/2,width=Math.abs(outer-inner)
   function rect(a,b,c,e){
     const ends=[inner+dir*a,inner+dir*c]
     return [Math.min(...ends),back+b,Math.max(...ends),back+e]
   }
   const bath=2.45,kitchen=2.7
   units.push({dir,rooms:{
     bathroom:rect(0,0,bath,3.5),bedroom:rect(bath,0,width,3.5),
     passage:rect(0,3.5,width,4.75),hall:rect(0,4.75,width-kitchen,d),
     kitchen:rect(width-kitchen,4.75,width,d)
   }})
 }
 for(let i=0;i<floors;i++){
   const name='Level '+(i+1)
   blocks.push({name,x,z,w,d,h:storey,base:i*storey,pitch:.38,axis:'x'})
   function opening(face,u,room,width,h=1.42,y=.88,kind='window'){
     const o={block:name,face,u,room,w:width,h,y,kind}
     if(room==='balcony')o.style='slider'
     if(room==='bathroom'||room==='landing')o.style='picture'
     holes.push(o)
   }
   if(i===0)opening('front',entry,'lobby',1.28,2.25,0,'door')
   else opening('front',entry,'landing',1.66,1.98,.52)
   opening('back',-entry,'stairs',1.23,1.48,.89)
   for(const {dir,rooms} of units){
     const center=([a,,b])=>(a+b)/2-x
     const balcony=i>0&&(premium||style===1||dir===Math.sign(entry))
     opening('front',center(rooms.hall),balcony?'balcony':'hall',balcony?2.48:2.35,balcony?2.32:1.54,balcony?.06:.78)
     opening('front',center(rooms.kitchen),'kitchen',1.36,1.17,1.12)
     opening('back',-center(rooms.bathroom),'bathroom',.98,.8,1.43)
     opening('back',-center(rooms.bedroom),'bedroom',1.96)
     const face=dir===1?'right':'left'
     opening(face,dir*(d/2-1.75),'bedroom',1.38)
     opening(face,-dir*(d/2-2.36),'kitchen',1.24,1.17,1.12)
   }
 }
 const bays=[]
 function row(cx,cz,n,across=false,y=0){
   for(let j=0;j<n;j++){
     const delta=(j-(n-1)/2)*2.65
     bays.push({x:cx+(across?0:delta),z:cz+(across?delta:0),across,y})
   }
 }
 if(parking==='front')row(parkX,street+4.5,2)
 if(parking==='side')row(x+side*(w/2+3.65),z,4,true)
 if(parking==='back')row(x,back-9.1,Math.floor(w/2.65))
 if(parking==='basement')for(const dir of [-1,1])row(fx+dir*4.7,back+.15,2,false,-2.75)
 const spaces=bays.length
 const title=styles[style]+' · '+floors+' floors · '+(spaces?spaces+' '+parking+' spaces':'No parking')
 return {title,apartments:{floors,storey,height,core,units,style,premium,compound,bays,side},
   fenceStyle:compound?'iron':'none',doorStyle:premium?'glass':style===1?'craftsman':'classic',
   windowStyle:['sash','grid','casement','transom'][style],
   blocks,holes,w,d,x,z,entry,plot,parkX,parkZ,parking,roofForm,
   palette:{wall,roof,trim,accent,shutter},shutters:false}
}
function viable(p){
 const {floors,units,bays,core}=p.apartments
 if(floors<2||floors>5||core<3.2||p.blocks.length!==floors)return false
 const minimum={bedroom:[3,3],hall:[3,3],kitchen:[2,2.4],bathroom:[1.8,2],passage:[1,1.1]}
 for(const {rooms} of units){
   for(const [name,[width,depth]] of Object.entries(minimum)){
     const [x,z,u,v]=rooms[name]
     if(u-x<width||v-z<depth)return false
   }
 }
 // Every outside opening must fit the room it serves, on every storey.
 // In particular, no clear pane can straddle a bathroom partition.
 for(const block of p.blocks){
   const windows=p.holes.filter(o=>o.block===block.name&&o.kind==='window')
   if(windows.filter(o=>o.room==='bathroom').length!==units.length)return false
   for(const o of windows){
     if(o.room==='stairs'||o.room==='landing')continue
     const side=o.face==='left'||o.face==='right'
     const center=(side?p.z:p.x)+(['right','back'].includes(o.face)?-o.u:o.u)
     const fits=units.some(({rooms,dir})=>{
       if(side&&dir!==(o.face==='right'?1:-1))return false
       const [x,z,u,v]=rooms[o.room==='balcony'?'hall':o.room]
       return center-o.w/2>=(side?z:x)+.15&&center+o.w/2<=(side?v:u)-.15
     })
     if(!fits||o.room==='bathroom'&&(o.face!=='back'||o.y<1.4))return false
   }
 }
 return bays.every(b=>Math.abs(b.x)+(b.across?2.55:1.325)<p.plot[0]/2&&
   Math.abs(b.z)+(b.across?1.325:2.55)<p.plot[1]/2)
}
registerHouseType({number:3,slug:'apartments',name:'Apartments',starter:true,count:4,plan,viable})
})()
