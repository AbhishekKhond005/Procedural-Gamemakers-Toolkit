(()=>{
// Coordinates are in Gable units. The street is at +Z. The deeper rear
// setback leaves room to approach the service entrance from either side.
const concepts=[
 {name:'Ora',w:6.2,d:6.5,staff:2.2,entry:-1,colors:['#e9c4c0','#efcebc','#dfb9b5']},
 {name:'Muse',w:6.7,d:9.6,staff:2.95,entry:1,colors:['#b7d3cc','#c0d4dd','#c3d4bc']},
 {name:'Lune',w:9.3,d:6.9,staff:2.65,entry:-1,colors:['#e6d5ae','#e7c6ae','#f0d8cd']},
 {name:'Iris',w:8.4,d:8.5,staff:2.8,entry:1,colors:['#d0bfda','#c3cbe1','#e3c6d2']}
]
function plan({slot,random,pick}){
 const style=concepts[slot]
 const w=style.w+random()*.72,d=style.d+random()*.65
 const h=3.12+random()*.23
 const sideSpace=.68+random()*.16,frontSpace=1.03,rearSpace=1.65
 const z=(rearSpace-frontSpace)/2,front=z+d/2,back=z-d/2
 const left=-w/2,right=w/2
 const staffFront=back+style.staff+random()*.2
 const staffLeft=slot===2?right-3.65:left
 const staffRight=slot===3?left+3.9:right
 const staffCenter=(staffLeft+staffRight)/2
 const doorX=staffCenter-style.entry*.72,rearX=staffCenter+style.entry*.65
 const entry=style.entry*(w/2-(slot===3?2.68:1.48))
 const width=1.44,sliding=style.entry<0?'slide-right':'slide-left'
 const holes=[
  {block:'Shop',kind:'door',face:'front',u:entry,y:0,w:width,h:2.32,style:'glass',clear:true,motion:sliding},
  {block:'Shop',kind:'door',face:'back',u:-rearX,y:0,w:.96,h:2.12,style:'flush'}
 ]
 const pier=.37+random()*.12
 function display(from,to){
  if(to-from<.78)return
  holes.push({block:'Shop',kind:'window',face:'front',u:(from+to)/2,w:to-from,
   y:slot===1?.43:.34,h:slot===1?2.07:2.16,clear:true,style:'picture'})
 }
 display(left+pier,entry-width/2-.25)
 display(entry+width/2+.25,right-pier)
 const staff={name:'Staff only',use:'private',rect:[staffLeft,back,staffRight,staffFront]}
 const sales={name:'Showroom',use:'public',rect:[left,staffFront,right,front]}
 // A single continuous room wraps around the staff suite in the wider plans.
 if(slot>=2){
  const x=slot===2?staffLeft:staffRight
  const wing=slot===2?left:right
  const end=slot===2?right:left
  sales.polygon=[[wing,back],[x,back],[x,staffFront],[end,staffFront],[end,front],[wing,front]]
 }
 const wall=pick(style.colors)
 const palette={wall,trim:pick(['#fff3df','#f8eee8','#fff6ef']),roof:pick(['#716369','#59676b','#7d756c']),
  accent:['#874e51','#305859','#99663e','#5b4a68'][slot],shutter:'#574d4c'}
 return {title:style.name,w,d,x:0,z,entry,parkX:null,parking:'none',garage:0,fenceStyle:'none',
  plot:[w+sideSpace*2,d+frontSpace+rearSpace],palette,
  blocks:[{name:'Shop',x:0,z,w,d,h}],holes,
  shop:{style:style.name,panels:slot===0?2:slot===2?4:3,flutes:pick([5,7,9])},
  floorPlans:[{name:'Ground floor',base:0,rooms:[sales,staff],
   doors:[{x:doorX,z:staffFront,w:.96,face:'front'}]}]}
}
registerHouseType({number:5,slug:'jewelry-shop-counteres',name:'Jewelry shops',starter:true,count:4,plan})
})()
