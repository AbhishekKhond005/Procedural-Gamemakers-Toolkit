import * as T from 'three'
import {Group} from 'three'
import {finish} from './finishes.js'
const PI=Math.PI, V=T.Vector3

// Roadside motels renderer: concrete shells with cut openings, interior
// linings and partitions, moving doors, exterior galleries, stairs, railings,
// roof decks, pitched/flat roofs, parking and roadside signs.
export function motels(p,{root,box,slab,face,mats,doors,anchors,world,seed}){
  const m=p.motels, wallT=m.wallT||.2
  const blockOf=name=>p.blocks.find(b=>b.name===name)
  // Materials tuned for muted concrete, clean prepared trim and worn patches.
  if(mats.plaster){mats.plaster.color.set(m.era==='old'?'#d8d0c2':'#e9e4d9');mats.plaster.roughness=.86}
  mats.floor.color.set(m.era==='old'?'#8f8a80':'#a7a39b');mats.floor.roughness=.78
  mats.stone.color.set(m.era==='old'?'#9d988e':'#b3aea3')
  if(mats.roof){mats.roof.roughness=.9}
  mats.clearGlass.opacity=.22;mats.clearGlass.roughness=.08;mats.clearGlass.color.set('#b9dbe2')
  mats.stain=new T.MeshStandardMaterial({name:'stain',color:'#453f37',roughness:1,transparent:true,opacity:.26,depthWrite:false})
  mats.patch=new T.MeshStandardMaterial({name:'patch',color:'#6d655a',roughness:1,transparent:true,opacity:.46,depthWrite:false})
  const style=m.finish
  if(style){
    // Use the toolkit's physical-scale albedo, relief and roughness maps.
    Object.assign(mats.wall,finish(style.wall))
    Object.assign(mats.brick,finish(style.base))
    Object.assign(mats.shutter,finish(style.office))
    Object.assign(mats.drive,finish('aggregate'))
    mats.drive.color.set(m.era==='old'?'#827e78':'#737678')
    mats.glass.color.set('#506269')
    mats.accent.roughness=.44
    mats.trim.roughness=.57
    mats.brick.color.copy(mats.wall.color).multiplyScalar(.68)
  }
  anchors.frontDoor=[m.mainDoor.x,m.mainDoor.z]
  anchors.pathEdge=[m.mainDoor.x,p.plot[1]/2]
  anchors.backDoor=[m.mainDoor.x,m.mainDoor.z]

  function strut(name,key,a,b,thick){
    const va=new V(...a), vb=new V(...b), v=vb.clone().sub(va), mid=va.clone().add(vb).multiplyScalar(.5)
    const mesh=box(name,key,mid.x,mid.y,mid.z,thick,v.length()+.02,thick)
    mesh.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return mesh
  }
  function prism(name,key,axis,c0,c1,pts){
    // Extrude a 2D polygon (u,y) along axis x (u=z) or z (u=x).
    const pos=[],uv=[]
    const P=(a,b,k)=>axis==='x'?[k,b,a]:[a,b,k]
    const tri=(p,q,r)=>{
      pos.push(...p,...q,...r)
      uv.push(p[2],p[1],q[2],q[1],r[2],r[1])
    }
    const [a,b,c]=pts
    tri(P(a[0],a[1],c0),P(b[0],b[1],c0),P(c[0],c[1],c0))
    tri(P(a[0],a[1],c1),P(c[0],c[1],c1),P(b[0],b[1],c1))
    const ring=[a,b,c,a]
    for(let i=0;i<3;i++){
      const p=ring[i],q=ring[i+1]
      tri(P(p[0],p[1],c0),P(q[0],q[1],c0),P(q[0],q[1],c1))
      tri(P(p[0],p[1],c0),P(q[0],q[1],c1),P(p[0],p[1],c1))
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv.map(v=>v*.35),2))
    geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,mats[key]);mesh.name=name;mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh
  }
  // ---- Site: one concrete lot with painted stalls and low wheel kerbs ----
  if(!world||style){
    const lot=slab('Plot ground','drive',0,0,p.plot[0],p.plot[1],0)
    if(style)lot.userData.projection='driveway'
  }
  for(const st of m.parking||[]){
    const [x0,z0,x1,z1]=st.rect, x=(x0+x1)/2, z=(z0+z1)/2
    for(const s of [-1,1]){
      const stripe=st.side?slab('Bay stripe','line',x,z+s*((z1-z0)/2-.04),x1-x0,.06,.008)
        :slab('Bay stripe','line',x+s*((x1-x0)/2-.04),z,.06,z1-z0,.008)
      stripe.userData.landscape=true
    }
    if(st.side)box('Wheel kerb','stone',x-st.side*((x1-x0)/2-.38),.055,z,.16,.11,z1-z0-.62)
    else box('Wheel kerb','stone',x,.055,z0+.38,x1-x0-.62,.11,.16)
  }
  if(style){
    const [w,d]=p.plot
    const dir=Math.sign(m.mainDoor.x)
    // A low verge returns along the open side, stopping short of the drive.
    for(const [x,z,width,depth] of [
      [dir*(w/2-1.6),d/2-.51,3.2,1.02],[-dir*(w/2-.56),0,1.12,d],
      [-dir*(w/2-3.62),d/2-.51,5,1.02],[m.sign.x,m.sign.z,2.55,1.2]
    ]){
      box('Verge kerb','stone',x,.065,z,width,.13,depth).userData.landscape=true
      slab('Turf','leaf',x,z,width-.22,depth-.22,.135).userData.landscape=true
    }
    for(const d of m.decks)if(d.name.endsWith('gallery')){
      const [a,b,c,f]=d.rect
      slab('Walk','floor',(a+c)/2,(b+f)/2,c-a,f-b,.018)
    }
  }
  // ---- Exterior walls, linings, openings and bands per block face ----
  function pieces(openings,start,end,yMin,yMax){
    const xs=[start,end]
    for(const o of openings)for(const v of [o.l,o.r])if(v>start+.004&&v<end-.004)xs.push(v)
    xs.sort((a,b)=>a-b)
    const out=[]
    for(let i=0;i<xs.length-1;i++){
      const a=xs[i], b=xs[i+1]; if(b-a<.006)continue
      const mid=(a+b)/2
      const cuts=openings.filter(o=>mid>o.l+.001&&mid<o.r-.001)
        .map(o=>[Math.max(yMin,o.y0),Math.min(yMax,o.y1)]).filter(([u,v])=>v-u>.006).sort((u,v)=>u[0]-v[0])
      let y=yMin
      for(const [c,d] of cuts){if(c>y+.006)out.push([a,b,y,Math.min(c,yMax)]);if(d>y)y=d;if(y>=yMax)break}
      if(yMax>y+.006)out.push([a,b,y,yMax])
    }
    return out
  }
  function leaf(pivot,lw,lh,key){
    if(style){
      // Same-height flush doors share one moving instance batch, including hardware.
      pivot.userData.flush=true
      box('Door leaf','accent',lw/2,lh/2,0,lw,lh,.052,pivot)
      box('Raised panel','accent',lw/2,lh*.6,.031,lw-.2,lh*.6,.02,pivot).userData.tint=[.78,.78,.78]
      box('Lever','accent',lw-.17,1.02,.06,.16,.045,.08,pivot).userData.tint=[3,2.6,1.9]
      return
    }
    box('Door leaf',key||'accent',lw/2,lh/2,0,lw,lh,.052,pivot)
    box('Door inset','trim',lw/2,lh*.58,.031,lw-.22,lh*.42,.02,pivot)
    box('Door lower panel','trim',lw/2,lh*.2,.031,lw-.22,lh*.2,.02,pivot)
    box('Kick plate','zinc',lw/2,.1,.036,lw-.1,.16,.017,pivot)
    box('Handle plate','gold',lw-.16,1.02,.036,.07,.2,.02,pivot)
    box('Lever','gold',lw-.195,1.04,.062,.15,.032,.04,pivot)
  }
  function addOpening(grp,b,o){
    const cy=o.y+o.h/2, out=wallT/2
    if(o.kind==='window'){
      const glass=o.room==='bathroom'?'frost':'glass'
      box('Glazing',glass,o.u,cy,-wallT*.06,o.w,o.h,.028,grp)
      for(const s of [-1,1]){
        box('Window frame','trim',o.u+s*(o.w/2-.025),cy,out+.012,.06,o.h+.04,.11,grp)
        box('Interior casing','trim',o.u+s*(o.w/2-.024),cy,-out-.04,.055,o.h+.03,.03,grp)
      }
      box('Window head','trim',o.u,o.y+o.h+.022,out+.008,o.w+.18,.075,.13,grp)
      box('Window sill','stone',o.u,o.y-.045,out+.045,o.w+.24,.085,.24,grp)
      box('Interior casing','trim',o.u,o.y+o.h+.024,-out-.04,o.w+.16,.06,.03,grp)
      box('Interior sill','trim',o.u,o.y-.038,-out-.06,o.w+.18,.05,.10,grp)
      if(o.w>1.02)box('Mullion','trim',o.u,cy,-.018,.048,o.h-.02,.066,grp)
      if(o.h>1.04&&o.room!=='guest')box('Transom','trim',o.u,o.y+o.h*.71,-.018,o.w-.02,.04,.066,grp)
      if(o.room==='bathroom'&&o.w>.62)box('Vent pane frame','trim',o.u,o.y+o.h-.15,-out+.01,Math.min(.34,o.w-.16),.04,.04,grp)
      if(style&&o.room==='guest'){
        box('Window apron','shutter',o.u,.51,out+.024,o.w,.39,.05,grp)
        box('Apron bead','trim',o.u,.32,out+.057,o.w+.06,.045,.07,grp)
      }
      return
    }
    // Door frame and threshold; the leaf is a pivoting moving assembly.
    const w=o.w,h=o.h
    if(style&&!o.main){
      box('Porch lamp','shutter',o.u,2.48,out+.08,.38,.16,.16,grp)
      box('Lamp lens','gold',o.u,2.46,out+.16,.31,.09,.03,grp)
    }
    for(const s of [-1,1]){
      box('Door jamb','trim',o.u+s*(w/2+.028),h/2,0,.058,h+.1,wallT+.09,grp)
      box('Interior casing','trim',o.u+s*(w/2+.022),(h+.03)/2,-out-.04,.055,h+.03,.03,grp)
    }
    box('Door head','trim',o.u,h+.04,0,w+.16,.1,wallT+.1,grp)
    box('Interior casing','trim',o.u,h+.024,-out-.04,w+.15,.06,.03,grp)
    box('Threshold','stone',o.u,0,0,w+.14,.04,wallT+.12,grp)
    const hinge=o.hinge??-1, swing=o.swing??-1, lw=w-.045, lh=h-.03
    const pivot=new Group();pivot.name=o.name||'Exterior door'
    pivot.position.set(o.u+hinge*w/2,.022,0)
    pivot.rotation.y=hinge===1?PI:0
    pivot.userData={open:false,t:0,w:lw,h:lh,swing:-swing*hinge*1.72,dir:1}
    grp.add(pivot);doors.push(pivot);leaf(pivot,lw,lh)
  }
  function buildFace(b,faceName){
    const hs=p.holes.filter(o=>o.block===b.name&&o.face===faceName)
      .map(o=>({...o,l:o.u-o.w/2,r:o.u+o.w/2,y0:o.y,y1:o.y+o.h}))
    const span=(faceName==='front'||faceName==='back')?b.w:b.d
    let x=b.x,z=b.z,ry=0
    if(faceName==='front')z=b.z+b.d/2
    else if(faceName==='back'){z=b.z-b.d/2;ry=PI}
    else if(faceName==='left'){x=b.x-b.w/2;ry=-PI/2}
    else {x=b.x+b.w/2;ry=PI/2}
    const grp=new Group();grp.position.set(x,b.base,z);grp.rotation.y=ry;root.add(grp)
    const start=-span/2,end=span/2,h=b.h,out=wallT/2
    // Structural walls are centred on the block line so rooms, plans and both
    // faces of every opening share one datum.
    for(const [a,c,y0,y1] of pieces(hs,start,end,0,h)){
      const wall=box('Wall',style&&b.name==='Office'?'shutter':'wall',(a+c)/2,(y0+y1)/2,0,c-a,y1-y0,wallT,grp)
      wall.userData.wallSpan={start,end,height:h,left:a,right:c,sill:y0===0&&y1<h?y1:0}
      if(style)wall.userData.courseOrigin=[a,y0]
    }
    for(const [a,c,y0,y1] of pieces(hs,start,end,.02,h-.03))
      box('Interior lining','plaster',(a+c)/2,(y0+y1)/2,-out-.013,c-a,y1-y0,.026,grp)
    for(const [a,c,y0,y1] of pieces(hs,start,end,.02,.13))
      box('Interior skirting','trim',(a+c)/2,(y0+y1)/2,-out-.036,c-a,y1-y0,.02,grp)
    for(const [a,c,y0,y1] of pieces(hs,start,end,0,.24))
      box('Concrete plinth',style?'brick':'stone',(a+c)/2,(y0+y1)/2,out+.033,c-a,y1-y0,.066,grp)
    box('Exterior cornice','trim',0,h-.075,out+.038,span+wallT,.095,.076,grp)
    for(const o of hs)addOpening(grp,b,o)
  }
  for(const b of p.blocks)for(const f of ['front','back','left','right'])buildFace(b,f)
  // ---- Floors, ceilings, upper bands ----
  for(const b of p.blocks){
    const floorY=b.base+.02
    slab('Floor','floor',b.x,b.z,b.w,b.d,floorY)
    box('Ceiling','plaster',b.x,b.base+b.h-.105,b.z,b.w-wallT-.045,.05,b.d-wallT-.045)
    if(style){
      for(const sx of [-1,1])for(const sz of [-1,1])
        box('Corner trim','trim',b.x+sx*b.w/2,b.base+b.h/2,b.z+sz*b.d/2,.235,b.h,.235)
    }
    if(b.base>0){
      if(style)box('Floor structure','stone',b.x,b.base-.05,b.z,b.w+.2,.1,b.d+.2)
      const bandY=b.base-.005, outX=b.w/2+wallT/2, outZ=b.d/2+wallT/2, hBand=.145, tBand=.07
      box('Floor band','trim',b.x,bandY,b.z+outZ+.012,b.w+wallT+.16,hBand,tBand)
      box('Floor band','trim',b.x,bandY,b.z-outZ-.012,b.w+wallT+.16,hBand,tBand)
      box('Floor band','trim',b.x-outX-.012,bandY,b.z,tBand,hBand,b.d+wallT+.02)
      box('Floor band','trim',b.x+outX+.012,bandY,b.z,tBand,hBand,b.d+wallT+.02)
    }
  }
  // Downpipes at the outer rear-right corners of ground blocks.
  for(const b of p.blocks)if(b.base===0){
    const px=b.x+b.w/2+wallT/2+.045, pz=b.z-b.d/2-wallT/2-.045
    const top=style&&b.name!=='Office'?6:b.base+b.h
    box('Downpipe','zinc',px,top/2,pz,.07,top,.07)
    box('Hopper','roof',px,top-.05,pz,.18,.16,.17)
    box('Pipe shoe','stone',px,.12,pz,.19,.24,.17)
  }
  // ---- Interior partitions with door openings and open passages ----
  function buildPartition(part){
    const grp=new Group()
    if(part.axis==='x')grp.position.set(0,part.floorY,part.at)
    else {grp.position.set(part.at,part.floorY,0);grp.rotation.y=-PI/2}
    root.add(grp)
    const h=part.topY-part.floorY, dep=part.t
    const ops=part.openings.map(o=>({...o,l:o.at-o.w/2,r:o.at+o.w/2,y0:0,y1:Math.min(o.h,h)}))
    for(const [a,c,y0,y1] of pieces(ops,part.from,part.to,0,h))
      box('Partition',part.mat||'plaster',(a+c)/2,(y0+y1)/2,0,c-a,y1-y0,dep,grp)
    // Skirting on both partition faces.
    for(const [a,c] of [[part.from,ops.length?Math.min(...ops.map(o=>o.l)):part.to]]){
      if(c-a>.2)for(const s of [-1,1])box('Skirting','trim',(a+c)/2,.06,s*(dep/2+.012),c-a,.11,.018,grp)
    }
    for(const o of part.openings){
      const oh=Math.min(o.h,h)
      for(const s of [-1,1])box('Door jamb','trim',o.at+s*(o.w/2+.026),oh/2,0,.052,oh+.06,dep+.05,grp)
      box('Door head','trim',o.at,oh+.028,0,o.w+.13,.056,dep+.05,grp)
      if(o.kind!=='door')continue
      box('Threshold','stone',o.at,-.004,0,o.w+.02,.008,dep+.07,grp)
      const hinge=o.hinge??-1, swing=o.swing??1, lw=o.w-.045, lh=oh-.035
      const pivot=new Group();pivot.name=o.name||'Interior door'
      pivot.position.set(o.at+hinge*o.w/2,.002,0)
      pivot.rotation.y=hinge===1?PI:0
      pivot.userData={open:false,t:0,w:lw,h:lh,swing:-swing*hinge*1.68,dir:1}
      grp.add(pivot);doors.push(pivot);leaf(pivot,lw,lh)
    }
  }
  for(const part of m.partitions||[])buildPartition(part)
  // ---- Decks and roof decks ----
  for(const d of m.decks||[]){
    const [x0,z0,x1,z1]=d.rect
    const cx=(x0+x1)/2, cz=(z0+z1)/2
    box(d.mat==='membrane'?'Roof deck':'Exterior deck',d.mat||'stone',cx,d.top-d.thick/2,cz,x1-x0,d.thick,z1-z0)
    if(d.mat!=='membrane'){
      // Fascia edge and inset drainage strip under the deck lip.
      box('Deck fascia','trim',cx,d.top-.055,cz,x1-x0+.04,.06,z1-z0+.04)
    }
  }
  for(const s of m.supports||[]){
    box('Gallery post',style?'trim':'wall',s.x,s.top/2,s.z,s.w,s.top,s.d)
    box('Post shoe','stone',s.x,.09,s.z,s.w+.14,.18,s.d+.14)
  }
  // ---- Guards: baluster rails and roof parapets ----
  function buildGuard(g){
    const {x1,z1,x2,z2,baseY,height,kind}=g
    const alongZ=Math.abs(x2-x1)<1e-6
    const len=alongZ?Math.abs(z2-z1):Math.abs(x2-x1)
    if(len<.02)return
    const cx=(x1+x2)/2, cz=(z1+z2)/2
    if(kind==='parapet'){
      box('Roof parapet','wall',cx,baseY+height/2,cz,alongZ?.18:len+.18,height,alongZ?len+.18:.18)
      box('Parapet coping','trim',cx,baseY+height+.03,cz,alongZ?.27:len+.27,.06,alongZ?len+.27:.27)
      return
    }
    box('Handrail','trim',cx,baseY+height,cz,alongZ?.085:len+.02,.065,alongZ?len+.02:.085)
    box('Mid rail','trim',cx,baseY+height*.55,cz,alongZ?.05:len+.0,.045,alongZ?len:.05)
    const posts=Math.max(1,Math.round(len/(style?1.65:1.2)))
    for(let i=0;i<=posts;i++){
      const d=-len/2+len*i/posts
      box('Rail post','accent',cx+(alongZ?0:d),baseY+height/2,cz+(alongZ?d:0),.075,height,.075)
    }
    if(style&&style.wall!=='brick'){
      box('Lower rail','trim',cx,baseY+.2,cz,alongZ?.05:len,.045,alongZ?len:.05)
      return
    }
    const count=Math.max(1,Math.round(len/.24))
    for(let i=0;i<count;i++){
      const d=-len/2+len*(i+.5)/count
      box('Baluster','trim',cx+(alongZ?0:d),baseY+(height-.06)/2,cz+(alongZ?d:0),.03,height-.06,.03)
    }
  }
  for(const g of m.guards||[])buildGuard(g)
  // ---- Stairs: open flights on twin stringers, solid stairs on older plans ----
  function buildStair(s){
    const [x0,z0,x1,z1]=s.rect
    const N=s.steps, rise=(s.toY-s.fromY)/N, n=N-1
    const az=s.axis==='z'
    const low=az?(s.dir>0?z0:z1):(s.dir>0?x0:x1)
    const high=az?(s.dir>0?z1:z0):(s.dir>0?x1:x0)
    const run=Math.abs(high-low), td=run/n
    const a0=az?x0:z0, a1=az?x1:z1
    for(let i=0;i<n;i++){
      const c0=low+s.dir*i*td, c1=low+s.dir*(i+1)*td, cc=(c0+c1)/2
      const top=s.fromY+rise*(i+1), hh=style ? .105 : top-s.fromY
      const material=style?'floor':'stone'
      if(az)box('Stair tread',material,(a0+a1)/2,top-hh/2,cc,a1-a0-.02,hh,td+.006)
      else box('Stair tread',material,cc,top-hh/2,(a0+a1)/2,td+.006,hh,a1-a0-.02)
    }
    for(const side of [0,1]){
      const across=side?a1-.065:a0+.065
      const yLow=s.fromY+rise+.97, yHigh=s.fromY+rise*n+.97
      const alongLow=low+s.dir*.05, alongHigh=high
      const P=(al,y)=>az?[across,y,al]:[al,y,across]
      if(style)strut('Stair stringer','shutter',P(low+s.dir*.19,.13),P(high,s.toY-.13),.2)
      strut('Stair handrail','trim',P(alongLow,yLow),P(alongHigh,yHigh),.075)
      strut('Stair lower rail','trim',P(alongLow,yLow-.48),P(alongHigh,yHigh-.48),.05)
      for(let i=0;i<n;i++){
        const cc=low+s.dir*(i+.5)*td, base=s.fromY+rise*(i+1)
        const railY=yLow+(yHigh-yLow)*((i+.5)*td/run)+.02
        strut('Baluster','trim',P(cc,base),P(cc,railY),i%4===0?.042:.032)
      }
      // Newel posts at both ends of the flight.
      strut('Newel post','accent',P(low+s.dir*.05,s.fromY),P(low+s.dir*.05,s.fromY+1.06),.08)
      strut('Newel post','accent',P(high-s.dir*.05,s.fromY+rise*n),P(high-s.dir*.05,s.toY+.96),.08)
    }
  }
  for(const s of m.stairs||[])buildStair(s)
  // ---- Roofs ----
  function gableRoof(b,o){
    const eave=o.eave??b.base+b.h, rise=o.rise, over=o.overhang??.35
    if(o.axis==='x'){
      const half=b.d/2, slope=Math.atan2(rise,half)
      const ext=half+over, edgeY=eave-over*rise/half
      const len=Math.hypot(ext,rise+over*rise/half)
      for(const s of [-1,1]){
        const panel=box('Roof slope','roof',b.x,(eave+rise+edgeY)/2+.055,b.z+s*ext/2,b.w+2*over,.12,len)
        panel.rotation.x=s>0?slope:-slope
        box('Eave fascia','trim',b.x,edgeY+.005,b.z+s*ext,b.w+2*over,.14,.09)
      }
      box('Ridge cap','trim',b.x,eave+rise+.055,b.z,b.w+2*over+.06,.1,.28)
      for(const ex of [-1,1]){
        const gx=b.x+ex*(b.w/2-.045)
        prism('Gable infill','wall','x',gx-.045,gx+.045,[[b.z-half,eave],[b.z+half,eave],[b.z,eave+rise]])
        for(const ss of [-1,1]){
          const rx=b.x+ex*(b.w/2+over)
          strut('Bargeboard','trim',[rx,eave+rise+.04,b.z],[rx,edgeY+.04,b.z+ss*ext],.075)
        }
        box('Attic vent','iron',b.x+ex*(b.w/2+.008),eave+rise*.36,b.z,.03,.38,.52)
        box('Vent frame','trim',b.x+ex*(b.w/2+.004),eave+rise*.36,b.z,.022,.48,.62)
      }
    } else {
      const half=b.w/2, slope=Math.atan2(rise,half)
      const ext=half+over, edgeY=eave-over*rise/half
      const len=Math.hypot(ext,rise+over*rise/half)
      for(const s of [-1,1]){
        const panel=box('Roof slope','roof',b.x+s*ext/2,(eave+rise+edgeY)/2+.055,b.z,len,.12,b.d+2*over)
        panel.rotation.z=-s*slope
        box('Eave fascia','trim',b.x+s*ext,edgeY+.005,b.z,.09,.14,b.d+2*over)
      }
      box('Ridge cap','trim',b.x,eave+rise+.055,b.z,.28,.1,b.d+2*over+.06)
      for(const ez of [-1,1]){
        const gz=b.z+ez*(b.d/2-.045)
        prism('Gable infill','wall','z',gz-.045,gz+.045,[[b.x-half,eave],[b.x+half,eave],[b.x,eave+rise]])
        for(const ss of [-1,1]){
          const rz=b.z+ez*(b.d/2+over)
          strut('Bargeboard','trim',[b.x,eave+rise+.04,rz],[b.x+ss*ext,edgeY+.04,rz],.075)
        }
        box('Attic vent','iron',b.x,eave+rise*.36,b.z+ez*(b.d/2+.008),.52,.38,.03)
        box('Vent frame','trim',b.x,eave+rise*.36,b.z+ez*(b.d/2+.004),.62,.48,.022)
      }
    }
  }
  function flatRoof(b,o){
    const top=b.base+b.h+.04, t=.18, ph=o.parapet??.3
    box('Flat roof','membrane',b.x,top-.05,b.z,b.w,.1,b.d)
    box('Parapet','wall',b.x,top+ph/2,b.z+b.d/2-t/2,b.w,ph,t)
    box('Parapet','wall',b.x,top+ph/2,b.z-b.d/2+t/2,b.w,ph,t)
    box('Parapet','wall',b.x-b.w/2+t/2,top+ph/2,b.z,t,ph,b.d-2*t)
    box('Parapet','wall',b.x+b.w/2-t/2,top+ph/2,b.z,t,ph,b.d-2*t)
    for(const s of [-1,1]){
      box('Coping','trim',b.x,top+ph+.03,b.z+s*(b.d/2-t/2),b.w+.07,.06,t+.07)
      box('Coping','trim',b.x+s*(b.w/2-t/2),top+ph+.03,b.z,t+.07,.06,b.d-t)
    }
  }
  for(const r of m.roofs||[]){
    const b=blockOf(r.block);if(!b)continue
    if(r.kind==='canopy'){
      const [x,z,u,v]=r.rect, cx=(x+u)/2,cz=(z+v)/2
      box('Canopy soffit','trim',cx,6.045,cz,u-x,.15,v-z)
      box('Canopy fascia','shutter',cx,6.16,cz,u-x+.04,.085,v-z)
      box('Roof membrane','membrane',cx,6.23,cz,u-x,.06,v-z)
      // The two rectangles meet along the inner corner, without a raised seam.
      const main=r===m.roofs[0]
      const dir=Math.sign(m.mainDoor.x)
      const lip=(x,z,w,d)=>box('Roof edge','trim',x,6.31,z,w,.14,d)
      for(const end of [x,u])lip(end,cz,.105,v-z)
      lip(cx,main?z:v,u-x,.105)
      if(main){
        const edge=dir<0?m.roofs[1].rect[2]:m.roofs[1].rect[0]
        const far=dir<0?u:x
        lip((edge+far)/2,v,Math.abs(edge-far),.105)
      }
    }else if(r.kind==='flat')flatRoof(b,r);else gableRoof(b,r)
  }
  // ---- Weathering stains on old designs ----
  function buildStain(st){
    const b=blockOf(st.block);if(!b)return
    const mat=st.tone==='patch'?'patch':'stain', o=wallT/2+.008
    if(st.face==='front'||st.face==='back'){
      const z=b.z+(st.face==='front'?b.d/2+o:-b.d/2-o)
      box('Stain',mat,st.along,b.base+st.y,z,st.w,st.h,.012)
    } else {
      const x=b.x+(st.face==='right'?b.w/2+o:-b.w/2-o)
      box('Stain',mat,x,b.base+st.y,st.along,.012,st.h,st.w)
    }
  }
  for(const st of m.stains||[])buildStain(st)
  // Raised strokes stay legible in exports, without a browser font dependency.
  const letters={
    M:['00 06 23 46 40'],O:['10 30 41 45 36 16 05 01 10'],
    T:['06 46','26 20'],E:['46 06 00 40','03 33'],L:['06 00 40'],
    F:['46 06 00','03 33'],I:['06 46','26 20','00 40'],C:['45 36 16 05 01 10 30 41']
  }
  function lettering(word,x,y,z,size,vertical,grp){
    for(const [i,ch] of [...word].entries()){
      const offset=i-(word.length-1)/2
      const cx=x+(vertical?0:offset*size),cy=y-(vertical?offset*size*1.32:0)
      for(const line of letters[ch]){
        const pts=line.split(' ')
        for(let j=1;j<pts.length;j++){
          const [a,b]=pts[j-1].split('').map(Number),[c,d]=pts[j].split('').map(Number)
          const bar=box('Sign letter','gold',cx+(a+c-4)*size/12,cy+(b+d-6)*size/12,z,
            Math.hypot(c-a,d-b)*size/6+.035,size*.135,.06,grp)
          bar.rotation.z=Math.atan2(d-b,c-a)
        }
      }
    }
  }
  function signPost(x,base,top,z,grp,w=.13,key='zinc'){
    box('Sign post',key,x,(base+top)/2,z,w,top-base,w,grp)
    box('Sign post shoe','stone',x,base+.07,z,w+.18,.14,w+.18,grp)
  }
  function blankBoard(grp,cx,cy,z,W,H,depth=.2){
    box('Sign cabinet','accent',cx,cy,z,W,H,depth,grp)
    for(const s of [-1,1]){
      box('Sign blank face','trim',cx,cy,z+s*(depth/2+.012),W-.28,H-.24,.024,grp)
      box('Sign face bead','roof',cx,cy,z+s*(depth/2+.03),W-.5,.035,.012,grp)
    }
    box('Sign top rail','roof',cx,cy+H/2+.04,z,W+.1,.08,depth+.08,grp)
  }
  {
    const sg=m.sign
    const grp=new Group();grp.name='Motel sign';grp.position.set(sg.x,0,sg.z);root.add(grp)
    const W=sg.boardW,H=sg.boardH
    if(sg.style==='blade'){
      const office=blockOf('Office'), front=office.z+office.d/2
      box('Office canopy','trim',office.x,2.71,front+.55,office.w+.5,.18,1.6)
      box('Office fascia','accent',office.x,2.86,front+1.28,office.w+.56,.18,.18)
      box('Office sign','shutter',office.x,3.23,front+1.3,3.6,.76,.24)
      lettering('OFFICE',office.x,3.23,front+1.45,.49,false,root)
      for(const s of [-1,1])box('Office column','trim',office.x+s*(office.w/2-.14),1.31,front+1.14,.15,2.62,.15)
      signPost(0,0,sg.boardY,0,grp,.24)
      box('Pylon base','brick',0,.43,0,1.66,.86,.58,grp)
      box('Sign cabinet','trim',0,sg.boardY,0,W,H,.34,grp)
      box('Sign enamel','accent',0,sg.boardY,0,W-.14,H-.15,.4,grp)
      lettering('MOTEL',0,sg.boardY,.225,.58,true,grp)
      const reverse=new Group();reverse.rotation.y=PI;grp.add(reverse)
      lettering('MOTEL',0,sg.boardY,.225,.58,true,reverse)
    }else if(sg.style==='arrow'){
      const bottom=sg.boardY-H/2, top=sg.boardY+H/2
      signPost(-W*.3,0,bottom+.12,0,grp,.15,'zinc')
      signPost(W*.3,0,bottom+.12,0,grp,.15,'zinc')
      box('Sign tie','accent',0,sg.boardY,0,W+.64,.09,.09,grp)
      blankBoard(grp,0,sg.boardY,0,W,H,.24)
      // Blank arrow tail pointing along +X.
      const shp=new T.Shape()
      shp.moveTo(W/2-.06,-H*.24);shp.lineTo(W/2+.52,0);shp.lineTo(W/2-.06,H*.24);shp.closePath()
      const geo=new T.ExtrudeGeometry(shp,{depth:.2,bevelEnabled:false});geo.translate(0,0,-.1)
      const tip=new T.Mesh(geo,mats.accent);tip.name='Sign arrow';tip.position.set(0,sg.boardY,0);tip.castShadow=true;grp.add(tip)
    } else if(sg.style==='roof'){
      const bottom=sg.boardY-H/2
      for(const s of [-1,1])signPost(s*W*.3,sg.baseY,bottom+.18,0,grp,.14,'accent')
      box('Sign cradle','roof',0,bottom+.06,0,W-.9,.1,.14,grp)
      blankBoard(grp,0,sg.boardY,0,W,H,.24)
    } else if(sg.style==='pylon'){
      const bottom=sg.boardY-H/2
      signPost(-W*.28,0,sg.boardY+.35,.02,grp,.15,'zinc')
      signPost(W*.28,0,sg.boardY+.35,.02,grp,.15,'zinc')
      box('Pylon foot','stone',0,.14,0,W+.5,.28,.55,grp)
      blankBoard(grp,0,sg.boardY+H*.16,0,W,H*.58,.25)
      blankBoard(grp,0,sg.boardY-H*.3,0,W*.9,H*.22,.21)
    } else {
      // Low masonry monument sign with a framed blank board.
      const baseH=sg.baseH??.82
      box('Totem base','stone',0,baseH/2,0,W+.34,baseH,.42,grp)
      box('Totem cap','trim',0,baseH+.035,0,W+.44,.07,.5,grp)
      for(const s of [-1,1])signPost(s*W*.28,baseH,sg.boardY-H/2+.12,0,grp,.16,'accent')
      blankBoard(grp,0,sg.boardY,0,W,H,.22)
    }
  }
  return {style:'none',runs:[],gates:[],leaves:[]}
}
