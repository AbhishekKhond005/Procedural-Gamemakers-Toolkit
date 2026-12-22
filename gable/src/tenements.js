import * as T from 'three'
import {decorateTenement} from './tenements-facade.js'
import {furnishTenement} from './tenements-interior.js'
import {roofTenement} from './tenements-roof.js'

// Block capitals for painted, carved and metal signs. Strokes run bottom to top.
const glyphs={
 A:[[[0,0],[.5,1],[1,0]],[[.2,.4],[.8,.4]]],
 B:[[[0,0],[0,1],[.7,1],[.95,.83],[.95,.63],[.7,.5],[0,.5]],[[.7,.5],[1,.33],[1,.16],[.75,0],[0,0]]],
 C:[[[1,.86],[.8,1],[.24,1],[0,.78],[0,.22],[.24,0],[.8,0],[1,.14]]],
 D:[[[0,0],[0,1],[.6,1],[1,.76],[1,.24],[.6,0],[0,0]]],
 E:[[[1,0],[0,0],[0,1],[1,1]],[[0,.5],[.78,.5]]],
 F:[[[1,1],[0,1],[0,0]],[[0,.5],[.76,.5]]],
 G:[[[1,.86],[.78,1],[.24,1],[0,.78],[0,.22],[.24,0],[.78,0],[1,.18],[1,.45],[.55,.45]]],
 H:[[[0,0],[0,1]],[[1,0],[1,1]],[[0,.5],[1,.5]]],
 I:[[[.5,0],[.5,1]]],
 J:[[[1,1],[1,.2],[.8,0],[.25,0],[0,.2]]],
 K:[[[0,0],[0,1]],[[1,1],[0,.45]],[[.32,.55],[1,0]]],
 L:[[[0,1],[0,0],[1,0]]],
 M:[[[0,0],[0,1],[.5,.35],[1,1],[1,0]]],
 N:[[[0,0],[0,1],[1,0],[1,1]]],
 O:[Array.from({length:21},(_,i)=>[.5+.5*Math.cos(i*Math.PI/10),.5+.5*Math.sin(i*Math.PI/10)])],
 P:[[[0,0],[0,1],[.72,1],[1,.84],[1,.62],[.72,.48],[0,.48]]],
 R:[[[0,0],[0,1],[.74,1],[1,.83],[1,.63],[.74,.5],[0,.5]],[[.5,.5],[1,0]]],
 S:[[[1,.87],[.8,1],[.2,1],[0,.84],[0,.65],[.2,.54],[.8,.46],[1,.35],[1,.16],[.8,0],[.2,0],[0,.13]]],
 T:[[[0,1],[1,1]],[[.5,1],[.5,0]]],
 U:[[[0,1],[0,.22],[.18,.04],[.5,0],[.82,.04],[1,.22],[1,1]]],
 V:[[[0,1],[.5,0],[1,1]]],
 W:[[[0,1],[.2,0],[.5,.6],[.8,0],[1,1]]],
 X:[[[0,0],[1,1]],[[0,1],[1,0]]],
 Y:[[[0,1],[.5,.5],[1,1]],[[.5,.5],[.5,0]]],
 Z:[[[0,1],[1,1],[0,0],[1,0]]]
}

