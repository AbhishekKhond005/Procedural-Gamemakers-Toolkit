import {Group} from 'three'

// Wall coordinates run along X on front/back walls, Z on the sides.
// Keep the same hinge and inward swing as the plan's local door symbol.
export const sectionHeight=1.48
export function houseWalls(levels,{root,box,doors,slab,face}){
 for(const {base,height,walls} of levels)for(const {side,line,a,c,door} of walls){
   function panel(name,key,start,end,y,h,depth){
     if(end-start<.001)return
     const mid=(start+end)/2,size=end-start
     const m=box(name,key,side?line:mid,base+y+h/2,side?mid:line,
       side?depth:size,h,side?size:depth)
     m.userData.landscape=true
     // The floor, jambs and ceiling cover these horizontal faces.
     m.userData.embeddedEnds=name!=='Door head'
     if(y===0)slab('Cut edge',key,m.position.x,m.position.z,m.scale.x,m.scale.z,
       base+sectionHeight-.001).userData.landscape=true
   }
   const top=height-.015
   const solid=(a,c)=>panel('Partition','plaster',a,c,0,top,.104)
   if(!door){solid(a,c);continue}
   const {w,face,x,z,open}=door,h=2.05
   const at=side?z:x,left=at-w/2,right=at+w/2
   solid(a,left);solid(right,c)
   if(open)continue
   panel('Partition head','plaster',left,right,h,top-h,.104)
   for(const u of [left,right])panel('Door jamb','wood',u-.025,u+.025,0,h,.125)
   panel('Door head','wood',left-.025,right+.025,h,.05,.125)
   const pivot=new Group()
   pivot.name='Interior door'
   pivot.rotation.y={front:0,back:Math.PI,left:-Math.PI/2,right:Math.PI/2}[face]
   pivot.position.set(x,base,z)
   pivot.translateX(-w/2+.027)
   pivot.userData={w:w-.054,h,open:false,t:0,flush:true}
   root.add(pivot);doors.push(pivot)
   const width=pivot.userData.w
   box('Flush door','wood',width/2,h/2+.006,0,width,h-.012,.045,pivot).userData.landscape=true
   const latch=box('Latch','wood',width-.13,.97,0,.144,.043,.174,pivot)
   latch.userData.landscape=true
   latch.userData.tint=[3.8,3.4,2]
 }
 const stair=levels[0].fixtures.find(f=>f.kind==='stairs')
 if(!stair)return
 const [l,b,r,f]=stair.rect,x=(l+r)/2,rise=levels[1].base
 function part(name,key,...args){
   const m=box(name,key,...args)
   m.userData.landscape=true
   return m
 }
 // Close the exposed slab edges inside the opening.
 for(const z of [b,f])part('Stair fascia','trim',x,rise-.055,z,r-l,.11,.035)
 for(const edge of [l,r])part('Stair fascia','trim',edge,rise-.055,(b+f)/2,.035,.11,f-b)
 // Two runs of nine risers share a half landing. The upper run returns
 // towards the street and finishes level with the upper slab.
 part('Half landing','floor',x,rise/4,b+.45,r-l,rise/2,.9)
 for(let i=0;i<8;i++){
   const z=f-(i+.5)*.25
   const low=rise*(i+1)/18,high=rise*(17-i)/18
   part('Stair tread','floor',x-.47,low/2,z,.94,low,.25)
   part('Stair tread','floor',x+.47,high/2,z,.94,high,.25)
 }
 part('Stair divider','plaster',x,(rise+.85)/2,f-1,.065,rise+.85,2.025)
 // Enclose the exposed side of the return flight and guard the turn.
 part('Stair cheek','plaster',r,rise/2,(b+f)/2,.075,rise,f-b+.025)
 part('Landing guard','trim',x,rise/2+.43,b,r-l,.86,.075)
 part('Landing return','trim',l,rise/2+.43,b+.45,.075,.86,.9)
 // Run a continuous handrail parallel to the tread nosings.
 const low=.86+rise/18,high=.86+rise/2
 for(const edge of [l-.0375,l+.0375]){
   face('Stair parapet','plaster',[[edge,0,f],[edge,0,f-2],
     [edge,high,f-2],[edge,low,f]],root).userData.landscape=true
 }
 part('Stair newel','wood',l,low/2,f,.09,low,.09)
 part('Stair rail','wood',l,(low+high)/2,f-1,.105,.075,Math.hypot(2,high-low)+.05)
   .rotation.x=Math.atan2(high-low,2)
 part('Landing rail','wood',l,high,b+.45,.105,.075,.9)
 part('Landing rail','wood',x,high,b,r-l,.075,.105)
 for(const edge of [l,r])part('Stair guard','trim',edge,rise+.45,(b+f)/2,.075,.9,f-b)
 part('Stair guard','trim',x,rise+.45,b,r-l,.9,.075)
 part('Stair guard','trim',x-.47,rise+.45,f,.94,.9,.075)
 return stair.rect
}
