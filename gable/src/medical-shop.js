import * as T from 'three'
import {Group} from 'three'

const PI=Math.PI
function polygonShape(pts){
  const s=new T.Shape()
  pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y))
  s.closePath()
  return s
}
function circlePts(r,n=36){
  return Array.from({length:n},(_,i)=>{const a=i/n*2*PI;return [r*Math.cos(a),r*Math.sin(a)]})
}
// Horizontal stadium when w>=h, vertical capsule otherwise.
function stadiumPts(w,h,n=10){
  const r=Math.min(w,h)/2,straight=Math.abs(w-h)/2,pts=[]
  if(w>=h){
    for(let i=0;i<=n;i++){const a=-PI/2+PI*i/n;pts.push([straight+r*Math.cos(a),r*Math.sin(a)])}
    for(let i=0;i<=n;i++){const a=PI/2+PI*i/n;pts.push([-straight+r*Math.cos(a),r*Math.sin(a)])}
  }else{
    for(let i=0;i<=n;i++){const a=PI*i/n;pts.push([r*Math.cos(a),straight+r*Math.sin(a)])}
    for(let i=0;i<=n;i++){const a=PI+PI*i/n;pts.push([r*Math.cos(a),-straight+r*Math.sin(a)])}
  }
  return pts
}
function archPts(hw,straight,base=0,n=18){
  const pts=[[-hw,base],[hw,base],[hw,base+straight]]
  for(let i=1;i<=n;i++){const a=PI*i/n;pts.push([hw*Math.cos(a),base+straight+hw*Math.sin(a)])}
  return pts
}

