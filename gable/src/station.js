import {CatmullRomCurve3,CylinderGeometry,ExtrudeGeometry,Group,Shape,TubeGeometry,Vector3} from 'three'
import {enclose} from './fence.js'
import {signage} from './station-signs.js'
import {forecourt} from './forecourt.js'

export function station(p,anchors,kit){
 const {box,slab,mesh,root,mats}=kit
 const {brand,pumps,sign,side,canopy,entrances,bays,gated,across}=p.station
 const [half,edge]=p.plot.map(n=>n/2)
 const {flow}=p.station
 const entry=entrances[0],exit=flow?.exits[0]||entrances[1],walk=entrances.at(-1)
 const front=p.z+p.d/2
 const counter=p.blocks[0].name==='Counter'
 const label=signage(p,kit)
 mats.glass.userData.commercial=true
 const rush=brand==='Rush',orbit=brand==='Orbit',grove=brand==='Grove'
 for(const key of ['stripe','accent','trim']){
   const m=mats[key]
   m.emissive=m.color
   m.emissiveIntensity=key==='stripe'?.33:key==='accent'?.08:.025
 }
 // Only project the actual envelopes, omitting equipment inside them and road paint.
 function detail(...args){
   const m=box(...args)
   m.userData.landscape=true
   return m
 }
 Object.assign(anchors,{frontDoor:[p.x+p.entry,front],pathEdge:[walk.x,edge],
   parkingEntrance:flow?[flow.places[1].x,p.parkZ]:across?[canopy.x,p.parkZ]:[entry.x,canopy.z],
   drivewayEdge:[entry.x,edge],exitEdge:[exit.x,exit.z??edge]})
 if(flow){
   const names=['','second','third','fourth']
   const entries=flow.entries||entrances.slice(0,flow.exits.length)
   for(let i=1;i<entries.length;i++)anchors[names[i]+'DrivewayEdge']=[entries[i].x,edge]
   for(let i=1;i<flow.exits.length;i++)anchors[names[i]+'ExitEdge']=[flow.exits[i].x,-edge]
 }
 const boundary=enclose(p,0,anchors,root,box,kit.world)
 if(boundary.gates.length)for(const {x,width} of [flow?.entries?.at(-1)||entry,exit]){
   const u=x+(flow?.entries?side*(x===exit.x?-1:1):-Math.sign(x))*(width/2+.9)
   const plaque=detail('Gate sign','roof',u,1,edge-.12,.9,.64,.09)
   plaque.userData.boundary=true
   label(x===exit.x?'out':'in',u,1,edge-.065,.8,.56)
 }
 function paint(name,k,x,z,w,d,y=.012){
   const m=slab(name,k,0,0,w,d,y)
   m.position.set(x,0,z)
   m.userData.landscape=true
   return m
 }
 if(flow)forecourt(p,{...kit,paint,detail,label})
 else legacyPaving()
 function legacyPaving(){
 // Preserve the original paving of bookmarked designs.
 slab('Lawn','zinc',0,0,2*half,2*edge,-.016)
 const end=gated?edge-.48:edge
 const start=counter?-edge+.5:front
 slab('Drive','drive',side*.5,(start+end)/2,2*half-2,end-start,0)
 if(gated)for(const g of [entry,exit])slab('Drive','drive',g.x,edge-.24,g.width-.12,.48,0)
 slab('Walk','path',walk.x,(front+edge)/2,1.45,edge-front,.02)
 const outer=counter?Math.min(side*p.x-p.w/2-.37,-half+1.68):-half+1.65
 const inner=side*p.x+p.w/2+(counter?.37:4.78)
 const landing=p.station.layout==='Roadside'?1.4:1.76
 slab('Landing','path',side*(outer+inner)/2,front+landing/2,inner-outer,landing,.023)
 for(let z=start+1.9;z<end;z+=4.2)paint('Concrete joint','joint',side*.5,z,2*half-2,.032,.004)
 for(let x=-half+4;x<half-1;x+=4.5)paint('Concrete joint','joint',x,(end+start)/2,.032,end-start,.005)
 for(const {x,width} of [entry,exit]){
   if(across){
     // Parallel pull-in from the street, with no return loop behind the counter.
     const z=p.parkZ
     paint('Lane arrow','line',x-.34,z,1.64,.22)
     const head=kit.face('Lane arrow','line',[[x+.48,.012,z-.58],[x+.48,.012,z+.58],[x+1.21,.012,z]])
     head.castShadow=false;head.userData.landscape=true
     continue
   }
   const dir=x<0?-1:1,z=edge-3
   paint('Lane arrow','line',x,z-dir*.53,.36,1.96)
   const head=kit.face('Lane arrow','line',[[x-.94,.012,z+dir*.45],[x+.94,.012,z+dir*.45],[x,.012,z+dir*1.65]])
   head.castShadow=false;head.userData.landscape=true
   for(const s of [-1,1]){
     paint('Lane stripe','line',x+s*(width/2-.28),z,.11,4.3)
   }
 }
 if(counter){
   // Keep the raised verge outside the vehicle lanes on older plans.
   const length=half-1.4
   const u=side*(half/2-.1)
   box('Floor','stucco',u,.19,-edge+1.08,length,.38,1.1)
   detail('Gravel','plot',u,.383,-edge+1.08,length-.16,.012,.94)
 }
 for(const x of bays){
   slab('Drive','drive',x,front-2.13,2.72,4.26,0)
   for(const s of [-1,1])paint('Bay stripe','line',x+s*1.31,front-1.66,.085,5.16)
   detail('Wheel stop','safety',x,.08,front-3.5,1.76,.16,.2)
 }
 }
 for(const b of p.blocks){
   const market=b.name==='Market',z=b.z+b.d/2
   slab('Floor','floor',b.x,b.z,b.w,b.d,.006)
   if(b.name==='Counter'){
     serviceCounter(b,side,p.station.layout,{...kit,detail,label})
     continue
   }
   for(const side of ['front','back','left','right'])kit.wall(b,side)
   box('Flat roof','roof',b.x,b.h+.14,b.z,b.w+.38,.3,b.d+.38)
   detail('Roof inset','zinc',b.x,b.h+.3,b.z,b.w-.25,.04,b.d-.26)
   const fascia=market?.85:.6
   box('Shop awning','accent',b.x,b.h,z+.48,b.w+.34,fascia,1.22)
   detail('Awning piping','stripe',b.x,b.h-fascia/2+.055,z+1.1,b.w+.34,.09,.05)
   label(market?'market':'wc',market?b.x+p.entry:b.x,b.h+.04,z+1.104,market?3.65:1.08,market?.67:.46)
   for(const s of [-1,1]){
     detail('Corner pier',grove?'cedar':'roof',b.x+s*(b.w/2-.11),1.52,z+.06,.26,3.04,.26)
     detail('Downpipe','zinc',b.x+s*(b.w/2-.18),b.h/2,z-b.d-.085,.12,b.h,.12)
   }
   if(market){
     const cx=b.x+side*b.w*.26
     detail('Roof plant','panel',cx,4,b.z,2,.8,1.34)
     for(let i=-3;i<=3;i++)detail('Intake grille','zinc',cx,4+i*.09,b.z+.68,1.78,.055,.04)
     for(const s of [-1,1]){
       const u=b.x+s*(b.w/2-.37)
       detail('Planter','shutter',u,.24,z+.89,.8,.48,.8)
       detail('Gravel','plot',u,.484,z+.89,.69,.014,.69)
     }
   }
 }
 // Tall, double-sided price totem, set outside the traffic lanes.
 const {x:sx,z:sz}=sign,signStart=root.children.length
 box('Floor','stucco',sx,.16,sz,3.7,.32,1.45)
 detail('Plinth','iron',sx,.32,sz,3.48,.06,1.24)
 detail('Gravel','plot',sx,.353,sz,3.34,.012,1.1)
 for(const s of [-1,1]){
   detail('Pylon standard',grove?'cedar':'shutter',sx+s*1.17,1.88,sz,.39,3.3,.44)
   detail('Pylon band','stripe',sx+s*1.17,1.24,sz,.41,.22,.46)
 }
 box('Price board','roof',sx,5.48,sz,3.28,4.48,.52)
 box('Brand board','accent',sx,8.16,sz,3.62,1.62,.68)
 detail('Pylon crown','stripe',sx,8.97,sz,3.64,.1,.69)
 detail('Pylon footer','stripe',sx,3.34,sz,3.3,.12,.55)
 for(const s of [-1,1]){
   detail('Pylon reveal','zinc',sx+s*1.596,5.46,sz,.084,4.17,.577)
   detail('Pylon shoe','zinc',sx+s*1.17,.455,sz,.586,.214,.61)
   label('logo',sx,8.17,sz+s*.35,3.32,.94,s===1?0:Math.PI)
   label('prices',sx,5.4,sz+s*.275,3.04,3.58,s===1?0:Math.PI)
 }

 if(flow&&counter){
   const totem=new Group()
   totem.add(...root.children.slice(signStart))
   totem.scale.setScalar(.81)
   totem.position.set(sx*.19,0,sz*.19)
   root.add(totem)
 }
 if(!across&&p.station.layout!=='Corner'&&(!flow||pumps.length>1)){
 // Tyre service on the outside of the loop, clear of the two through lanes.
 const ax=side*(half-1.4),az=canopy.z-1
 box('Floor','stucco',ax,.1,az,1.6,.2,2.46)
 detail('Air compressor','shutter',ax,1,az,.84,1.6,.77)
 detail('Air cabinet','accent',ax,1.91,az,.97,.72,.84)
 label('air',ax,1.92,az+.433,.81,.56)
 label('air',ax-side*.5,1.92,az,.78,.56,-side*Math.PI/2)
 const coil=new CatmullRomCurve3([[0,1.46],[-.51,1.26],[-.5,.49],[.48,.48],[.5,1.25],[.23,1.35]]
   .map(([offset,y])=>new Vector3(ax-side*.48,y,az+offset)))
 const hose=mesh('Air hose',new TubeGeometry(coil,22,.04,6,false),'safety')
 hose.userData.landscape=true
 for(const s of [-1,1])detail('Guard post','safety',ax-side*.56,.63,az+s*.97,.14,.86,.14)
 }
 // Keep the local canopy frame for saved layouts with a legacy rotation.
 const {w,d,x:cx=0,z:cz,yaw=0}=canopy,z=0
 const first=root.children.length
 const local=pumps.map(({x,z})=>({
   x:(x-cx)*Math.cos(yaw)-(z-cz)*Math.sin(yaw),
   z:(x-cx)*Math.sin(yaw)+(z-cz)*Math.cos(yaw)
 }))
 function tier(k,y,h,extra){
   const a=w/2+extra,b=d/2+extra
   if(!orbit)return box('Canopy',k,0,y,z,2*a,h,2*b)
   const outline=new Shape()
   outline.moveTo(-a+1,-b)
   for(const [x,v] of [[a-1,-b],[a,1-b],[a,b-1],[a-1,b],[1-a,b],[-a,b-1],[-a,1-b]])outline.lineTo(x,v)
   const m=mesh('Chamfered canopy',new ExtrudeGeometry(outline,{depth:h,bevelEnabled:false}),k)
   m.rotation.x=-Math.PI/2;m.position.set(0,y-h/2,z)
 }
 tier('trim',4.81,.22,-.09)
 tier('roof',5.02,.22,.015)
 tier('accent',5.57,.91,0)
 tier('stripe',5.14,.1,.032)
 tier(orbit?'stripe':'trim',6.04,.1,.055)
 tier('roof',6.115,.06,-.14)
 // Draw seams, shadow gaps and fixtures inside the existing canopy envelope.
 const margin=orbit?1.06:.09
 for(const s of [-1,1]){
   const length=w-2*margin,depth=d-2*margin
   detail('Fascia fold','zinc',0,4.963,s*(d/2+.016),length,.038,.054)
   detail('Fascia fold','zinc',s*(w/2+.016),4.963,0,.054,.038,depth)
   for(let u=2.17;u<length/2-.24;u+=2.21)for(const sign of [-1,1])
     detail('Panel joint','roof',u*sign,5.592,s*(d/2+.003),.019,.794,.014)
   for(let v=2.17;v<depth/2-.24;v+=2.21)for(const sign of [-1,1])
     detail('Panel joint','roof',s*(w/2+.003),5.592,v*sign,.014,.794,.019)
   detail('Canopy flashing','zinc',0,6.15,s*(d/2-.2),length,.086,.12)
   detail('Canopy flashing','zinc',s*(w/2-.2),6.15,0,.12,.086,depth)
 }
 for(let i=1;i<d-1;i++)detail('Soffit seam','zinc',0,4.695,i-d/2,w-2*margin,.015,.028)
 for(const s of [-1,1]){
   label('logo',0,5.61,z+s*(d/2+.012),3.38,.76,s===1?0:Math.PI)
   label('logo',s*(w/2+.012),5.61,z,3.38,.76,s*Math.PI/2)
   if(rush)for(let i=0;i<3;i++){
     detail('Racing stripe',i===0?'trim':'stripe',s*(w/2-1.9+i*.52),5.6,z+d/2+.022,.27,.84,.043).rotation.z=-.46
   }
   if(grove)for(let i=0;i<Math.min(8,Math.floor((w/2-1.8)/.26));i++){
     detail('Timber fin','cedar',s*(w/2-.23-i*.26),5.58,z+d/2+.06,.13,.78,.17)
   }
 }
 if(grove){
   for(let i=0;i<Math.floor(d/2.4);i++){
     const v=z+(i-(Math.floor(d/2.4)-1)/2)*2.4
     detail('Solar frame','zinc',0,6.18,v,w-1,.12,2.1)
     const n=Math.floor((w-1)/1.35)
     for(let j=0;j<n;j++){
       const x=(j-(n-1)/2)*1.35
       detail('Solar panel','shutter',x,6.27,v,1.3,.06,1.99)
       for(let k=-2;k<=2;k++)detail('Cell busbar','zinc',x,6.302,v+k*.335,1.28,.008,.012)
       detail('Cell busbar','zinc',x,6.302,v,.014,.008,1.97)
     }
   }
 }else{
   for(let i=1;i<w-1;i++)detail('Standing seam','zinc',i-w/2,6.15,z,.042,.04,d-.52)
 }
 for(const [index,pump] of local.entries()){
   const start=root.children.length
   for(const s of [-1,1]){
     paint('Island line','line',s*1.08,-.32,.1,4.76)
     for(const t of [-1,1])paint('Island line','line',s*.8,-.32+t*2.38,.66,.1)
   }
   dispenser({x:0,z:0},index+1,{box,detail,mesh,label,grove,orbit,across})
   const island=new Group()
   island.position.set(pump.x,0,pump.z)
   if(across)island.rotation.y=-side*Math.PI/2
   island.add(...root.children.slice(start))
   root.add(island)
 }
 const assembly=new Group()
 assembly.position.set(cx,0,cz)
 assembly.rotation.y=yaw
 assembly.add(...root.children.slice(first))
 root.add(assembly)
 return boundary
}

