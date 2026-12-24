import {Group} from 'three'

// Thin raised metal lettering. The same outlines work without web fonts in
// previews, map thumbnails and offline worlds. Coordinates run bottom to top.
const letters={
 A:[[[0,0],[.5,1],[1,0]],[[.2,.39],[.8,.39]]],
 E:[[[1,0],[0,0],[0,1],[1,1]],[[0,.5],[.8,.5]]],
 I:[[[.5,0],[.5,1]]],L:[[[0,1],[0,0],[1,0]]],
 M:[[[0,0],[0,1],[.5,.35],[1,1],[1,0]]],
 N:[[[0,0],[0,1],[1,0],[1,1]]],
 O:[Array.from({length:21},(_,i)=>[.5+.5*Math.cos(i*Math.PI/10),.5+.5*Math.sin(i*Math.PI/10)])],
 R:[[[0,0],[0,1],[.74,1],[1,.83],[1,.63],[.74,.5],[0,.5]],[[.5,.5],[1,0]]],
 S:[[[1,.87],[.8,1],[.2,1],[0,.84],[0,.65],[.2,.54],[.8,.46],[1,.35],[1,.16],[.8,0],[.2,0],[0,.13]]],
 U:[[[0,1],[0,.22],[.18,.04],[.5,0],[.82,.04],[1,.22],[1,1]]]
}
function hallmark(box,word,x,y,z,size,metal){
 function stroke(points,cx,cy,sx,sy,width){
  for(let i=1;i<points.length;i++){
   const [a,b]=points[i-1],[c,d]=points[i]
   const dx=(c-a)*sx,dy=(d-b)*sy
   box('Inlay',metal,cx+(a+c)*sx/2,cy+(b+d)*sy/2,z,Math.hypot(dx,dy)+.006,width,.034)
    .rotation.z=Math.atan2(dy,dx)
  }
 }
 const start=x-(word.length-1)*size*.59+size*.28
 for(const [i,ch] of [...word.toUpperCase()].entries())
  for(const line of letters[ch])stroke(line,start+i*size*1.18,y-size/2,size*.72,size,size*.083)
 const gx=start-size*1.15
 if(word==='Muse'){
  // Marquise cut with a pair of fine horizontal rules.
  stroke([[-.66,0],[0,.64],[.66,0],[0,-.64],[-.66,0]],gx,y,size,size,.022)
  stroke([[0,-.64],[0,.64]],gx,y,size,size,.019)
  return
 }
 if(word==='Lune'){
  const arc=(a,b)=>Array.from({length:17},(_,i)=>{
   const t=Math.PI*(a+(b-a)*i/16)
   return [.58*Math.cos(t),.58*Math.sin(t)]
  })
  stroke(arc(.36,1.64),gx,y,size,size,.045)
  stroke(arc(.64,1.36),gx+size*.49,y,size,size,.027)
  return
 }
 if(word==='Iris'){
  for(const sign of [-1,1])
   stroke([[0,-.55],[.6*sign,.1],[.57*sign,.45],[0,0],[0,.69]],gx,y,size,size,.023)
  return
 }
 for(const line of [
   [[-1,.24],[-.58,.7],[.58,.7],[1,.24],[0,-.78],[-1,.24],[1,.24]],
   [[-.43,.24],[0,.7],[.43,.24],[0,-.78],[-.43,.24]]
 ])stroke(line,gx,y,size*.6,size*.72,.022)
}

