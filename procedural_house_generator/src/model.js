import {apartmentBuilding} from './apartments.js'
import {station} from './station.js'
import * as T from 'three'
import {rng,bathroomOpenings} from './core.js'
import {garageTrack} from './garage.js'
import {optimize} from './optimize.js'
import {projection} from './map.js'
import {backyard,gardenShed} from './yard.js'
import {surface} from './surfaces.js'
import {enclose} from './fence.js'
import {doorPanel,windowBars} from './openings.js'
const V=T.Vector3, PI=Math.PI
const cube=new T.BoxGeometry(), leaf=new T.DodecahedronGeometry(1,0)
// Straight sections joined by a diagonal or a pair of opposing bends.
function walkway(p,seed,fx,start,edge,face){
 const r=rng(seed^0x93ad173),length=edge-start
 const bend=Math.min(length*.73,p.porch?2.58:1.58)
 const run=length-bend,dir=-Math.sign(p.entry||1)
 const room=p.parkX===null?p.plot[0]/2-dir*fx-1:
   Math.sign(p.parkX-fx)===dir?Math.abs(p.parkX-fx)-(p.garage||3.5)/2-1:p.plot[0]/2-dir*fx-1
 const dx=dir*Math.max(0,Math.min(room,run*(.54+.23*r()),2.45))
 const points=[[fx,start],[fx,start+bend]]
 if(run>4.5){
   points.push([fx+dx,start+bend+run*.4],[fx+dx,edge-run*.38],
     [fx+dx*.46,edge-run*.16],[fx+dx*.46,edge])
 }else points.push([fx+dx,edge-Math.max(.4,run*.23)],[fx+dx,edge])
 const half=.71
 for(let i=1;i<points.length;i++){
   const [a,z]=points[i-1],[b,end]=points[i]
   const pts=[[a-half,.002,z],[a+half,.002,z],[b+half,.002,end],[b-half,.002,end]]
   const road=face('Walk','path',pts)
   road.castShadow=false
   // Use plot-space UVs so joints and gravel continue through corners.
   pts.forEach(([x,,z],j)=>road.geometry.attributes.uv.setXY(j,x,-z))
 }
 return points.at(-1)
}
export function build(p,seed,world){
 // Apply the same privacy clearance to older snapshots without modifying saved plans.
 if(p.yard)p={...p,holes:bathroomOpenings(p)}
 const plot=new T.Group(),doors=[],mats={},random=rng(seed^719)
 let root=plot
 const tint=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t)
 const colors={...p.palette,wood:'#764534',edge:'#59383a',brick:'#ad644b',gold:'#ffb52f',frost:'#abcbd0',zinc:'#53616a',glass:'#284451',light:'#211d29',
 stucco:p.palette.wall,stone:tint(p.palette.wall,'#f1deba',.55),cedar:tint('#b87547',p.palette.wall,.13),iron:tint('#252732',p.palette.shutter,.12),
 floor:'#615653',inside:'#352d32',path:'#ebd6b6',drive:'#bcb4a7',plot:'#93bb61',line:'#f6f3cd',joint:'#998c79',
 leaf:'#498557',lime:'#709f43',flower:'#ffe4a0',panel:'#ede1c6'}
 for(const [key,color] of Object.entries(colors)){
   const painted=p.station&&['accent','trim','roof','shutter'].includes(key)
   const options={color,side:T.DoubleSide,...(painted?{}:surface(key,seed))}
   mats[key]=key==='light'?new T.MeshBasicMaterial(options):new T.MeshStandardMaterial({...options,roughness:.92,flatShading:true})
   mats[key].name=key
 }
 // Separate clear panes from the opaque glazing lit by night mode.
 mats.clearGlass=new T.MeshStandardMaterial({name:'clearGlass',color:'#a9dce8',
   side:T.DoubleSide,transparent:true,depthWrite:false,opacity:.26,roughness:.18})
 function mesh(name,geo,key,parent=root){
   const obj=new T.Mesh(geo,mats[key]);obj.name=name;obj.castShadow=true;obj.receiveShadow=true
   parent.add(obj);return obj
 }
 function box(name,k,x,y,z,w,h,d,parent){
   const m=mesh(name,cube,k,parent);m.position.set(x,y,z);m.scale.set(w,h,d);return m
 }
 function face(name,k,pts,parent=root){
   const geo=new T.BufferGeometry(),uv=[]
   const origin=new V(...pts[0]),a=new V(...pts[1]).sub(origin).normalize()
   const b=new V().crossVectors(a,new V(...pts[2]).sub(origin)).normalize().cross(a)
   for(const pt of pts){const v=new V(...pt).sub(origin);uv.push(v.dot(a),v.dot(b))}
   geo.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3))
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   geo.setIndex(pts.length===3?[0,1,2]:[0,1,2,0,2,3]);geo.computeVertexNormals()
   return mesh(name,geo,k,parent)
 }
 function beam(name,k,a,b,size){
   const v=new V(...b).sub(new V(...a)), mid=new V(...a).addScaledVector(v,.5)
   const m=box(name,k,...mid.toArray(),size,v.length()+.05,size)
   m.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize())
 }
 const {w,d,x,parkingSide:s,garage:g,plot:[pw,pd]}=p, edge=pd/2, h=3.1
 const anchors={}
 function slab(name,k,x,z,w,d,y){
   const m=face(name,k,[[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]])
   m.castShadow=false;return m
 }
 if(p.station){
   const boundary=station(p,anchors,{root,box,slab,wall,mesh,leaf,mats,face,world})
   return complete(boundary)
 }
 if(p.apartments){
   const boundary=apartmentBuilding(p,anchors,{root,box,slab,face,wall,profileRoof,drain,mesh,leaf,world})
   return complete(boundary)
 }
 const fx=x+p.entry,fz=d/2+p.entryDepth
 const threshold=fz-(p.setback||0)
 anchors.frontDoor=[fx,threshold]
 anchors.pathEdge=walkway(p,seed,fx,threshold,edge,face)
 if(p.parkX!==null)Object.assign(anchors,{parkingEntrance:[p.parkX,p.parkZ],drivewayEdge:[p.parkX,edge]})
 if(!world)slab('Lawn','plot',0,0,pw,pd,-.018)
 const fence=enclose(p,seed,anchors,plot,box,world)
 if(!world&&fence.style!=='none')for(const i of [-1,1]){
   slab('Boundary','line',0,i*(edge-.035),pw,.07,-.012)
   slab('Boundary','line',i*(pw/2-.035),0,.07,pd,-.012)
 }
 if(p.parkX!==null){
   slab('Drive','drive',p.parkX,(p.parkZ+edge)/2,g?g-.5:3.1,edge-p.parkZ,.003)
   for(let z=edge-2.6;z>p.parkZ;z-=2.6)slab('Concrete joint','joint',p.parkX,z,g?g-.5:3.1,.027,.008)
   if(g>5)slab('Concrete joint','joint',p.parkX,(p.parkZ+edge)/2,.027,edge-p.parkZ,.008)
 }
 function opening(o,frame){
   const {kind,w,h,y,u}=o, win=kind==='window',garage=kind==='garage'
   function part(name,k,xx,yy,z,ww,hh,dd){return box(name,k,u+xx,y+yy,z,ww,hh,dd,frame)}
   for(const i of [-1,1]){
     part('Casing','trim',i*(w/2+.052),h/2,.05,.105,h+.14,.14)
     if(win&&(o.shutters??(p.shutters&&o.face==='front')))part('Shutter','shutter',i*(w/2+.245),h/2,.03,.27,h+.06,.1)
   }
   part('Lintel','trim',0,h+.07,.055,w+.29,.14,.16)
   const style=o.style??(win?p.windowStyle:garage?p.garageStyle:p.doorStyle)
   const glazing=o.clear?'clearGlass':'glass'
   if(win&&o.room!=='bathroom'&&(style==='slider'||(!style&&o.room==='balcony'))){
     part('Sliding glazing',glazing,0,h/2,0,w,h,.04)
     part('Meeting rail','trim',0,h/2,.04,.075,h,.09)
     part('Slider pull','iron',.12,1,.075,.04,.29,.05)
     return
   }
   if(win){
     const bath=o.room==='bathroom'
     part('Glazing',bath?'frost':glazing,0,h/2,0,w,h,.035)
     part('Sill','trim',0,-.055,.095,w+.35,.12,.25)
     windowBars(style??(bath?'bathroom':'sash'),w,h,part)
     if(bath){
       const vent=h+.325
       part('Exhaust frame','trim',0,vent,.055,.44,.31,.11)
       part('Exhaust duct','iron',0,vent,.12,.37,.245,.035)
       for(let i=-2;i<=2;i++)
         part('Vent louver','zinc',0,vent+i*.048,.16,.375,.026,.09).rotation.x=.36
       part('Rain hood','trim',0,vent+.155,.11,.48,.04,.24).rotation.x=.18
       return
     }
     if(o.awning??(p.awning&&o.face==='front'&&(o.block==='Bay'||(!p.bay&&p.w<12)))){
       part('Canopy','accent',0,h+.16,.34,w+.38,.09,.83).rotation.x=.34
       part('Valance','accent',0,h+.01,.72,w+.38,.14,.05)
       if(p.yard)for(const i of [-1,1]){
         part('Canvas stripe','trim',i*(w/2-.05),h+.17,.34,.095,.095,.835).rotation.x=.34
         part('Valance stripe','trim',i*(w/2-.05),h+.01,.726,.095,.14,.055)
       }
     }
     return
   }
   const pivot=new T.Group();pivot.name=garage?'Garage door':o.face+' door'
   pivot.position.set(u-w/2,garage?h:0,0);frame.add(pivot);doors.push(pivot)
   pivot.userData={garage,open:false,t:0,w,h}
   const panel=(name,k,cx,cy,z,ww,hh,dd)=>box(name,k,cx,cy,z,ww,hh,dd,pivot)
   if(garage){
     const count=5,length=h/count,n=Math.round(w/.86)
     for(let i=0;i<count;i++){
       const section=new T.Group()
       section.position.set(0,-h+i*length,-.12)
       pivot.add(section)
       box('Section','panel',w/2,length/2,0,w-.015,length-.016,.09,section)
       if(style==='slatted'){
         for(const v of [.25,.75])box('Garage slat','trim',w/2,length*v,.054,w-.065,length*.35,.032,section)
       }else for(let j=0;j<n;j++)box('Inset',style==='glass'||i===count-1?'glass':'trim',(j+.5)*w/n,length/2,.054,w/n-.09,.29,.034,section)
     }
     for(const x of [u-w/2-.04,u+w/2+.04]){
       const rail=garageTrack(h)
       for(let i=1;i<rail.length;i++){
         const [y,z]=rail[i-1],[end,back]=rail[i]
         box('Door track','zinc',x,h+(y+end)/2,(z+back)/2,.052,Math.hypot(end-y,back-z)+.005,.052,frame)
           .rotation.x=Math.atan2(back-z,end-y)
       }
       box('Track hanger','zinc',x,(h+.4+3.1)/2,-h,.045,3.1-h-.4,.045,frame)
     }
   }else{
     if(o.motion==='slide-left'||o.motion==='slide-right'){
       pivot.position.z=-.2
       pivot.userData.slideDistance=(o.motion==='slide-left'?-1:1)*w
       part('Door rail','iron',pivot.userData.slideDistance/2,h+.06,-.2,w*2,.08,.09)
     }
     doorPanel(style,w,h,panel,glazing)
   }
 }
 function wall(b,side){
   const frame=new T.Group();frame.name=b.name+' '+side
   const sideWall=['left','right'].includes(side),l=sideWall?b.d:b.w
   frame.position.set(b.x+(side==='right'?1:side==='left'?-1:0)*b.w/2,b.base||0,b.z+(side==='front'?1:side==='back'?-1:0)*b.d/2)
   frame.rotation.y={front:0,back:PI,left:-PI/2,right:PI/2}[side];root.add(frame)
   const shared=world?.wall(b,side)
   const cuts=p.holes.filter(o=>o.block===b.name&&o.face===side&&!shared?.blocked(o))
   if(b.name==='Main'&&side==='back'&&p.rearWing){
     const wing=p.blocks.find(v=>v.name==='Rear wing')
     cuts.push({u:b.x-wing.x,w:wing.w,skip:true})
   }
   if(b.name==='Main'&&side==='front')for(const [a,c] of p.intervals)cuts.push({u:(a+c)/2,w:c-a,skip:true})
   function strip(a,c,y,t){
     if(c-a<.0001||t-y<.0001)return
     if(shared)shared.draw(a,c,y,t,draw)
     else draw(a,c,y,t)
   }
   function draw(a,c,y,t){
     const finish=p.station?'stucco':p.apartments?(p.apartments.style===1?'brick':p.apartments.premium?'stucco':'stone'):'wall'
     const m=face('Clapboard',finish,[[a,y,0],[c,y,0],[c,t,0],[a,t,0]],frame)
     const uv=m.geometry.attributes.uv
     for(let j=0;j<4;j++)uv.setXY(j,uv.getX(j)+a,uv.getY(j)+y)
     if(!p.apartments&&y===0)box('Foundation',p.station?'shutter':b.base?'trim':'wood',(a+c)/2,.11,0,c-a,.22,.075,frame)
   }
   let a=-l/2
   for(const o of cuts.sort((a,b)=>a.u-b.u)){
     const left=o.u-o.w/2,right=o.u+o.w/2
     strip(a,left,0,b.h);a=right
     if(o.skip)continue
     strip(left,right,0,o.y);strip(left,right,o.y+o.h,b.h);opening(o,frame)
   }
   strip(a,l/2,0,b.h)
 }
 // Work in eave coordinates, with +Z pointing out from the wall.
 function drain(b,side,left,right,rise=0,atRight=false){
   if(right-left<1)return
   const frame=new T.Group()
   frame.rotation.y={front:0,back:PI,left:-PI/2,right:PI/2}[side]
   frame.position.set(b.x,b.base||0,b.z)
   root.add(frame)
   const z=(side==='front'||side==='back'?b.d:b.w)/2
   const top=b.h+rise,mid=(left+right)/2,len=right-left
   const openings=p.holes.filter(o=>o.block===b.name&&o.face===side)
   const clear=u=>openings.every(o=>Math.abs(u-o.u)>o.w/2+
     ((o.shutters??(p.shutters&&side==='front'))&&o.kind==='window'?.47:.26))
   let x
   for(let inset=.18;inset<len/2;inset+=.08){
     const ends=[left+inset,right-inset]
     x=(atRight?ends.reverse():ends).find(clear)
     if(x!==undefined)break
   }
   if(x===undefined)return
   // Open trough beside the fascia and an offset to bring the pipe back to the siding.
   box('Gutter bed','zinc',mid,top-.115,z+.35,len,.04,.18,frame)
   box('Gutter lip','zinc',mid,top-.055,z+.43,len,.14,.035,frame)
   for(const end of [left,right])box('End cap','zinc',end,top-.055,z+.35,.03,.14,.19,frame)
   function pipe(y1,z1,y2,z2){
     const tube=mesh('Downpipe',new T.CylinderGeometry(.063,.063,Math.hypot(y2-y1,z2-z1)+.045,10),'zinc',frame)
     tube.position.set(x,(y1+y2)/2,z+(z1+z2)/2)
     tube.rotation.x=Math.atan2(z2-z1,y2-y1)
   }
   box('Outlet','zinc',x,top-.17,z+.35,.155,.12,.155,frame)
   pipe(top-.2,.35,top-.46,.105)
   pipe(top-.46,.105,.29,.105)
   pipe(.29,.105,.135,.34)
   for(const y of [.55,top-.65])box('Pipe strap','iron',x,y,z+.085,.155,.052,.18,frame)
   if(p.apartments)for(let y=3;y<top-1;y+=3.1)box('Pipe strap','iron',x,y,z+.085,.155,.052,.18,frame)
   if(!b.base)box('Splash block','stone',x,.042,z+.46,.28,.084,.55,frame)
 }
 function drainage(b,form){
   const main=b.name==='Main',garage=b.name==='Garage'
   if(form==='cross'||form==='hip'){
     for(const side of [-1,1]){
       if(main&&g&&side===s||garage&&side!==s)continue
       const attached=!main&&!garage&&!b.base
       drain(b,side===1?'right':'left',-b.d/2,b.d/2,0,attached?side===-1:side===1)
     }
   }
   if(form==='cross')return
   const half=b.w/2
   if(!main){
     drain(b,b.name==='Rear wing'?'back':'front',-half,half)
     if(b.base)drain(b,'back',-half,half,0,true)
     return
   }
   // Saved plans can still have a rear wing. Keep gutters clear of its roof.
   const wing=p.blocks.find(v=>v.name==='Rear wing')
   if(wing){
     const u=b.x-wing.x
     drain(b,'back',-half,u-wing.w/2-.28)
     drain(b,'back',u+wing.w/2+.28,half,0,true)
   }else drain(b,'back',-half,half,0,p.yard?.door>0)
   if(form==='shed')return
   let start=-half
   for(const [a,end] of [...p.intervals,[half+.28,half]]){
     drain(b,'front',start,a-.28,form==='saltbox'?.37:0,start!==-half)
     start=end+.28
   }
 }
 // A roof profile runs across the block. Rotating the profile changes the ridge
 // direction without changing the building's local door or plot coordinates.
 function profileRoof(b,form){
   if(p.yard)drainage(b,form)
   const cross=form==='cross', y=(b.base||0)+b.h
   const r=(cross?b.w:b.d)/2, l=(cross?b.d:b.w)/2
   const height=Math.min(2.65,r*b.pitch)
   const e=.26
   const profiles={
     flat:[[-r,0],[r,0]],
     shed:[[-r,0],[r,Math.min(height,.95)]],
     // Legacy catalogue snapshots also get an outward-draining ridge.
     butterfly:[[-r,0],[0,height],[r,0]],
     saltbox:[[-r,0],[r*.37,height],[r,.37]],
     hip:[[-r,0],[0,height],[r,0]],
     gable:[[-r,0],[0,height],[r,0]],
     cross:[[-r,0],[0,height],[r,0]]
   }
   const profile=profiles[form]
   const point=(u,v,a)=>cross?[b.x+u,y+v,b.z+a]:[b.x+a,y+v,b.z+u]
   const hip=form==='hip'
   for(let i=1;i<profile.length;i++){
     const [a,ah]=profile[i-1], [c,ch]=profile[i]
     const left=a===-r?a-e:a,right=c===r?c+e:c
     const inset=u=>hip&&u===0?Math.min(r*.68,l*.6):0
     const p1=point(left,ah,-l-e+inset(a)),p2=point(left,ah,l+e-inset(a))
     const p3=point(right,ch,l+e-inset(c)),p4=point(right,ch,-l-e+inset(c))
     face('Roof profile','roof',[p1,p2,p3,p4])
     if(!hip){beam('Rake','edge',p1,p4,.11);beam('Rake','edge',p2,p3,.11)}
     if(i===1||i===profile.length-1)beam('Fascia','edge',i===1?p1:p4,i===1?p2:p3,.13)
     if(!hip&&(ah||ch))for(const end of [-l,l]){
       const pts=[point(a,0,end),point(c,0,end)]
       if(ch)pts.push(point(c,ch,end))
       if(ah)pts.push(point(a,ah,end))
       face('Roof end','wall',pts)
     }
   }
   if(hip)for(const end of [-1,1])face('Hip end','roof',[
     point(-r-e,0,end*(l+e)),point(r+e,0,end*(l+e)),point(0,height,end*(l+e-Math.min(r*.68,l*.6)))])
   for(const [u,v] of [profile[0],profile.at(-1)])if(v)
     face('Eave wall','wall',[point(u,0,-l),point(u,0,l),point(u,v,l),point(u,v,-l)])
 }
 function gable(cx,z,y,r,pitch,end,over=.27,dormer=false,backward=false){
   const first=root.children.length
   const top=y+r*pitch,R=r+over,e=y-over*pitch,front=z+over
   face('Gable','wall',[[cx-r,y,z],[cx+r,y,z],[cx,top,z]])
   for(const i of [-1,1]){
     const X=cx+i*R
     const back=end===null?d/2-(top-h)/p.pitch:end
     const foot=end===null?d/2-(e-h)/p.pitch:end
     face('Cross roof','roof',[[cx,top,front],[cx,top,back],[X,e,foot],[X,e,front]])
     beam('Bargeboard','edge',[cx,top,front],[X,e,front],.145)
     beam('Eave','wood',[X,e,foot],[X,e,front],.13)
     if(dormer)face('Cheek','wall',[[cx+i*r,y,z],[cx+i*r,h+(d/2-z)*p.pitch,z],[cx+i*r,y,d/2-(y-h)/p.pitch]])
   }
   if(end!==null)face('Rear gable','wall',[[cx-r,y,end],[cx+r,y,end],[cx,top,end]])
   if(backward){
     const rear=new T.Group();rear.rotation.y=PI
     for(const part of root.children.slice(first))rear.add(part)
     root.add(rear)
   }
 }
 for(const shed of p.sheds||[])gardenShed(shed.style,shed.x,shed.z,shed.side,{root,box,face,opening})
 if(p.frontYard){
   const {shedX,shedZ}=p.frontYard
   const orientation=rng(seed^0x514cca)()<.34?0:Math.sign(shedX)
   gardenShed(p.yard.shed,shedX,shedZ,orientation,{root,box,face,opening})
   root=new T.Group()
   root.position.z=-p.setback
   plot.add(root)
 }
 for(const b of p.blocks){
   const garage=b.name==='Garage',main=b.name==='Main'
   for(const side of ['front','back','left','right']){
     if(['Entry','Bay'].includes(b.name)&&side==='back')continue
     if(b.name==='Rear wing'&&side==='front')continue
     if(main&&g&&side===(s===1?'right':'left'))continue
     wall(b,side)
   }
   slab(b.base?'Upper floor':'Floor',garage?'floor':'inside',b.x,b.z,b.w,b.d,b.base||0)
   slab('Ceiling','light',b.x,b.z,b.w,b.d,(b.base||0)+b.h-.015)
   if(p.roofForm)profileRoof(b,main?(p.upper?'flat':p.roofForm):
     b.base?p.roofForm:garage?'cross':b.name==='Rear wing'?'shed':p.roofForm==='flat'?'flat':'cross')
   else if(!main)gable(b.x,b.z+b.d/2,h,b.w/2,b.pitch,garage?b.z-b.d/2:null)
   for(const i of [-1,1])box('Corner','trim',b.x+i*(b.w/2-.053),(b.base||0)+b.h/2,b.z+b.d/2,.11,b.h,.12)
 }
 const peak=h+p.pitch*d/2, radius=d/2+.36,ey=h-.36*p.pitch,hip=p.hip||0
 if(!p.roofForm)for(const i of [-1,1]){
   const X=x+i*w/2,Z=i*radius
   if(hip){
     face('Main roof','roof',[[X+i*.32,ey,-radius],[X+i*.32,ey,radius],[X+i*(.32-hip),peak,0]])
     box('Fascia','wood',X+i*.32,ey,0,.15,.16,radius*2)
   }else face('Main gable','wall',[[X,h,-d/2],[X,h,d/2],[X,peak,0]])
   face('Main roof','roof',[[x-w/2-.32+hip,peak,0],[x+w/2+.32-hip,peak,0],[x+w/2+.32,ey,Z],[x-w/2-.32,ey,Z]])
   box('Fascia','wood',x,ey,Z,w+.73,.16,.15)
   for(const j of [-1,1])beam('Rake','edge',[X+i*(.32-hip),peak,0],[X+i*.32,ey,j*radius],.15)
 }
 if(!p.roofForm)box('Ridge','edge',x,peak,0,w+.72-2*hip,.12,.14)
 function dormer(dx,rear=false){
   const z=d*.34,y=h+(d/2-z)*p.pitch,cx=x+dx
   gable(rear?-cx:cx,z,y+1.18,1.18,.61,null,.17,true,rear)
   box('Dormer','wall',cx,y+.59,rear?-z:z,2.36,1.18,.08)
   const frame=new T.Group();root.add(frame);frame.position.set(cx,y,(rear?-1:1)*(z+.06))
   if(rear)frame.rotation.y=PI
   opening({kind:'window',face:'dormer',w:1.56,h:.78,y:.19,u:0},frame)
 }
 for(const dx of p.dormers)dormer(dx)
 if(p.yard?.dormer)dormer(-Math.sign(p.entry)*w*.21,true)
 if(p.chimney){
   const cx=x+Math.sign(p.entry)*(w/2-.94)
   const roofY=p.roofForm?h+.46:peak+.18
   if(!p.upper){
     box('Stack','brick',cx,roofY,-1,.68,2.32,.78)
     box('Cap','wood',cx,roofY+1.17,-1,.82,.15,.91)
   }
 }
 if(p.porch){
   box('Porch roof','roof',fx,2.72,fz+.57,3.3,.16,1.28).rotation.x=.19
   for(const i of [-1,1])box('Column','trim',fx+i*1.37,1.29,fz+1,.15,2.58,.15)
   slab('Landing','path',fx,fz+.6,3.2,1.2,.009)
 }
 if(p.roundWindow&&p.roofForm!=='flat'){
   const rim=mesh('Round attic trim',new T.CylinderGeometry(.34,.34,.105,16),'trim')
   rim.rotation.x=PI/2;rim.position.set(fx,3.52,fz+.055)
   const pane=mesh('Round attic pane',new T.CylinderGeometry(.255,.255,.045,16),'glass')
   pane.rotation.x=PI/2;pane.position.set(fx,3.52,fz+.108)
   for(const angle of [0,PI/2])box('Attic sash','trim',fx,3.52,fz+.14,.052,.52,.055).rotation.z=angle
 }else if(p.roofForm!=='flat')box('Attic vent','shutter',fx,p.roofForm?3.35:3.53,fz+.04,.38,.38,.095).rotation.z=PI/4
 if(p.sideDoor&&p.sheds){
   const side=Math.sign(p.entry),wall=x+side*w/2
   const shed=p.sheds.find(v=>v.side===side&&v.z<0)
   if(shed){
     const pad=(cx,z,width,depth)=>{
       slab('Service path','path',cx,z,width,depth,.012).userData.projection='paths'
     }
     pad(wall+side*.68,0,1.36,1.05)
     const turn=-d/2-2
     pad(wall+side*.94,(turn+.42-.525)/2,.84,-turn-.42-.525)
     const end=shed.x-side*1.8
     pad((wall+side*.94+end)/2,turn,Math.abs(end-wall-side*.94)+.84,.84)
     pad(end,(turn+shed.z)/2-.42,.84,turn-shed.z)
   }
 }
 if(p.yard)backyard(p,{root,box,face,opening,mesh,leaf,slab})
 for(const i of [-1,1]){
   box('Lantern','gold',fx+i*.91,1.83,fz+.14,.18,.32,.28)
   box('Lantern hood','edge',fx+i*.91,2,fz+.14,.25,.09,.32)
 }
 if(g){
   const cx=p.parkX,z=-d/2
   face('Brick lining','brick',[[cx-g/2,.01,z+.09],[cx+g/2,.01,z+.09],[cx+g/2,.85,z+.09],[cx-g/2,.85,z+.09]])
   const inner=cx-s*(g/2-.035)
   face('Brick lining','brick',[[inner,.01,z],[inner,.01,p.parkZ],[inner,2.95,p.parkZ],[inner,2.95,z]])
   box('Connecting door','wood',cx-s*(g/2-.08),1.04,z+2,.11,2.08,1)
   box('Knob','gold',cx-s*(g/2-.17),1,z+2.32,.1,.1,.09)
   for(const [dx,tz] of g>5?[[s*1.3,z+.8],[-s*1.34,p.parkZ-3.2]]:[[0,z+.8]]){
     box('Workbench','wood',cx+dx,.86,tz,2,.12,.85)
     for(const i of [-1,1])for(const j of [-1,1])box('Leg','edge',cx+dx+i*.83,.4,tz+j*.31,.1,.8,.1)
   }
 }
 for(const o of p.holes.filter(o=>o.face==='front'&&o.kind==='window')){
   const b=p.blocks.find(b=>b.name===o.block)
   if(b.base)continue
   for(let i=-1;i<=1;i++){
     const X=b.x+o.u+i*o.w*.35,Z=b.z+b.d/2+.62,r=.42+random()*.21
     const m=mesh('Shrub',leaf,i?'leaf':'lime');m.scale.set(r,r*.82,r);m.position.set(X,r*.68,Z);m.rotation.y=random()*PI
     for(let j=0;j<3;j++){const f=mesh('Bloom',leaf,'flower');f.scale.setScalar(.073);f.position.set(X+(j-1)*.21,r*(1+random()*.24),Z+r*.65)}
   }
 }
 const gate=fence.gates.find(g=>g.kind==='walk')
 for(const j of [-1,1])for(let k=0;k<3;k++){
   const m=mesh('Shrub',leaf,k===0?'lime':'leaf')
   m.position.set(fx+j*(1.13+random()*.19),.23,fz+(p.porch?1.4:.38)+k*.42)
   m.scale.set(.29,.28+random()*.16,.32)
   if(gate&&gate.z-m.position.z+(p.setback||0)<gate.width+.35&&Math.abs(m.position.x-gate.x)<gate.width/2+.36)root.remove(m)
 }
 for(const part of p.details){
   const m=box(part.name,part.material,...part.center,...part.size)
   if(part.rotation)m.rotation.set(...part.rotation)
   m.userData.projection=part.layer||'house'
 }
 return complete(fence)
 function complete(fence){
  plot.updateMatrixWorld()
  const projected=world?null:projection(plot)
  const moving=[...doors,...fence.leaves]
  const result=optimize(plot,moving)
  return {...result,projected,anchors,mats,doors,moving,fence}
 }
}
