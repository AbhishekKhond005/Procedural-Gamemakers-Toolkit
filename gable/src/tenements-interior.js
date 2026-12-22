import * as T from 'three'

// The tenement ground floor is a real set of rooms. Only this floor is open:
// upper storeys are sealed shells, and the stair flight ends at a closed fire
// door on a half landing under a stairwell opening in the ground-floor ceiling.
export function furnishTenement(ctx){
 const {p,t,root,box,face,mesh,slab,side,entry,w,d,front,back,groundH,spine,other,boundaryX}=ctx
 const {z,frontUse,stair,shutterX,shutterW,shopDoorX}=t
 const G=p.blocks[0]
 const F=.026,H=groundH-.04,opp=-side
 const [sA,sB]=spine.slice().sort((a,b)=>a-b)
 const [oA,oB]=other.slice().sort((a,b)=>a-b)
 const [oL,oR]=other
 const ow=oB-oA
 const roomFaceX=boundaryX+opp*.08
 const hallFaceX=boundaryX+side*.08
 const outerX=opp>0?oB:oA
 const zLobby=z.zLobby,zVest=z.zVest,zFront=z.zFront,zMidBack=z.zMidBack
 const midDepth=z.midDepth,rearDepth=z.rearDepth
 const stairSpan=Math.abs(stair.x1-stair.x0)
 const stairOuter=side*w/2
 const xOpen=stairOuter-side*stairSpan
 const stairCx=(stair.x0+stair.x1)/2
 const corridorX=entry-side*.52
 const zLobbyMid=t.zLobbyMid,zMidMid=t.zMidMid,zFlatDoor=t.zFlatDoor
 const tW=.16

 // ---- primitives. Everything interior is static detail and skipped by map projection ----
 function wbox(name,k,x,y,z0,sw,sh,sd){
  const m=box(name,k,x,y,z0,sw,sh,sd);m.userData.landscape=true;return m
 }
 function wal(name,k,pts){
  const m=face(name,k,pts);m.userData.landscape=true;m.castShadow=false;return m
 }
 function sl(name,k,x,z0,sw,sd,y=F){
  const m=slab(name,k,x,z0,sw,sd,y);m.userData.landscape=true;return m
 }
 function wmesh(name,geo,k){
  const m=mesh(name,geo,k,root);m.userData.landscape=true;return m
 }
 function cyl(name,k,x,y,z0,rTop,rBot,h,seg=12){
  const m=wmesh(name,new T.CylinderGeometry(rTop,rBot,h,seg),k);m.position.set(x,y,z0);return m
 }
 function cone(name,k,x,y,z0,r,h,seg=14){
  const m=wmesh(name,new T.ConeGeometry(r,h,seg),k);m.position.set(x,y,z0);return m
 }
 function ball(name,k,x,y,z0,r,seg=9){
  const m=wmesh(name,new T.SphereGeometry(r,seg,Math.max(6,Math.round(seg*.72))),k);m.position.set(x,y,z0);return m
 }
 function ring(name,k,x,y,z0,R,tube,seg=20){
  // Default torus lies in the XY plane (door rings, wheels after rotation).
  const m=wmesh(name,new T.TorusGeometry(R,tube,7,seg),k);m.position.set(x,y,z0);return m
 }
 function disc(name,k,x,y,z0,r,seg=18){
  const m=wmesh(name,new T.CircleGeometry(r,seg),k);m.position.set(x,y,z0);m.userData.landscape=true;m.castShadow=false;return m
 }
 function beam(name,k,a,b,size){
  const va=new T.Vector3(...a),vb=new T.Vector3(...b),v=vb.clone().sub(va)
  const m=wbox(name,k,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,size,v.length()+.02,size)
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m
 }
 // Ceiling fixtures: flush mounts, pendants and tubes glow at night.
 function flushLight(x,z0,r=.16){
  cyl('Ceiling rose','trim',x,H-.025,z0,r+.05,r+.05,.03,18)
  const d=cyl('Ceiling lamp','light',x,H-.055,z0,r,r*.92,.035,18)
  ring('Lamp rim','iron',x,H-.036,z0,r+.02,.016,18).rotation.x=Math.PI/2
  return d
 }
 function pendant(x,z0,drop=.62,r=.2){
  cyl('Pendant flex','iron',x,H-drop/2,z0,.012,.012,drop,6)
  cone('Pendant shade','trim',x,H-drop-.04,z0,r,r*.55,18)
  ball('Pendant bulb','light',x,H-drop-.16,z0,r*.4,9)
  ring('Pendant rim','gold',x,H-drop-.04,z0,r+.004,.016,18).rotation.x=Math.PI/2
 }
 function tubeLight(x,z0,len,ry=0){
  const g=new T.Group();g.position.set(x,H-.045,z0);g.rotation.y=ry;root.add(g)
  const add=(name,k,px,py,pz,sw,sh,sd)=>{const m=box(name,k,px,py,pz,sw,sh,sd,g);m.userData.landscape=true;return m}
  add('Strip housing','trim',0,.03,0,len+.16,.06,.2)
  add('Strip tube','light',-len/4,-.012,0,len/2-.12,.045,.07)
  add('Strip tube','light',len/4,-.012,0,len/2-.12,.045,.07)
  return g
 }

 // ---- floor finishes, one per room, plus rugs and thresholds ----
 const lobbyCx=(sA+sB)/2
 sl('Lobby floor','floor',lobbyCx,(zLobby+front)/2,sB-sA-.02,front-zLobby-.01,F)
 sl('Stair hall floor','floor',lobbyCx,(zVest+zLobby)/2,sB-sA-.02,zLobby-zVest,F)
 sl('Vestibule floor','floor',lobbyCx,(back+zVest)/2,sB-sA-.02,zVest-back,F)
 sl('Front room floor','floor',(oA+roomFaceX)/2,(zFront+front)/2,Math.abs(roomFaceX-oA),front-zFront,F)
 sl('Laundry floor','floor',(oA+roomFaceX)/2,(zMidBack+zFront)/2,Math.abs(roomFaceX-oA),midDepth,F)
 sl('Flat 1B floor','floor',(oA+roomFaceX)/2,(back+zMidBack)/2,Math.abs(roomFaceX-oA),zMidBack-back,F)
 // Carpet runner down the stair hall, bordered in gold.
 const runCx=corridorX,runZ0=zVest+.18,runZ1=zLobby+.62,runLen=runZ1-runZ0,runZc=(runZ0+runZ1)/2
 wbox('Runner border','gold',runCx,F+.007,runZc,1.0,.012,runLen)
 wbox('Runner','accent',runCx,F+.012,runZc,.86,.01,runLen-.1)
 for(let i=1;i<9;i++)wbox('Runner weave','shutter',runCx,F+.013,runZ0+runLen*i/9,.9,.008,.035)

 // ---- spine wall with three doorways into the other half ----
 const gaps=[
  {c:zFlatDoor,w:.94,h:2.08,room:'Flat 1B'},
  {c:zMidMid,w:.94,h:2.08,room:'Laundry'},
  {c:zLobbyMid,w:.96,h:2.08,room:'Front room'}
 ]
 const spineK='trim'
 function spineSeg(z0,z1){
  if(z1-z0<.02)return
  wbox('Spine wall',spineK,boundaryX,F+(H-F)/2,(z0+z1)/2,tW,H-F,z1-z0)
  // Baseboards on both faces.
  for(const xx of [boundaryX+tW/2+.012,boundaryX-tW/2-.012])
   wbox('Baseboard','edge',xx,F+.065,(z0+z1)/2,.026,.13,z1-z0-.01)
 }
 spineSeg(back,gaps[0].c-gaps[0].w/2)
 for(let i=0;i<gaps.length-1;i++){
  // The door leaf folds back flat against the room face, so the next segment starts after it.
  spineSeg(gaps[i].c+gaps[i].w/2,gaps[i+1].c-gaps[i+1].w/2)
 }
 spineSeg(gaps[2].c+gaps[2].w/2,front)
 // Doorway lintels, linings, casings and open leaves.
 for(const g of gaps){
  const {c,w:gw,h:gh}=g
  wbox('Door lintel',spineK,boundaryX,F+gh+(H-F-gh)/2,c,tW,H-F-gh,gw)
  for(const s of [-1,1]){
   const zz=c+s*(gw/2-.018)
   wbox('Door lining','wood',boundaryX,F+gh/2,zz,tW+.02,gh,.036)
   for(const face of [-1,1])wbox('Door casing','wood',boundaryX+face*(tW/2+.014),F+gh/2,zz,.03,gh+.03,.075)
  }
  for(const face of [-1,1])wbox('Door casing','wood',boundaryX+face*(tW/2+.014),F+gh+.045,c,.03,.075,gw+.16)
  // Threshold strip on the floor.
  wbox('Threshold','gold',boundaryX,F+.012,c,tW+.04,.018,gw-.02)
  // Leaf hinged at the front jamb, standing open against the other-half wall face.
  const lw=gw-.03,lh=gh-.03,lx=boundaryX+opp*(tW/2+.032)
  const leafZ0=c+gw/2,leafZ1=leafZ0+lw
  wbox('Open door','wood',lx,F+lh/2,(leafZ0+leafZ1)/2,.048,lh,lw)
  for(const dz of [.26,.74]){
   const pz=leafZ0+lw*dz
   for(const px of [lx-.026,lx+.026])wbox('Door panel','shutter',px,F+lh*(dz===.26?.3:.62),pz,.012,lh*.36,lw*.44)
  }
  ball('Door knob','gold',lx+opp*.045,F+1.0,leafZ0+.13,.045,8)
  ball('Door knob','gold',lx-opp*.045,F+1.0,leafZ0+.13,.045,8)
  wbox('Door kick plate','gold',lx+opp*.027,F+.12,leafZ0+lw/2,.008,.14,lw-.06)
  // Room name plate on the room side of the wall above the casing.
  wbox('Room plaque','gold',boundaryX+opp*(tW/2+.012),F+gh+.24,c,.02,.13,Math.min(1.15,gw+.32))
  wbox('Room plaque field','shutter',boundaryX+opp*(tW/2+.025),F+gh+.24,c,.014,.085,Math.min(.98,gw+.2))
 }
 // Painted dado band along the stair-hall face of the spine wall.
 for(const [z0,z1] of [[back,gaps[0].c-gaps[0].w/2],[gaps[0].c+gaps[0].w/2,gaps[1].c-gaps[1].w/2],
   [gaps[1].c+gaps[1].w/2,gaps[2].c-gaps[2].w/2],[gaps[2].c+gaps[2].w/2,front]]){
  if(z1-z0<.3)continue
  wbox('Hall dado','shutter',hallFaceX+side*.012,F+.56,(z0+z1)/2,.024,1.0,z1-z0-.2)
  wbox('Hall dado rail','wood',hallFaceX+side*.03,F+1.08,(z0+z1)/2,.045,.055,z1-z0-.2)
 }

 // ---- cross walls dividing the other half into front room, laundry and Flat 1B ----
 const crossLen=Math.abs(roomFaceX-outerX)+.02,crossCx=(roomFaceX+outerX)/2
 for(const zc of [zFront,zMidBack]){
  wbox('Party wall',spineK,crossCx,F+(H-F)/2,zc,crossLen,H-F,.13)
  for(const s of [-1,1]){
   wbox('Baseboard','edge',crossCx,F+.065,zc+s*.078,crossLen-.02,.13,.026)
   wbox('Picture rail','wood',crossCx,F+2.18,zc+s*.076,crossLen-.04,.045,.03)
  }
 }

 // ---- ceiling slab at groundH-.04 with a stairwell opening over flight and landing ----
 const steps=9,run=.275,riser=1.584/steps
 const zStart=stair.z0,zTop=zStart-steps*run,landDepth=1.02,zLand=zTop-landDepth,landY=F+steps*riser
 const xInner=xOpen-side*.04,xCeilOuter=side*(w/2-.05)
 const hx0=Math.min(xInner,xCeilOuter),hx1=Math.max(xInner,xCeilOuter)
 const zHoleBack=zLand-.09,zHoleFront=zStart+.2
 // Front strip, back strip, corridor strip and the thin strip along the outer wall.
 wbox('Ceiling','trim',0,H+.013,(zHoleFront+front)/2,w,.026,front-zHoleFront)
 wbox('Ceiling','trim',0,H+.013,(back+zHoleBack)/2,w,.026,zHoleBack-back)
 const cc0=side>0?-w/2:hx1,cc1=side>0?hx0:w/2
 wbox('Ceiling','trim',(cc0+cc1)/2,H+.013,(zHoleBack+zHoleFront)/2,cc1-cc0,.026,zHoleFront-zHoleBack)
 const cs0=Math.min(xCeilOuter,stairOuter),cs1=Math.max(xCeilOuter,stairOuter)
 wbox('Ceiling','trim',(cs0+cs1)/2,H+.013,(zHoleBack+zHoleFront)/2,cs1-cs0,.026,zHoleFront-zHoleBack)
 // Fire-rated ceiling trim around the stairwell opening.
 wbox('Stairwell trim','edge',(hx0+hx1)/2,H+.032,zHoleBack-.025,hx1-hx0+.08,.06,.05)
 wbox('Stairwell trim','edge',(hx0+hx1)/2,H+.032,zHoleFront+.025,hx1-hx0+.08,.06,.05)
 wbox('Stairwell trim','edge',cc1*0+ (side>0?hx0:hx1),H+.032,(zHoleBack+zHoleFront)/2,.05,.06,zHoleFront-zHoleBack)

 // ---- stair flight to the half landing, with closed fire door beyond ----
 for(let i=0;i<steps;i++){
  const top=F+(i+1)*riser,zc=zStart-(i+.5)*run
  wbox('Stair riser',spineK,stairCx,F+(top-.045-F)/2,zc,stairSpan,top-.045-F,run-.008)
  wbox('Stair tread','wood',stairCx,top-.0225,zc,stairSpan-.012,.045,run+.022)
  wbox('Tread nosing','gold',stairCx,top-.02,zStart-i*run+.012,stairSpan-.01,.02,.028)
 }
 // Landing platform with a solid apron beam.
 wbox('Half landing','wood',stairCx,landY-.028,(zTop+zLand)/2,stairSpan-.012,.056,landDepth+.02)
 wbox('Landing apron','trim',stairCx,landY-.14,zLand+.03,stairSpan,.17,.09)
 for(let i=0;i<7;i++)wbox('Landing board joint','edge',xOpen+.1+i*(stairSpan-.2)/6,landY+.001,(zTop+zLand)/2,.012,.004,landDepth)
 for(const sz of [zTop-.06,zLand+.06])wbox('Landing joist','edge',stairCx,landY-.09,sz,stairSpan-.04,.07,.07)
 // Support posts under the landing corners.
 for(const sx of [xOpen+.06,stairOuter-side*.06])wbox('Landing post','iron',sx,(F+landY-.16)/2,zLand+.08,.065,landY-.16-F,.065)
 // Closed stringer board along the open side of the flight.
 beam('Stair stringer','edge',[xOpen+.04,F+.06,zStart+.02],[xOpen+.04,landY+.02,zTop+.01],.075)
 // Balusters and handrail rising along the flight.
 const handH=.94
 for(let i=0;i<=steps;i++){
  const tt=i/steps,zc=zStart-(i)*run,zf=i===steps?zTop-.01:zStart-i*run+.01
  const yb=F+(i===0?0:tt*steps*riser)+.02,yh=F+tt*steps*riser+handH
  wbox('Stair baluster','iron',xOpen+.04,(yb+yh)/2,i===steps?zTop-.08:zf,.028,yh-yb,.028)
  void zc
 }
 beam('Stair handrail','wood',[xOpen+.04,F+handH+.02,zStart+.1],[xOpen+.04,landY+handH+.02,zTop+.02],.06)
 // Newel posts: bottom of flight, landing corner.
 for(const [nz,ny] of [[zStart+.13,F],[zTop-.06,landY]]){
  wbox('Newel post','wood',xOpen+.04,ny+.56,nz,.095,1.12,.095)
  wbox('Newel base','trim',xOpen+.04,ny+.05,nz,.14,.1,.14)
  ball('Newel cap','gold',xOpen+.04,ny+1.17,nz,.062,9)
 }
 // Level landing guard rail along the open inner edge.
 wbox('Landing baluster','iron',xOpen+.04,landY+.48,zTop-.06,.032,.98,.032)
 wbox('Landing baluster','iron',xOpen+.04,landY+.48,zLand+.12,.032,.98,.032)
 for(let i=1;i<=4;i++)wbox('Landing baluster','iron',xOpen+.04,landY+.48,zTop-.06+(zLand+.12-(zTop-.06))*i/5,.026,.94,.026)
 beam('Landing handrail','wood',[xOpen+.04,landY+handH+.02,zTop+.02],[xOpen+.04,landY+handH+.02,zLand+.03],.06)
 wbox('Landing guard toe','iron',xOpen+.012,landY+.06,(zTop+zLand)/2,.03,.12,landDepth)
 // A painting hangs on the landing wall above the flight.
 wbox('Landing picture frame','gold',stairOuter-side*.035,landY+1.18,zTop-.52,.035,.56,.78)
 wbox('Landing picture','frost',stairOuter-side*.058,landY+1.18,zTop-.52,.02,.44,.66)
 wbox('Landing picture mount','shutter',stairOuter-side*.072,landY+1.2,zTop-.52,.014,.2,.4)

 // ---- fire door barrier at the back edge of the landing (upper floors sealed) ----
 const barrierX=stairCx,barHalfW=stairSpan/2+.14,barZ=zLand-.05,barTop=H+1.0
 wbox('Landing fire wall',spineK,barrierX,(landY+barTop)/2,barZ,barHalfW*2,barTop-landY,.15)
 // Door leaf inside a steel frame facing the landing.
 const fdW=.96,fdH=1.94,fdTop=landY+fdH
 for(const s of [-1,1])wbox('Fire door frame','iron',barrierX+s*(fdW/2+.05),(landY+fdTop)/2,barZ+.085,.1,fdH+.1,.09)
 wbox('Fire door frame','iron',barrierX,fdTop+.05,barZ+.085,fdW+.22,.1,.09)
 wbox('Fire door','accent',barrierX,landY+fdH/2,barZ+.155,fdW,fdH-.03,.065)
 // Wire-glass vision panel, pressed panel and panic bar.
 wbox('Fire door glass','frost',barrierX,landY+1.5,barZ+.19,.52,.5,.02)
 wbox('Fire door vision frame','iron',barrierX,landY+1.5,barZ+.183,.6,.58,.02)
 wbox('Fire door glass','frost',barrierX,landY+1.5,barZ+.2,.5,.48,.012)
 wbox('Fire door panel','shutter',barrierX,landY+.56,barZ+.192,.74,.66,.02)
 wbox('Fire door panel bead','trim',barrierX,landY+.56,barZ+.204,.6,.52,.012)
 wbox('Panic bar','zinc',barrierX,landY+1.06,barZ+.23,.78,.055,.065)
 for(const s of [-1,1])wbox('Panic bar bracket','iron',barrierX+s*.36,landY+1.06,barZ+.2,.055,.08,.06)
 wbox('Fire door closer','zinc',barrierX+.27,fdTop-.1,barZ+.2,.3,.07,.07)
 wbox('Fire door sign','light',barrierX,fdTop+.28,barZ+.09,.46,.13,.025)
 wbox('Fire door sign field','accent',barrierX,fdTop+.28,barZ+.105,.38,.06,.012)
 // Exposed brick across the top of the barrier, visible through the stairwell opening.
 wbox('Stairwell head wall','brick',barrierX,H+.55,barZ,barHalfW*2,1.1,.15)
 wbox('Stairwell cap','stone',barrierX,barTop+.04,barZ,barHalfW*2+.08,.09,.24)

 // ---- interior architraves, sills and reveals on all ground-floor openings ----
 for(const o of p.holes){
  if(o.block!==G.name||ctx.joined.has(o.face))continue
  const alongX=o.face==='front'||o.face==='back'
  const flip=o.face==='front'||o.face==='left'?1:-1
  const coord=o.face==='front'?front:o.face==='back'?back:o.face==='left'?-w/2:w/2
  const inward=coord>0?-1:1
  const piece=(name,k,u,y,out,su,sy)=>{
   const c=coord+inward*(out/2)
   return alongX?wbox(name,k,flip*u,y,c,su,sy,out):wbox(name,k,c,y,flip*u,out,sy,su)
  }
  const win=o.kind==='window',door=o.kind==='door',garage=o.kind==='garage'
  const y0=F+o.y,y1=F+o.y+o.h,ww=o.w,hh=o.h
  if(win){
   const slim=o.clear
   if(!slim){
    for(const s of [-1,1])piece('Inner casing','trim',o.u+s*(ww/2+.04),(y0+y1)/2,.03,.085,hh+.1)
    piece('Inner casing','trim',o.u,y1+.05,.03,ww+.2,.085)
    piece('Window stool','wood',o.u,y0-.02,.16,ww+.26,.06)
    piece('Stool apron','trim',o.u,y0-.085,.035,ww+.14,.07)
    // Interior reveal returns give the wall thickness read.
    for(const s of [-1,1])piece('Window reveal','trim',o.u+s*(ww/2-.008),(y0+y1)/2,.11,.018,hh)
    piece('Window reveal head','trim',o.u,y1-.008,.11,ww,.018)
   }else{
    piece('Shop head trim','trim',o.u,y1+.06,.035,ww+.16,.09)
    piece('Shop lower trim','trim',o.u,y0-.03,.035,ww+.14,.07)
   }
  }else if(door){
   for(const s of [-1,1])piece('Inner door casing','trim',o.u+s*(ww/2+.045),y0+hh/2,.032,.085,hh+.06)
   piece('Inner door head','trim',o.u,y1+.04,.032,ww+.19,.085)
   void door;void garage
  }else{
   for(const s of [-1,1])piece('Garage inner jamb','iron',o.u+s*(ww/2+.045),y0+hh/2,.035,.09,hh+.08)
   piece('Garage inner head','iron',o.u,y1+.045,.035,ww+.2,.1)
  }
 }

 // ---- entrance lobby: doormat, mailboxes, directory, radiator, bench, plant, lamps ----
 wbox('Lobby mat border','accent',entry,F+.008,front-.56,1.14,.014,.7)
 wbox('Lobby doormat','shutter',entry,F+.018,front-.56,1.0,.022,.58)
 for(let i=0;i<5;i++)wbox('Doormat rib','edge',entry,F+.031,front-.8+i*.12,1.0,.008,.02)
 // Bank of brass mailboxes on the hall-wall side of the lobby, clear of the doorway.
 const mbLen=Math.max(.62,Math.min(1.0,front-.32-(zLobbyMid+.62)))
 const mbZ=front-.32-mbLen/2,mbX=hallFaceX+side*.085
 wbox('Mailbox frame','wood',mbX,F+1.42,mbZ,.17,.78,mbLen)
 wbox('Mailbox back','gold',mbX+side*.06,F+1.42,mbZ,.03,.7,mbLen-.08)
 for(let r=0;r<2;r++)for(let c=0;c<5;c++){
  const zz=mbZ-mbLen/2+.06+(c+.5)*(mbLen-.12)/5,yy=F+1.63-r*.43
  wbox('Mailbox door','zinc',mbX+side*.092,yy,zz,.028,.36,(mbLen-.16)/5)
  wbox('Mail slot','iron',mbX+side*.108,yy+.085,zz,.012,.035,(mbLen-.3)/5)
  wbox('Mail lock','gold',mbX+side*.11,yy-.1,zz+.03,.016,.045,.045)
 }
 wbox('Mailbox hood','trim',mbX+side*.05,F+1.85,mbZ,.24,.06,mbLen+.12)
 // Tenant directory beside the door.
 const dirW=Math.max(.6,Math.min(.95,zLobbyMid-.56-zLobby-.3))
 const dirZ=zLobby+.34+dirW/2
 wbox('Directory frame','wood',hallFaceX+side*.045,F+1.46,dirZ,.09,.62,dirW)
 wbox('Directory board','trim',hallFaceX+side*.095,F+1.46,dirZ,.02,.52,dirW-.1)
 wbox('Directory header','accent',hallFaceX+side*.107,F+1.66,dirZ,.012,.09,dirW-.16)
 for(let i=0;i<7;i++)wbox('Directory row','iron',hallFaceX+side*.108,F+1.57-i*.068,dirZ,.01,.022,dirW-.24)
 // Column radiator under the lobby window on the outer spine wall.
 const radZ=zLobbyMid,radX=side*(w/2-.13)
 cyl('Radiator valve','gold',side*(w/2-.07),F+.2,radZ-.66,.045,.045,.12,8)
 for(let i=0;i<11;i++)wbox('Radiator fin','trim',radX,F+.32,radZ-.5+i*.1,.16,.52,.055)
 for(const dz of [-.56,.56])wbox('Radiator header','panel',side*(w/2-.12),F+.32,radZ+dz,.08,.1,.07)
 cyl('Radiator pipe','zinc',side*(w/2-.06),F+.12,radZ+.64,.024,.024,.24,6)
 // Slatted bench in the front corner beside the window.
 const benchZ=front-.94,benchX=side*(w/2-.31)
 wbox('Bench seat','wood',benchX,F+.45,benchZ,.46,.06,.94)
 for(const dz of [-.4,-.13,.13,.4])wbox('Bench slat','wood',side*(w/2-.07),F+.77,benchZ+dz,.07,.36,.16)
 for(const dz of [-.42,.42])wbox('Bench arm','wood',benchX,F+.6,benchZ+dz,.44,.06,.07)
 for(const dz of [-.4,.4])for(const dx of [-.18,.18])
  wbox('Bench leg','iron',benchX+dx,F+.225,benchZ+dz,.05,.45,.05)
 wbox('Bench stretcher','iron',benchX,F+.18,benchZ,.035,.035,.8)
 // Potted rubber plant in the back corner of the lobby.
 const plX=boundaryX+side*.42,plZ=zLobby+.46
 cyl('Planter','accent',plX,F+.2,plZ,.21,.16,.4,14)
 cyl('Planter rim','accent',plX,F+.41,plZ,.23,.23,.05,14)
 cyl('Planter soil','inside',plX,F+.42,plZ,.19,.19,.02,14)
 cyl('Plant stem','wood',plX,F+.82,plZ,.035,.05,.82,8)
 for(const [dx,dy,dz,r,k] of [[0,.95,0,.3,'leaf'],[-.22,.82,.08,.22,'lime'],[.2,.8,-.08,.2,'leaf'],[.1,1.12,-.12,.22,'lime'],[-.12,1.1,.14,.2,'leaf'],[-.3,1.0,-.12,.16,'lime'],[.3,.99,.12,.17,'leaf']])
  ball('Rubber leaf',k,plX+dx,F+dy,plZ+dz,r,8)
 flushLight(entry-side*.25,zLobbyMid-.2,.15)

 // ---- stair hall: extinguisher, wall notices, under-stair storage, lamps ----
 const exZ=zLobby-1.05,exX=hallFaceX+side*.1
 wbox('Extinguisher bracket','iron',hallFaceX+side*.02,F+1.18,exZ,.04,.34,.16)
 cyl('Fire extinguisher','accent',exX,F+1.18,exZ,.09,.09,.52,12)
 ball('Extinguisher top','iron',exX,F+1.46,exZ,.06,8)
 cyl('Extinguisher hose','iron',exX+side*.07,F+1.3,exZ+.1,.018,.018,.34,6)
 wbox('Extinguisher sign','trim',hallFaceX+side*.015,F+1.68,exZ,.02,.2,.26)
 wbox('Extinguisher mark','accent',hallFaceX+side*.028,F+1.68,exZ,.012,.13,.16)
 // Notice board between the rear flat door and the laundry door.
 const nbZ=(zFlatDoor+zMidBack)/2-.25
 wbox('Notice frame','wood',hallFaceX+side*.035,F+1.5,nbZ,.07,.72,.92)
 wbox('Notice cork','wood',hallFaceX+side*.075,F+1.5,nbZ,.02,.62,.82)
 for(const [dz,dy,sw,sh,k] of [[-.2,.12,.34,.3,'trim'],[.18,.16,.3,.24,'frost'],[-.14,-.16,.36,.22,'accent'],[.2,-.14,.26,.3,'trim'],[0,.02,.16,.14,'gold']])
  wbox('Notice paper',k,hallFaceX+side*.088,F+1.5+dy,nbZ+dz,.008,sh,sw)
 // Under-landing cupboard facing the corridor, with shelves and stored tins.
 const cuH=landY-.2-F,cuCy=F+cuH/2,cuW=stairSpan-.2,cuD=landDepth-.18,cuCz=(zTop+zLand)/2
 wbox('Underlanding store','shutter',xOpen+side*(.03+cuW/2),cuCy,cuCz,cuW,cuH,cuD)
 for(const dz of [-cuD/4,cuD/4]){
  wbox('Cupboard door','trim',xOpen+side*.035,cuCy,cuCz+dz,.03,cuH-.12,cuD/2-.04)
  ball('Cupboard knob','gold',xOpen+side*.065,cuCy+.05,cuCz+dz+(dz<0?.14:-.14),.035,7)
 }
 wbox('Cupboard top','wood',xOpen+side*(.03+cuW/2),F+cuH+.02,cuCz,cuW+.04,.045,cuD+.04)
 flushLight(corridorX,zLobby-1.9,.13)
 flushLight(corridorX,zFlatDoor+.4,.13)
 flushLight(corridorX,zVest+1.0,.13)

 // ---- rear vestibule: mats, recycling bins, fuse board, coat hooks, umbrella stand ----
 wbox('Rear mat border','accent',entry,F+.008,back+.54,.98,.014,.62)
 wbox('Rear doormat','shutter',entry,F+.018,back+.54,.86,.022,.5)
 for(let i=0;i<4;i++)wbox('Doormat rib','edge',entry,F+.031,back+.36+i*.12,.86,.008,.02)
 const binX=hallFaceX+side*.29
 ;['leaf','shutter'].forEach((k,i)=>{
  const bz=back+.42+i*.56,bx=binX
  wbox('Refuse bin',k,bx,F+.33,bz,.42,.62,.44)
  wbox('Bin lid','trim',bx,F+.67,bz,.46,.07,.48)
  wbox('Bin slot','iron',bx,F+.71,bz,.28,.03,.14)
  wbox('Bin label','gold',bx+side*.215,F+.4,bz,.012,.16,.2)
  for(const dz of [-.14,.14])wbox('Bin wheel','iron',bx-side*.16,F+.045,bz+dz,.05,.09,.06)
 })
 // Fuse board and meter on the spine wall above the bins, conduit to ceiling.
 const fbZ=back+1.22,fbX=hallFaceX+side*.05
 wbox('Fuse board','zinc',fbX,F+1.56,fbZ,.11,.52,.42)
 wbox('Fuse door','panel',fbX+side*.065,F+1.56,fbZ,.03,.42,.34)
 wbox('Fuse paper','trim',fbX+side*.083,F+1.65,fbZ,.01,.14,.2)
 for(let i=0;i<4;i++)wbox('Fuse switch','iron',fbX+side*.085,F+1.5-i*.07,fbZ,.015,.045,.24)
 wbox('Fuse indicator','light',fbX+side*.086,F+1.76,fbZ-.1,.012,.03,.03)
 cyl('Fuse conduit','zinc',fbX+side*.04,F+(H-1.82)/2+1.56,fbZ+.16,.022,.022,H-1.82,6)
 cyl('Fuse conduit','zinc',fbX+side*.04,F+1.05,fbZ+.16,.022,.022,.5,6)
 // Coat rail with hooks and a couple of hanging coats on the outer wall.
 const cwX=side*(w/2-.07),cwZ=back+.68
 wbox('Coat rail','wood',cwX,F+1.68,cwZ,.05,.09,.84)
 for(let i=0;i<5;i++){
  const zz=cwZ-.34+i*.17
  wbox('Coat hook','gold',cwX-side*.05,F+1.64,zz,.07,.035,.035)
  wbox('Coat hook lift','gold',cwX-side*.08,F+1.69,zz,.03,.09,.035)
 }
 wbox('Hanging coat','shutter',cwX-side*.12,F+1.27,cwZ-.24,.11,.76,.34)
 wbox('Hanging coat collar','shutter',cwX-side*.12,F+1.62,cwZ-.24,.13,.14,.28)
 wbox('Hanging mac','accent',cwX-side*.12,F+1.3,cwZ-.05,.1,.68,.3)
 // Umbrella stand between the door and the bins, under the fuse board end.
 const usX=entry-side*.98,usZ=back+.28
 cyl('Umbrella stand','iron',usX,F+.26,usZ,.12,.13,.52,12)
 ring('Stand rim','iron',usX,F+.52,usZ,.13,.02,14).rotation.x=Math.PI/2
 for(const [dx,dz,ry] of [[-.04,.02,.1],[.05,-.03,-.14]]){
  const um=cyl('Umbrella','accent',usX+dx,F+.56,usZ+dz,.012,.035,1.0,8);um.rotation.z=ry
  ball('Umbrella handle','wood',usX+dx+ry*.5,F+1.07,usZ+dz,.045,7).rotation.z=ry*2
 }
 // Rear exit sign over the service door.
 wbox('Exit sign','light',entry,F+2.34,back+.03,.42,.14,.03)
 wbox('Exit sign field','leaf',entry,F+2.34,back+.048,.3,.06,.012)
 flushLight(entry-side*.35,back+.78,.13)

 // ==== Laundry & mail (middle room of the other half) ====
 const midCx=(oA+roomFaceX)/2
 const fromOuter=dist=>outerX+side*dist
 const innerFromHall=dist=>roomFaceX+opp*dist
 // Fixture shelf along the outer side wall, kept below the casement sills.
 const shX0=side>0?oA+.6:oB-1.15,shX1=side>0?oA+1.15:oB-.6
 const shZ0=zMidBack+midDepth*.36,shZ1=shZ0+2.1,shCx=(shX0+shX1)/2
 const shelfY=[.07,.37,.67,.97,1.28],shelfTop=F+1.43
 wbox('Linen shelf back','wood',side>0?shX0-.025:shX1+.025,F+.72,(shZ0+shZ1)/2,.05,1.44,2.14)
 for(const zz of [shZ0,shZ1])wbox('Linen shelf side','wood',shCx,F+.72,zz,Math.abs(shX1-shX0)+.02,.05,1.43)
 for(const yy of shelfY)wbox('Linen shelf','wood',shCx,F+yy,(shZ0+shZ1)/2,Math.abs(shX1-shX0)+.06,.04,2.14)
 wbox('Linen shelf top','wood',shCx,shelfTop+.02,(shZ0+shZ1)/2,Math.abs(shX1-shX0)+.08,.055,2.2)
 // Supplies on the shelves: detergent boxes, baskets, towel stacks and mail tubs.
 const stock=[[0,-.72,.3,.22,'accent'],[0,-.36,.26,.2,'trim'],[0,.02,.34,.24,'leaf'],[0,.42,.28,.2,'shutter'],[0,.78,.24,.22,'gold'],
  [1,-.8,.3,.24,'shutter'],[1,-.45,.28,.22,'panel'],[1,-.05,.3,.2,'accent'],[1,.3,.34,.24,'trim'],[1,.74,.24,.2,'leaf'],
  [2,-.74,.32,.26,'wood'],[2,-.34,.32,.24,'shutter'],[2,.04,.26,.24,'panel'],[2,.44,.3,.2,'accent'],[2,.8,.22,.2,'trim'],
  [3,-.76,.26,.24,'panel'],[3,-.4,.28,.22,'frost'],[3,0,.32,.24,'wood'],[3,.38,.3,.22,'shutter'],[3,.76,.26,.2,'gold']]
 for(const [row,dzz,sw,sh,k] of stock){
  wbox('Laundry stock',k,shCx+side*(row%2?.08:-.06),F+shelfY[row]+.02+sh/2,(shZ0+shZ1)/2+dzz,sw,sh,.34+((row+dzz)%2?.04:0))
 }
 // Rolled towels and a wicker basket on top.
 for(const dz of [-.55,-.28,0]){
  const tw=cyl('Towel roll','trim',shCx,shelfTop+.14,(shZ0+shZ1)/2+dz,.1,.1,.72,12);tw.rotation.x=Math.PI/2
 }
 wbox('Wicker basket','wood',shCx,shelfTop+.16,(shZ0+shZ1)/2+.58,Math.abs(shX1-shX0)-.12,.28,.5)
 wbox('Basket rim','wood',shCx,shelfTop+.3,(shZ0+shZ1)/2+.58,Math.abs(shX1-shX0)-.06,.04,.56)

 // Front-loading washers, a dryer and a deep laundry sink along the back wall.
 function machine(x,dryer){
  const zc=zMidBack+.37,y0=F
  wbox('Machine body','panel',x,y0+.46,zc,.68,.86,.66)
  wbox('Machine top','trim',x,y0+.905,zc,.71,.035,.7)
  wbox('Machine plinth','edge',x,y0+.055,zMidBack+.69,.62,.09,.025)
  wbox('Machine console','trim',x,y0+.82,zMidBack+.69,.62,.11,.035)
  if(dryer){
   ring('Dryer door ring','zinc',x,y0+.44,zMidBack+.702,.215,.034,22)
   disc('Dryer door','shutter',x,y0+.44,zMidBack+.706,.18,20)
   for(let i=0;i<3;i++)wbox('Dryer grille','iron',x,y0+.38+i*.06,zMidBack+.712,.28,.022,.02)
  }else{
   ring('Washer door ring','zinc',x,y0+.44,zMidBack+.702,.215,.034,22)
   disc('Washer glass','frost',x,y0+.44,zMidBack+.706,.18,20)
   ring('Washer door hub','iron',x,y0+.44,zMidBack+.712,.115,.02,16)
  }
  const dial=cyl('Washer dial','gold',x-.2,y0+.82,zMidBack+.722,.05,.05,.035,14);dial.rotation.x=Math.PI/2
  wbox('Washer drawer','panel',x+.15,y0+.822,zMidBack+.716,.22,.07,.022)
  for(let i=0;i<3;i++)wbox('Washer button','iron',x-.02+i*.065,y0+.82,zMidBack+.716,.036,.04,.018)
  cyl('Washer hose','zinc',x+.365,y0+.5,zMidBack+.24,.024,.024,.82,6)
  cyl('Washer drain','zinc',x-.3,y0+.1,zMidBack+.2,.026,.026,.22,6)
 }
 for(const [i,dx0] of [1.02,1.76,2.5].entries())machine(fromOuter(dx0),false)
 machine(fromOuter(3.24),true)
 // Deep butler sink with taps and a bucket.
 const sinkX=fromOuter(4.28),skZ=zMidBack+.36
 wbox('Sink basin','panel',sinkX,F+.56,skZ,1.0,.6,.6)
 wbox('Sink rim','panel',sinkX,F+.875,skZ,1.06,.05,.66)
 sl('Sink well','inside',sinkX,skZ,.84,.42,F+.902)
 wbox('Sink rim lip','panel',sinkX,F+.9,skZ-.25,1.06,.03,.1)
 wbox('Sink rim lip','panel',sinkX,F+.9,skZ+.25,1.06,.03,.1)
 for(const sx of [-.46,.46])wbox('Sink rim lip','panel',sinkX+sx,F+.9,skZ,.08,.03,.44)
 for(const sx of [-.4,.4])for(const sz of [-.22,.22])wbox('Sink leg','iron',sinkX+sx,F+.15,skZ+sz,.07,.32,.07)
 cyl('Sink trap','zinc',sinkX,F+.17,skZ,.045,.045,.3,8)
 for(const tx of [-.14,.14]){
  cyl('Sink tap','zinc',sinkX+tx,F+.98,skZ-.2,.026,.032,.2,8)
  const sp=wbox('Sink spout','zinc',sinkX+tx,F+1.06,skZ-.1,.045,.045,.22);sp.rotation.x=.3
  wbox('Tap handle','gold',sinkX+tx,F+1.1,skZ-.2,.09,.035,.05)
 }
 wbox('Sink splashback','stone',sinkX,F+1.03,skZ-.29,1.08,.34,.045)
 // Bucket and mop beside the sink.
 cyl('Bucket','zinc',fromOuter(5.02),F+.16,zMidBack+.42,.16,.13,.32,12)
 ring('Bucket rim','zinc',fromOuter(5.02),F+.325,zMidBack+.42,.16,.015,14).rotation.x=Math.PI/2
 cyl('Mop handle','wood',fromOuter(5.02)+.12,F+.86,zMidBack+.46,.022,.022,1.3,8).rotation.z=-.12
 ball('Mop head','trim',fromOuter(5.02)+.02,F+.24,zMidBack+.46,.13,8)
 // Tall louvred airing cupboard in the far corner of the back wall.
 const acX=fromOuter(5.82),acZ=zMidBack+.33
 wbox('Airing cupboard','trim',acX,F+.99,acZ,.86,1.94,.6)
 wbox('Airing cornice','trim',acX,F+1.99,acZ,.94,.08,.68)
 for(const dx of [-.215,.215]){
  wbox('Airing door','shutter',acX+dx,F+1.02,acZ+.307,.4,1.72,.03)
  for(let i=0;i<9;i++)wbox('Louvre','trim',acX+dx,F+.34+i*.16,acZ+.326,.34,.075,.018).rotation.x=.32
  ball('Airing knob','gold',acX+dx+(dx<0?.14:-.14),F+1.02,acZ+.34,.035,7)
 }
 // Laundry basket and folded ironing on a folding table in the middle of the room.
 const tblX=fromOuter(ow*.54),tblZ=zMidBack+midDepth*.62
 wbox('Folding table top','wood',tblX,F+.85,tblZ,1.66,.055,.78)
 for(const dx of [-.72,.72])for(const dz of [-.3,.3])wbox('Folding table leg','iron',tblX+dx,F+.42,tblZ+dz,.05,.84,.05)
 wbox('Folding table stretcher','iron',tblX,F+.2,tblZ,1.46,.04,.04)
 wbox('Laundry basket','shutter',tblX-.38,F+1.0,tblZ-.02,.52,.26,.36)
 wbox('Basket liner','trim',tblX-.38,F+1.13,tblZ-.02,.48,.02,.32)
 for(const [dx,dy,k] of [[-.5,.14,'accent'],[-.36,.17,'frost'],[-.24,.12,'trim']])ball('Washing pile',k,tblX+dx,F+1.0+dy*.4,tblZ+.02,.12,8).scale.set(1,.5,.9)
 for(const [dx,k] of [[.22,'trim'],[.22,'accent'],[.22,'frost']])wbox('Folded linen',k,tblX+dx,F+.93+(k==='trim'?.02:k==='accent'?.055:.09),tblZ-.08,.44,.032,.56)
 const iron0=wbox('Flat iron','iron',tblX+.56,F+.94,tblZ+.05,.3,.085,.13);iron0.rotation.y=.3
 wbox('Iron handle','iron',tblX+.56,F+1.0,tblZ+.05,.2,.035,.045).rotation.y=.3
 // Coin card machine on the hall wall, clear of the doorway and the open leaf.
 const psZ=zMidMid-1.08,psX=roomFaceX+opp*.07
 wbox('Laundry card machine','zinc',psX,F+1.42,psZ,.11,.5,.36)
 wbox('Card machine face','panel',psX+opp*.06,F+1.44,psZ,.03,.4,.28)
 wbox('Card screen','light',psX+opp*.08,F+1.55,psZ,.012,.09,.16)
 for(let r=0;r<3;r++)for(let c=0;c<3;c++)wbox('Card key','gold',psX+opp*.08,F+1.42-r*.045,psZ+(c-1)*.062,.014,.03,.04)
 wbox('Coin slot','iron',psX+opp*.08,F+1.3,psZ,.014,.03,.1)
 wbox('Machine placard','trim',psX+opp*.02,F+1.78,psZ,.025,.16,.3)
 // Parcel and mail pigeonholes on the hall wall beside the doorway.
 const phZ=zMidMid+2.45,phX=roomFaceX+opp*.065
 wbox('Mail sorting frame','wood',phX,F+1.5,phZ,.13,.72,1.15)
 wbox('Mail sorting back','shutter',phX+opp*.02,F+1.5,phZ,.03,.62,1.05)
 for(let r=0;r<3;r++)for(let c=0;c<5;c++){
  const zz=phZ-.42+c*.21,yy=F+1.72-r*.22
  wbox('Mail cubby door','wood',phX+opp*.075,yy,zz,.025,.18,.18)
  wbox('Mail cubby label','gold',phX+opp*.092,yy+.04,zz,.012,.035,.1)
  wbox('Mail cubby pull','gold',phX+opp*.095,yy-.045,zz,.02,.025,.04)
 }
 for(const [dz,dy] of [[-.3,-.3],[.22,-.32],[.0,-.08]])wbox('Pigeonhole parcel','trim',phX+opp*.1,F+1.5+dy,phZ+dz,.03,.14,.16)
 // Overhead pulley drying rack with hanging sheets.
 const drX=fromOuter(ow*.56),drZ=zMidBack+midDepth*.5,drY=H-.62
 for(const dz of [-.42,.42])wbox('Dryer bar','zinc',drX,drY,drZ+dz,2.1,.035,.035)
 for(let i=0;i<6;i++)wbox('Dryer slat','zinc',drX-.9+i*.36,drY+.03,drZ,.035,.03,.9)
 for(const [dz,dx,k,len] of [[-.28,-.55,'trim',.5],[.12,-.05,'frost',.44],[.3,.52,'accent',.56],[.02,.82,'trim',.42]]){
  wbox('Hanging linen',k,drX+dx,drY-.08-len/2,drZ+dz,.52,.06,len)
  wbox('Hanging linen fold',k,drX+dx,drY-.08-len/2,drZ+dz,.06,len,.52)
 }
 for(const dx of [-.86,.86])cyl('Dryer cord','iron',drX+dx,(drY+H)/2,drZ,.012,.012,H-drY,6)
 // Mat in front of the machines, drain grate and radiator under the outer window.
 wbox('Laundry mat','shutter',fromOuter(2.45),F+.012,zMidBack+1.0,3.0,.016,.56)
 for(let i=0;i<8;i++)wbox('Mat rib','edge',fromOuter(.99)+i*.37,F+.024,zMidBack+1.0,.03,.012,.54)
 wbox('Floor drain','iron',fromOuter(4.4),F+.004,zMidBack+1.6,.42,.01,.42)
 for(let i=0;i<3;i++)wbox('Drain grate','zinc',fromOuter(4.4),F+.012,zMidBack+1.48+i*.12,.34,.008,.035)
 const lradZ=zFront-midDepth*.3,lradX=outerX+side*.125
 for(let i=0;i<9;i++)wbox('Laundry radiator','trim',lradX,F+.32,lradZ-.44+i*.11,.15,.54,.055)
 // Ceiling tubes and a plant by the front corner.
 tubeLight(midCx,zMidBack+1.45,1.8,0)
 tubeLight(fromOuter(ow*.58),zMidBack+midDepth*.56,1.6,0)
 cyl('Wicker planter','wood',fromOuter(.5),F+.28,zFront-.52,.26,.21,.56,14)
 cyl('Planter soil','inside',fromOuter(.5),F+.565,zFront-.52,.23,.23,.02,14)
 for(const [dx,dy,dz,r,k] of [[0,.95,0,.36,'leaf'],[-.25,.84,.06,.25,'lime'],[.24,.86,-.08,.24,'leaf'],[.06,1.16,-.1,.24,'lime'],[-.1,1.12,.16,.2,'leaf']])
  ball('Parlour palm',k,fromOuter(.5)+dx,F+dy,zFront-.52+dz,r,8)

 // ==== Flat 1B (rear room of the other half) ====
 const rrCx=(oA+roomFaceX)/2,rrZc=(back+zMidBack)/2,rrDepth=rearDepth
 // Kitchenette counter block, placed literally where the ground-floor plan puts it.
 const kX0=oA+1.7,kX1=oA+3.3,kZ0=back+rrDepth*.26,kW=kX1-kX0,kD=.67,kZc=kZ0+kD/2
 wbox('Kitchenette plinth','edge',(kX0+kX1)/2,F+.05,kZc,kW-.06,.1,kD-.08)
 wbox('Kitchenette base','trim',(kX0+kX1)/2,F+.47,kZc,kW-.02,.78,kD-.04)
 wbox('Kitchenette counter','stone',(kX0+kX1)/2,F+.9,kZc,kW+.06,.06,kD+.06)
 wbox('Kitchenette upstand','stone',(kX0+kX1)/2,F+.96,kZc-kD/2+.02,kW+.06,.1,.04)
 for(const [i,cx0] of [.54,1.04].entries()){
  wbox('Kitchenette door','wood',kX0+cx0,F+.48,kZc+kD/2-.006,.46,.7,.03)
  wbox('Kitchenette door bead','shutter',kX0+cx0,F+.48,kZc+kD/2+.012,.34,.56,.02)
  ball('Cupboard knob','gold',kX0+cx0+(i?.18:-.18),F+.76,kZc+kD/2+.03,.032,7)
 }
 wbox('Kitchenette drawer','wood',kX0+1.32,F+.78,kZc+kD/2-.006,.5,.13,.03)
 wbox('Drawer pull','gold',kX0+1.32,F+.78,kZc+kD/2+.015,.2,.025,.03)
 // Stainless sink with tap and draining board.
 const sink1X=kX0+.42
 wbox('Flat sink rim','zinc',sink1X,F+.935,kZc,.56,.02,.42)
 sl('Flat sink well','iron',sink1X,kZc+.02,.46,.28,F+.943)
 cyl('Flat tap','zinc',sink1X,F+1.07,kZ0+.15,.022,.028,.24,8)
 const fsp=wbox('Flat tap spout','zinc',sink1X,F+1.19,kZ0+.23,.04,.04,.22);fsp.rotation.x=.35
 wbox('Flat tap lever','gold',sink1X+.08,F+1.06,kZ0+.15,.08,.03,.04)
 for(let i=0;i<4;i++)wbox('Draining board rib','panel',kX0+1.0,F+.935+i*.065,kZc+.02,.25,.02,.02)
 // Two-ring hotplate with kettle.
 const hpX=kX0+1.33
 wbox('Hotplate','iron',hpX,F+.94,kZc,.5,.02,.4)
 for(const dx of [-.12,.12]){
  ring('Hotplate ring','zinc',hpX+dx,F+.953,kZc,.1,.018,18).rotation.x=Math.PI/2
  cyl('Hotplate centre','iron',hpX+dx,F+.953,kZc,.035,.035,.016,10)
 }
 cyl('Kettle body','accent',hpX-.12,F+1.05,kZc,.1,.12,.17,12)
 cone('Kettle lid','accent',hpX-.12,F+1.15,kZc,.08,.06,12)
 ball('Kettle knob','gold',hpX-.12,F+1.19,kZc,.028,7)
 const ksp=wbox('Kettle spout','accent',hpX-.25,F+1.08,kZc,.16,.04,.04);ksp.rotation.z=.5
 wbox('Kettle handle','iron',hpX-.12,F+1.19,kZc,.16,.03,.035)
 // Fridge at the hall-wall end of the counter block.
 const frX=kX1+.34,frZc=kZc
 wbox('Fridge body','panel',frX,F+.86,frZc,.62,1.72,.64)
 wbox('Fridge freezer door','panel',frX,F+1.4,frZc+kD/2+.008,.58,.52,.04)
 wbox('Fridge door','panel',frX,F+.72,frZc+kD/2+.008,.58,.82,.04)
 wbox('Fridge split','iron',frX,F+1.115,frZc+kD/2+.02,.6,.03,.03)
 wbox('Fridge handle','zinc',frX-.22,F+.98,frZc+kD/2+.045,.035,.44,.035)
 wbox('Fridge handle','zinc',frX-.22,F+1.36,frZc+kD/2+.045,.035,.26,.035)
 wbox('Fridge note a','gold',frX+.1,F+1.3,frZc+kD/2+.03,.12,.1,.01).rotation.z=.12
 wbox('Fridge note b','frost',frX+.02,F+1.18,frZc+kD/2+.03,.1,.08,.01).rotation.z=-.2
 wbox('Fridge magnet','accent',frX+.1,F+1.31,frZc+kD/2+.037,.035,.035,.012)
 wbox('Basket on fridge','wood',frX,F+1.79,frZc,.52,.14,.46)
 // Bed against the outer wall with its head in the back corner.
 const bedW=1.05,bedL=1.95,bedX=outerX+side*(.08+bedW/2),bedZ0=back+.14,bedZc=bedZ0+bedL/2
 wbox('Bed frame','wood',bedX,F+.24,bedZc,bedW,.28,bedL)
 for(const dx of [-.42,.42])for(const dz of [-.82,.82])wbox('Bed leg','wood',bedX+dx,F+.07,bedZc+dz,.09,.14,.09)
 wbox('Headboard','wood',bedX,F+.6,bedZ0-.035,bedW+.06,.78,.07)
 wbox('Headboard cap','wood',bedX,F+1.0,bedZ0-.035,bedW+.12,.06,.11)
 wbox('Footboard','wood',bedX,F+.5,bedZ0+bedL+.03,bedW+.04,.54,.06)
 wbox('Mattress','panel',bedX,F+.44,bedZc,bedW-.06,.18,bedL-.08)
 for(let i=0;i<7;i++)wbox('Mattress tuft','frost',bedX,F+.534,bedZc-.7+i*.23,.02,.01,.02)
 wbox('Pillow','trim',bedX,F+.61,bedZ0+.3,bedW-.24,.14,.38)
 wbox('Pillow crease','frost',bedX,F+.683,bedZ0+.3,.62,.012,.03)
 wbox('Blanket','accent',bedX,F+.565,bedZ0+1.28,bedW-.02,.07,1.1)
 wbox('Blanket fold','trim',bedX,F+.607,bedZ0+.78,bedW-.02,.035,.16)
 wbox('Throw cushion','gold',bedX+.05,F+.67,bedZ0+.56,.4,.14,.3).rotation.y=.25
 wbox('Underbed case','shutter',bedX,F+.13,bedZ0+1.25,.78,.22,.56)
 // Tall wardrobe on the hall wall, clear of the doorway.
 const wdX=roomFaceX+opp*(.32),wdZ0=back+.44,wdW=1.12,wdZc=wdZ0+wdW/2
 wbox('Wardrobe body','wood',wdX,F+1.05,wdZc,.62,2.06,wdW)
 wbox('Wardrobe plinth','edge',wdX,F+.06,wdZc,.58,.12,wdW-.06)
 wbox('Wardrobe cornice','trim',wdX,F+2.11,wdZc,.7,.09,wdW+.1)
 const wdFace=wdX+opp*.326
 for(const dz of [-.27,.27]){
  wbox('Wardrobe door','trim',wdFace,F+1.08,wdZc+dz,.035,1.86,.52)
  wbox('Wardrobe door inset','shutter',wdFace+opp*.022,F+1.08,wdZc+dz,.02,1.58,.4)
  ball('Wardrobe knob','gold',wdFace+opp*.05,F+1.08,wdZc+dz+(dz<0?.2:-.2),.034,7)
 }
 wbox('Wardrobe mirror frame','wood',wdFace+opp*.028,F+1.3,wdZc+.27,.02,.72,.42)
 wbox('Wardrobe mirror','frost',wdFace+opp*.04,F+1.3,wdZc+.27,.012,.62,.32)
 wbox('Suitcase on wardrobe','accent',wdX,F+2.28,wdZc+.06,.42,.26,.72)
 wbox('Suitcase handle','wood',wdX,F+2.42,wdZc+.06,.05,.05,.24)
 // Small drop-leaf table with two chairs in the front corner.
 const tbX=oA+ow*.62,tbZ=zMidBack-.98
 wbox('Flat table top','wood',tbX,F+.755,tbZ,.82,.055,.82)
 wbox('Flat table apron','wood',tbX,F+.7,tbZ,.68,.07,.68)
 for(const dx of [-.34,.34])for(const dz of [-.34,.34])wbox('Flat table leg','wood',tbX+dx,F+.37,tbZ+dz,.065,.74,.065)
 wbox('Tea tray','zinc',tbX+.05,F+.795,tbZ+.02,.44,.025,.3)
 cyl('Teapot','accent',tbX-.05,F+.87,tbZ+.02,.085,.1,.13,12)
 cone('Teapot lid','accent',tbX-.05,F+.95,tbZ+.02,.06,.045,12)
 ball('Teapot knob','gold',tbX-.05,F+.98,tbZ+.02,.024,7)
 for(const dz of [-.05,.07])cyl('Teacup','panel',tbX+.16,F+.84,tbZ+dz,.045,.035,.075,10)
 function chair(cx,cz,ry){
  const g=new T.Group();g.position.set(cx,F,cz);g.rotation.y=ry;root.add(g)
  const add=(name,k,px,py,pz,sw,sh,sd)=>{const m=box(name,k,px,py,pz,sw,sh,sd,g);m.userData.landscape=true;return m}
  add('Chair seat','wood',0,.45,0,.42,.055,.42)
  add('Chair pad','accent',0,.49,0,.34,.03,.34)
  for(const dx of [-.17,.17])for(const dz of [-.17,.17])add('Chair leg','wood',dx,.225,dz,.05,.45,.05)
  for(const dx of [-.17,.17])add('Chair back post','wood',dx,.72,-.19,.05,.52,.05)
  for(const dy of [.78,.88,.98])add('Chair back slat','wood',0,dy,-.19,.36,.075,.035)
  return g
 }
 chair(tbX,tbZ-.62,0)
 chair(tbX+.63,tbZ+.05,-Math.PI/2)
 // Patterned rug, floor lamp and a picture on the party wall.
 wbox('Rug border','gold',oA+ow*.44,F+.008,back+rrDepth*.64,1.62,.014,1.1)
 wbox('Rug','accent',oA+ow*.44,F+.017,back+rrDepth*.64,1.48,.012,.96)
 for(let i=0;i<4;i++)wbox('Rug diamond','trim',oA+ow*.44,F+.025,back+rrDepth*.64-.3+i*.2,.34,.006,.34).rotation.y=Math.PI/4
 const picX=oA+ow*.5,picY=F+1.52,picZ=zMidBack-.09
 wbox('Flat picture frame','gold',picX,picY,picZ,.8,.56,.04)
 wbox('Flat picture mount','trim',picX,picY,picZ-.022,.7,.46,.018)
 wbox('Flat picture','frost',picX,picY,picZ-.034,.56,.32,.012)
 wbox('Flat picture hill','leaf',picX,picY-.06,picZ-.042,.56,.12,.01)
 wbox('Flat picture sun','gold',picX+.16,picY+.08,picZ-.044,.11,.11,.01)
 // Wall clock on the party wall above the table, and ceiling lights.
 const ckX=oA+ow*.72,ckY=F+2.12,ckZ=zMidBack-.09
 ring('Wall clock rim','gold',ckX,ckY,ckZ,.17,.028,22)
 disc('Wall clock face','panel',ckX,ckY,ckZ-.014,.145,20)
 wbox('Clock hand','iron',ckX,ckY+.035,ckZ-.026,.022,.12,.012)
 wbox('Clock hand','iron',ckX+.045,ckY,ckZ-.026,.09,.02,.012)
 pendant(tbX,tbZ,.68,.19)
 flushLight(oA+ow*.3,back+rrDepth*.24,.14)
 flushLight(roomFaceX+opp*.8,back+rrDepth*.82,.13)

 // ==== Front room of the other half ====
 const frd=front-zFront,frCx=(oA+roomFaceX)/2
 const outerWallX=outerX
 if(frontUse==='shop'){
  // ---- corner shop: counter, tills, back shelving, chiller, produce and lights ----
  const cx0=oA+1.5,cx1=oB-1.5,cl=cx1-cx0,ccx=(cx0+cx1)/2
  const cz0=zFront+1.0,cz1=zFront+1.62,ccz=(cz0+cz1)/2,cD=cz1-cz0
  wbox('Counter plinth','edge',ccx,F+.055,ccz,cl-.06,.11,cD-.12)
  wbox('Counter base','trim',ccx,F+.48,ccz,cl,.82,cD-.08)
  const cPanels=Math.max(3,Math.floor(cl/.62))
  for(let i=0;i<cPanels;i++){
   const px=cx0+(i+.5)*cl/cPanels
   wbox('Counter panel','shutter',px,F+.48,ccz+(cD/2-.04),cl/cPanels-.07,.66,.03)
   wbox('Counter bead','trim',px,F+.48,ccz+cD/2-.022,cl/cPanels-.16,.5,.02)
   if(i%2===0)ball('Counter pull','gold',px,F+.78,ccz+cD/2-.005,.032,7)
  }
  wbox('Counter top','wood',ccx,F+.915,ccz,cl+.1,.07,cD+.08)
  wbox('Counter upstand','wood',ccx,F+.965,cz0+.02,cl+.1,.06,.04)
  // Glass display case with pastries on the left half.
  const dgX=cx0+.78
  wbox('Display base','panel',dgX,F+1.0,ccz,.96,.1,.52)
  wbox('Display glass','clearGlass',dgX,F+1.22,ccz+.02,.94,.34,.46)
  wbox('Display top','zinc',dgX,F+1.4,ccz+.02,.98,.03,.52)
  for(const dx of [-.47,.47])wbox('Display upright','zinc',dgX+dx,F+1.2,ccz+.02,.035,.4,.05)
  wbox('Display shelf','clearGlass',dgX,F+1.2,ccz+.02,.9,.016,.4)
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)
   ball('Pastry',(i+j)%2?'gold':'trim',dgX-.3+i*.3,F+1.08+j*.18,ccz+.02,.07,7).scale.set(1,.62,1)
  // Cash register, card reader, bell and paper bags on the right half.
  const rgX=cx1-.66
  wbox('Till drawer','iron',rgX,F+.985,ccz,.42,.07,.4)
  wbox('Till body','panel',rgX,F+1.08,ccz-.04,.4,.14,.28)
  const scr=wbox('Till screen','shutter',rgX,F+1.24,ccz-.1,.34,.22,.03);scr.rotation.x=-.28
  wbox('Till screen face','light',rgX,F+1.245,ccz-.083,.28,.15,.012).rotation.x=-.28
  for(let r=0;r<3;r++)for(let c=0;c<4;c++)wbox('Till key','gold',rgX-.12+c*.08,F+1.06+(r===0?.0:.0),ccz+.09,.045,.018,.045)
  wbox('Card reader','iron',rgX+.36,F+1.03,ccz+.12,.12,.08,.18)
  wbox('Card reader screen','light',rgX+.36,F+1.075,ccz+.08,.08,.014,.07)
  ball('Shop bell','gold',rgX+.36,F+.99,ccz-.13,.055,8)
  wbox('Paper bag stack','wood',cx1-.96,F+.99,ccz+.12,.26,.1,.34)
  for(let i=0;i<3;i++)wbox('Paper bag fold','trim',cx1-.96,F+1.045+i*.012,ccz+.12,.24,.008,.32)
  // Pendant lights over the counter.
  for(const dx of [-cl*.3,0,cl*.3])pendant(ccx+dx,ccz,.72,.15)
  // Back wall shelving between the corner chiller and the party wall.
  const chX0=side>0?oB-.94:oA+.2,chX1=chX0+.74
  const sfX0=side>0?oA+.55:oA+1.18,sfX1=side>0?oB-1.18:oB-.55
  const sfCx=(sfX0+sfX1)/2,sfW=sfX1-sfX0,sfZ=zFront+.075+.19
  wbox('Shop shelving back','wood',sfCx,F+1.06,zFront+.1,sfW,1.98,.05)
  for(const px of [sfX0,sfX1,(sfX0+sfX1)/2])wbox('Shop shelving upright','wood',px,F+1.06,sfZ,.055,1.98,.36)
  const sfY=[.2,.64,1.08,1.52,1.96]
  for(const yy of sfY)wbox('Shop shelf','wood',sfCx,F+yy,sfZ,sfW,.045,.36)
  // Stock on the shelves: tins, packets, jars and bottles.
  const fills=['accent','leaf','gold','trim','shutter','panel','frost','wood']
  for(let r=0;r<5;r++){
   const n=Math.max(5,Math.floor(sfW/.2))
   for(let i=0;i<n;i++){
    const px=sfX0+.14+i*(sfW-.28)/(n-1)
    const salt=Math.abs(Math.sin(i*4.7+r*2.3))
    const kind=(i*3+r*5)%4
    const baseY=F+sfY[r]+.022
    if(kind===0){const t=cyl('Shop tin',fills[(i+r)%fills.length],px,baseY+.07,sfZ+.04,.052,.052,.14,9);void t}
    else if(kind===1)wbox('Shop packet',fills[(i*2+r)%fills.length],px,baseY+.1,sfZ+.05,.13,.2,.07)
    else if(kind===2){cyl('Shop bottle',fills[(i+r*3)%fills.length],px,baseY+.1,sfZ+.04,.042,.05,.2,8);cyl('Bottle neck','panel',px,baseY+.22,sfZ+.04,.02,.025,.06,7)}
    else {wbox('Shop box',fills[(i*3+r+2)%fills.length],px,baseY+.08,sfZ+.04,.14,.16,.12);if(salt>.6)wbox('Shop jar','gold',px,baseY+.23,sfZ+.04,.07,.14,.07)}
   }
  }
  // Chiller cabinet in the back corner beside the shelving.
  const chCx=(chX0+chX1)/2,chZ=zFront+.075+.33
  wbox('Chiller body','panel',chCx,F+.96,chZ,chX1-chX0,1.88,.64)
  wbox('Chiller front frame','zinc',chCx,F+.96,chZ+.325,chX1-chX0-.06,1.8,.03)
  const cg=wbox('Chiller glass door','clearGlass',chCx,F+.98,chZ+.347,chX1-chX0-.2,1.5,.02)
  void cg
  for(let r=0;r<4;r++)wbox('Chiller shelf','zinc',chCx,F+.32+r*.36,chZ+.3,chX1-chX0-.18,.025,.05)
  for(let r=0;r<4;r++)for(let i=0;i<4;i++){
   const px=chX0+.13+i*(chX1-chX0-.26)/3
   cyl('Chilled bottle',fills[(i*2+r)%fills.length],px,F+.44+r*.36,chZ+.25,.045,.05,.2,8)
  }
  wbox('Chiller header','accent',chCx,F+1.82,chZ+.33,chX1-chX0-.1,.2,.05)
  wbox('Chiller handle','zinc',chCx+(side>0?-.26:.26),F+1.0,chZ+.37,.035,.56,.04)
  // Tiered produce stand against the front wall, opposite the shop door.
  const pDoor=t.shopDoorX,pSgn=pDoor>ccx?-1:1
  const pCx=pSgn>0?oB-.55-1.05:oA+.55+1.05,pZ=front-.44
  wbox('Produce stand base','wood',pCx,F+.24,pZ,2.14,.48,.66)
  for(let i=0;i<3;i++){
   const bx=pCx-.68+i*.68,by=F+.52+(i%2?.08:0)
   const crate=wbox('Produce crate','wood',bx,by,pZ+.04,.62,.3,.6);crate.rotation.x=.2
   wbox('Crate slat','trim',bx,by-.12,pZ+.19,.6,.045,.035)
   wbox('Crate divider','wood',bx,by+.02,pZ+.04,.035,.24,.5)
   const fk=['leaf','lime','gold','flower','accent'][i%5]
   for(let r=0;r<2;r++)for(let c=0;c<4;c++)
    ball('Produce',c===3&&r===1?fills[(i+2)%fills.length]:fk,bx-.22+c*.145+(r?.07:0),by+.11,pZ+.04+(c%2?.09:-.09)+(r?.12:-.11),.068+i*.004,7)
  }
  // Hanging aisle sign and ceiling tubes, inner mat at the shop door.
  const sgZ=zFront+frd*.66
  for(const dx of [-.9,.9])cyl('Sign hanger','iron',ccx+dx,H-.2,sgZ,.012,.012,.38,6)
  wbox('Aisle sign','trim',ccx,H-.4,sgZ,2.1,.24,.035)
  wbox('Aisle sign stripe','accent',ccx,H-.4,sgZ+.024,2.0,.07,.012)
  wbox('Shop door mat border','accent',pDoor,F+.008,front-.5,1.34,.014,.7)
  wbox('Shop door mat','shutter',pDoor,F+.018,front-.5,1.2,.022,.58)
  tubeLight(oA+ow*.3,zFront+frd*.35,1.7,0)
  tubeLight(oA+ow*.7,zFront+frd*.75,1.7,0)
  flushLight(oA+ow*.25,zFront+1.85,.13)
  // A stool and clipboard behind the counter.
  const stX=ccx+cl*.18,stZ=cz0-.24
  cyl('Stool seat','wood',stX,F+.62,stZ,.17,.17,.05,12)
  for(const [dx,dz] of [[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]])
   wbox('Stool leg','iron',stX+dx,F+.3,stZ+dz,.035,.6,.035)
  ring('Stool foot ring','iron',stX,F+.22,stZ,.15,.016,14).rotation.x=Math.PI/2
  wbox('Clipboard','wood',stX+.35,F+.955,cz0-.15,.24,.025,.32)
  wbox('Clipboard paper','trim',stX+.35,F+.97,cz0-.15,.2,.01,.28)
 }else if(frontUse==='workshop'){
  // ---- bicycle workshop: long bench and tool wall, parked bikes on the outer wall, repair stand ----
  const bx0=oL+1.4,bx1=oL+4.4,bz0=zFront+.25,bz1=zFront+.72
  const bCx=(bx0+bx1)/2,bCz=(bz0+bz1)/2,bW=bx1-bx0,bD=bz1-bz0,bTop=F+.92
  // Steel-framed bench with a thick ash top, lower shelf, drawers and a vice.
  for(const px of [bx0,bx1,bCx])for(const pz of [bz0+.04,bz1-.04])
   wbox('Bench leg','iron',px,F+.46,pz,.06,.9,.06)
  for(const pz of [bz0+.04,bz1-.04])wbox('Bench rail','iron',bCx,F+.76,pz,bW,.07,.05)
  wbox('Bench top','wood',bCx,bTop-.03,bCz,bW+.06,.075,bD+.06)
  wbox('Bench top rim','edge',bCx,bTop-.065,bCz,bW+.1,.04,bD+.1)
  wbox('Bench shelf','shutter',bCx,F+.24,bCz,bW-.14,.04,bD-.14)
  // Drawer bank under the right half.
  const drX=bx1-.62
  wbox('Bench drawer bank','panel',drX,F+.45,bCz+.02,.94,.76,.36)
  for(let r=0;r<3;r++){
   wbox('Bench drawer','trim',drX,F+.2+r*.25,bCz+.21,.86,.21,.03)
   wbox('Drawer pull','zinc',drX,F+.2+r*.25,bCz+.24,.3,.03,.035)
  }
  // Cupboard doors under the left half.
  for(const dx of [-.42,.42]){
   wbox('Bench cupboard','shutter',bx0+.62+dx,F+.45,bCz+.205,.8,.72,.03)
   const kx=bx0+.62+dx+(dx<0?.3:-.3)
   wbox('Cupboard pull','zinc',kx,F+.52,bCz+.235,.03,.16,.035)
  }
  // Vice bolted to the left end of the bench.
  const vx=bx0+.28,vz=bz1-.07
  wbox('Vice base','iron',vx,bTop+.035,vz,.22,.07,.2)
  wbox('Vice body','iron',vx,bTop+.13,vz+.04,.2,.13,.16)
  wbox('Vice jaw','zinc',vx,bTop+.2,vz+.11,.26,.12,.06)
  wbox('Vice jaw','zinc',vx,bTop+.2,vz+.005,.26,.12,.05)
  wbox('Vice screw','zinc',vx,bTop+.13,vz+.22,.045,.045,.22)
  const vh=wbox('Vice handle','iron',vx+.15,bTop+.13,vz+.33,.3,.03,.03);vh.rotation.y=.3
  // Bench grinder at the other end.
  wbox('Grinder base','iron',bx1-.3,bTop+.035,bz0+.14,.34,.07,.24)
  wbox('Grinder motor','panel',bx1-.3,bTop+.17,bz0+.14,.36,.2,.2)
  for(const dx of [-.2,.2]){
   const gw=cyl('Grinding wheel','trim',bx1-.3+dx,bTop+.17,bz0+.14,.11,.11,.06,16);gw.rotation.z=Math.PI/2
  }
  ring('Wheel guard','iron',bx1-.3-.2,bTop+.17,bz0+.14,.125,.022,16).rotation.y=Math.PI/2
  // Things on the bench: vice work, oil can, drill, toolbox, rags, jar of screws.
  wbox('Work offcut','wood',vx+.06,bTop+.3,vz,.26,.08,.07)
  cyl('Oil can','accent',bx0+.72,bTop+.1,bz0+.16,.075,.085,.19,12)
  const oilSp=wbox('Oil spout','accent',bx0+.82,bTop+.2,bz0+.16,.24,.025,.025);oilSp.rotation.z=.6
  wbox('Toolbox','accent',bx0+1.42,bTop+.11,bz0+.2,.64,.2,.26)
  wbox('Toolbox lid','accent',bx0+1.42,bTop+.225,bz0+.2,.66,.045,.28)
  wbox('Toolbox latch','zinc',bx0+1.42,bTop+.2,bz1-.95,.16,.035,.03)
  wbox('Toolbox handle','iron',bx0+1.42,bTop+.28,bz0+.2,.24,.035,.04)
  wbox('Cordless drill','accent',bx1-1.02,bTop+.11,bz0+.24,.26,.13,.16)
  wbox('Drill grip','iron',bx1-.96,bTop+.015,bz0+.24,.09,.15,.09)
  cyl('Drill chuck','zinc',bx1-.86,bTop+.11,bz0+.24,.04,.05,.08,8).rotation.z=Math.PI/2
  wbox('Drill battery','iron',bx1-1.1,bTop+.02,bz0+.24,.16,.07,.12)
  wbox('Rag pile','trim',bx0+2.05,bTop+.045,bz0+.3,.38,.05,.3).rotation.y=.25
  cyl('Bolt jar','clearGlass',bx0+2.3,bTop+.1,bz0+.14,.07,.07,.17,12)
  cyl('Jar lid','zinc',bx0+2.3,bTop+.19,bz0+.14,.075,.075,.025,12)
  wbox('Clip lamp base','iron',bx0+2.85,bTop+.02,bz0+.12,.16,.04,.16)
  const clArm=wbox('Clip lamp arm','iron',bx0+2.85,bTop+.33,bz0+.12,.035,.62,.035);clArm.rotation.x=.18
  cone('Clip lamp shade','accent',bx0+2.85,bTop+.58,bz0+.23,.14,.2,14).rotation.x=2.3
  // Tool wall on the party wall behind the bench: pegboard, rails, hand tools.
  const pbY=F+1.68,pbZ=zFront+.045
  wbox('Pegboard','wood',bCx,pbY,pbZ,bW-.5,1.12,.04)
  wbox('Pegboard frame','edge',bCx,pbY+.6,pbZ+.01,bW-.42,.06,.06)
  wbox('Pegboard frame','edge',bCx,pbY-.6,pbZ+.01,bW-.42,.06,.06)
  wbox('Pegboard frame','edge',bx0+.27,pbY,pbZ+.01,.06,.06+1.12,.06)
  wbox('Pegboard frame','edge',bx1-.27,pbY,pbZ+.01,.06,1.12+.06,.06)
  for(let r=0;r<4;r++)for(let c=0;c<Math.floor(bW/.22);c++)
   wbox('Peg hole','edge',bx0+.42+c*.22,pbY-.42+r*.28,pbZ+.022,.022,.022,.012)
  // Tools hung on the board.
  const tz=pbZ+.055
  // Hand saw.
  wbox('Saw blade','zinc',bx0+.56,pbY+.28,tz,.62,.14,.012).rotation.z=-.06
  wbox('Saw handle','wood',bx0+.24,pbY+.3,tz,.2,.22,.04)
  // Hammer and mallet.
  wbox('Hammer handle','wood',bx0+.98,pbY+.2,tz,.045,.5,.035)
  wbox('Hammer head','iron',bx0+.98,pbY+.44,tz,.24,.075,.07)
  wbox('Mallet handle','wood',bx0+1.2,pbY+.18,tz,.04,.42,.035)
  const mh=cyl('Mallet head','wood',bx0+1.2,pbY+.39,tz,.09,.09,.24,12);mh.rotation.z=Math.PI/2
  // Wrench set on a magnetic rail.
  wbox('Tool rail','iron',bx0+1.62,pbY+.34,tz,.74,.035,.03)
  for(let i=0;i<5;i++){
   const wx=bx0+1.32+i*.15
   wbox('Spanner','zinc',wx,pbY+.16,tz,.035,.34-i*.03,.022)
   ring('Spanner ring','zinc',wx,pbY+.35-i*.015,tz,.045,.018,10)
  }
  // Screwdriver rack, pliers and a hacksaw.
  wbox('Screwdriver rail','wood',bx0+2.34,pbY+.3,tz,.56,.07,.035)
  for(let i=0;i<5;i++){
   const sx=bx0+2.12+i*.11
   wbox('Screwdriver shaft','zinc',sx,pbY+.14,tz,.02,.3,.02)
   wbox('Screwdriver grip',['accent','trim','gold','shutter','leaf'][i],sx,pbY+.34,tz,.05,.14,.045)
  }
  wbox('Pliers','iron',bx0+2.56,pbY-.08,tz,.07,.3,.025).rotation.z=.12
  wbox('Pliers jaw','zinc',bx0+2.49,pbY+.04,tz,.03,.2,.02).rotation.z=.28
  wbox('Hacksaw frame','iron',bx0+1.02,pbY-.2,tz,.52,.035,.035)
  wbox('Hacksaw blade','zinc',bx0+1.02,pbY-.3,tz,.56,.025,.015)
  wbox('Hacksaw handle','accent',bx0+.76,pbY-.24,tz,.06,.18,.05)
  // Coiled cable, tape rolls and a level on hooks.
  for(const [cx0,cy0,r] of [[bx0+2.56,pbY-.28,.19],[bx0+2.94,pbY-.22,.14]]){
   const c=ring('Coiled cable','iron',cx0,cy0,tz,r,.035,20)
   ring('Coiled cable inner','iron',cx0,cy0,tz+.02,r*.6,.028,16)
   void c
  }
  wbox('Spirit level','gold',bx0+1.82,pbY-.26,tz,.78,.06,.04)
  for(let i=0;i<3;i++)wbox('Level vial','leaf',bx0+1.82-.28+i*.28,pbY-.26,tz+.025,.05,.032,.012)
  // High shelf above the board with parts bins, paint tins and manuals.
  const hiY=F+2.46,hiZ=zFront+.19
  wbox('High shelf','wood',bCx,hiY,hiZ,bW-.3,.04,.32)
  for(const px of [bx0+.3,bx0+1.3,bx1-1.3,bx1-.3])wbox('Shelf bracket','iron',px,hiY-.11,zFront+.11,.045,.22,.2)
  for(let i=0;i<6;i++){
   const px=bx0+.42+i*.4
   wbox('Parts bin',['accent','shutter','leaf','trim','gold','panel'][i],px,hiY+.15,hiZ,.34,.26,.26)
   wbox('Bin label','trim',px,hiY+.16,hiZ+.136,.2,.07,.012)
  }
  wbox('Paint tin','accent',bx1-.38,hiY+.13,hiZ,.19,.22,.19)
  wbox('Paint tin lid','zinc',bx1-.38,hiY+.25,hiZ,.2,.02,.2)
  for(let i=0;i<4;i++)wbox('Manual',['accent','leaf','trim','gold'][i],bx1-1.02+i*.11,hiY+.17,hiZ,.09,.28,.22).rotation.z=(i%2?.08:-.06)
  // Tyres and a fuel can in the back corner by the outer wall, clear of the bikes.
  for(let i=0;i<4;i++)ring('Stacked tyre','iron',fromOuter(.34),F+.14+i*.14,zFront+.38,.34,.075,22).rotation.x=Math.PI/2
  wbox('Fuel can','accent',fromOuter(.34),F+.24,zFront+.82,.24,.46,.18)
  wbox('Fuel can handle','accent',fromOuter(.34),F+.48,zFront+.9,.16,.05,.05)
  wbox('Fuel can spout','zinc',fromOuter(.26),F+.47,zFront+.78,.07,.08,.07)
  // Bikes parked nose-in on a wall rack along the outer wall.
  function gbeam(g,name,k,a,b,size){
   const v=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2])
   const m=box(name,k,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,size,v.length()+.02,size,g)
   m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());m.userData.landscape=true;return m
  }
  function bike(gx,gy,gz,turn,k){
   const g=new T.Group();g.position.set(gx,gy,gz);g.rotation.y=turn;root.add(g)
   const add=(name,kk,px,py,pz,sw,sh,sd)=>{const m=box(name,kk,px,py,pz,sw,sh,sd,g);m.userData.landscape=true;return m}
   for(const wz of [-.52,.52]){
    const w=mesh('Bike wheel',new T.TorusGeometry(.33,.028,8,24),'iron',g);w.position.set(0,.34,wz);w.rotation.y=Math.PI/2;w.userData.landscape=true
    const r=mesh('Bike rim',new T.TorusGeometry(.29,.012,6,22),'zinc',g);r.position.set(0,.34,wz);r.rotation.y=Math.PI/2;r.userData.landscape=true
    for(let s=0;s<6;s++){
     const sp=add('Bike spoke','zinc',0,.34,wz,.02,.56,.02);sp.rotation.x=s*Math.PI/6
    }
    add('Bike hub','zinc',0,.34,wz,.09,.09,.09)
   }
   const BB=[0,.3,0],ST=[0,.82,-.18],HT=[0,.84,.3],RE=[0,.34,-.52],FE=[0,.34,.52]
   for(const [a,b] of [[BB,ST],[ST,HT],[BB,HT],[BB,RE],[ST,RE],[HT,FE],[HT,[0,1.04,.28]]])gbeam(g,'Bike frame',k,a,b,.036)
   add('Bike fork crown','zinc',0,.62,.43,.08,.05,.06)
   add('Bike saddle','iron',0,.9,-.21,.12,.055,.26)
   add('Bike seat post','zinc',0,.84,-.19,.035,.14,.035)
   add('Bike handlebar',k,0,1.04,.28,.48,.035,.035)
   add('Bike grip','shutter',.22,1.04,.28,.1,.045,.045)
   add('Bike grip','shutter',-.22,1.04,.28,.1,.045,.045)
   add('Bike chain guard','zinc',.04,.34,-.26,.035,.09,.46)
   add('Bike crank arm','zinc',.06,.3,.06,.03,.16,.03)
   add('Bike pedal','iron',.1,.23,.06,.11,.03,.08)
   add('Bike mudguard','zinc',0,.7,.52,.09,.03,.22)
   add('Bike headlamp','gold',0,.8,.42,.07,.07,.07)
   return g
  }
  const zB0=zFront+.98
  wbox('Bike wall rail','wood',fromOuter(.05),F+.96,zB0+.56,.09,.12,1.86)
  for(let i=0;i<3;i++){
   const bz=zB0+i*.56,fc=['accent','leaf','gold'][i]
   bike(fromOuter(.95),F,bz,i===1?Math.PI:0,fc)
   wbox('Bike hook','iron',fromOuter(.11),F+1.02,bz,.16,.05,.05)
   const arm=wbox('Bike hook arm','iron',fromOuter(.2),F+1.06,bz,.22,.045,.045);arm.rotation.z=-.5
  }
  // Floor: bench mat, painted bay line, oil pan and wheel truing stand.
  wbox('Workshop mat','shutter',bCx,F+.008,zFront+1.05,bW-.5,.016,.68)
  wbox('Workshop bay line','gold',(oA+roomFaceX)/2,F+.004,front-1.62,ow-.7,.01,.09)
  wbox('Workshop bay line','gold',(oA+roomFaceX)/2,F+.004,front-1.56,ow-.7,.01,.05)
  disc('Oil stain','shutter',fromOuter(1.05),F+.006,zFront+1.72,.42,16)
  disc('Oil stain','shutter',bx0+1.2,F+.006,zFront+1.02,.3,14)
  // Repair stand on the hall-wall side of the room, clear of doorway and door leaf.
  const rsX=innerFromHall(.62),rsZ=zFront+frd*.4
  for(let i=0;i<3;i++){
   const a=i*Math.PI*2/3
   beam('Stand leg','iron',[rsX,F+.03,rsZ],[rsX+Math.cos(a)*.32,F+.3,rsZ+Math.sin(a)*.32],.035)
  }
  cyl('Stand upright','zinc',rsX,F+.84,rsZ,.035,.035,1.14,8)
  wbox('Stand collar','accent',rsX,F+.95,rsZ,.11,.12,.11)
  wbox('Stand clamp arm','zinc',rsX+opp*.22,F+1.32,rsZ,.42,.045,.045)
  wbox('Stand clamp','iron',rsX+opp*.44,F+1.32,rsZ,.1,.14,.16)
  // A bike frame clamped in the stand for repair.
  {
   const g=new T.Group();g.position.set(rsX+opp*.55,F+.72,rsZ);g.rotation.y=Math.PI/2;g.rotation.z=.08;root.add(g)
   const add=(name,kk,px,py,pz,sw,sh,sd)=>{const m=box(name,kk,px,py,pz,sw,sh,sd,g);m.userData.landscape=true;return m}
   gbeam(g,'Repair frame','accent',[0,0,-.18],[0,.55,-.2],.038)
   gbeam(g,'Repair frame','accent',[0,.55,-.2],[0,.56,.3],.038)
   gbeam(g,'Repair frame','accent',[0,0,0],[0,.56,.3],.038)
   gbeam(g,'Repair frame','accent',[0,0,0],[0,.03,-.52],.03)
   gbeam(g,'Repair frame','accent',[0,.55,-.2],[0,.03,-.52],.03)
   gbeam(g,'Repair fork','zinc',[0,.56,.3],[0,.04,.5],.03)
   add('Repair saddle','iron',0,.62,-.22,.11,.05,.25)
   add('Repair handlebar','zinc',0,.7,.3,.44,.035,.035)
   const rw=mesh('Loose wheel',new T.TorusGeometry(.33,.028,8,24),'iron',g);rw.position.set(.25,.34,.9);rw.rotation.y=Math.PI/2;rw.userData.landscape=true
  }
  // Air hose reel and a hose hanging on the hall wall above the chest.
  const hx=innerFromHall(.09),hz=zLobby-1.35,hy=Math.min(H-.34,F+2.2)
  if(hz>zFront+.6){
   ring('Hose reel','accent',hx+opp*.05,hy,hz,.24,.075,20).rotation.y=Math.PI/2
   ring('Hose reel hub','iron',hx+opp*.1,hy,hz,.09,.04,14).rotation.y=Math.PI/2
   wbox('Hose bracket','iron',hx,hy+.02,hz,.12,.06,.3)
  }
  // Rubber threshold strip at the roller shutter.
  wbox('Shutter apron','edge',shutterX,F+.014,front-.1,shutterW,.028,.22)
  // Strip lights: three rows along the room.
  tubeLight(frCx,zFront+frd*.24,1.8,0)
  tubeLight(frCx,zFront+frd*.54,1.8,0)
  tubeLight(frCx,zFront+frd*.84,1.8,0)
  flushLight(bCx,zFront+.9,.14)
  // Ceiling-mounted retractable extension cord over the bench.
  const reel=cyl('Cord reel','accent',bx1-1.6,H-.16,zFront+.9,.16,.16,.08,16);reel.rotation.x=Math.PI/2
  cyl('Reel cord','iron',bx1-1.6,H-.54,zFront+.9,.014,.014,.72,6)
  wbox('Reel socket','gold',bx1-1.6,H-.92,zFront+.9,.09,.13,.06)
  // Small wall plaque and workshop rules beside the hall door.
  wbox('Shop plaque','trim',innerFromHall(.025),F+2.03,zFront+1.86,.035,.34,.72)
  wbox('Shop plaque field','accent',innerFromHall(.045),F+2.03,zFront+1.86,.02,.22,.6)
 }else{
  // ---- Flat 1A: kitchenette, dining nook, settee under the front windows ----
  {
   const frCx2=frCx
   // Kitchenette counter block sits exactly on the ground-floor plan fixture.
   const kx0=oL+1.8,kx1=oL+4.1,kW=kx1-kx0,kCx=(kx0+kx1)/2,kZc=zFront+.47,kD=.52
   const kTop=F+.93
   wbox('Kitchenette plinth','edge',kCx,F+.05,kZc,kW-.08,.1,kD-.14)
   wbox('Kitchenette base','trim',kCx,F+.46,kZc,kW-.02,.74,kD-.1)
   wbox('Kitchenette worktop','stone',kCx,kTop-.025,kZc,kW+.06,.05,kD+.06)
   wbox('Kitchenette upstand','stone',kCx,kTop+.04,zFront+.24,kW+.06,.1,.035)
   // Doors and drawers along the base: sink unit, drawer stack, oven, end unit.
   const kFrontZ=kZc+(kD-.1)/2
   // Sink cabinet doors.
   for(const dx of [-.2,.24]){
    wbox('Sink unit door','wood',kx0+.42+dx,F+.45,kFrontZ+.008,.42,.66,.03)
    wbox('Sink unit bead','shutter',kx0+.42+dx,F+.45,kFrontZ+.026,.32,.54,.02)
    ball('Unit knob','gold',kx0+.42+dx+(dx<0?.15:-.15),F+.74,kFrontZ+.05,.032,7)
   }
   // Drawer stack.
   for(let r=0;r<4;r++){
    wbox('Kitchen drawer','wood',kx0+1.05,F+.18+r*.19,kFrontZ+.008,.52,.175,.03)
    wbox('Drawer front bead','shutter',kx0+1.05,F+.18+r*.19,kFrontZ+.026,.44,.11,.018)
    wbox('Drawer pull','zinc',kx0+1.05,F+.18+.05+r*.19,kFrontZ+.05,.2,.025,.03)
   }
   // Oven under the hob, with a glass door and control knobs.
   wbox('Oven housing','panel',kx0+1.66,F+.46,kFrontZ+.01,.6,.72,.035)
   wbox('Oven door','trim',kx0+1.66,F+.4,kFrontZ+.036,.52,.5,.035)
   wbox('Oven glass','glass',kx0+1.66,F+.39,kFrontZ+.06,.42,.34,.02)
   wbox('Oven handle','zinc',kx0+1.66,F+.63,kFrontZ+.075,.48,.03,.035)
   for(let i=0;i<4;i++){
    const kn=cyl('Oven knob','zinc',kx0+1.46+i*.13,F+.78,kFrontZ+.04,.032,.032,.035,12);kn.rotation.x=Math.PI/2
   }
   wbox('Oven clock','light',kx0+1.66,F+.785,kFrontZ+.046,.08,.032,.016)
   // End unit door and pull-out board.
   wbox('End unit door','wood',kx0+2.15,F+.45,kFrontZ+.008,.36,.66,.03)
   wbox('End unit bead','shutter',kx0+2.15,F+.45,kFrontZ+.026,.27,.54,.02)
   ball('Unit knob','gold',kx0+2.02,F+.74,kFrontZ+.05,.032,7)
   // Steel sink, drainer and mixer tap.
   const sk1X=kx0+.4
   wbox('Sink rim','zinc',sk1X,kTop+.004,kZc,.66,.018,.42)
   sl('Sink well','iron',sk1X,kZc,.52,.28,kTop+.012)
   wbox('Sink rim inner','zinc',sk1X,kTop+.025,kZc-.14,.6,.03,.025)
   wbox('Sink rim inner','zinc',sk1X,kTop+.025,kZc+.14,.6,.03,.025)
   wbox('Sink rim inner','zinc',sk1X-.3,kTop+.025,kZc,.03,.03,.3)
   wbox('Sink rim inner','zinc',sk1X+.3,kTop+.025,kZc,.03,.03,.3)
   for(let i=0;i<6;i++)wbox('Drainer rib','panel',kx0+.78+i*.045,kTop+.006,kZc,.02,.02,.38)
   const tapZ=kZc-.2
   cyl('Mixer tap','zinc',sk1X,kTop+.12,tapZ,.022,.028,.24,10)
   const arc=mesh('Mixer spout',new T.TorusGeometry(.09,.02,7,14,Math.PI),'zinc',root);arc.position.set(sk1X,kTop+.24,tapZ);arc.rotation.y=Math.PI/2;arc.userData.landscape=true
   cyl('Mixer spout tip','zinc',sk1X,kTop+.18,tapZ+.09,.02,.02,.12,8)
   for(const dx of [-.12,.12]){
    const lv=wbox('Mixer lever','gold',sk1X+dx,kTop+.075,tapZ,.08,.025,.03);lv.rotation.y=dx<0?.4:-.4
   }
   // Washing-up bowl, sponge and bottle by the sink.
   wbox('Wash bowl','accent',kx0+.86,kTop+.08,zFront+.42,.3,.14,.24).rotation.y=.15
   wbox('Sponge','gold',kx0+.86,kTop+.155,zFront+.42,.1,.035,.07)
   cyl('Washing liquid','leaf',sk1X-.34,kTop+.12,zFront+.42,.035,.04,.18,9)
   // Hob with four burners, kettle and a small pan.
   wbox('Hob plate','iron',kx0+1.66,kTop+.006,kZc,.56,.02,.44)
   for(const dx of [-.14,.14])for(const dz of [-.1,.1]){
    ring('Burner ring','zinc',kx0+1.66+dx,kTop+.022,kZc+dz,.085,.02,16).rotation.x=Math.PI/2
    cyl('Burner cap','iron',kx0+1.66+dx,kTop+.026,kZc+dz,.045,.045,.022,10)
   }
   cyl('Kettle body','accent',kx0+1.52,kTop+.15,kZc-.08,.1,.125,.2,12)
   cone('Kettle lid','accent',kx0+1.52,kTop+.27,kZc-.08,.085,.06,12)
   ball('Kettle knob','iron',kx0+1.52,kTop+.31,kZc-.08,.028,7)
   const kspout=wbox('Kettle spout','accent',kx0+1.4,kTop+.19,kZc-.08,.16,.04,.04);kspout.rotation.z=.55
   const khandle=wbox('Kettle handle','iron',kx0+1.52,kTop+.32,kZc-.08,.14,.028,.035)
   cyl('Saucepan','panel',kx0+1.8,kTop+.1,kZc+.12,.11,.1,.13,12)
   cyl('Pan lid','zinc',kx0+1.8,kTop+.175,kZc+.12,.115,.115,.02,12)
   ball('Pan lid knob','iron',kx0+1.8,kTop+.2,kZc+.12,.025,7)
   wbox('Pan handle','iron',kx0+1.8,kTop+.14,kZc+.32,.04,.03,.26)
   // On the worktop: toaster, bread bin, fruit bowl, utensil crock, chopping board.
   wbox('Toaster','zinc',kx0+1.02,kTop+.13,zFront+.36,.3,.2,.18)
   wbox('Toaster slot','iron',kx0+1.02,kTop+.235,zFront+.36,.22,.02,.05)
   wbox('Toaster lever','iron',kx0+1.18,kTop+.16,zFront+.36,.03,.05,.05)
   wbox('Bread bin','accent',kx0+2.18,kTop+.2,zFront+.4,.36,.34,.34)
   wbox('Bread bin lid','accent',kx0+2.18,kTop+.39,zFront+.4,.38,.05,.36)
   wbox('Bread bin handle','zinc',kx0+2.18,kTop+.43,zFront+.4,.16,.03,.035)
   cyl('Fruit bowl','trim',kx0+1.98,kTop+.06,zFront+.58,.16,.11,.1,14)
   for(const [dx,dz,k] of [[-.06,0,'leaf'],[.05,.04,'gold'],[0,-.06,'accent'],[.08,-.04,'lime'],[.02,.07,'leaf']])
    ball('Fruit',k,kx0+1.98+dx,kTop+.13,zFront+.58+dz,.065,8)
   cyl('Utensil crock','panel',kx0+1.2,kTop+.1,zFront+.56,.075,.07,.18,10)
   for(const [dx,dz,ry,kk] of [[-.03,0,.15,'wood'],[.03,.02,-.1,'wood'],[0,-.03,.05,'zinc']]){
    const ust=wbox('Utensil','iron'===kk?'iron':kk,kx0+1.2+dx,kTop+.3,zFront+.56+dz,.035,.26,.03);ust.rotation.z=ry
   }
   const board=wbox('Chopping board','wood',kx0+1.38,kTop+.2,zFront+.245,.34,.44,.03);board.rotation.x=-.14
   // Tiled splashback on the party wall, with grout joints.
   const spZ=zFront+.075,spY=F+1.24
   wbox('Splashback','panel',kCx,spY,spZ,kW+.08,.6,.025)
   for(let i=1;i<12;i++)wbox('Splashback joint','edge',kx0+.02+i*(kW+.04)/12,spY,spZ+.014,.012,.6,.008)
   wbox('Splashback joint','edge',kCx,spY+.02,spZ+.014,kW+.08,.012,.008)
   wbox('Splashback trim','trim',kCx,spY+.32,spZ+.02,kW+.12,.05,.035)
   wbox('Splashback trim','trim',kCx,spY-.32,spZ+.02,kW+.12,.05,.035)
   // Wall cabinets: two closed doors on the left, open shelves on the right, under-cabinet light.
   const wcZ=zFront+.23,wcY=F+1.9,wcH=.72,wcD=.32
   wbox('Wall cabinet','wood',kx0+.68,wcY,wcZ,1.3,wcH,wcD)
   for(const dx of [-.315,.315]){
    wbox('Wall cabinet door','trim',kx0+.68+dx,wcY,wcZ+wcD/2+.008,.61,wcH-.08,.03)
    wbox('Cabinet door panel','shutter',kx0+.68+dx,wcY,wcZ+wcD/2+.026,.46,wcH-.22,.02)
    ball('Cabinet knob','gold',kx0+.68+dx+(dx<0?.24:-.24),wcY-.24,wcZ+wcD/2+.06,.03,7)
   }
   wbox('Wall cabinet cornice','trim',kx0+.68,wcY+wcH/2+.035,wcZ+.01,1.4,.07,wcD+.1)
   // Open shelves with crockery.
   const oshX=kx0+1.84
   wbox('Open shelf side','wood',kx0+1.36,wcY,zFront+.17,.035,wcH,wcD-.04)
   wbox('Open shelf side','wood',kx0+2.28,wcY,zFront+.17,.035,wcH,wcD-.04)
   for(const dy of [-.36,0,.36])wbox('Open shelf','wood',oshX,wcY+dy,zFront+.17,.9,.04,wcD-.04)
   for(let i=0;i<4;i++){
    const px=kx0+1.52+i*.2
    cyl('Dinner plate','trim',px,wcY+.225,zFront+.16,.12,.1,.025,14).rotation.x=Math.PI/2
    cyl('Dinner plate','panel',px+.02,wcY+.245,zFront+.16,.12,.1,.022,14).rotation.x=Math.PI/2
   }
   for(let i=0;i<5;i++)cyl('Mug',['accent','gold','leaf','trim','shutter'][i],kx0+1.48+i*.16,wcY+.06,zFront+.19,.045,.04,.09,9)
   for(const [dx,dy,k] of [[-.25,.46,'gold'],[-.05,.46,'accent'],[.15,.46,'leaf']])
    cyl('Storage jar',k,oshX+dx,wcY+dy,zFront+.17,.07,.07,.18,10)
   cyl('Teapot','accent',kx0+1.86,wcY-.3,zFront+.17,.09,.1,.13,12)
   wbox('Serving bowl','trim',kx0+2.08,wcY-.3,zFront+.17,.24,.1,.22)
   wbox('Under-cabinet light','light',kx0+.68,wcY-wcH/2-.03,wcZ+.08,1.1,.028,.06)
   // Extractor hood over the hob, ducted to the ceiling.
   wbox('Hood canopy','zinc',kx0+1.66,F+1.55,zFront+.28,.62,.14,.5)
   wbox('Hood lip','zinc',kx0+1.66,F+1.47,zFront+.29,.66,.05,.54)
   wbox('Hood chimney','zinc',kx0+1.66,(F+1.62+H)/2,zFront+.17,.26,H-F-1.62,.26)
   wbox('Hood light','light',kx0+1.66,F+1.465,zFront+.38,.3,.015,.08)
   // Tea towel over the oven handle and pedal bin at the open end of the counter.
   wbox('Tea towel','panel',kx0+1.66,F+.45,kFrontZ+.1,.28,.36,.025)
   wbox('Tea towel stripe','accent',kx0+1.66,F+.36,kFrontZ+.115,.28,.05,.012)
   wbox('Tea towel stripe','accent',kx0+1.66,F+.55,kFrontZ+.115,.28,.05,.012)
   const binX=side>0?kx1+.26:kx0-.26
   cyl('Pedal bin','zinc',binX,F+.3,zFront+.34,.17,.14,.56,14)
   cyl('Bin lid','trim',binX,F+.6,zFront+.34,.18,.18,.05,14)
   wbox('Bin pedal','iron',binX,F+.06,zFront+.52,.18,.04,.08)
   // Utensil rail on the hall wall with ladle, spatula, whisk and a small sieve.
   const railX=innerFromHall(.035),railZ=zFront+1.36
   wbox('Utensil rail','iron',railX,F+1.42,railZ,.025,.03,.86)
   for(let i=0;i<5;i++){
    const zz=railZ-.34+i*.17
    wbox('Rail hook','iron',railX+opp*.04,F+1.4,zz,.07,.03,.03)
   }
   for(const [i,kk,len] of [[0,'zinc',.34],[1,'wood',.3],[2,'zinc',.32],[3,'iron',.28]]){
    const zz=railZ-.34+i*.17
    wbox('Hanging utensil',''+kk,railX+opp*.055,F+1.4-len/2-.02,zz,.03,len,.035)
    if(i===0)disc('Ladle bowl','zinc',railX+opp*.055,F+1.4-len-.07,zz,.06,12).rotation.y=side*Math.PI/2
    if(i===1)wbox('Spatula head','wood',railX+opp*.055,F+1.4-len-.06,zz,.03,.14,.09)
    if(i===2)ring('Whisk loop','zinc',railX+opp*.055,F+1.4-len-.07,zz,.055,.012,12).rotation.y=side*Math.PI/2
    if(i===3)ring('Sieve','zinc',railX+opp*.055,F+1.4-len-.06,zz+.02,.09,.02,16).rotation.y=side*Math.PI/2
   }
   // Small kitchen clock on the hall wall near the end of the counter.
   const ckx=innerFromHall(.03),ckz=zFront+.92,cky=F+2.04
   const ckrot=side*Math.PI/2
   ring('Kitchen clock rim','accent',ckx,cky,ckz,.15,.028,22).rotation.y=ckrot
   disc('Kitchen clock face','trim',ckx+opp*.012,cky,ckz,.13,20).rotation.y=ckrot
   wbox('Kitchen clock hand','iron',ckx+opp*.024,cky+.03,ckz,.012,.1,.02)
   wbox('Kitchen clock hand','iron',ckx+opp*.024,cky,ckz+.04,.012,.02,.08)
   // ---- bookcase in the free corner of the party wall ----
   const bsX=side>0?roomFaceX-.56:fromOuter(.56),bsZ=zFront+.23,bsW=1.04,bsH=2.0,bsD=.32
   wbox('Bookcase back','wood',bsX,F+bsH/2,zFront+.085,bsW,bsH,.03)
   for(const dx of [-bsW/2+.03,bsW/2-.03])wbox('Bookcase side','wood',bsX+dx,F+bsH/2,bsZ,.06,bsH,bsD)
   wbox('Bookcase plinth','edge',bsX,F+.06,bsZ,bsW,.12,bsD+.03)
   wbox('Bookcase top','trim',bsX,F+bsH+.035,bsZ,bsW+.1,.075,bsD+.08)
   const bsY=[.14,.52,.9,1.28,1.66]
   for(const yy of bsY)wbox('Bookcase shelf','wood',bsX,F+yy,bsZ,bsW-.1,.045,bsD-.03)
   // Rows of books with uneven heights and colours.
   const bookCols=['accent','leaf','gold','trim','shutter','panel','wood','flower']
   for(let r=0;r<4;r++){
    let bx=bsX-bsW/2+.09
    let n=0
    while(bx<bsX+bsW/2-.12&&n<16){
     const bw=.035+Math.abs(Math.sin(n*3.1+r*1.7))*.05
     const bh=.24+Math.abs(Math.cos(n*2.3+r*2.1))*.1
     if(!(r===2&&n>9)){
      const lean=(n===8&&r!==2)?.16:0
      const b=wbox('Book',bookCols[(n*2+r*3)%bookCols.length],bx+bw/2,F+bsY[r]+.024+bh/2,bsZ+.03,bw,bh,bsD-.14)
      b.rotation.z=lean
     }
     bx+=bw+.008;n++
    }
   }
   // Top shelf: plant, radio, photo frame, stacked games and a basket.
   cyl('Bookcase pot','accent',bsX-.33,F+bsH+.12,bsZ,.09,.07,.17,12)
   for(const [dx,dy,dz,r,k] of [[0,.33,0,.16,'leaf'],[-.1,.28,.04,.11,'lime'],[.11,.29,-.04,.1,'leaf'],[.02,.42,-.03,.09,'lime']])
    ball('Trailing plant',k,bsX-.33+dx,F+bsH+dy,bsZ+dz,r,8)
   wbox('Radio','wood',bsX+.06,F+bsH+.17,bsZ,.36,.16,.16)
   wbox('Radio speaker','iron',bsX-.03,F+bsH+.17,bsZ+.086,.14,.11,.012)
   cyl('Radio dial','gold',bsX+.12,F+bsH+.17,bsZ+.086,.035,.035,.012,10).rotation.x=Math.PI/2
   wbox('Radio aerial','zinc',bsX+.22,F+bsH+.32,bsZ-.03,.015,.34,.015).rotation.z=-.3
   wbox('Board game box','accent',bsX+.38,F+bsH+.11,bsZ-.02,.3,.06,.24).rotation.y=.12
   wbox('Board game box','leaf',bsX+.38,F+bsH+.175,bsZ-.02,.28,.055,.22).rotation.y=-.08
   // Woven basket on the floor-level shelf.
   wbox('Bookcase basket','wood',bsX+.25,F+bsY[0]+.14,bsZ+.02,.48,.22,.26)
   wbox('Basket handle','wood',bsX+.25,F+bsY[0]+.27,bsZ+.02,.2,.035,.06)
   // ---- dining nook: rug, table, four chairs, pendant ----
   const tbX=innerFromHall(ow*.66),tbZ=zFront+frd*.52
   wbox('Dining rug border','gold',tbX,F+.008,tbZ,2.46,.014,1.72)
   wbox('Dining rug','accent',tbX,F+.017,tbZ,2.32,.012,1.58)
   for(let i=0;i<5;i++)wbox('Rug stripe','trim',tbX-.84+i*.42,F+.025,tbZ,1.06,.006,.06)
   for(let i=0;i<3;i++)wbox('Rug stripe','trim',tbX,F+.025,tbZ-.5+i*.5,2.0,.006,.04)
   wbox('Dining table top','wood',tbX,F+.755,tbZ,1.26,.055,.8)
   wbox('Dining table apron','wood',tbX,F+.69,tbZ,1.1,.08,.64)
   for(const dx of [-.54,.54])for(const dz of [-.31,.31]){
    wbox('Dining table leg','wood',tbX+dx,F+.365,tbZ+dz,.07,.73,.07)
    wbox('Dining table foot','gold',tbX+dx,F+.03,tbZ+dz,.085,.045,.085)
   }
   // Table setting: runner, flowers, fruit, mugs and a candle.
   wbox('Table runner','accent',tbX,F+.789,tbZ,.34,.012,1.02)
   cyl('Vase','panel',tbX,F+.86,tbZ,.06,.075,.16,12)
   for(const [dx,dz,ry,k] of [[-.04,0,.16,'leaf'],[.03,.03,-.2,'flower'],[.05,-.03,.1,'lime'],[-.03,-.04,-.12,'flower'],[0,.01,0,'leaf']]){
    const st=wbox('Cut flower','+k'===''?'leaf':k,tbX+dx,F+1.0,tbZ+dz,.035,.22,.035);st.rotation.z=ry
    ball('Flower head',k,tbX+dx*1.9,F+1.12,tbZ+dz*1.9,.055,7)
   }
   cyl('Candle','gold',tbX+.36,F+.86,tbZ+.08,.035,.04,.13,9)
   cyl('Candle holder','iron',tbX+.36,F+.805,tbZ+.08,.07,.085,.025,12)
   for(const [dx,dz] of [[-.34,.14],[-.34,-.16],[.3,-.2]]){
    cyl('Mug','trim',tbX+dx,F+.85,tbZ+dz,.048,.042,.09,10)
    ring('Mug handle','trim',tbX+dx+.05,F+.86,tbZ+dz,.035,.012,10).rotation.y=Math.PI/2
   }
   wbox('Newspaper','panel',tbX-.1,F+.792,tbZ-.24,.36,.014,.28).rotation.y=.2
   // Chairs: two facing across the table, two at the ends.
   chair(tbX,tbZ-.62,0)
   chair(tbX,tbZ+.62,Math.PI)
   chair(tbX-.83,tbZ,Math.PI/2)
   chair(tbX+.83,tbZ,-Math.PI/2)
   pendant(tbX,tbZ,.78,.23)
   // ---- settee under the front windows, floor lamp, plant ----
   const ssX=innerFromHall(ow*.38),ssZ=front-.5,ssW=2.1,ssC='accent'
   for(const dx of [-.92,.92])for(const dz of [-.3,.3])wbox('Settee leg','wood',ssX+dx,F+.06,ssZ+dz,.08,.12,.08)
   wbox('Settee base',ssC,ssX,F+.27,ssZ,ssW,.32,.8)
   wbox('Settee skirt','edge',ssX,F+.13,ssZ,ssW-.04,.08,.76)
   wbox('Settee back',ssC,ssX,F+.55,front-.17,ssW,.5,.18)
   wbox('Settee back roll','trim',ssX,F+.8,front-.15,ssW+.04,.09,.2)
   for(const dx of [-ssW/2+.1,ssW/2-.1]){
    wbox('Settee arm',ssC,ssX+dx,F+.42,ssZ,.2,.56,.8)
    wbox('Settee arm cap','trim',ssX+dx,F+.71,ssZ,.22,.06,.82)
   }
   for(let i=-1;i<=1;i++){
    wbox('Settee cushion','trim',ssX+i*.63,F+.46,ssZ-.03,.61,.15,.62)
    const bc=wbox('Settee back cushion',ssC,ssX+i*.63,F+.63,front-.3,.6,.34,.16);bc.rotation.x=-.12
    wbox('Cushion piping','gold',ssX+i*.63,F+.468,ssZ+.285,.6,.02,.02)
   }
   // Scatter cushions and a throw.
   const sc1=wbox('Scatter cushion','gold',ssX-.66,F+.66,front-.36,.4,.38,.14);sc1.rotation.set(-.2,.15,.16)
   const sc2=wbox('Scatter cushion','leaf',ssX+.62,F+.65,front-.36,.36,.34,.13);sc2.rotation.set(-.18,-.2,-.14)
   wbox('Throw blanket','panel',ssX+.94,F+.5,ssZ+.02,.24,.44,.66)
   for(let i=0;i<3;i++)wbox('Throw stripe','gold',ssX+.94,F+.3+i*.16,ssZ+.02,.25,.035,.67)
   // Floor lamp between the settee and the dining nook.
   const flX=innerFromHall(ow*.38+1.36),flZ=front-.42
   disc('Lamp base','iron',flX,F+.014,flZ,.17,18).rotation.x=-Math.PI/2
   cyl('Lamp pole','gold',flX,F+.76,flZ,.018,.022,1.5,8)
   cyl('Lamp shade','trim',flX,F+1.62,flZ,.2,.15,.3,16)
   ball('Lamp bulb','light',flX,F+1.56,flZ,.07,8)
   // Rubber plant in the outer front corner.
   const ppX=innerFromHall(ow-.42),ppZ=front-.42
   cyl('Plant pot','accent',ppX,F+.24,ppZ,.22,.17,.46,14)
   cyl('Pot rim','accent',ppX,F+.48,ppZ,.24,.24,.05,14)
   cyl('Pot soil','inside',ppX,F+.5,ppZ,.2,.2,.02,14)
   for(const [dx,dy,dz,r,k] of [[0,1.02,0,.3,'leaf'],[-.24,.86,.08,.22,'lime'],[.22,.88,-.08,.22,'leaf'],[.1,1.24,-.12,.22,'lime'],[-.12,1.16,.14,.2,'leaf'],[-.3,1.08,-.1,.16,'lime'],[.28,1.12,.12,.17,'leaf']])
    ball('Plant leaf',k,ppX+dx,F+dy,ppZ+dz,r,8)
   cyl('Plant trunk','wood',ppX,F+.86,ppZ,.03,.045,.78,7)
   // ---- radiator under the outer side window ----
   {
    const wh=p.holes.find(o=>o.block===G.name&&o.room==='flat'&&(o.face==='left'||o.face==='right'))
    if(wh){
     const wz=wh.face==='left'?wh.u:-wh.u,rx=outerX+side*.13
     for(let i=0;i<11;i++)wbox('Radiator fin','trim',rx,F+.33,wz-.48+i*.096,.15,.56,.05)
     for(const dz of [-.54,.54])wbox('Radiator header','panel',rx,F+.33,wz+dz,.075,.1,.07)
     cyl('Radiator valve','gold',outerX+side*.06,F+.2,wz-.62,.04,.04,.12,8)
     cyl('Radiator pipe','zinc',outerX+side*.06,F+.11,wz+.62,.022,.022,.22,6)
    }
   }
   // ---- curtains and rods on the front windows ----
   for(const o of p.holes){
    if(o.block!==G.name||o.face!=='front'||o.room!=='flat')continue
    const wx=o.u,wt=o.y+o.h+.1,rodW=o.w+.62,rz=front-.1
    cyl('Curtain rod','gold',wx,wt,rz,.022,.022,rodW,8).rotation.z=Math.PI/2
    for(const s of [-1,1]){
     ball('Curtain finial','gold',wx+s*(rodW/2+.04),wt,rz,.05,8)
     wbox('Curtain bracket','iron',wx+s*(rodW/2-.16),wt,front-.055,.035,.035,.11)
     for(const [dx,zoff,k] of [[0,0,'panel'],[.09,.025,'shutter'],[.19,0,'panel'],[-.09,.025,'shutter']]){
      const cx0=wx+s*(o.w/2+.18)+dx
      const cp=wbox('Curtain fold',k,cx0,(F+.05+wt)/2,rz+zoff,.1,wt-F-.05,.055)
     }
    }
   }
   // ---- entry console and mirror, gallery frames, coat hooks ----
   const entryDist=zLobbyMid-zFront
   if(entryDist>2.1){
    const cnX=innerFromHall(.13),cnZ=zLobbyMid-1.06
    wbox('Console top','wood',cnX,F+.82,cnZ,.26,.045,.86)
    wbox('Console apron','wood',cnX,F+.76,cnZ,.2,.08,.78)
    for(const dz of [-.36,.36])for(const dx of [-.09,.09])wbox('Console leg','iron',cnX+dx,F+.4,cnZ+dz,.035,.8,.035)
    wbox('Console stretcher','iron',cnX,F+.22,cnZ,.03,.03,.74)
    wbox('Console basket','wood',cnX,F+.95,cnZ-.14,.22,.18,.44)
    wbox('Console bowl','gold',cnX,F+.88,cnZ+.27,.18,.055,.2)
    wbox('Console post','trim',cnX+opp*.03,F+.9,cnZ+.27,.1,.03,.22)
    cyl('Console lamp base','gold',cnX,F+.9,cnZ+.05,.07,.085,.1,12)
    cyl('Console lamp stem','gold',cnX,F+1.05,cnZ+.05,.015,.015,.24,8)
    cyl('Console lamp shade','panel',cnX,F+1.24,cnZ+.05,.13,.1,.2,14)
    ball('Console lamp bulb','light',cnX,F+1.2,cnZ+.05,.045,8)
    // Mirror above the console.
    const mrX=innerFromHall(.035),mrY=F+1.55,mrZ=cnZ
    ring('Mirror frame','gold',mrX+opp*.02,mrY,mrZ,.31,.035,24).rotation.y=side*Math.PI/2
    const mg=wbox('Mirror glass','frost',mrX+opp*.012,mrY,mrZ,.02,.52,.52)
    void mg
    // Key hooks beside the door.
    wbox('Key rack','wood',innerFromHall(.03),F+1.62,zLobbyMid-.76,.04,.16,.3)
    for(let i=0;i<3;i++){
     wbox('Key hook','gold',innerFromHall(.06),F+1.6,zLobbyMid-.86+i*.1,.06,.03,.03)
     if(i!==1)wbox('Key fob',['accent','leaf'][i===0?0:1],innerFromHall(.07),F+1.52,zLobbyMid-.86+i*.1,.025,.12,.035)
    }
   }
   // Framed family pictures on the hall wall toward the front corner.
   for(const [dz,dy,sw,sh,k] of [[.62,1.68,.4,.3,'gold'],[.26,1.78,.3,.38,'wood'],[.58,2.05,.34,.26,'trim']]){
    const pz=front-dz
    wbox('Picture frame',k,innerFromHall(.03),F+dy,pz,.035,sh,sw)
    wbox('Picture mount','trim',innerFromHall(.05),F+dy,pz,.016,sh-.07,sw-.07)
    wbox('Picture art','frost',innerFromHall(.06),F+dy,pz,.012,sh-.14,sw-.14)
    wbox('Picture hill','leaf',innerFromHall(.07),F+dy-.04,pz,.01,(sh-.14)*.5,(sw-.14)*.8)
   }
   // ---- lights and small mats ----
   flushLight(kCx,zFront+1.36,.14)
   flushLight(innerFromHall(ow*.3),front-1.75,.13)
   wbox('Kitchen mat border','accent',kx0+.42,F+.008,zFront+1.0,.8,.014,.5)
   wbox('Kitchen mat','shutter',kx0+.42,F+.018,zFront+1.0,.7,.02,.42)
   // Coat hooks on the party wall by the door end of the hall wall.
   wbox('Hall coat rail','wood',innerFromHall(.03),F+1.7,zLobbyMid+1.62,.045,.1,.56)
   for(let i=0;i<4;i++)wbox('Hall coat hook','gold',innerFromHall(.065),F+1.66,zLobbyMid+1.4+i*.15,.07,.03,.03)
   wbox('Hall coat','shutter',innerFromHall(.1),F+1.3,zLobbyMid+1.55,.1,.72,.34)
   wbox('Hall scarf','gold',innerFromHall(.1),F+1.45,zLobbyMid+1.82,.09,.5,.1)
  }
 }
}