export function jewelryShop(p,{root,box,slab,face,mats,doors,anchors,world}){
 const {w,d,z,entry,shop,plot:[pw,pd]}=p
 const {style,panels,flutes}=shop
 const {h}=p.blocks[0],front=z+d/2,back=z-d/2,left=-w/2,right=w/2
 const [entrance,rear,...windows]=p.holes
 const level=p.floorPlans[0],partition=level.doors[0]
 const [staffLeft,,staffRight,staffFront]=level.rooms[1].rect
 const top=h+.15
 const facade=(name,k,x,y,offset,width,height,depth)=>box(name,k,x,y,front+offset,width,height,depth)
 const gold='gold'
 mats.gold.metalness=.36
 mats.gold.roughness=.31
 mats.clearGlass.opacity=.18
 mats.floor.color.set('#e3d7cb')
 mats.floor.roughness=.39
 anchors.frontDoor=[entry,front]
 anchors.pathEdge=[entry,pd/2]
 anchors.backDoor=[-rear.u,back]

 if(!world)slab('Lawn','plot',0,0,pw,pd,-.018)
 slab('Floor','floor',0,z,w,d,.024)
 slab('Walk','drive',0,(front+pd/2)/2,pw,pd/2-front,.011)
 slab('Walk','drive',0,(back-pd/2)/2,pw,back+pd/2,.011)
 for(const sign of [-1,1]){
  slab('Walk','drive',sign*(pw+w)/4,z,(pw-w)/2,d,.011)
  box('Solid return','stucco',sign*(w/2-.09),h/2,z-.01,.18,h,d-.34)
  box('Skirting','stone',sign*(w/2-.08),.145,z,.2,.29,d)
 }
 const joints=Math.ceil(pw/1.1)
 for(let i=1;i<joints;i++)
  slab('Paver seam','joint',pw*(i/joints-.5),(front+pd/2)/2,.012,pd/2-front,.013)

 // Every leaf has its own local frame and a real opening through the wall.
 function leaf(name,x,at,width,height,glass=false,backFacing=false){
  const pivot=new Group()
  pivot.name=name
  pivot.position.set(x+(backFacing?1:-1)*width/2,0,at)
  if(backFacing)pivot.rotation.y=Math.PI
  pivot.userData={open:false,t:0,w:width,h:height}
  root.add(pivot);doors.push(pivot)
  const part=(label,k,u,y,v,a,b,c)=>box(label,k,u,y,v,a,b,c,pivot)
  if(glass){
   pivot.userData.automatic=true
   pivot.userData.slideDistance=entry<0?width:-width
   part('Sliding glass','clearGlass',width/2,height/2,0,width-.075,height-.09,.012).castShadow=false
   for(const u of [.025,width-.025])part('Edge rail','accent',u,height/2,0,.05,height,.052)
   for(const y of [.065,height-.045])part('Shoe','accent',width/2,y,0,width,.09,.056)
   for(const y of [.88,.94])part('Visibility band','trim',width/2,y,.009,width-.1,.019,.003)
  }else{
   part('Flush panel','accent',width/2,height/2+.012,0,width-.012,height-.024,.064)
   for(const sign of [-1,1]){
    part('Lock plate','iron',width-.13,1.01,sign*.041,.078,.21,.02)
    part('Lever',gold,width-.18,1.02,sign*.079,.16,.032,.06)
   }
  }
 }
 function solidWall(a,b,at,x,width,height,k){
  const l=x-width/2,r=x+width/2
  box('Wall',k,(a+l)/2,h/2,at,l-a,h,.16)
  box('Wall',k,(b+r)/2,h/2,at,b-r,h,.16)
  box('Lintel',k,x,(height+h)/2,at,width,h-height,.16)
  for(const side of [l,r])box('Jamb','trim',side,height/2,at,.053,height,.21)
  box('Head','trim',x,height+.025,at,width+.05,.06,.21)
 }
 solidWall(left,right,back+.08,-rear.u,rear.w,rear.h,'stucco')
 leaf('Rear door',-rear.u,back+.08,rear.w,rear.h,false,true)
 box('Service hood','roof',-rear.u,rear.h+.19,back-.2,1.31,.082,.49)
 solidWall(staffLeft,staffRight,staffFront,partition.x,partition.w,2.12,'trim')
 leaf('Staff door',partition.x,staffFront,partition.w,2.12)
 if(staffRight<right||staffLeft>left){
  const turn=staffRight<right?staffRight:staffLeft
  box('Staff return','trim',turn,h/2,(back+staffFront)/2,.16,h,staffFront-back)
 }
 // Shop window modules use a single clear sheet between bronze reveals.
 let cursor=left
 for(const o of [entrance,...windows].sort((a,b)=>a.u-b.u)){
  const l=o.u-o.w/2,r=o.u+o.w/2,head=o.y+o.h
  facade('Pier','stucco',(cursor+l)/2,h/2,-.09,l-cursor,h,.18)
  facade('Spandrel','stucco',o.u,(head+h)/2,-.09,o.w,h-head,.18)
  cursor=r
  for(const edge of [l,r])facade('Reveal','accent',edge,head/2,-.046,.065,head,.137)
  if(o===entrance)continue
  const dado=facade('Dado','stone',o.u,o.y/2,-.08,o.w,o.y,.22)
  dado.userData.wallSpan={left:l,right:r,sill:o.y}
  facade('Sill',gold,o.u,o.y,.01,o.w+.06,.045,.14)
  facade('Head','accent',o.u,head,-.04,o.w,.06,.12)
  const sheet=face('Show window','clearGlass',[[l,o.y,front-.048],[r,o.y,front-.048],
    [r,head,front-.048],[l,head,front-.048]])
  sheet.castShadow=false
  const count=o.w>2?panels:1
  for(let i=1;i<count;i++){
   const x=l+i*o.w/count
   facade('Mullion','accent',x,(o.y+head)/2,-.04,.05,o.h,.09)
   facade('Brass fillet',gold,x,(o.y+head)/2,.008,.014,o.h,.009)
  }
 }
 facade('Pier','stucco',(cursor+right)/2,h/2,-.09,right-cursor,h,.18)
 leaf('Automatic entrance',entry,front-.25,entrance.w,entrance.h,true)
 facade('Door motor','accent',entry,2.39,.025,entrance.w+.13,.14,.136)
 facade('Sensor','iron',entry,2.38,.106,.16,.061,.045)
 facade('Threshold',gold,entry,.028,-.115,entrance.w,.02,.35)

 // Recessed roof membrane, perimeter cap and paired rainwater leaders.
 box('Ceiling','trim',0,h+.052,z,w,.104,d)
 slab('Roof skin','membrane',0,z,w,d,top)
 for(const s of [-1,1]){
  box('Parapet','stucco',s*(w/2-.085),top+.064,z,.17,.22,d)
  box('Coping','roof',s*(w/2-.085),top+.19,z,.22,.045,d+.04)
  box('Parapet','stucco',0,top+.064,z+s*(d/2-.085),w-.34,.22,.17)
  box('Coping','roof',0,top+.19,z+s*(d/2-.085),w-.35,.045,.22)
  const x=s*(w/2-.28)
  box('Downpipe','zinc',x,top/2,back-.06,.078,top,.085)
  box('Outlet','roof',x,top-.03,back-.064,.16,.19,.16)
  for(const y of [.36,top-.39])box('Band','iron',x,y,back-.055,.102,.038,.116)
 }
 const ribbed=(center,width,high)=>{
  for(let i=0;i<flutes;i++){
   facade('Fluting','trim',center+width*((i+.5)/flutes-.5),high/2,.063,width/flutes*.51,high,.108)
  }
 }
 if(style==='Ora'){
  // Soft blush architraves wrap the two display panes.
  const display=windows[0],span=display.w/panels
  for(let j=0;j<panels;j++){
   const center=display.u-display.w/2+(j+.5)*span
   for(let i=0;i<24;i++){
    const point=t=>[center-span/2*Math.cos(Math.PI*t/24),1.93+.57*Math.sin(Math.PI*t/24)]
    const [x,y]=point(i),[u,v]=point(i+1)
    const arch=face('Arched spandrel','stucco',[[x,y,front+.024],[u,v,front+.024],[u,2.53,front+.024],[x,2.53,front+.024]])
    arch.userData.wallSpan={start:center-span/2,end:center+span/2,height:2.53}
    facade('Arch bead',gold,(x+u)/2,(y+v)/2,.042,Math.hypot(u-x,v-y)+.008,.048,.046).rotation.z=Math.atan2(v-y,u-x)
   }
  }
  facade('Shop awning','trim',entry,2.55,.32,2.06,.108,.73)
  facade('Cornice',gold,0,top+.08,.06,w+.06,.053,.16)
  ribbed(left+.31,.44,2.53)
  hallmark(box,style,0,2.92,front+.045,.34,'accent')
 }else if(style==='Muse'){
  // Narrow stepped crown and tall ribbed pilasters.
  for(let i=0;i<3;i++){
   const width=w-1.35*i
   facade('Parapet','stucco',0,top+.14*i,.035,width,.26,.23)
   facade('Cap',gold,0,top+.134+.14*i,.046,width+.04,.033,.26)
  }
  for(const sign of [-1,1])ribbed(sign*(w/2-.2),.34,top)
  facade('Canopy','accent',0,2.55,.23,w-.48,.105,.57)
  facade('Ribbon',gold,0,2.54,.52,w-.48,.026,.022)
  hallmark(box,style,0,2.96,front+.166,.37,'accent')
 }else if(style==='Lune'){
  // Wide gallery under a pleated, alternating ivory and sorbet sunshade.
  const n=flutes*3
  for(let i=0;i<n;i++){
   const x=(w-.4)*((i+.5)/n-.5),size=(w-.4)/n
   facade('Canvas',i%2?'trim':'stucco',x,2.62,.36,size,.064,.82).rotation.x=.24
   facade('Hem',i%2?'trim':'stucco',x,2.465,.75,size,.123,.044)
  }
  facade('Cornice','trim',0,top+.025,.07,w+.08,.17,.24)
  facade('Pinstripe',gold,0,top-.064,.08,w+.08,.027,.244)
  hallmark(box,style,.4,2.98,front+.04,.32,'accent')
 }else{
  // Asymmetric projecting portal with horizontal brass trim.
  const width=entrance.w+.39
  for(const s of [-1,1])
   facade('Portal','accent',entry+s*(width/2-.076),top/2+.2,.19,.152,top+.4,.46)
  facade('Portal','accent',entry,top+.32,.19,width,.16,.46)
  facade('Brand board','accent',entry,(top+2.43)/2,.19,width-.29,top-2.02,.42)
  hallmark(box,style,entry,(top+2.6)/2,front+.422,.235,gold)
  const end=entry-width/2
  facade('Canopy','trim',(left+end)/2,2.62,.22,end-left,.13,.51)
  ribbed(left+.24,.35,top)
  for(let i=0;i<3;i++)facade('Pinstripe',gold,(left+end)/2,2.9+i*.083,.035,end-left,.025,.078)
 }
 return {style:'none',runs:[],gates:[],leaves:[]}
}
