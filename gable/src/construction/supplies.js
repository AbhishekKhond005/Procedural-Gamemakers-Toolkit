import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {parts} from './parts.js'

export function stock(ctx,x,z,kind,r,turn=false){
 const root=parts(ctx).group(kind+' stock',x,0,z,(turn?Math.PI/2:0)+(r()-.5)*.075)
 const {box,rod,mesh}=parts(ctx,root)
 for(const s of [-1,1])box('Dunnage','wood',s*1.44,.076,0,.21,.152,1.29)
 if(kind==='Timber'){
   const rows=5+Math.floor(r()*4)
   for(let j=0;j<rows;j++)for(let i=-2;i<=2;i++){
     const length=4.44+r()*.21
     box('Sawn timber','trim',r()*.09,.209+j*.11,i*.225,length,.108,.217)
   }
   for(const X of [-1.44,1.44]){
     box('Packing band','iron',X,.157+rows*.11,0,.046,.009,1.14)
     for(const s of [-1,1])box('Packing band','iron',X,.154+rows*.055,s*.565,.046,rows*.11+.006,.013)
   }
 }else if(kind==='Pipe'){
   const rim=new T.RingGeometry(.121,.148,20)
   for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){
     const y=.3+j*.256,z=(i-(3-j)/2)*.296,end=2.31+r()*.17
     rod('Steel pipe','zinc',[-end,y,z],[end,y,z],.148,20,true)
     rod('Pipe bore','iron',[-end,y,z],[end,y,z],.121,20,true)
     for(const s of [-1,1]){
       const ring=mesh('Cut pipe rim','zinc',rim)
       ring.position.set(s*end,y,z);ring.rotation.y=s*Math.PI/2
       rod('Pipe band','safety',[s*(end-.17),y,z],[s*(end-.115),y,z],.15,20,true)
     }
   }
   for(const s of [-1,1])for(const X of [-1.44,1.44])
     box('Chock','trim',X,.245,s*.59,.198,.18,.112)
 }else{
   for(let j=0;j<5;j++)for(let i=0;i<13-j;i++){
     const y=.187+j*.055,z=(i-(12-j)/2)*.064
     rod('Deformed iron bar',(i+j)%4?'oxide':'iron',[-2.55-r()*.23,y,z],[2.55+r()*.23,y,z],.031,7)
   }
   for(const X of [-1.86,0,1.86]){
     box('Bundle strap','zinc',X,.439,0,.048,.019,.61)
     for(const s of [-1,1])
       box('Bundle strap','zinc',X,.29,s*.37,.048,.332,.02).rotation.x=-s*.43
   }
 }
}

export function crate(ctx,x,y,z,size,angle=0){
 const group=parts(ctx).group('Packing case',x,y,z,angle)
 const {box,beam}=parts(ctx,group)
 const w=size/2
 for(let i=0;i<5;i++){
   const k=(i-2)*.184*size
   box('Box lid','trim',k,size-.043,0,.18*size,.075,size*.91)
   for(const s of [-1,1]){
     box('Crate slat','trim',k,w,s*(w-.066),.178*size,size-.066,.046)
     box('Crate end','wood',s*(w-.063),w,k,.046,size-.066,.18*size)
   }
 }
 for(const s of [-1,1]){
   for(const e of [-1,1]){
     box('Case post','wood',s*(w-.052),w,e*(w-.05),.096,size,.096)
     box('Case batten','wood',0,w+e*(w-.052),s*(w-.022),size,.104,.045)
     for(const a of [-1,1])box('Nail','iron',a*(w-.052),w+e*(w-.046),s*w,.02,.02,.009)
   }
   beam('Packing brace','wood',[-w+.07,.076,s*(w-.021)],[w-.07,size-.076,s*(w-.021)],.087,.047)
 }
}

