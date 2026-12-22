import * as T from 'three'

// Rooftop plant, bulkhead, water tanks, chimneys, vents and skylights. Every
// piece sits inside the parapet and is built in world coordinates.
export function roofTenement(ctx){
 const {p,t,root,box,mesh,face,w,d,height,side,floors}=ctx
 const {other,spine,z,bays,frontPitch,roofStyle}=t
 const y0=height+.045
 const inset=.42
 const xmin=-w/2+inset,xmax=w/2-inset,zmin=-d/2+inset,zmax=d/2-inset
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
 const ocx=(other[0]+other[1])/2,scx=(spine[0]+spine[1])/2

 function rbox(name,k,x,y,z,sw,sh,sd,ry=0,rx=0){
  const m=box(name,k,x,y,z,sw,sh,sd);m.userData.landscape=true
  if(ry)m.rotation.y=ry
  if(rx)m.rotation.x=rx
  return m
 }
 function rcyl(name,k,x,y,z,rTop,rBot,h,seg=14){
  const m=mesh(name,new T.CylinderGeometry(rTop,rBot,h,seg),k,root)
  m.position.set(x,y,z);m.userData.landscape=true;return m
 }
 function rcone(name,k,x,y,z,r,h,seg=14){
  const m=mesh(name,new T.ConeGeometry(r,h,seg),k,root)
  m.position.set(x,y,z);m.userData.landscape=true;return m
 }
 function rball(name,k,x,y,z,r,seg=10){
  const m=mesh(name,new T.SphereGeometry(r,seg,Math.max(6,Math.round(seg*.7))),k,root)
  m.position.set(x,y,z);m.userData.landscape=true;return m
 }
 function rdisc(name,k,x,y,z,r,seg=20){
  const m=mesh(name,new T.CircleGeometry(r,seg),k,root)
  m.position.set(x,y,z);m.rotation.x=-Math.PI/2;m.userData.landscape=true;m.castShadow=false;return m
 }
 function rring(name,k,x,y,z,R,tube,seg=24){
  const m=mesh(name,new T.TorusGeometry(R,tube,7,seg),k,root)
  m.position.set(x,y,z);m.rotation.x=Math.PI/2;m.userData.landscape=true;return m
 }
 function bar(name,k,a,b,size){
  const va=new T.Vector3(...a),vb=new T.Vector3(...b),v=vb.clone().sub(va)
  const m=box(name,k,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,size,v.length()+.02,size)
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
  m.userData.landscape=true;return m
 }
 function tray(name,k,pts){
  const m=face(name,k,pts);m.userData.landscape=true;m.castShadow=false;return m
 }

 // ---- stair bulkhead with roof door, lamp and side window ----
 const bw=Math.min(2.06,spine[1]-spine[0]-.28),bd=2.88
 const bz=clamp(z.zLobby-2.02,zmin+bd/2+.1,zmax-bd/2-.1)
 const bh=2.32,bx=scx
 const bTop=y0+.16+bh
 rbox('Bulkhead plinth','stone',bx,y0+.07,bz,bw+.08,.14,bd+.08)
 rbox('Bulkhead','brick',bx,y0+.16+bh/2,bz,bw,bh,bd)
 rbox('Bulkhead frieze','trim',bx,bTop+.07,bz,bw+.12,.14,bd+.12)
 rbox('Bulkhead cornice','trim',bx,bTop+.17,bz,bw+.3,.09,bd+.3)
 rbox('Coping','stone',bx,bTop+.26,bz,bw+.38,.08,bd+.38)
 rbox('Bulkhead roof','membrane',bx,bTop+.31,bz,bw+.08,.035,bd+.08)
 // Door faces the open half of the roof.
 const dx=bx-side*(bw/2+.04)
 for(const dz of [-.53,.53])rbox('Door casing','trim',dx,bTop-.98,bz+dz,.09,2.0,.1)
 rbox('Door casing','trim',dx,bTop+.02,bz,.09,.11,1.16)
 rbox('Roof door','accent',dx+side*.012,bTop-.98,bz,.055,1.9,.94)
 rbox('Roof door panel','shutter',dx+side*.042,bTop-1.32,bz,.022,.6,.68)
 rbox('Roof door panel','shutter',dx+side*.042,bTop-.64,bz,.022,.6,.68)
 rball('Door knob','gold',dx+side*.085,bTop-1.0,bz+.33,.045,8)
 rbox('Roof door hood','trim',dx-side*.11,bTop+.16,bz,.3,.065,1.28)
 for(const dz of [-.55,.55])bar('Hood bracket','iron',[dx,bTop+.04,bz+dz],[dx-side*.24,bTop+.14,bz+dz],.035)
 rbox('Bulkhead light','iron',dx-side*.07,bTop+.32,bz,.13,.17,.17)
 rbox('Bulkhead bulb','light',dx-side*.115,bTop+.3,bz,.07,.09,.1)
 rbox('Roof door step','stone',bx-side*(bw/2+.24),y0+.045,bz,.46,.09,1.12)
 // Front window of the bulkhead.
 const wz=bz+bd/2+.035
 rbox('Bulkhead window frame','trim',bx,y0+1.62,wz,.82,.86,.07)
 rbox('Bulkhead glass','glass',bx,y0+1.62,wz+.038,.62,.66,.02)
 rbox('Bulkhead mullion','trim',bx,y0+1.62,wz+.052,.05,.68,.03)
 rbox('Bulkhead transom','trim',bx,y0+1.62,wz+.052,.64,.045,.03)
 rbox('Bulkhead sill','stone',bx,y0+1.15,wz+.04,.98,.07,.18)
 // Vent louvre on the rear face.
 for(let i=0;i<5;i++)rbox('Vent louver','zinc',bx,y0+.86+i*.085,bz-bd/2-.022,.72,.05,.035)
 rbox('Vent frame','trim',bx,y0+1.03,bz-bd/2-.02,.86,.56,.05)
 // Downpipe and service conduit on the bulkhead.
 rcyl('Bulkhead pipe','zinc',bx+bw/2+.07,y0+bh/2+.5,bz-bd/2+.2,.036,.036,bh+1.0,8)
 rcyl('Bulkhead conduit','zinc',bx-bw/2-.05,y0+.72,bz+bd/2-.2,.022,.022,1.3,6)

 // ---- roof membrane walkway pads ----
 const padY=y0+.012
 rbox('Roof walkway','zinc',bx-side*(bw/2+.62),padY,bz,1.0,.024,.62)
 const tankX=ocx,tankZ=clamp(-d/2+2.4,zmin+1.4,zmax-1.4)
 if(roofStyle!=='vents'){
  // Out of the bulkhead door, then toward the tank stand and front plant.
  const zEnd=tankZ+1.72,zMid=(bz+zEnd)/2
  rbox('Roof walkway','zinc',bx-side*(bw/2+1.22),padY,zMid,.62,.024,Math.max(.4,Math.abs(bz-zEnd)))
  const zNear=clamp(d/2-2.2,zmin+2,zmax-1.4),xEnd=ocx+side*.2
  rbox('Roof walkway','zinc',(bx-side*(bw/2+.62)+xEnd)/2,padY,bz+1.05,Math.abs(bx-side*(bw/2+.62)-xEnd)+.62,.024,.56)
 }else{
  // In the vent hall the walkway turns forward along the open side of the bulkhead.
  const zEnd=zmax-2.1,zMid=(bz+zEnd)/2
  rbox('Roof walkway','zinc',bx-side*(bw/2+.62),padY,zMid,.62,.024,Math.max(.4,Math.abs(bz-zEnd)))
  rbox('Roof walkway','zinc',(bx-side*(bw/2+.62)+ocx)/2,padY,zEnd,Math.abs(bx-side*(bw/2+.62)-ocx)+.62,.024,.56)
 }

 // ---- wooden water tank on a steel stand ----
 if(roofStyle!=='vents'){
  const tx=tankX,tz=tankZ,legH=1.52,R=1.12,tankH=2.55
  for(const sx of [-1,1])for(const sz of [-1,1]){
   const lx=tx+sx*.78,lz=tz+sz*.78
   rbox('Tank leg shoe','stone',lx,y0+.035,lz,.3,.07,.3)
   rcyl('Tank leg','iron',lx,y0+legH/2+.05,lz,.075,.075,legH,10)
  }
  // Cross bracing between the legs.
  for(const sz of [-1,1]){
   bar('Tank brace','iron',[tx-.78,y0+.2,tz+sz*.78],[tx+.78,y0+legH-.15,tz+sz*.78],.055)
   bar('Tank brace','iron',[tx+.78,y0+.2,tz+sz*.78],[tx-.78,y0+legH-.15,tz+sz*.78],.055)
  }
  for(const sx of [-1,1]){
   bar('Tank brace','iron',[tx+sx*.78,y0+.2,tz-.78],[tx+sx*.78,y0+legH-.15,tz+.78],.055)
   bar('Tank brace','iron',[tx+sx*.78,y0+legH-.15,tz-.78],[tx+sx*.78,y0+.2,tz+.78],.055)
  }
  // Platform and central riser.
  rbox('Tank platform','wood',tx,y0+legH+.06,tz,2.24,.1,2.24)
  for(const s of [-1,1])rbox('Platform joist','edge',tx+s*.86,y0+legH-.0,tz,.1,.14,2.24)
  rcyl('Tank riser','zinc',tx,y0+.55,tz,.09,.09,1.0,10)
  // Stave body with iron hoops.
  const ty=y0+legH+.12
  rcyl('Water tank','wood',tx,ty+tankH/2,tz,R*.94,R,tankH,22)
  for(let i=0;i<6;i++){
   const hh=(i+.5)/6,r=R*(1-.06*(i+.5)/6)+.012
   rring('Tank hoop','iron',tx,ty+tankH*hh,tz,r,.036,26)
  }
  rring('Tank base ring','zinc',tx,ty+.06,tz,R+.015,.055,26)
  // Conical shingle roof, finial and weather vane.
  rcyl('Tank roof eave','zinc',tx,ty+tankH+.02,tz,R*.98+.03,R*.98+.03,.1,22)
  rcone('Tank roof','roof',tx,ty+tankH+.42,tz,R+.24,.82,22)
  rcyl('Tank finial','iron',tx,ty+tankH+.92,tz,.03,.045,.42,8)
  rball('Tank finial ball','gold',tx,ty+tankH+1.16,tz,.085,8)
  bar('Weather vane','iron',[tx-.4,ty+tankH+1.24,tz],[tx+.5,ty+tankH+1.24,tz],.032)
  // Lookout ladder on the streetward side of the stand.
  const lx=tx+.24,lz=tz+1.16
  for(const sx of [-.25,.25])rcyl('Tank ladder rail','iron',lx+sx,y0+legH+.98,lz,.028,.028,2.0,8)
  for(let i=0;i<8;i++)rcyl('Tank ladder rung','iron',lx,y0+legH+.18+i*.24,lz,.022,.022,.52,6).rotation.z=Math.PI/2
  // Feed pipe from below across the platform edge.
  bar('Tank feed','zinc',[tx+.5,y0+.2,tz+1.2],[tx+.5,y0+legH+.2,tz+1.16],.07)
  bar('Tank feed elbow','zinc',[tx+.5,y0+legH+.2,tz+1.16],[tx+.5,y0+legH+.42,tz+.9],.07)
 }

 // ---- packaged rooftop HVAC units ----
 function hvac(x,z,W=1.52,H=1.0,D=1.06){
  rbox('Roof curb','stone',x,y0+.09,z,W+.14,.18,D+.1)
  rbox('Air cabinet','panel',x,y0+.18+H/2,z,W,H,D)
  rbox('Roof plant','zinc',x,y0+.18+H+.035,z,W+.08,.07,D+.08)
  // Condenser fan under a wire guard.
  const fy=y0+.18+H+.1
  rcyl('Fan shroud','zinc',x,fy,z,.35,.37,.09,20)
  rdisc('Fan hub','iron',x,fy+.05,z,.31,20)
  for(let i=0;i<5;i++){
   const a=i*Math.PI*2/5
   rbox('Fan blade','iron',x+Math.cos(a)*.16,fy+.06,z+Math.sin(a)*.16,.3,.022,.085,-a)
  }
  rring('Fan guard','iron',x,fy+.07,z,.34,.022,22)
  rring('Fan guard ring','iron',x,fy+.07,z,.18,.016,18)
  // Louvred coil faces on all four sides.
  for(const dir of [-1,1]){
   for(let i=0;i<6;i++)rbox('Vent louver','zinc',x,y0+.3+i*.085,z+dir*(D/2+.012),W-.28,.05,.024)
   rbox('Service panel','iron',x,y0+.5,z+dir*(D/2+.03),W*.3,H*.46,.03)
   for(let i=0;i<5;i++)rbox('Vent louver','zinc',x+dir*(W/2+.012),y0+.32+i*.085,z,D-.3,.05,.024)
  }
  // Refrigerant lines and condensate drain.
  rcyl('Refrigerant line','zinc',x-W/2-.09,y0+.3,z-.22,.032,.032,.6,8)
  bar('Refrigerant line','zinc',[x-W/2-.09,y0+.6,z-.22],[x-W/2-.55,y0+.06,z-.22],.06)
  rcyl('Condensate pipe','zinc',x+W/2+.06,y0+.28,z+.3,.026,.026,.56,8)
  rbox('Disconnect','iron',x+W*.2,y0+.68,z+D/2+.06,.16,.26,.07)
 }
 if(roofStyle==='tank-hvac'){
  hvac(ocx-.92,clamp(d/2-2.25,zmin+1,zmax-1),1.56,1.02,1.08)
  hvac(ocx+1.0,clamp(d/2-2.05,zmin+1,zmax-1),1.38,.9,1.02)
  // Insulated chilled-water line linking the units toward the bulkhead.
  bar('Chilled line','zinc',[ocx-.6,y0+.16,clamp(d/2-2.25,zmin+1,zmax-1)-.55],[ocx-.6,y0+.16,bz+bd/2+.3],.085)
  bar('Chilled line','zinc',[ocx+1.0,y0+.16,clamp(d/2-2.05,zmin+1,zmax-1)-.52],[ocx+1.0,y0+.16,bz+bd/2+.3],.07)
 }
 if(roofStyle==='tank-condensers'){
  for(const [i,dx0] of [-1.32,0,1.32].entries()){
   const cx=ocx+dx0,cz=clamp(d/2-1.95,zmin+1,zmax-1),W=.96,H=.72,D=.62
   rbox('Roof curb','stone',cx,y0+.07,cz,W+.12,.14,D+.1)
   rbox('Air cabinet','panel',cx,y0+.14+H/2,cz,W,H,D)
   rbox('Roof plant','zinc',cx,y0+.14+H+.03,cz,W+.06,.055,D+.06)
   const fy=y0+.14+H+.06
   rcyl('Fan shroud','zinc',cx,fy,cz,.25,.27,.06,16)
   rdisc('Fan hub','iron',cx,fy+.035,cz,.22,16)
   for(let j=0;j<4;j++){
    const a=j*Math.PI/4
    rbox('Fan blade','iron',cx+Math.cos(a)*.1,fy+.04,cz+Math.sin(a)*.1,.2,.018,.06,-a)
   }
   for(let j=0;j<4;j++)rbox('Vent louver','zinc',cx,y0+.26+j*.085,cz+D/2+.012,W-.24,.05,.022)
   bar('Refrigerant line','zinc',[cx,y0+.16,cz+D/2+.05],[cx,y0+.12,cz+D/2+.5],.06)
  }
 }

 // ---- chimneys with clay pots ----
 function chimney(x,z,wide,deep,hgt,pots=2,cap=true){
  x=clamp(x,xmin+wide/2,xmax-wide/2);z=clamp(z,zmin+deep/2,zmax-deep/2)
  rbox('Chimney base','stone',x,y0+.12,z,wide+.1,.24,deep+.1)
  rbox('Chimney','brick',x,y0+hgt/2,z,wide,hgt,deep)
  const ty=y0+hgt
  rbox('Chimney corbel','trim',x,ty-.14,z,wide+.14,.12,deep+.14)
  if(cap){rbox('Chimney cap','stone',x,ty+.045,z,wide+.24,.11,deep+.24);rbox('Coping','stone',x,ty+.115,z,wide+.14,.04,deep+.14)}
  for(let i=0;i<pots;i++){
   const px=pots===1?x:x+(i-(pots-1)/2)*(wide-.22)/Math.max(1,pots-1)*.8
   const py=ty+(cap?.14:.02)
   rcyl('Chimney pot','roof',px,py+.32,z,.11,.135,.62,12)
   rring('Pot collar','stone',px,py+.1,z,.15,.035,14)
   rcyl('Pot crown','zinc',px,py+.64,z,.135,.135,.045,12)
  }
  return {x,z,top:ty+(cap?.14:.02)+.68}
 }
 const c1=chimney(scx+side*.95,-d/2+.92,.8,.62,2.35,2)
 const c2=chimney(scx+side*.95,d/2-.92,.8,.62,2.1,2)

 // ---- vent stacks and flues ----
 function mushroom(x,z,r=.15,h=.52){
  rcyl('Vent stack','zinc',x,y0+h/2,z,r,r,h,12)
  rring('Vent flashing','iron',x,y0+.05,z,r+.09,.035,16)
  rcone('Vent cowl','zinc',x,y0+h+.09,z,r+.14,.17,14)
  rball('Vent cap','iron',x,y0+h+.19,z,.045,7)
 }
 function flue(x,z,h=1.25,r=.11,k='zinc'){
  rcyl('Flue pipe',k,x,y0+h/2,z,r,r,h,12)
  rcone('Flue rain cap','zinc',x,y0+h+.11,z,r+.12,.16,12)
  rball('Flue finial','iron',x,y0+h+.2,z,.04,7)
  rring('Flue collar','iron',x,y0+.06,z,r+.07,.03,14)
 }
 if(roofStyle==='vents'){
  // Extra masonry stack with three pots on the rear elevation.
  chimney(ocx+.78,-d/2+1.02,1.25,.68,2.55,3)
  // Row of cast-iron mushroom vents across the rear service strip.
  for(const [dx0,dz0,r0,h0] of [[-.92,2.55,.16,.52],[.12,2.82,.14,.58],[1.12,2.5,.15,.5]])
   mushroom(ocx+dx0,-d/2+dz0,r0,h0)
  for(const zz of [2.3,3.6])mushroom(scx-side*.3,-d/2+zz,.14,.56)
  flue(ocx+.36,-d/2+3.32,1.5,.1,'iron')
  flue(scx+side*.25,-d/2+4.75,1.15,.09,'zinc')
 }else{
  // Every walk-up keeps a small cluster of soil pipes and a kitchen flue.
  mushroom(scx-side*.55,zmin+2.4,.15,.5)
  mushroom(ocx+1.35,zmin+1.7,.13,.56)
  flue(ocx-1.15,zmin+3.75,1.3,.1,'zinc')
  mushroom(scx-side*.2,clamp(zmax-2.2,zmin+1.8,zmax-1),.12,.46)
  if(roofStyle==='tank')flue(ocx+1.25,zmin+3.4,1.42,.11,'iron')
 }

 // ---- skylight over the stair spine ----
 if(roofStyle==='vents'){
  const sx=ocx,sz=clamp(-d/2+5.0,zmin+1,zmax-1.4),W=1.55,D=1.35,rise=.4
  rbox('Skylight curb','stone',sx,y0+.11,sz,W+.2,.22,D+.2)
  const ang=Math.atan2(rise,D/2),L=Math.hypot(rise,D/2)
  for(const dir of [-1,1]){
   const pane=rbox('Skylight glass','glass',sx,y0+.22+rise/2,sz+dir*D/4,W-.1,.035,L+.04)
   pane.rotation.x=dir*ang
   const bar0=rbox('Skylight bar','trim',sx,y0+.22+rise/2+.03,sz+dir*D/4,.06,.05,L+.1)
   bar0.rotation.x=dir*ang
   for(const dx0 of [-W/2+.04,0,W/2-.04]){
    const raf=rbox('Skylight bar','trim',sx+dx0,y0+.22+rise/2+.045,sz+dir*D/4,.07,.055,L+.08)
    raf.rotation.x=dir*ang
   }
  }
  rbox('Skylight ridge','trim',sx,y0+.22+rise+.045,sz,W+.12,.07,.11)
  for(const dx0 of [-1,1])for(const dz0 of [-1,1])rbox('Skylight post','trim',sx+dx0*(W/2-.03),y0+.22+rise/2,sz+dz0*(D/2-.03),.07,rise,.07)
 }

 // ---- roof access hatch, aerial, dish and electrics ----
 // Low hatch near the back of the spine half.
 if(roofStyle!=='vents'){
  const hx=clamp(scx-side*.15,xmin+.6,xmax-.6),hz=clamp(zmin+1.6,zmin+.7,zmax-.7)
  rbox('Roof hatch','panel',hx,y0+.16,hz,.86,.32,.76)
  rbox('Roof hatch lid','zinc',hx,y0+.335,hz,.94,.05,.84)
  rbox('Hatch handle','iron',hx,y0+.37,hz+.3,.24,.035,.05)
 }else{
  // Pigeon coop style louvre box beside the chimney.
  const hx=clamp(ocx-1.0,xmin+.6,xmax-.6),hz=clamp(-d/2+1.75,zmin+.7,zmax-.7)
  rbox('Roof hatch','panel',hx,y0+.26,hz,.92,.5,.72)
  rbox('Roof hatch lid','zinc',hx,y0+.53,hz,1.0,.06,.8)
  for(let i=0;i<3;i++)rbox('Vent louver','zinc',hx,y0+.18+i*.1,hz+.372,.66,.055,.025)
 }
 // Television aerial on the bulkhead roof.
 const ax=bx+side*.55,az=bz+.75,aBase=bTop+.32
 rcyl('Aerial mast','iron',ax,aBase+1.5,az,.035,.045,3.0,8)
 rbox('Aerial base','iron',ax,aBase+.04,az,.26,.08,.26)
 rbox('Aerial boom','zinc',ax,aBase+2.2,az,.035,.86,.035)
 for(const [i,len] of [1.28,1.06,.86,1.62].entries()){
  const yy=aBase+2.55-i*.19
  rbox('Aerial element','zinc',ax,yy,az,len,.03,.03,0)
 }
 for(const dir of [-1,1])bar('Aerial guy','iron',[ax,aBase+2.25,az],[ax+dir*(bw/2-.05),aBase,az-dir*.2],.018)
 // Satellite dish bolted to the opposite bulkhead corner.
 const dxs=bx-side*.55,dzs=bz-.75,dish=rdisc('Satellite dish','panel',dxs+side*.06,aBase+.86,dzs,.38,18)
 dish.rotation.set(-.52,side*.4,-side*.75)
 rbox('Dish mount','iron',dxs,aBase+.7,dzs,.08,.86,.08)
 bar('Dish arm','iron',[dxs,aBase+.86,dzs],[dxs+side*.2,aBase+.96,dzs+.14],.035)
 rbox('LNB','iron',dxs-side*.13,aBase+.9,dzs+.16,.09,.09,.12)
 // Conduit run from bulkhead to the aerial base.
 rcyl('Roof conduit','zinc',ax,aBase+.25,az-.16,.022,.022,.42,6)
 // Roof drain scupper outlets at the base of two parapet corners.
 for(const sx of [-1,1])for(const sz of [-1,1]){
  if(Math.abs(sx*sz)===1)rbox('Roof drain','iron',sx*(w/2-.19),y0+.12,sz*(d/2-.19),.16,.12,.16)
 }
 // Lightning rod on the front corner of the open half.
 const lrx=clamp(-side*(w/2-.34),xmin+.1,xmax-.1),lrz=clamp(d/2-.34,zmin+.1,zmax-.1)
 rcyl('Lightning rod','iron',lrx,y0+1.1,lrz,.028,.035,2.2,6)
 rball('Lightning tip','gold',lrx,y0+2.24,lrz,.055,7)
}