function serviceCounter(b,side,layout,{wall,box,detail,label}){
 const {x,z,w,d,h}=b,front=z+d/2,back=z-d/2
 const wrap=layout==='Roadside'||layout==='Twin'||layout==='Drive-through'
 if(layout==='Roadside'){
   for(const v of [back+.18,front-.18]){
     detail('Canopy support','roof',x-side*(w/2-.2),3.7,v,.27,2.03,.27)
   }
 }
 wall(b,'back')
 wall(b,side===1?'left':'right')
 if(!wrap)wall(b,side===1?'right':'left')
 // The service opening is unglazed, with staff access through the rear.
 box('Counter base','accent',x,.48,front-.21,w,.96,.42)
 box('Service ledge','trim',x,1,front-.06,w+.15,.1,.78)
 detail('Kick plate','shutter',x,.1,front+.01,w,.2,.04)
 for(const s of [-1,1])
   detail('Counter post','roof',x+s*(w/2-.08),h/2,front-.07,.16,h,.16)
 if(wrap){
   const u=x+side*(w/2-.2)
   box('Side counter','accent',u,.48,z-.21,.4,.96,d-.42)
   box('Return ledge','trim',u+side*.11,1,z-.23,.72,.1,d-.46)
 }
 // A till and stocked shelves sit behind the open ledge.
 const till=x-side*w*.27,rack=x+side*w*.17
 detail('Register','iron',till,1.13,front-.21,.45,.16,.4)
 detail('Terminal','zinc',till,1.33,front-.13,.5,.32,.1)
 detail('Receipt display','frost',till,1.33,front-.07,.42,.22,.04)
 detail('Shelves','shutter',rack,1.2,back+.18,w*.51,2.36,.34)
 for(let j=0;j<3;j++){
   const y=1+j*.44,n=Math.floor(w*2.15)
   detail('Shelf','trim',rack,y,back+.32,w*.51,.05,.39)
   for(let i=0;i<n;i++){
     const u=rack+(i-(n-1)/2)*.215
     const k=['stripe','accent','safety','lime','trim'][(j+Math.floor(i/2))%5]
     detail('Stock',k,u,y+.18,back+.39,.165,.31,.17)
   }
 }
 box('Kiosk roof','roof',x,h+.05,z+.23,w+.68,.23,d+.94)
 box('Counter fascia','accent',x,h,front+.62,w+.7,.56,.19)
 label('counter',x,h+.02,front+.728,Math.min(w-.4,3.35),.33)
 detail('Serving light','light',x,h-.09,front+.12,w-.32,.08,.16)
 if(!wrap){
   for(let i=0;i<13;i++){
     const u=x+w*((i+.5)/13-.5)
     detail('Striped shade',i%2?'trim':'accent',u,2.33,front+.42,w/13,.08,1.03).rotation.x=.24
   }
 }
}