function shovel(ctx,x,y,z,angle){
 const root=parts(ctx).group('Shovel',x,y,z,angle)
 root.rotation.x=-.28
 const {face,rod}=parts(ctx,root)
 const outline=[[-.13,.316],[-.14,.126],[-.096,.046],[0,0],[.096,.046],[.14,.126],[.13,.316]]
 for(let i=1;i<outline.length;i++)face('Spade blade','zinc',[[0,.29,.054],[...outline[i-1],0],[...outline[i],0]])
 rod('Shovel socket','steel',[0,.146,.04],[0,.422,0],.036)
 rod('Ash handle','trim',[0,.38,0],[0,1.19,0],.022)
 for(const s of [-1,1])rod('D grip','safety',[0,1.165,0],[s*.083,1.326,0],.017)
 rod('D grip','seal',[-.093,1.326,0],[.093,1.326,0],.023)
}

function pickaxe(ctx,x,y,z){
 const root=parts(ctx).group('Pickaxe',x,y,z)
 root.rotation.x=-.31
 const {box,rod,mesh}=parts(ctx,root)
 rod('Hickory handle','trim',[0,0,0],[0,1.04,0],.026)
 rod('Pick grip','seal',[0,.033,0],[0,.306,0],.029)
 box('Pick eye','steel',0,.967,0,.133,.098,.094)
 for(const s of [-1,1]){
   const point=mesh('Forged pick','iron',new T.ConeGeometry(.061,.34,7))
   point.position.set(s*.181,.932,0)
   point.rotation.z=-s*1.773
 }
}

export function toolBench(ctx,x,z){
 const root=parts(ctx).group('Saw bench',x,0,z)
 const {box,rod,face}=parts(ctx,root)
 for(const s of [-1,1]){
   for(const e of [-1,1])box('Trestle','wood',s*.94,.398,e*.31,.116,.836,.104).rotation.x=-e*.279
   box('Trestle brace','trim',s*.94,.34,0,.082,.092,.72)
   box('Work top','trim',0,.842,s*.238,2.58,.099,.465)
 }
 // Handsaw with a tapered blade, cut teeth and open handle.
 face('Saw blade','zinc',[[-.87,.901,-.18],[-.19,.901,-.18],[-.19,.901,.003],[-.87,.901,-.105]])
 for(let i=0;i<22;i++){
   const X=-.87+i*.03,Z=-.105+i*.00475
   face('Saw tooth','steel',[[X,.903,Z],[X+.029,.903,Z+.005],[X+.009,.903,Z+.022]])
 }
 for(const Z of [-.174,.014])box('Saw handle','safety',-.099,.916,Z,.247,.047,.047)
 for(const X of [-.194,.008])box('Saw grip','safety',X,.916,-.08,.045,.048,.206)
 rod('Hammer handle','trim',[.45,.916,-.273],[.72,.916,.22],.022)
 box('Hammer head','steel',.71,.929,.205,.229,.068,.069).rotation.y=.51
 shovel(ctx,x-.7,0,z+.782,-.18)
 pickaxe(ctx,x+.47,0,z+.777)
}

export function pitSupplies(ctx,pit){
 const {x,z,drop}=pit
 crate(ctx,x-.94,-drop,z+.42,.81,.156)
 shovel(ctx,x-.93,-drop,z+1.108,.095)
 const {box}=parts(ctx)
 for(let i=0;i<4;i++)box('Form board','trim',x+1.11,-drop+.04+.079*i,z+.54,.226,.078,1.91).rotation.y=-.23+.053*i
}