// Brick walk-ups fill their whole plot. The ground floor is a real, enterable
// set of rooms; upper storeys are closed shells. Any side touching a neighbour
// in World Maker becomes a blank shared wall with no facade details.
export function tenementBuilding(p,seed,kit){
 const {root,box,slab,face,wall,mesh,doors,mats,world}=kit
 const t=p.tenements,{w,d}=p,front=d/2,back=-d/2
 const {groundH,storey,floors,height,side,entry}=t
 const G=p.blocks[0],top=p.blocks[p.blocks.length-1]
 const anchors={}
 anchors.frontDoor=[entry,front]
 anchors.pathEdge=[entry,front]
 // A side touching any neighbour in World Maker is a shared, blank wall.
 const joined=new Set()
 if(world)for(const s of ['front','back','left','right'])
  if(p.blocks.some(b=>world.wall(b,s)))joined.add(s)
 const exposed=s=>!joined.has(s)
 // Real brick colour comes from the palette; the kiln texture supplies joints.
 mats.brick.color.set(p.palette.wall)
 mats.brick.roughness=.93
 mats.gold.metalness=.38
 mats.gold.roughness=.32
 mats.clearGlass.opacity=.2
 // ---- shared helpers work in facade-local coordinates (u across, y up, z out) ----
 const frames={}
 function frame(sideName){
  if(frames[sideName])return frames[sideName]
  const g=new T.Group();g.name='Facade '+sideName
  g.rotation.y={front:0,back:Math.PI,left:-Math.PI/2,right:Math.PI/2}[sideName]
  g.position.set(sideName==='right'?w/2:sideName==='left'?-w/2:0,0,sideName==='front'?d/2:sideName==='back'?-d/2:0)
  root.add(g);return frames[sideName]=g
 }
 function trim(fr,name,k,u,y,out,sw,sh,sd){
  const m=box(name,k,u,y,out,sw,sh,sd,fr||undefined)
  m.userData.landscape=true
  return m
 }
 function panel(fr,name,k,pts){
  const m=face(name,k,pts,fr||undefined)
  m.userData.landscape=true;m.castShadow=false
  return m
 }
 function strut(fr,name,k,a,b,size){
  const v=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2])
  const m=trim(fr,name,k,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,size,v.length()+.02,size)
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
  return m
 }
 function pipe(fr,name,k,u,y,out,r,h,radial=10){
  const m=mesh(name,new T.CylinderGeometry(r,r,h,radial),k,fr||root)
  m.position.set(u,y,out);m.userData.landscape=true;return m
 }
 function cone(fr,name,k,u,y,out,r,h,seg=16){
  const m=mesh(name,new T.ConeGeometry(r,h,seg),k,fr||root)
  m.position.set(u,y,out);m.userData.landscape=true;return m
 }
 function ball(fr,name,k,u,y,out,r,seg=10){
  const m=mesh(name,new T.SphereGeometry(r,seg,Math.max(6,Math.round(seg*.7))),k,fr||root)
  m.position.set(u,y,out);m.userData.landscape=true;return m
 }
 // Flat discs and rings: axis 'z' faces out from a facade, 'y' lies on the roof.
 function disc(fr,name,k,u,y,out,r,axis='z',seg=20){
  const m=mesh(name,new T.CircleGeometry(r,seg),k,fr||root)
  m.position.set(u,y,out)
  if(axis==='y')m.rotation.x=-Math.PI/2
  else if(axis==='x')m.rotation.y=Math.PI/2
  m.userData.landscape=true;m.castShadow=false;return m
 }
 function ring(fr,name,k,u,y,out,R,tube,axis='z',seg=24){
  const m=mesh(name,new T.TorusGeometry(R,tube,7,seg),k,fr||root)
  m.position.set(u,y,out)
  if(axis==='y')m.rotation.x=Math.PI/2
  else if(axis==='x')m.rotation.y=Math.PI/2
  m.userData.landscape=true;return m
 }
 // Stroke lettering centred on u, with its baseline at y.
 function sign(fr,word,u,y,out,size,k,thick=.052,track=1.05){
  const len=word.length,total=(len-1)*size*track+size*.72,start=u-total/2+size*.36
  for(const [i,ch] of [...word.toUpperCase()].entries()){
   const cx=start+i*size*track
   for(const line of glyphs[ch]||[])for(let j=1;j<line.length;j++){
    const [ax,ay]=line[j-1],[bx,by]=line[j]
    const dx=(bx-ax)*size*.72,dy=(by-ay)*size
    const m=trim(fr,'Sign letter',k,cx+(ax+bx)*.5*size*.72,y+(ay+by)*.5*size,out,Math.hypot(dx,dy)+.014,thick,.05)
    m.rotation.z=Math.atan2(dy,dx)
   }
  }
  return total
 }
 // Every opening in absolute heights, grouped by facade, for bands, hoods and services.
 const holes={front:[],back:[],left:[],right:[]}
 for(const b of p.blocks)for(const o of p.holes)if(o.block===b.name)
  holes[o.face].push({...o,base:b.base,y:b.base+o.y,block:b})
 for(const list of Object.values(holes))list.sort((a,b)=>a.u-b.u||a.y-b.y)
 function free(sideName,lo,hi,y0,y1,margin=.1){
  let spans=[[lo,hi]]
  for(const o of holes[sideName]){
   if(o.y+o.h<=y0||o.y>=y1)continue
   const a=o.u-o.w/2-margin,b=o.u+o.w/2+margin
   spans=spans.flatMap(([l,r])=>r<=a||l>=b?[[l,r]]:[[l,Math.min(r,a)],[Math.max(l,b),r]].filter(([x,u])=>u-x>.03))
  }
  return spans
 }
 // ---- exterior walls, sealed floor decks and roof deck ----
 for(const b of p.blocks)for(const s of ['front','back','left','right'])wall(b,s)
 // The tenement silhouette is the full block outline, so exterior wall frames
 // and facade dressing do not need to take part in polygon projection.
 const wallFrameNames=new Set()
 for(const b of p.blocks)for(const s of ['front','back','left','right'])wallFrameNames.add(b.name+' '+s)
 for(const g of root.children)if(wallFrameNames.has(g.name))g.traverse(m=>{if(m.isMesh)m.userData.landscape=true})
 for(const g of Object.values(frames))g.traverse(m=>{if(m.isMesh)m.userData.landscape=true})
 // Ground floor slab: the interior builder overlays room finishes on top.
 slab('Ground floor','floor',0,0,w,d,.012)
 slab('Roof deck','membrane',0,0,w,d,height+.035)
 const ctx={p,kit,t,G,top,w,d,front,back,left:-w/2,right:w/2,groundH,storey,floors,height,side,entry,
  z:t.z,spine:t.spine,other:t.other,boundaryX:t.boundaryX,spineFace:t.spineFace,otherFace:t.otherFace,
  spineOuterX:side*w/2,otherOuterX:-side*w/2,
  joined,exposed,frame,trim,panel,strut,pipe,cone,ball,disc,ring,sign,holes,free,mats,slab,box,face,mesh,root}
 decorateTenement(ctx)
 furnishTenement(ctx)
 roofTenement(ctx)
 return {style:'none',runs:[],gates:[],leaves:[]}
}