function dispenser({x,z},number,{box,detail,mesh,label,grove,orbit,across}){
 box('Floor','safety',x,.09,z-.32,1.62,.18,4.08)
 detail('Island curb','drive',x,.19,z-.32,1.56,.08,4.02)
 const post=z-1.27
 detail('Canopy column',grove?'cedar':orbit?'roof':'trim',x,2.46,post,.52,4.53,.52)
 detail('Column guard','accent',x,.77,post,.6,1.1,.6)
 detail('Column shoe','iron',x,.284,post,.74,.116,.74)
 detail('Guard collar','zinc',x,1.323,post,.635,.065,.635)
 for(const i of [-1,1])for(const j of [-1,1])
   detail('Anchor bolt','zinc',x+i*.321,.36,post+j*.321,.053,.056,.053)
 if(orbit)for(const s of [-1,1])
   detail('Fork brace','accent',x+s*.68,4.14,post,.32,1.87,.45).rotation.z=-s*.83
 else detail('Capital','roof',x,4.53,post,2.36,.34,.53)
 for(const s of [-1,1]){
   detail('Canopy light','light',x+s*2.36,4.68,z,.62,.065,1.64)
   detail('Lamp housing','iron',x+s*2.36,4.698,z,.73,.074,1.75)
   if(across){
     detail('Number panel','accent',x+s*.28,3.31,post,.1,.86,.88)
     label(number,x+s*.34,3.31,post,.5,.68,s*Math.PI/2)
   }else{
     detail('Number panel','accent',x,3.31,post+s*.28,.88,.86,.1)
     label(number,x,3.31,post+s*.34,.5,.68,s>0?0:Math.PI)
   }
   for(const v of [z-2,z+1.36]){
     const u=x+s*.54
     const bollard=mesh('Bollard',new CylinderGeometry(.092,.092,.82,10),'safety')
     bollard.position.set(u,.64,v);bollard.userData.landscape=true
     for(const [name,k,r,y,h] of [['Safety band','iron',.096,.88,.135],['Post foot','zinc',.132,.258,.071]]){
       const ring=mesh(name,new CylinderGeometry(r,r,h,10),k)
       ring.position.set(u,y,v);ring.userData.landscape=true
     }
   }
 }
 detail('Dispenser','accent',x,.79,z,.66,1.12,1.03)
 detail('Pump toe','shutter',x,.34,z,.74,.23,1.12)
 detail('Display unit','trim',x,1.67,z,.76,.86,1.09)
 detail('Pump waist','zinc',x,1.252,z,.775,.077,1.12)
 detail('Pump cap','roof',x,2.15,z,.86,.18,1.29)
 detail('Pump trim','stripe',x,2.27,z,.88,.08,1.31)
 label('logo',x,.91,z+.524,.61,.2)
 for(const s of [-1,1]){
   detail('Display bezel','iron',x+s*.381,1.79,z,.014,.515,.875)
   label('screen',x+s*.395,1.79,z,.81,.46,s*Math.PI/2)
   detail('Card slot','iron',x+s*.39,1.41,z,.03,.11,.36)
   detail('Receipt slot','zinc',x+s*.408,1.42,z,.023,.035,.286)
   for(let i=-2;i<=2;i++)detail('Cabinet vent','iron',x+s*.332,.62+i*.051,z,.018,.021,.61)
   for(const t of [-1,1]){
     detail('Grade key',t>0?'safety':'lime',x+s*.396,1.415,z+t*.305,.048,.091,.151)
     detail('Hose socket','zinc',x+s*.28,2.092,z+t*.572,.143,.137,.159)
     detail('Nozzle cradle','iron',x+s*.32,1.36,z+t*.55,.177,.431,.145)
   }
   for(const t of [-1,1]){
     const points=[[.28,2.1,.57],[.48,1.92,.81],[.54,.53,.95],[.43,.47,.72],[.32,1.25,.64]]
     const path=new CatmullRomCurve3(points.map(([a,y,b])=>new Vector3(x+s*a,y,z+t*b)))
     const hose=mesh('Fuel hose',new TubeGeometry(path,18,.032,6,false),'iron')
     hose.userData.landscape=true
     detail('Nozzle',t===1?'lime':'safety',x+s*.32,1.35,z+t*.61,.12,.36,.14).rotation.x=-t*.41
   }
 }
}