export function cableDrum(ctx,x,y,z,scale=1){
 const g=parts(ctx).group('Cable drum',x,y,z)
 g.scale.setScalar(scale)
 const {rod}=parts(ctx,g)
 for(const Y of [.048,.893]){
   rod('Plywood flange','trim',[0,Y-.048,0],[0,Y+.048,0],.612,24)
   rod('Axle hole','seal',[0,Y+.047,0],[0,Y+.052,0],.095,12)
 }
 for(let j=0;j<15;j++){
   rod('Wound cable',j===3||j===11?'safety':'seal',[0,.096+j*.05,0],[0,.144+j*.05,0],.494,24)
 }
 for(let j=0;j<6;j++){
   const X=.287*Math.cos(j*Math.PI/3),Z=.287*Math.sin(j*Math.PI/3)
   rod('Drum bolt','steel',[X,.941,Z],[X,.964,Z],.032,6)
 }
}

export function cement(ctx,x,z,r){
 const g=parts(ctx).group('Cement pallet',x,0,z,r()*.22)
 const {box,mesh}=parts(ctx,g)
 for(const i of [-1,0,1])box('Pallet bearer','wood',i*.595,.074,0,.136,.148,1.36)
 for(let i=-3;i<=3;i++)box('Pallet slat','trim',0,.172,.194*i,1.376,.048,.164)
 const sack=new RoundedBoxGeometry(.666,.162,.324,1,.067)
 const layers=4+Math.floor(r()*4)
 for(let j=0;j<layers;j++)for(let i=0;i<8;i++){
   if(j===layers-1&&i>4)break
   const a=(i%2-.5)*.67,b=(Math.floor(i/2)-1.5)*.335
   const X=j%2?b:a,Z=j%2?a:b,Y=.274+.154*j
   const m=mesh('Cement sack','white',sack)
   m.position.set(X,Y,Z);m.rotation.y=j%2?Math.PI/2:0
   m.userData.tint=[.87,.745,.543]
   for(const s of [-1,1]){
     const band=box('Bag print','oxide',X,Y,Z,.052,.118,.326)
     band.rotation.y=m.rotation.y
     band.translateX(s*.168)
   }
 }
}

export function toilet(ctx,x,z){
 const root=parts(ctx).group('Portable toilet',x,0,z)
 const {box,rod}=parts(ctx,root)
 box('Toilet skid','seal',0,.071,0,1.084,.142,1.146)
 box('Cabin back','poly',0,1.073,-.513,1.033,1.9,.076)
 for(const s of [-1,1]){
   box('Cabin side','poly',s*.486,1.064,0,.075,1.89,1.072)
   for(const e of [-1,1])box('Corner rib','poly',s*.486,1.085,e*.492,.118,1.946,.123)
   for(let i=-2;i<=2;i++)
     box('Moulded rib','poly',s*.516,.962,i*.153,.065,1.38,.073)
   for(let j=0;j<4;j++)box('Cabin vent','seal',s*.527,1.762+j*.055,0,.011,.028,.646)
 }
 box('Cabin canopy','white',0,2.058,0,1.173,.157,1.219)
 box('Roof crown','white',0,2.148,0,1.014,.073,1.057)
 rod('Vent pipe','seal',[.32,.58,-.341],[.32,2.301,-.341],.052)
 box('Holding tank','steel',0,.334,-.282,.851,.386,.404)
 const seat=rod('Seat','white',[0,.527,-.182],[0,.581,-.182],.205,18)
 seat.scale.z=1.25
 const pivot=parts(ctx).group('Cabin door',x-.424,.145,z+.538)
 pivot.userData={w:.849,h:1.816,t:0,open:false,swing:-1.74}
 ctx.doors.push(pivot)
 const leaf=parts(ctx,pivot)
 leaf.box('Moulded door','poly',.424,.909,0,.84,1.807,.076)
 leaf.box('Door recess','poly',.42,.899,.047,.69,1.656,.04)
 leaf.box('Latch','seal',.744,.944,.09,.078,.204,.062)
 leaf.box('Vacant tab','white',.745,1.002,.125,.055,.037,.015)
 for(let j=0;j<3;j++)leaf.box('Air slit','steel',.42,1.574+j*.051,.069,.41,.026,.009)
 ctx.mark(pivot,'wc',.42,1.243,.071,.408,.24)
}
