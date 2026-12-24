import {apartmentBuilding} from './apartments.js'
import {tenementBuilding} from './tenements.js'
import {jewelryShop} from './jewelry-shop.js'
import {finishShop} from './shop-finishes.js'
import {suburbanFinishes,suburbanDetails} from './suburban-finishes.js'
import {houseWeathering,partEdges} from './house-weathering.js'
import {medicalShop} from './medical-shop.js'
import {motels as roadsideMotels} from './roadside-motels.js'
import {station} from './station.js'
import {constructionSite} from './construction/site.js'
import * as T from 'three'
import {rng,bathroomOpenings} from './core.js'
import {garageTrack} from './garage.js'
import {optimize} from './optimize.js'
import {projection} from './map.js'
import {backyard,gardenShed} from './yard.js'
import {surface,boardTint,localCavities} from './surfaces.js'
import {finish,glazing,paintColor} from './finishes.js'
import {dressSurfaces} from './profiles.js'
import {enclose} from './fence.js'
import {doorPanel,windowBars} from './openings.js'
const V=T.Vector3, PI=Math.PI
const cube=new T.BoxGeometry()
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
export function build(p,seed,world,interior){
 // Apply the same privacy clearance to older snapshots without modifying saved plans.
 if(p.yard)p={...p,holes:bathroomOpenings(p)}
 const plot=new T.Group(),doors=[],mats={}
 let root=plot
 const tint=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t)
 const colors={...p.palette,wood:'#846c56',edge:'#5c5147',brick:'#b5a496',gold:'#dfbf8b',frost:'#a8aca9',zinc:'#858784',glass:'#696b69',light:'#292b2c',
 stucco:p.palette.wall,stone:tint(p.palette.wall,'#b0aa9c',.83),cedar:tint('#a77b55',p.palette.wall,.04),iron:'#3e4446',
 floor:'#736e68',inside:'#55473c',path:'#b4aa99',drive:'#b2b3af',plot:'#b4ac98',line:'#eeeade',joint:'#746f66',
 leaf:'#498557',lime:'#649046',flower:'#ffe4a0',panel:'#c5beb0'}
 // Older catalogues retain their original swatches. Dull only vivid legacy paint.
 if(!p.station&&!p.apartments&&!p.site&&!p.motels){
   const wall=new T.Color(p.palette.wall),{h,s,l}=wall.getHSL({})
   colors.wall=wall.setHSL(h,Math.min(l>.54?.17:.36,s),Math.min(.48,l))
 }
 const metallic={iron:.63,zinc:.64,accent:.24,roof:.28,trim:.23,shutter:.3,panel:.33,safety:.24}
 if(interior)colors.plaster='#e5dcc9'
 if(p.medical)colors.plaster='#f2ece4'
 if(p.motels)colors.plaster='#e8e2d6'
 const weatherable=p.yard||p.apartments||p.shop||p.medical||p.motels
 const houseFinish=p.yard?suburbanFinishes(seed):null
 for(const [key,color] of Object.entries(colors)){
   const enamel=p.station&&['accent','trim','roof','shutter','lime'].includes(key)||p.site&&['accent','roof','shutter'].includes(key)
   const kind=p.motels?key==='wall'?'cement':key==='plaster'||key==='trim'?'plaster':key==='accent'||key==='shutter'?'metal':null:key==='plaster'||(p.shop||p.medical)&&key==='trim'?'plaster':(p.shop||p.medical)&&key==='accent'?'metal':enamel?'metal':key==='plot'?'aggregate':key==='drive'?'cement':
     p.apartments&&key==='trim'?'plaster':p.apartments&&key==='shutter'?'metal':null
   const options={color:paintColor(key,color,p.station||p.site),side:T.DoubleSide}
   const metalness=enamel||['zinc','iron','panel','safety'].includes(key)?metallic[key]||.2:0
   const tile=houseFinish?.(key)
   mats[key]=key==='light'?new T.MeshBasicMaterial({...options,map:tile?.map??null}):new T.MeshStandardMaterial({
     ...options,roughness:key==='frost'?.52:.89,metalness,
     ...(tile??(key==='glass'?glazing():kind?finish(kind):surface(key,seed)))
   })
   mats[key].name=key
   mats[key].vertexColors=['roof','wall','cedar','wood','edge','trim','shutter','accent'].includes(key)
   if(mats[key].roughnessMap)mats[key].onBeforeCompile=localCavities
 }
 if(!p.station&&!p.site){
   mats.membrane=new T.MeshStandardMaterial({name:'membrane',side:T.DoubleSide,...(houseFinish?.('membrane')??finish('membrane'))})
   mats.membrane.onBeforeCompile=localCavities
   mats.membrane.color=mats.roof.color
 }
 // Separate clear panes from the opaque glazing lit by night mode.
 mats.clearGlass=new T.MeshStandardMaterial({name:'clearGlass',color:'#a9dce8',
   side:T.DoubleSide,transparent:true,depthWrite:false,opacity:.24,roughness:.075})
 if(houseFinish){
   mats.clearGlass.map=houseFinish('clearGlass').map
   mats.gold.metalness=.28
 }
 function mesh(name,geo,key,parent=root){
   const obj=new T.Mesh(geo,mats[key]);obj.name=name;obj.castShadow=true;obj.receiveShadow=true
   parent.add(obj);return obj
 }
 function box(name,k,x,y,z,w,h,d,parent){
   const m=mesh(name,cube,k,parent);m.position.set(x,y,z);m.scale.set(w,h,d)
   if(!p.station&&m.material.vertexColors&&(!p.site||['wood','trim','edge','cedar'].includes(k)))m.userData.tint=boardTint(x,y,z+(seed&255))
   return m
 }
 // Finish carpentry and sheet metal sit inside the structural envelopes.
 function detail(m){
   m.userData.landscape=true
   return m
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
   return m
 }
 const {w,d,x,parkingSide:s,garage:g,plot:[pw,pd]}=p, edge=pd/2, h=3.1
 const anchors={}
 function slab(name,k,x,z,w,d,y,voidRect){
   if(voidRect){
     const [a,b,c,f]=voidRect
     const piece=(l,t,r,v)=>{
       if(r>l&&v>t)slab(name,k,(l+r)/2,(t+v)/2,r-l,v-t,y)
     }
     piece(x-w/2,z-d/2,a,z+d/2);piece(c,z-d/2,x+w/2,z+d/2)
     piece(a,z-d/2,c,b);piece(a,f,c,z+d/2)
     return
   }
   const m=face(name,k,[[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]])
   m.castShadow=false;return m
 }
 if(p.shop){
   const boundary=jewelryShop(p,{root,box,slab,face,mats,doors,anchors,world})
   return complete(boundary)
 }
 if(p.medical){
   const boundary=medicalShop(p,{root,box,slab,face,mats,doors,anchors,world})
   return complete(boundary)
 }
 if(p.motels){
   const boundary=roadsideMotels(p,{root,box,slab,face,mats,doors,anchors,world,seed})
   return complete(boundary)
 }
 if(p.site){
   const {boundary,projected}=constructionSite(p,seed,{root,box,mesh,face,mats,doors,anchors,world})
   return complete(boundary,projected)
 }
 if(p.station){
   const boundary=station(p,anchors,{root,box,slab,wall,mesh,mats,face,world})
   return complete(boundary)
 }
 if(p.apartments){
   const boundary=apartmentBuilding(p,anchors,{root,box,slab,face,wall,profileRoof,drain,world})
   return complete(boundary)
 }
 if(p.tenements){
   const boundary=tenementBuilding(p,seed,{root,box,slab,face,wall,mesh,beam,doors,anchors,world,mats})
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
   function moulding(...args){return detail(part(...args))}
   // The sloping inner bevel runs from the casing down to the glazing.
   if(win){
     const rim=(x,y,z)=>[u+x,y+o.y,z]
     for(const i of [-1,1]){
       const outer=i*w/2,inner=outer-i*.055
       detail(face('Sash bevel','trim',[rim(outer,0,.081),rim(inner,.055,.021),
         rim(inner,h-.055,.021),rim(outer,h,.081)],frame))
       const a=i===1?h:0,b=a-i*.055
       detail(face('Sash bevel','trim',[rim(-w/2,a,.081),rim(w/2,a,.081),
         rim(w/2-.055,b,.021),rim(.055-w/2,b,.021)],frame))
     }
   }else{
     moulding('Threshold','zinc',0,.014,-.036,w,.028,.24)
     for(const i of [-1,1])moulding('Door lining','wood',i*(w/2+.026),h/2,-.103,.052,h,.19)
   }
   for(const i of [-1,1]){
     part('Casing','trim',i*(w/2+.052),h/2,.05,.105,h+.14,.14)
     if(win&&(o.shutters??(p.shutters&&o.face==='front'))){
       const x=i*(w/2+.245)
       part('Shutter','shutter',x,h/2,.03,.27,h+.06,.1)
       for(const k of [-1,1])moulding('Shutter stile','shutter',x+k*.117,h/2,.095,.036,h+.06,.047)
       const count=Math.ceil(h/.091)
       for(let j=0;j<count;j++){
         const a=y+h*j/count,b=a+h/count
         const blade=[[u+x-.103,a,.12],[u+x+.103,a,.12],[u+x+.103,b,.081],[u+x-.103,b,.081]]
         detail(face('Shutter louver','shutter',blade,frame))
       }
       for(const t of [.09,.91])moulding('Shutter hinge','iron',x-i*.081,h*t,.125,.124,.032,.018)
     }
   }
   part('Lintel','trim',0,h+.07,.055,w+.29,.14,.16)
   moulding('Drip cap',p.station?'zinc':'trim',0,h+.155,.079,w+.34,.042,.206).rotation.x=.11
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
     if(interior){
       const pane=face('Glazing',bath?'frost':glazing,[[u-w/2,y,0],[u+w/2,y,0],[u+w/2,y+h,0],[u-w/2,y+h,0]],frame)
       pane.geometry.attributes.uv.set([0,0,1,0,1,1,0,1])
     }else part('Glazing',bath?'frost':glazing,0,h/2,0,w,h,.035)
     part('Sill','trim',0,-.055,.095,w+.35,.12,.25)
     moulding('Sill apron','trim',0,-.142,.058,w+.18,.063,.1)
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
   if(o.automatic)pivot.userData.automatic=true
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
       }else for(let j=0;j<n;j++){
         const glazed=style==='glass'||i===count-1
         box('Inset',glazed?'glass':'trim',(j+.5)*w/n,length/2,.054,w/n-.09,.29,.034,section)
         if(!glazed)detail(box('Field panel','panel',(j+.5)*w/n,length/2,.075,w/n-.19,.192,.029,section))
       }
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
     if(style!=='glass'){
       detail(panel('Handle plate','gold',w-.14,1.035,.054,.073,.22,.018))
       detail(panel('Lever','gold',w-.209,1.052,.167,.174,.034,.036))
     }
   }
 }
 function wall(b,side){
   const frame=new T.Group();frame.name=b.name+' '+side
   const sideWall=['left','right'].includes(side),l=sideWall?b.d:b.w
   frame.position.set(b.x+(side==='right'?1:side==='left'?-1:0)*b.w/2,b.base||0,b.z+(side==='front'?1:side==='back'?-1:0)*b.d/2)
   frame.rotation.y={front:0,back:PI,left:-PI/2,right:PI/2}[side];root.add(frame)
   const shared=world?.wall(b,side)
   // A tenement side that touches any neighbour is completely blank, even
   // where a shorter or offset neighbour leaves part of the wall exposed.
   const joined=!!p.tenements&&!!world&&p.blocks.some(v=>world.wall(v,side))
   const cuts=joined?[]:p.holes.filter(o=>o.block===b.name&&o.face===side&&!shared?.blocked(o))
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
     const finish=p.station?'stucco':p.tenements?'brick':p.apartments?(p.apartments.style===1?'brick':p.apartments.premium?'stucco':'stone'):'wall'
     // Start siding inside the foundation cap instead of behind its solid base.
     const start=interior&&y===0?.21:y
     const m=face('Clapboard',finish,[[a,start,0],[c,start,0],[c,t,0],[a,t,0]],frame)
     if(weatherable)m.userData.wallSpan={half:l/2,height:b.h,left:a,right:c,sill:y===0&&t<b.h?t:0}
     if(interior)detail(face('Wall lining','plaster',[[c,y,-.003],[a,y,-.003],[a,t,-.003],[c,t,-.003]],frame))
     const uv=m.geometry.attributes.uv
     for(let j=0;j<4;j++)uv.setXY(j,uv.getX(j)+a,uv.getY(j)+y)
     if(!p.apartments&&!p.tenements&&y===0)box('Foundation',p.station?'shutter':b.base?'trim':'stone',(a+c)/2,.11,0,c-a,.22,.075,frame)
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
     const tube=mesh('Downpipe',new T.CylinderGeometry(.063,.063,Math.hypot(y2-y1,z2-z1)+.045,interior?8:10,1,!!interior),'zinc',frame)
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
   const inset=u=>hip&&u===0?Math.min(r*.68,l*.6):0
   const underside=([x,y,z])=>[x,y-.095,z]
   function roofPanel(name,pts){
     if(interior&&b.name==='Main'&&p.upper&&form==='flat'){
       // The upper floor replaces the flat roof beneath the entire storey,
       // including the soffit which would otherwise seal the stairwell.
       const u=p.blocks.find(v=>v.base)
       const cut=[u.x-u.w/2,u.z-u.d/2,u.x+u.w/2,u.z+u.d/2]
       slab(name,'membrane',b.x,b.z,b.w+2*e,b.d+2*e,y,cut)
       slab('Soffit','wood',b.x,b.z,b.w+2*e,b.d+2*e,y-.095,cut)
     }else{
       face(name,form==='flat'?'membrane':'roof',pts)
       detail(face('Soffit','wood',pts.map(underside)))
     }
     for(let i=0;i<pts.length;i++){
       const a=pts[i],b=pts[(i+1)%pts.length]
       detail(face('Roof decking','edge',[a,b,underside(b),underside(a)]))
     }
   }
   // The end grain runs vertically under the gables, across the courses below.
   function endWall(name,pts){
     const m=face(name,'wall',pts),uv=m.geometry.attributes.uv
     for(let i=0;i<pts.length;i++){
       const [x,Y,z]=pts[i]
       uv.setXY(i,Y-y,cross?x:z)
     }
   }
   if(profile.length===3){
     const [u,v]=profile[1],reach=l+e-inset(u)
     detail(beam('Ridge roll','edge',point(u,v+.025,-reach),point(u,v+.025,reach),.116))
   }
   for(let i=1;i<profile.length;i++){
     const [a,ah]=profile[i-1], [c,ch]=profile[i]
     const left=a===-r?a-e:a,right=c===r?c+e:c
     const p1=point(left,ah,-l-e+inset(a)),p2=point(left,ah,l+e-inset(a))
     const p3=point(right,ch,l+e-inset(c)),p4=point(right,ch,-l-e+inset(c))
     roofPanel('Roof profile',[p1,p2,p3,p4])
     if(!hip){
       beam('Rake','trim',p1,p4,.11);beam('Rake','trim',p2,p3,.11)
       for(const [a,b] of [[p1,p4],[p2,p3]])detail(beam('Barge return','trim',underside(a),underside(b),.088))
     }else{
       detail(beam('Hip roll','edge',p1,p4,.104))
       detail(beam('Hip roll','edge',p2,p3,.104))
     }
     beam('Fascia','trim',i===1?p1:p4,i===1?p2:p3,.13)
     if(profile.length===2)detail(beam('Fascia','trim',p4,p3,.13))
     if(!hip&&(ah||ch))for(const end of [-l,l]){
       const pts=[point(a,0,end),point(c,0,end)]
       if(ch)pts.push(point(c,ch,end))
       if(ah)pts.push(point(a,ah,end))
       endWall('Roof end',pts)
       detail(beam('Gable skirt','trim',point(a,0,end),point(c,0,end),.074))
     }
   }
   if(hip)for(const end of [-1,1]){
     const a=point(-r-e,0,end*(l+e)),b=point(r+e,0,end*(l+e))
     roofPanel('Hip end',[a,b,point(0,height,end*(l+e-inset(0)))])
     detail(beam('Fascia','trim',a,b,.13))
   }
   for(const [u,v] of [profile[0],profile.at(-1)])if(v)
     endWall('Eave wall',[point(u,0,-l),point(u,0,l),point(u,v,l),point(u,v,-l)])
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
 // The interactive Gable viewer supplies this builder for both orbit and walk.
 const stair=interior?.(p.floorPlans,{root,box,doors,slab,face})
 for(const b of p.blocks){
   const garage=b.name==='Garage',main=b.name==='Main'
   for(const side of ['front','back','left','right']){
     if(['Entry','Bay'].includes(b.name)&&side==='back')continue
     if(b.name==='Rear wing'&&side==='front')continue
     if(main&&g&&side===(s===1?'right':'left'))continue
     if(interior&&garage&&side===(s===1?'left':'right')){
       const depth=p.parkZ-d/2
       wall({...b,z:d/2+depth/2,d:depth},side)
       continue
     }
     wall(b,side)
   }
   slab(b.base?'Upper floor':'Floor',garage?'floor':'inside',b.x,b.z,b.w,b.d,b.base||0,b.base&&stair)
   const ceiling=(b.base||0)+b.h-(interior?.11:.015)
   slab('Ceiling',interior?'plaster':'light',b.x,b.z,b.w,b.d,ceiling,main&&stair)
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
   // Keep a full crown above even a deep gable. The stack retains its
   // plan position and section regardless of the pitch of the roof.
   const rise=Math.min(2.65,d/2*p.pitch)
   const height={flat:0,shed:.67,hip:1.05,cross:1.05,saltbox:rise*.69,gable:rise}
   const roofY=p.roofForm?h+Math.max(.46,(height[p.roofForm]||0)-.22):peak+.18
   if(!p.upper){
     const top=roofY+1.17
     const bottom=h-(interior?.014:.42)
     box('Stack','brick',cx,(top+bottom)/2,-1,.68,top-bottom,.78)
     detail(box('Corbel','brick',cx,top-.2,-1,.755,.13,.86))
     box('Cap','stone',cx,top,-1,.82,.15,.91)
     for(const i of [-1,1]){
       const x=cx+i*.167
       detail(box('Flue','brick',x,top+.197,-1,.244,.26,.284))
       detail(box('Flue lip','stone',x,top+.32,-1,.28,.075,.32))
       detail(box('Flue throat','iron',x,top+.359,-1,.19,.007,.23))
     }
   }
 }
 if(p.porch){
   box('Porch roof','roof',fx,2.72,fz+.57,3.3,.16,1.28).rotation.x=.19
   detail(box('Porch header','wood',fx,2.48,fz+1,3.18,.17,.16))
   for(const i of [-1,1]){
     const x=fx+i*1.37
     box('Column','trim',x,1.29,fz+1,.15,2.58,.15)
     detail(box('Post shoe','stone',x,.245,fz+1,.27,.48,.27))
     for(const y of [.51,2.36])detail(box('Post collar','trim',x,y,fz+1,.246,.084,.246))
     detail(beam('Porch brace','wood',[x,1.99,fz+1],[x-i*.42,2.43,fz+1],.092))
   }
   slab('Landing','path',fx,fz+.6,3.2,1.2,.009)
 }
 if(p.roundWindow&&p.roofForm!=='flat'){
   const rim=mesh('Round attic trim',new T.CylinderGeometry(.34,.34,.105,16),'trim')
   rim.rotation.x=PI/2;rim.position.set(fx,3.52,fz+.055)
   const pane=mesh('Round attic pane',new T.CylinderGeometry(.255,.255,.045,16),'glass')
   pane.rotation.x=PI/2;pane.position.set(fx,3.52,fz+.108)
   for(const angle of [0,PI/2])box('Attic sash','trim',fx,3.52,fz+.14,.052,.52,.055).rotation.z=angle
 }else if(p.roofForm!=='flat'){
   const y=p.roofForm?3.35:3.53
   box('Attic vent','trim',fx,y,fz+.04,.38,.38,.095).rotation.z=PI/4
   detail(box('Vent opening','iron',fx,y,fz+.09,.304,.304,.025)).rotation.z=PI/4
   for(let i=-2;i<=2;i++)
     detail(box('Vent blade','shutter',fx,y+i*.066,fz+.115,.39-Math.abs(i)*.12,.032,.067)).rotation.x=.38
 }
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
 if(p.yard)backyard(p,{root,box,face,opening,slab})
 for(const i of [-1,1]){
   box('Lantern','gold',fx+i*.91,1.83,fz+.14,.18,.32,.28)
   box('Lantern hood','edge',fx+i*.91,2,fz+.14,.25,.09,.32)
   detail(box('Lantern foot','iron',fx+i*.91,1.66,fz+.14,.219,.059,.29))
   for(const dx of [-.086,.086])detail(box('Lantern frame','iron',fx+i*.91+dx,1.83,fz+.277,.023,.32,.026))
 }
 if(g){
   const cx=p.parkX,z=-d/2
   face('Brick lining','brick',[[cx-g/2,.01,z+.09],[cx+g/2,.01,z+.09],[cx+g/2,.85,z+.09],[cx-g/2,.85,z+.09]])
   if(!interior){
     const inner=cx-s*(g/2-.035)
     face('Brick lining','brick',[[inner,.01,z],[inner,.01,p.parkZ],[inner,2.95,p.parkZ],[inner,2.95,z]])
     box('Connecting door','wood',cx-s*(g/2-.08),1.04,z+2,.11,2.08,1)
     box('Knob','gold',cx-s*(g/2-.17),1,z+2.32,.1,.1,.09)
   }
   for(const [dx,tz] of g>5?[[s*1.3,z+.8],[-s*1.34,p.parkZ-3.2]]:[[0,z+.8]]){
     box('Workbench','wood',cx+dx,.86,tz,2,.12,.85)
     for(const i of [-1,1])for(const j of [-1,1])box('Leg','edge',cx+dx+i*.83,.4,tz+j*.31,.1,.8,.1)
   }
 }
 for(const part of p.details){
   const m=box(part.name,part.material,...part.center,...part.size)
   if(part.rotation)m.rotation.set(...part.rotation)
   m.userData.projection=part.layer||'house'
 }
 return complete(fence)
 function complete(fence,siteLayers){
  plot.updateMatrixWorld()
  const projected=world?null:siteLayers??projection(plot)
  if(p.shop)finishShop(p,seed,{root:plot,mats,box})
  dressSurfaces(plot,seed)
  if(houseFinish)suburbanDetails(plot,mats)
  const moving=[...doors,...fence.leaves]
  const result=optimize(plot,moving,weatherable?partEdges:undefined)
  if(weatherable)result.weathering=houseWeathering(mats,p,seed)
  return {...result,projected,anchors,mats,doors,moving,fence}
 }
}