// Single-storey walk-in medical shop. Four concepts share the same envelope,
// storefront, clear glazing and rear service door grammar, then diverge in
// footprint, plan topology, facade rhythm, medical emblem and roof signboard.
export function medicalShop(p,{root,box,slab,face,mats,doors,anchors,world}){
  const {w,d,z,plot:[pw,pd],medical}=p
  const [block]=p.blocks,h=block.h
  const front=z+d/2,back=z-d/2,left=-w/2,right=w/2
  const style=medical.style,wallT=.18
  const parapetH={Cross:.38,Capsule:.46,Vital:.32,Remedy:.4}[style]||.38
  const roofBase=h+.09,parapetTop=h+parapetH
  const roofDeck=h+.065

  mats.clearGlass.opacity=.2
  mats.clearGlass.roughness=.06
  mats.clearGlass.color.set('#b9dde6')
  mats.floor.color.set('#dcd6cf')
  mats.floor.roughness=.44
  mats.gold.metalness=.36
  mats.gold.roughness=.3
  if(mats.plaster){mats.plaster.color.set('#f3ede6');mats.plaster.roughness=.82}

  const frontDoor=p.holes.find(o=>o.face==='front'&&o.kind==='door')
  const rearDoor=p.holes.find(o=>o.face==='back'&&o.kind==='door')
  const entry=frontDoor.u,rearX=-rearDoor.u,dh=frontDoor.h,doorW=frontDoor.w
  anchors.frontDoor=[entry,front]
  anchors.pathEdge=[entry,pd/2]
  anchors.backDoor=[rearX,back]

  // All geometry uses true openings; doors and glass sit inside wall depth.
  function plate(name,key,pts,x,y,zPos,depth){
    const m=new T.Mesh(new T.ExtrudeGeometry(polygonShape(pts),{depth,bevelEnabled:false}),mats[key])
    m.name=name;m.castShadow=true;m.receiveShadow=true
    m.position.set(x,y,zPos-depth/2);root.add(m);return m
  }
  function trace(name,key,pts,zPos,thick,depth){
    for(let i=1;i<pts.length;i++){
      const [x0,y0]=pts[i-1],[x1,y1]=pts[i],dx=x1-x0,dy=y1-y0
      box(name,key,(x0+x1)/2,(y0+y1)/2,zPos,Math.hypot(dx,dy)+thick*.35,thick,depth).rotation.z=Math.atan2(dy,dx)
    }
  }
  function holeWorld(o){
    if(o.face==='front')return {along:o.u}
    if(o.face==='back')return {along:-o.u}
    if(o.face==='left')return {along:z+o.u}
    return {along:z-o.u}
  }
  const holesFor=face=>p.holes.filter(o=>o.face===face).map(o=>({
    o,center:holeWorld(o).along,width:o.w,y:o.y,h:o.h
  })).sort((a,b)=>a.center-b.center)
  function wallPart(face,name,key,along,y,out,len,height,thick){
    if(face==='front')return box(name,key,along,y,front-out,len,height,thick)
    if(face==='back')return box(name,key,along,y,back+out,len,height,thick)
    if(face==='left')return box(name,key,left+out,y,along,thick,height,len)
    return box(name,key,right-out,y,along,thick,height,len)
  }
  function wallBox(face,name,key,cx,y,len,height,depth){
    if(face==='front')return box(name,key,cx,y,front-depth/2,len,height,depth)
    if(face==='back')return box(name,key,cx,y,back+depth/2,len,height,depth)
    if(face==='left')return box(name,key,left+depth/2,y,cx,depth,height,len)
    return box(name,key,right-depth/2,y,cx,depth,height,len)
  }
  function buildWall(face){
    const hs=holesFor(face)
    const start=face==='front'||face==='back'?left:back
    const end=face==='front'||face==='back'?right:front
    let cursor=start
    const solid=(a,b,y0=0,y1=h)=>{
      if(b-a<.003||y1-y0<.003)return
      const wall=wallBox(face,'Wall','stucco',(a+b)/2,(y0+y1)/2,b-a,y1-y0,wallT)
      wall.userData.wallSpan={start,end,height:h,left:a,right:b,sill:y0===0&&y1<h?y1:0,
        side:face==='left'||face==='right'}
    }
    for(const o of hs){
      const l=o.center-o.width/2,r=o.center+o.width/2
      solid(cursor,Math.max(cursor,l))
      if(o.y>0)solid(l,r,0,o.y)
      if(o.y+o.h<h)solid(l,r,o.y+o.h,h)
      cursor=Math.max(cursor,r)
    }
    solid(cursor,end)
  }
  function buildLining(face){
    const hs=holesFor(face),along=face==='front'||face==='back',t=.026
    const start=along?left:back,end=along?right:front
    let cursor=start
    const solid=(a,b,y0=0,y1=h)=>{
      if(b-a<.003||y1-y0<.003)return
      const c=(a+b)/2,cy=(y0+y1)/2,len=b-a,height=y1-y0
      if(face==='front')box('Interior lining','plaster',c,cy,front-wallT-t/2,len,height,t)
      else if(face==='back')box('Interior lining','plaster',c,cy,back+wallT+t/2,len,height,t)
      else if(face==='left')box('Interior lining','plaster',left+wallT+t/2,cy,c,t,height,len)
      else box('Interior lining','plaster',right-wallT-t/2,cy,c,t,height,len)
    }
    for(const o of hs){
      const l=o.center-o.width/2,r=o.center+o.width/2
      solid(cursor,Math.max(cursor,l))
      if(o.y>0)solid(l,r,0,o.y)
      if(o.y+o.h<h)solid(l,r,o.y+o.h,h)
      cursor=Math.max(cursor,r)
    }
    solid(cursor,end)
  }
  // A surface band cut around openings that cross its height.
  function band(face,name,key,y,height,cut=true){
    const along=face==='front'||face==='back'
    const start=along?left:back,end=along?right:front
    const cuts=cut?holesFor(face).filter(o=>o.o.y<y+height/2&&o.o.y+o.o.h>y-height/2):[]
    let cursor=start
    const seg=(a,b)=>{
      if(b-a<.03)return
      const c=(a+b)/2,len=b-a
      if(face==='front')box(name,key,c,y,front+.012,len,height,.075)
      else if(face==='back')box(name,key,c,y,back-.012,len,height,.075)
      else if(face==='left')box(name,key,left-.012,y,c,.075,height,len)
      else box(name,key,right+.012,y,c,.075,height,len)
    }
    for(const o of cuts){
      const l=o.center-o.width/2,r=o.center+o.width/2
      if(r<=cursor)continue
      seg(cursor,Math.max(cursor,l));cursor=Math.max(cursor,r)
    }
    seg(cursor,end)
  }

  // Paved forecourt, side paths and rear access; no planting anywhere.
  if(!world)slab('Drive','drive',0,0,pw,pd,-.018)
  slab('Floor','floor',0,z,w,d,.024)
  slab('Walk','drive',0,(front+pd/2)/2,pw,pd/2-front,.011)
  slab('Walk','drive',0,(back-pd/2)/2,pw,back+pd/2,.011)
  for(const s of [-1,1])slab('Walk','drive',s*(pw+w)/4,z,(pw-w)/2,d,.011)
  const joints=Math.ceil(pw/1.12)
  for(let i=1;i<joints;i++)
    slab('Paver seam','joint',pw*(i/joints-.5),(front+pd/2)/2,.012,pd/2-front,.013)
  slab('Paver seam','joint',0,front+.72,pw,.013,.013)

  for(const side of ['front','back','left','right']){
    buildWall(side);buildLining(side)
    band(side,'Plinth','stone',.13,.26)
    band(side,'Base bead','accent',.292,.042)
  }

  // Clear storefront modules: slim metal frame, transom, mullions, stone sill.
  function windowModule(o){
    const {face:f,center,y,width,height}=o
    const hw=width/2,y0=y,y1=y+height
    if(f==='front'){
      face('Storefront glass','clearGlass',[[center-hw,y0,front-.1],[center+hw,y0,front-.1],[center+hw,y1,front-.1],[center-hw,y1,front-.1]]).castShadow=false
    }else if(f==='left'){
      face('Storefront glass','clearGlass',[[left+.1,y0,center+hw],[left+.1,y0,center-hw],[left+.1,y1,center-hw],[left+.1,y1,center+hw]]).castShadow=false
    }else if(f==='right'){
      face('Storefront glass','clearGlass',[[right-.1,y0,center-hw],[right-.1,y0,center+hw],[right-.1,y1,center+hw],[right-.1,y1,center-hw]]).castShadow=false
    }
    wallPart(f,'Window frame','accent',center-hw+.034,(y0+y1)/2,.062,.068,height,.125)
    wallPart(f,'Window frame','accent',center+hw-.034,(y0+y1)/2,.062,.068,height,.125)
    wallPart(f,'Window frame','accent',center,y1-.034,.062,width,.068,.125)
    wallPart(f,'Window frame','accent',center,y0+.045,.062,width,.09,.125)
    wallPart(f,'Window sill','stone',center,y0-.018,-.06,width+.16,.062,.34)
    const mullions=Math.max(1,Math.round(width/1.05))
    for(let i=1;i<mullions;i++)
      wallPart(f,'Shop mullion','accent',center-width/2+width*i/mullions,(y0+y1)/2,.055,.048,height,.095)
    wallPart(f,'Transom','accent',center,y0+height*.72,.055,width,.046,.095)
    wallPart(f,'Transom bead','trim',center,y0+height*.72+.04,.035,width-.1,.018,.06)
  }
  for(const o of p.holes.filter(o=>o.kind==='window'))windowModule({face:o.face,center:holeWorld(o).along,y:o.y,height:o.h,width:o.w})

  // Front sliding entrance with glass leaf, threshold and header sensor.
  {
    const dw=frontDoor.w,dh=frontDoor.h
    wallPart('front','Portal jamb','accent',entry-dw/2+.04,dh/2,.065,.08,dh,.14)
    wallPart('front','Portal jamb','accent',entry+dw/2-.04,dh/2,.065,.08,dh,.14)
    wallPart('front','Portal head','accent',entry,dh-.045,.065,dw,.09,.14)
    wallPart('front','Portal fillet','trim',entry,dh-.105,.025,dw-.12,.028,.075)
    box('Threshold','stone',entry,.02,front,.36*dw+.18,.04,.36)
    box('Door header','accent',entry,dh+.06,front+.07,dw+.24,.12,.17)
    box('Door sensor','iron',entry,dh+.03,front+.155,.2,.045,.05)
    const lw=dw-.05,lh=dh-.06
    const pivot=new Group()
    pivot.name='Automatic entrance'
    pivot.position.set(entry-lw/2,0,front-.2)
    pivot.userData={open:false,t:0,w:lw,h:lh,automatic:true,slideDistance:entry<0?lw:-lw}
    root.add(pivot);doors.push(pivot)
    const part=(name,k,u,y,v,ww,hh,dd)=>box(name,k,u,y,v,ww,hh,dd,pivot)
    part('Sliding glass','clearGlass',lw/2,lh/2,0,lw-.07,lh-.04,.014).castShadow=false
    for(const u of [.033,lw-.033])part('Sliding stile','accent',u,lh/2,0,.066,lh,.055)
    for(const y of [.05,lh-.045])part('Sliding rail','accent',lw/2,y,0,lw,.09,.056)
    for(const y of [.92,1.0])part('Visibility band','trim',lw/2,y,.01,lw-.14,.022,.004)
    part('Sliding pull','gold',lw-.14,1.06,.04,.036,.36,.05)
  }
  // Rear swing entrance; inward swing keeps the service threshold clear.
  {
    const dw=rearDoor.w,dh=rearDoor.h
    wallPart('back','Service jamb','accent',rearX-dw/2+.035,dh/2,.07,.07,dh,.15)
    wallPart('back','Service jamb','accent',rearX+dw/2-.035,dh/2,.07,.07,dh,.15)
    wallPart('back','Service head','accent',rearX,dh-.04,.07,dw,.08,.15)
    wallPart('back','Service hood','roof',rearX,dh+.075,-.075,dw+.24,.07,.34)
    box('Service threshold','stone',rearX,.02,back,dw,.04,.32)
    const lw=dw-.045,lh=dh-.03
    const pivot=new Group()
    pivot.name='Rear door'
    pivot.position.set(rearX+lw/2,.012,back+.055)
    pivot.rotation.y=PI
    pivot.userData={open:false,t:0,w:lw,h:lh}
    root.add(pivot);doors.push(pivot)
    box('Rear door leaf','accent',lw/2,lh/2,0,lw,lh,.058,pivot)
    box('Rear door panel','trim',lw/2,lh*.63,.034,lw-.2,lh*.44,.02,pivot)
    box('Rear kick plate','gold',lw/2,.19,.034,lw-.14,.24,.018,pivot)
    box('Rear lock plate','iron',lw-.14,1.02,.037,.075,.21,.02,pivot)
    box('Rear lever','gold',lw-.2,1.04,.064,.17,.032,.055,pivot)
  }

  // Interior partitions, door frames and moving leaves.
  function interiorPartition(part){
    const alongX=part.along==='x'
    let a=Math.min(part.from,part.to),b=Math.max(part.from,part.to)
    // Stop partitions inside the exterior shell instead of showing their ends outdoors.
    if(alongX){
      if(a<=left+.001)a+=wallT-.02
      if(b>=right-.001)b-=wallT-.02
    }else{
      if(a<=back+.001)a+=wallT-.02
      if(b>=front-.001)b-=wallT-.02
    }
    const seg=(s,e,y0,y1)=>{
      if(e-s<.003||y1-y0<.003)return
      const cy=(y0+y1)/2,hh=y1-y0
      if(alongX)box('Partition','plaster',(s+e)/2,cy,part.at,e-s,hh,.16)
      else box('Partition','plaster',part.at,cy,(s+e)/2,.16,hh,e-s)
    }
    const boxFor=(name,key,along,y,out,len,hh,thick)=>{
      if(alongX)return box(name,key,along,y,part.at-out,len,hh,thick)
      return box(name,key,part.at+out,y,along,thick,hh,len)
    }
    let cursor=a
    for(const dr of [...part.doors].sort((p,q)=>p.at-q.at)){
      seg(cursor,dr.at-dr.w/2,0,h)
      seg(dr.at-dr.w/2,dr.at+dr.w/2,dr.h+.065,h)
      const lw=dr.w-.04,lh=dr.h-.02
      for(const s of [-1,1])boxFor('Door jamb','trim',dr.at+s*(dr.w/2+.028),dr.h/2,0,.058,dr.h,.2)
      boxFor('Door head','trim',dr.at,dr.h+.035,0,dr.w+.116,.065,.2)
      const pivot=new Group()
      pivot.name='Interior door'
      pivot.position.set(alongX?dr.at-lw/2:part.at,.012,alongX?part.at:dr.at-lw/2)
      if(!alongX)pivot.rotation.y=-PI/2
      pivot.userData={open:false,t:0,w:lw,h:lh}
      root.add(pivot);doors.push(pivot)
      const partBox=(name,key,u,y,v,ww,hh,dd)=>box(name,key,u,y,v,ww,hh,dd,pivot)
      partBox('Interior door leaf','trim',lw/2,lh/2,0,lw,lh,.05)
      partBox('Door kick band','accent',lw/2,.15,.031,lw-.02,.2,.016)
      partBox('Door push plate','gold',lw-.17,1.02,.032,.11,.3,.018)
      partBox('Door lever','gold',lw-.18,1.04,.06,.16,.032,.055)
      cursor=dr.at+dr.w/2
    }
    seg(cursor,b,0,h)
  }
  for(const part of medical.partitions)interiorPartition(part)

  // Ceiling, roof deck, parapet and red coping.
  box('Ceiling','plaster',0,h+.02,z,w-.02,.04,d-.02)
  box('Roof deck','membrane',0,roofDeck,z,w-.04,.05,d-.04)
  for(const s of [-1,1]){
    box('Parapet','stucco',s*(w/2-.085),(roofBase+parapetTop)/2,z,.17,parapetTop-roofBase,d)
    box('Coping','accent',s*(w/2-.07),parapetTop+.032,z,.27,.066,d+.1)
  }
  for(const side of [-1,1]){
    box('Parapet','stucco',0,(roofBase+parapetTop)/2,side>0?front-.085:back+.085,w-.34,parapetTop-roofBase,.17)
    box('Coping','accent',0,parapetTop+.032,side>0?front-.07:back+.07,w-.3,.066,.27)
  }
  for(const side of ['front','back','left','right'])band(side,'Cornice','accent',h-.055,.09,false)
  for(const s of [-1,1]){
    const x=s*(w/2-.24)
    box('Downpipe','zinc',x,(h+.34)/2,back-.075,.078,h+.34,.082)
    box('Hopper head','roof',x,h+.31,back-.078,.17,.16,.15)
    box('Pipe shoe','stone',x,.12,back-.075,.2,.24,.16)
    for(const y of [.48,Math.max(.6,h-.42)])box('Pipe strap','iron',x,y,back-.062,.105,.038,.115)
  }

  // ---- Medical identity: blank roof signboards, reliefs and entrance canopies.
  function roundShape(r){const s=new T.Shape();s.absarc(0,0,r,0,PI*2,false);return s}
  function sideCross(face,along,y,size){
    const t=size*.33
    if(face==='left'||face==='right'){
      const x=face==='left'?left-.032:right+.032
      box('Cross relief','accent',x,y,along,.066,size,t)
      box('Cross relief','accent',x,y,along,.066,t,size)
    }else{
      const zz=face==='back'?back-.032:front+.032
      box('Cross relief','accent',along,y,zz,t,size,.066)
      box('Cross relief','accent',along,y,zz,size,t,.066)
    }
  }
  function capsuleRelief(along,y){
    const g=new T.Group();g.position.set(right+.035,y,along);g.rotation.y=PI/2;root.add(g)
    solid('Capsule relief rim','accent',centeredExtrude(polygonShape(stadiumPts(1.16,2.22)),.075,.022,14),g)
    const inset=solid('Capsule relief inset','trim',centeredExtrude(polygonShape(stadiumPts(.72,1.7)),.035,.012,14),g)
    inset.position.z=.048
  }
  function pulseLine(face,zc){
    const x=face==='left'?left-.03:right+.03
    const pts=[[1.72,zc-1.62],[1.72,zc-.68],[2.16,zc-.4],[1.36,zc-.08],[2.24,zc+.3],[1.72,zc+.6],[1.72,zc+1.62]]
    for(let i=1;i<pts.length;i++){
      const [y0,z0]=pts[i-1],[y1,z1]=pts[i],dy=y1-y0,dz=z1-z0,len=Math.hypot(dy,dz)
      const seg=box('Pulse trace','accent',x,(y0+y1)/2,(z0+z1)/2,.06,.085,len)
      seg.rotation.x=Math.atan2(-dy,dz)
    }
  }
  function solid(name,key,geo,parent=root){
    const m=new T.Mesh(geo,mats[key]);m.name=name;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m
  }
  function centeredExtrude(shape,depth,bevel=.025,segments=16){
    const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,curveSegments:segments})
    g.translate(0,0,-depth/2);return g
  }
  function strut(name,key,a,b,size){
    const va=new T.Vector3(...a),vb=new T.Vector3(...b),v=vb.clone().sub(va),mid=va.clone().add(vb).multiplyScalar(.5)
    const m=box(name,key,mid.x,mid.y,mid.z,size,v.length()+.04,size)
    m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m
  }
  function plusShape(W,H,t){
    const s=new T.Shape(),a=W/2,b=H/2,c=t/2
    const pts=[[-c,b],[c,b],[c,c],[a,c],[a,-c],[c,-c],[c,-b],[-c,-b],[-c,-c],[-a,-c],[-a,c],[-c,c]]
    pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s
  }
  function shieldShape(W,H){
    const s=new T.Shape(),hw=W/2,hh=H/2,r=.6,ey=-H*.08
    s.moveTo(-hw+r,hh);s.lineTo(hw-r,hh)
    s.quadraticCurveTo(hw,hh,hw,hh-r);s.lineTo(hw,ey)
    s.bezierCurveTo(hw,ey-H*.21,W*.27,-H*.41,0,-hh)
    s.bezierCurveTo(-W*.27,-H*.41,-hw,ey-H*.21,-hw,ey)
    s.lineTo(-hw,hh-r);s.quadraticCurveTo(-hw,hh,-hw+r,hh);s.closePath();return s
  }
  // A blank framed panel: red rim, warm cream face reserved for branding.
  function signBoard(name,shape,W,H,x,y,z,depth=.27,border=.15){
    const g=new T.Group();g.name=name;g.position.set(x,y,z);root.add(g)
    solid(name+' rim','accent',centeredExtrude(shape,depth,.032,20),g)
    const face=centeredExtrude(shape,.05,.012,20)
    const sx=Math.max(.2,(W-2*border)/W),sy=Math.max(.2,(H-2*border)/H)
    for(const s of [1,-1]){
      const p=solid(name+' blank face','trim',face,g)
      p.position.z=s*(depth/2+.04);p.scale.set(sx,sy,1)
    }
    // Back straps and stand-offs give the board a finished rear elevation.
    for(const s of [-1,1])box(name+' cleat','roof',s*W*.27,0,-depth/2-.045,.07,H*.55,.05,g)
    return g
  }
  function signPosts(x,z,topY,spread,base=roofDeck+.02){
    for(const s of [-1,1]){
      const px=x+s*spread
      box('Sign post','zinc',px,(base+topY)/2,z,.115,topY-base,.115)
      box('Sign post shoe','accent',px,base+.035,z,.3,.07,.3)
      box('Sign post collar','iron',px,base+.2,z,.17,.09,.17)
    }
    box('Sign cradle','accent',x,topY-1.02,z+.02,spread*2+.26,.075,.075)
  }

  if(style==='Cross'){
    // Wide shallow pavilion with a giant blank plus-shaped board (the medical cross).
    const W=4.05,H=2.95,T=1.34,x=.16,zs=front-.48
    const base=parapetTop+.22,y=base+H/2
    signBoard('Cross sign',plusShape(W,H,T),W,H,x,y,zs,.29,.17)
    signPosts(x,zs-.24,y-.42,1.12)
    box('Sign cradle','accent',x,y-.42,zs-.17,2.7,.08,.085)
    // Open entrance portico on two square piers.
    const py=dh+.28,pz=front+.62
    for(const s of [-1,1]){
      box('Portico pier','accent',entry+s*(doorW/2+.42),py/2,pz,.22,py,.22)
      box('Portico shoe','stone',entry+s*(doorW/2+.42),.09,pz,.3,.18,.3)
      box('Portico capital','trim',entry+s*(doorW/2+.42),py-.16,pz,.29,.09,.29)
    }
    box('Portico beam','accent',entry,py+.04,front+.47,doorW+1.18,.15,.98)
    box('Portico lap','trim',entry,py-.045,front+.48,doorW+.96,.022,.74)
    box('Portico edge','gold',entry+(entry<0?-1:1)*(doorW/2+.56),py+.04,front+.96,.035,.1,.035)
    // Cross reliefs on both solid side walls.
    for(const side of ['left','right'])sideCross(side,z,1.94,1.42)
  } else if(style==='Capsule'){
    // Narrow deep plan with rounded corner pilasters and a tall vertical pill board.
    const W=1.9,H=4.15,x=entry+.12,zs=front-.48
    const base=parapetTop+.25,y=base+H/2
    for(const sx of [-1,1])for(const sz of [-1,1]){
      const c=new T.Mesh(new T.CylinderGeometry(.17,.17,h+.04,16),mats.accent)
      c.name='Capsule corner';c.castShadow=true;c.receiveShadow=true
      c.position.set(sx*(w/2-.01),h/2,sz>0?front-.01:back+.01);root.add(c)
    }
    signBoard('Capsule sign',polygonShape(stadiumPts(W,H)),W,H,x,y,zs,.29,.15)
    signPosts(x,zs-.24,y-.25,.52)
    // Rounded stadium canopy on two tie rods.
    const cy=dh+.32,cz=front+.32,cd=1.12,cw=2.86
    const topGeo=centeredExtrude(polygonShape(stadiumPts(cw,cd)),.14,.03,12);topGeo.rotateX(PI/2)
    const top=solid('Capsule canopy','accent',topGeo);top.position.set(entry,cy,cz)
    const sofGeo=centeredExtrude(polygonShape(stadiumPts(cw-.42,cd-.34)),.035,.012,12);sofGeo.rotateX(PI/2)
    const sof=solid('Canopy soffit','trim',sofGeo);sof.position.set(entry,cy-.115,cz)
    box('Canopy lamp band','gold',entry,cy-.06,cz+cd/2+.01,cw-.7,.032,.035)
    for(const s of [-1,1]){
      strut('Canopy tie','zinc',[entry+s*1.02,dh+.68,front+.03],[entry+s*.86,cy+.12,cz+.32],.036)
      box('Tie plate','accent',entry+s*1.02,dh+.68,front+.025,.14,.11,.045)
    }
    capsuleRelief(z,1.98)
  } else if(style==='Vital'){
    // Broad arcade with a full-width canopy, pulse lines and a rounded shield board.
    const W=4.1,H=3.0,x=0,zs=front-.46
    const base=parapetTop+.42,y=base+H/2
    box('Sign screen','accent',0,parapetTop+.16,zs-.2,3.25,.44,.2)
    box('Sign screen cap','trim',0,parapetTop+.385,zs-.2,3.08,.035,.22)
    signBoard('Vital shield',shieldShape(W,H),W,H,x,y,zs,.3,.18)
    signPosts(x,zs-.24,y-.32,.95)
    // Full-width cantilevered arcade canopy.
    const cy=2.86,cw=w-1.04,cd=.8,cz=front+.36
    box('Arcade canopy','accent',0,cy,cz,cw,.13,cd)
    box('Arcade soffit','trim',0,cy-.085,cz-.02,cw-.34,.035,cd-.26)
    box('Arcade fascia line','gold',0,cy+.035,cz+cd/2+.012,cw-.16,.026,.035)
    for(const s of [-1,1])box('Arcade end cap','trim',s*(cw/2+.018),cy,cz,.036,.135,cd+.04)
    // Pulse traces on the side elevations.
    pulseLine('left',z);pulseLine('right',z-.25)
  } else {
    // Off-centre entrance framed by a projecting portal, paired with a blank round tablet.
    const R=1.64,W=R*2,H=R*2,x=-w*.155,zs=front-.44
    const base=parapetTop+.24,y=base+R
    signBoard('Remedy roundel',roundShape(R),W,H,x,y,zs,.29,.16)
    signPosts(x,zs-.24,y-.15,.52)
    box('Sign cradle','accent',x,y-.15,zs-.17,1.8,.075,.085)
    // Portal pilasters, lintel and a small crown shelf.
    for(const s of [-1,1]){
      box('Portal pier','accent',entry+s*(doorW/2+.18),(dh+.22)/2,front+.065,.24,dh+.22,.2)
      box('Portal pier inlay','trim',entry+s*(doorW/2+.18),(dh+.22)/2,front+.17,.075,dh-.1,.022)
    }
    box('Portal lintel','accent',entry,dh+.2,front+.095,doorW+.86,.26,.28)
    box('Portal lip','trim',entry,dh+.335,front+.12,doorW+.66,.032,.22)
    box('Portal key','gold',entry,dh+.2,front+.24,.18,.12,.04)
    // Roof blade on the opposite side balances the round sign.
    const fx=w*.3,shape=new T.Shape()
    shape.moveTo(-.19,0);shape.lineTo(.19,0);shape.lineTo(.19,.78)
    shape.lineTo(.02,1.42);shape.lineTo(-.19,1.14);shape.closePath()
    const finGeo=new T.ExtrudeGeometry(shape,{depth:.42,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:1})
    finGeo.translate(0,0,-.21)
    const fin=solid('Remedy fin','accent',finGeo);fin.position.set(fx,roofBase+.02,front-.42)
    box('Fin cap','gold',fx-.085,roofBase+1.3,front-.42,.37,.032,.38).rotation.z=.927
    box('Fin reveal','trim',fx+.015,roofBase+.62,front-.196,.11,.58,.022)
    sideCross('right',z-.05,1.92,1.34)
  }
  // Shared recessed ceiling light slots (unlit by day, warm at night).
  for(const [lx,lz] of [[-.32*w,z+.22],[.28*w,z-.28]])box('Ceiling light','light',lx,h-.02,lz,Math.min(1.5,w*.24),.025,.16)

  return {style:'none',runs:[],gates:[],leaves:[]}
}
