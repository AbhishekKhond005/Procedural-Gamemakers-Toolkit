import {registerType} from '../registry.js'
import {field,random} from '../props/kit.js'
import {sceneUnits,metres} from '../../../shared/units.js'
import {shingle,paintColor} from '../../../gable/src/finishes.js'
import {metroFinish} from './finishes.js'
import {workshop,sides,dark,steel,cream,mix,shade} from './mesh.js'
import {span,railTop,track,alignment,railPlan} from './lines.js'
import {stops} from './signs.js'
import {bindDoors,doorAnimations,slidingDoors} from './station-doors.js'

const floor=railTop+1,trackZ=3.55,back=-5.55,edge=2
const path=alignment(span,false,0,false,trackZ)
const timber='#724a37',oak='#b98356',iron='#394747',yellow='#ffbd2e'
function platform({box,rod,face},r){
 const wall=mix('#b3ac9f','#8f8276',r.wear),start=-11.95,end=11.95
 // An eight-riser entrance along the back leaves the platform edge clear.
 function slab(x1,x2,z1,z2){
  box(wall,(x1+x2)/2,.64,(z1+z2)/2,x2-x1,1.28,z2-z1,'stone')
  box('#c5bfb2',(x1+x2)/2,1.34,(z1+z2)/2,x2-x1,.12,z2-z1,'paving')
 }
 slab(start,end,-2.75,edge)
 slab(start,-10.7,back,-2.75);slab(-8.1,end,back,-2.75)
 for(let i=0;i<8;i++){
  const h=floor*(i+1)/8,z=back+(i+.5)*.35
  box('#aba599',-9.4,h/2,z,2.6,h,.35)
  box('#eee6c8',-9.4,h-.018,z-.151,2.6,.04,.055)
 }
 for(const x of [-10.58,-8.22]){
  for(const i of [0,4,7])box(iron,x,(i+1)*.175+.45,back+(i+.5)*.35,.065,.9,.065,'metal')
  rod(iron,[x,1.075,back+.175],[x,2.3,-2.925],.044)
 }
 box('#615c56',0,.109,edge,23.9,.218,.045)
 box('#524c48',0,1.205,edge,23.9,.079,.113)
 for(let i=0;i<20;i++){
  const x=(i-9.5)*1.195
  box(i%3?'#dcd6c6':'#d2cab9',x,1.322,edge,1.189,.156,.169,'body',null,.015)
  if(i%2){
   box('#474849',x,.41,edge,.344,.205,.033)
   for(let j=-2;j<=2;j++)box('#72706a',x+j*.063,.41,edge+.022,.017,.19,.019,'metal')
  }
  if(i%4===1)box('#e9a649',x,1.28,edge+.089,.23,.052,.014,'metal')
 }
 const stripe=(x,z,w,d,c,y=1.406)=>face(c,[[x-w/2,y,z-d/2],[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2]])
 stripe(0,1.417,23.9,.355,yellow)
 stripe(0,1.863,23.9,.093,'#fffbe9')
 for(const z of [1.305,1.379,1.453,1.527])box('#ffd254',0,1.411,z,23.9,.012,.021)
 for(let i=-39;i<=39;i++)stripe(i*.3,1.417,.008,.355,'#bc811c',1.418)
 for(let i=-11;i<=11;i++)stripe(i,1.676,.485,.073,'#fff7dc')
 stripe(-9.4,-.728,.336,3.96,yellow)
 // Three-rail painted steel fence with heavier newel posts.
 function fence(x,z,dx,dz,count){
  for(let i=0;i<=count;i++){
   const a=x+dx*i/count,b=z+dz*i/count
   box(iron,a,floor+.539,b,.081,1.078,.081,'metal')
   box(steel,a,floor+.043,b,.152,.086,.152,'metal')
  }
  for(const y of [.203,.605,1.039])box(y>1?steel:iron,x+dx/2,floor+y,z+dz/2,dx+.044,.057,dz+.044,'metal')
 }
 fence(-8.02,-5.433,19.84,0,12);fence(-11.82,-5.433,1.068,0,1)
 for(const x of [-11.82,11.82])fence(x,-5.433,0,6.22,4)
}

function bench(kit,x,z,c,alongWall=false){
 const box=alongWall?(paint,a,b,d,w,h,depth,kind)=>kit.box(paint,x+d-z,b,z-a+x,depth,h,w,kind):kit.box
 for(const dx of [-.87,.87]){
  box(iron,x+dx,floor+.237,z,.107,.474,.47,'metal')
  box(iron,x+dx,floor+.59,z-.208,.077,.717,.065,'metal')
 }
 for(let i=0;i<4;i++)box(c,x,floor+.472,z-.158+i*.119,2.437,.062,.106,'wood')
 for(let i=0;i<3;i++)box(c,x,floor+.61+i*.118,z-.169,2.437,.093,.059,'wood')
 for(const dx of [-.87,.87]){
  box(iron,x+dx,floor+.594,z+.214,.046,.245,.057,'metal')
  box(iron,x+dx,floor+.717,z,.046,.056,.488,'metal')
 }
}
function board({box,panel,frame},x,y,z,scale=1){
 box(iron,x,y,z,2.382*scale,.937*scale,.115,'metal')
 for(const s of sides){
  const dir=s>0?'Z':'-Z'
  panel('board',x,y,z+.059*s,2.298*scale,.861*scale,dir,'print')
  frame(steel,x,y,z+.082*s,2.358*scale,.911*scale,dir,.037*scale,.022)
 }
}
function clock({box,rod},x,y,z){
 rod(iron,[x,y,z],[x,y,z+.156],.38,'metal',24)
 rod(cream,[x,y,z+.156],[x,y,z+.17],.327,'lamps',24)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  box(dark,x+.278*Math.sin(a),y+.278*Math.cos(a),z+.175,.028,.054,.012,'body',[0,0,-a])
 }
 rod(dark,[x,y,z+.192],[x-.111,y+.101,z+.192],.023)
 rod(dark,[x,y,z+.192],[x+.178,y+.142,z+.192],.014)
}
function machine({box,panel},x,z,tickets){
 const c=tickets?'#397875':'#d72c29'
 box(dark,x,floor+.071,z,1.02,.142,.739)
 box(c,x,floor+.99,z,1.128,1.78,.744,'metal',null,.042)
 box('#f4eee2',x,floor+1.28,z+.379,1.043,1.105,.032)
 panel(tickets?'schedule':'drinks',x,floor+1.294,z+.398,.991,1.045,'Z','print')
 panel('grille',x-.289,floor+.252,z+.38,.369,.14,'Z','print')
 box(dark,x+.041,floor+.538,z+.39,.89,.186,.06)
 box(steel,x-.034,floor+.571,z+.428,.579,.076,.035,'metal')
 box(cream,x+.378,floor+.57,z+.431,.077,.038,.028,'lamps')
 box('#d6d4cf',x+.337,floor+.27,z+.38,.233,.162,.028,'metal')
 box(dark,x+.337,floor+.267,z+.399,.152,.028,.012)
 box(cream,x,floor+1.846,z+.405,1.035,.024,.054,'lamps')
}

// Match each raised course to Gable's shingle repeat. UVs follow the slope,
// including on the small entrance gable running across the main ridge.
function tiledRoof({face},tint,base,halfLength,run,rise,cross=false){
 const [x,y,z]=base,length=Math.hypot(run,rise),tile=metroFinish('roof').size
 const step=metres(shingle)
 for(const s of sides){
  function row(d,lip){
   const along=halfLength*(cross?-s:s),out=s*run*(1-d/length),Y=y+rise*d/length+lip
   return sides.map(k=>cross?[x+out,Y,z+k*along]:[x+k*along,Y,z+out])
  }
  function band(a,b,u,v,c){
   const uv=(k,d)=>[k*halfLength/tile,d/tile]
   face(c,[a[0],a[1],b[1],b[0]],'roof',[uv(-1,u),uv(1,u),uv(1,v),uv(-1,v)])
  }
  for(let d=0;d<length-.001;d+=step){
   const end=Math.min(length,d+step)
   band(row(d,.069),row(d,.096),d-.006,d,shade(tint,.46))
   band(row(d,.096),row(end,.069),d,end,tint)
  }
 }
}

function entrance(kit,x,y,z,roof,color){
 const {box,face,rod,panel}=kit
 const post='#714835',plaster='#f6e6c3',depth=.949
 const pitch=Math.atan(.674/1.332)
 tiledRoof(kit,roof,[x,y+2.74,z-depth],depth,1.332,.674,true)
 face(plaster,[[x-1.297,y+2.73,z-.06],[x+1.297,y+2.73,z-.06],[x,y+3.394,z-.06]])
 box(post,x,y+2.729,z-.062,2.75,.13,.168,'wood')
 box(post,x,y+3.039,z-.019,.087,.667,.107,'wood')
 for(const s of sides){
  box(post,x+s*.665,y+3.083,z,1.576,.154,.153,'wood',[0,0,-s*pitch])
  box('#eddfc6',x+s*.667,y+3.09,z+.082,1.602,.068,.022,'wood',[0,0,-s*pitch])
  box(post,x+s*1.103,y+1.351,z-.157,.135,2.702,.135,'wood')
  box('#918b7e',x+s*1.103,y+.12,z-.157,.225,.24,.225,'body',null,.028)
  rod(post,[x+s*1.103,y+2.258,z-.154],[x+s*.686,y+2.682,z-.154],.063,'wood',4)
  box(post,x+s*1.103,y+2.563,z-.157,.251,.103,.223,'wood')
 }
 box(shade(roof,.79),x,y+3.478,z-depth,.174,.118,2.018,'roof')
 box(post,x,y+2.483,z-.047,1.461,.529,.112,'wood',null,.02)
 panel('board',x,y+2.483,z+.014,1.361,.451,'Z','print')
 // A short split noren above the sliding doors.
 for(let j=-2;j<=2;j++){
  box(mix(color,'#163047',.56),x+j*.359,y+2.144,z-.42,.348,.263,.027,'wood')
  box('#eee7d1',x+j*.359,y+2.052,z-.404,.345,.021,.01)
 }
}

function waitingRoom(kit,x,y,z,r,trim,kind){
 const {box,panel,frame,face}=kit,wood=r.hall==='Timber'
 box(wood?'#bd9069':'#c1bdb0',x,y+.024,z,6.95,.048,3.519,wood?'wood':'paving')
 if(wood)for(let i=-9;i<=9;i++){
  const b=z+i*.18
  face('#694932',[[x-3.47,y+.049,b],[x-3.47,y+.049,b+.008],[x+3.47,y+.049,b+.008],[x+3.47,y+.049,b]],'wood')
 }
 box('#f6ead4',x,y+2.732,z,7.133,.104,3.707)
 for(const side of sides){
  box(trim,x,y+2.573,z+side*1.692,7.006,.189,.147,kind)
  box(trim,x+side*1.106,y+2.573,z,.135,.184,3.496,kind)
  box(iron,x+side*2.197,y+2.589,z,.349,.153,1.43,'metal')
  box(cream,x+side*2.197,y+2.492,z,.297,.063,1.374,'lamps')
 }
 bench(kit,x-3.073,z,wood?oak:r.color,true)
 for(const side of sides){
  const a=z+side*.651
  box(trim,x-3.443,y+1.622,a,.069,1.173,.923,kind)
  panel(side>0?'ad':'schedule',x-3.404,y+1.622,a,.848,1.097,'X','print')
 }
 // Ticket counter, fare board, pass-through tray and card reader.
 const desk=x+2.606
 box(wood?oak:r.color,desk,y+.528,z,1.662,.984,2.512,kind)
 box(trim,desk,y+.136,z,1.695,.173,2.526,kind)
 box(trim,desk-.081,y+1.046,z,1.838,.115,2.65,kind,null,.024)
 for(const dz of [-1.181,.164,1.181])box(trim,desk-.444,y+1.842,z+dz,.082,1.515,.08,kind)
 box(trim,desk-.444,y+2.447,z,.1,.228,2.448,kind)
 panel('local',desk-.498,y+2.447,z,.587,.183,'-X','print')
 box('#d8d2b7',desk-.433,y+1.713,z+.677,.074,1.235,.967)
 panel('schedule',desk-.474,y+1.71,z+.677,.884,1.109,'-X','print')
 panel('#98b4b2',desk-.442,y+1.826,z-.515,1.28,.993,'-X','glass')
 box(steel,desk-.746,y+1.117,z-.4,.371,.036,.422,'metal')
 box(dark,desk-.751,y+1.14,z-.4,.3,.013,.362,'metal')
 box(iron,desk-.713,y+1.207,z+.415,.231,.207,.196,'metal')
 box(r.color,desk-.837,y+1.231,z+.415,.022,.083,.161,'lamps')
 frame(trim,x+3.416,y+1.766,z-.392,1.29,.574,'-X',.05,.04,0,kind)
 panel('board',x+3.45,y+1.766,z-.392,1.216,.495,'-X','print')
}

function hall(kit,r){
 const {box,face,rod,panel,frame}=kit
 const x=-3.24,z=-2.705,y=floor,wood=r.hall==='Timber',open=r.hall==='Open'
 const roof=wood?paintColor('roof',r.finish,false):r.finish
 const trim=wood?timber:iron,paint=wood?'#f1dfbd':'#e3e0d6'
 const wall=wood?oak:mix('#c0c6bb',r.color,.25)
 const material=wood?'wood':'metal'
 function post(a,b){
  box(trim,a,y+1.439,b,.139,2.878,.139,material)
  box('#9a9387',a,y+.114,b,.223,.228,.223,'body',null,.021)
  box(iron,a,y+.255,b,.169,.068,.169,'metal')
  box(trim,a,y+2.528,b,.212,.093,.207,material)
 }
 if(!open){
  waitingRoom(kit,x,y,z,r,trim,material)
  const cladding=wood?'wood':'stone'
  for(const s of sides){
   box(paint,x+s*3.54,y+1.394,z,.16,2.788,3.82)
   box(wall,x+s*3.544,y+.419,z,.178,.838,3.877,cladding)
   box(trim,x+s*3.547,y+.856,z,.198,.076,3.901,material)
   box(trim,x+s*3.546,y+.079,z,.191,.158,3.902,material)
   const front=z+s*1.91,dir=s>0?'Z':'-Z'
   const pane=(c,a,b,w,h,d,kind='body')=>panel(c,a,y+b,front+s*d,w,h,dir,kind)
   box(paint,x,y+2.496,front-s*.08,7.19,.584,.16)
   slidingDoors(kit,x-.406,y,front,s,trim,wood?oak:r.color,material)
   for(const dx of [-3.596,-1.46,.65,3.596])post(x+dx,front)
   if(wood)for(let i=0;i<40;i++){
    const a=-3.518+i*.18
    if(a < -1.4||a>.6)box(shade(oak,.79),x+a,y+.485,front+s*.038,.032,.658,.036,'wood')
   }
   box(trim,x,y+2.387,front,7.318,.117,.138,material)
   box(trim,x,y+2.659,front,7.318,.048,.153,material)
   for(const [dx,w,start,end] of [[-2.53,1.623,-3.59,-1.36],[2.11,2.254,.55,3.59]]){
    const a=x+dx,mid=x+(start+end)/2
    box(wall,mid,y+.448,front-s*.067,end-start,.896,.211,cladding)
    for(const [v,h] of [[.099,.179],[.867,.073]])box(trim,mid,y+v,front-s*.067,end-start,h,.235,material)
    // Leave actual openings for the glazing and trim both reveals.
    for(const [l,b] of [[x+start,a-w/2],[a+w/2,x+end]]){
     box(paint,(l+b)/2,y+1.551,front-s*.08,b-l,1.322,.16)
    }
    for(const k of sides){
     box(trim,a+k*(w/2+.019),y+1.566,front-s*.053,.076,1.309,.252,material)
     box(trim,a,y+1.566+k*.62,front-s*.053,w+.087,.123,.252,material)
    }
    pane('#94a6a4',a,1.566,w,1.166,.079,'glass')
    frame(trim,a,y+1.566,front+s*.15,w+.119,1.29,dir,.069,.068,0,material)
    for(const t of [-.25,0,.25])box(trim,a+t*w,y+1.566,front+s*.064,.046,1.18,.116,material)
    box(trim,a,y+1.838,front+s*.069,w,.049,.119,material)
    const ledge=s>0?.328:.173
    box(wood?timber:steel,a,y+.933,front+s*(ledge-.022)/2,w+.227,.091,ledge+.022,material,null,.021)
    box(trim,a,y+2.226,front+s*.123,w+.257,.073,.249,material)
    for(const t of [-1,1])rod(trim,[a+t*w*.41,y+.657,front+s*.058],[a+t*w*.41,y+.921,front+s*(ledge-.05)],.044,material,4)
   }
   pane('route',x+2.11,2.389,.819,.201,.089,'print')
   for(const side of sides){
    const X=x+side*3.639
    if(s===1)panel('ad',X,y+1.615,z+.97,.945,1.298,side>0?'X':'-X','print')
    else panel('schedule',X,y+1.543,z-.744,1.052,1.199,side>0?'X':'-X','print')
   }
  }
 }else{
  box(wall,x,y+1.125,z-1.77,7.25,2.25,.14,'wood')
  for(let i=0;i<4;i++)post(x-3.594+2.396*i,z-1.764)
  for(const [i,id] of ['ad','schedule','ad'].entries())panel(id,x+(i-1)*2.396,y+1.393,z-1.697,1.242,1.452,'Z','print')
  for(const dx of [-1.5,1.5])bench(kit,x+dx,z-1.076,oak)
 }
 for(const side of sides){
  // Cantilever the shallow rear overhang so the path to the stairs stays clear.
  if(open||side>0)for(const dx of [-3.613,3.613])post(x+dx,z+side*2.367)
  box(trim,x,y+2.703,z+side*2.37,8.117,.19,.18,material)
  box(cream,x+1.641,y+2.585,z+side*2.37,1.824,.05,.109,'lamps')
 }
 if(r.hall==='Kiosk'){
  // A small postwar ticket office with a deep fascia and rooftop plant.
  box(trim,x,y+2.86,z,8.318,.184,5.421)
  box(roof,x,y+3.064,z,8.359,.296,5.48)
  box(r.color,x,y+3.021,z,8.393,.133,5.501)
  box(steel,x,y+3.229,z,8.481,.076,5.56,'metal')
  for(const dx of [-2.54,-1.282]){
   box(steel,x+dx,y+3.518,z,1.144,.556,.717,'metal')
   for(const s of sides)panel('grille',x+dx,y+3.529,z+s*.367,.953,.395,s>0?'Z':'-Z','print')
  }
  for(const s of sides)board(kit,x-.4,y+2.993,z+s*2.853)
 }else{
  // Long overhanging pitched roof, exposed gable edging and standing seams.
  const apex=wood?4.128:3.331,drop=apex-2.84,pitch=Math.atan(drop/2.683)
  const slope=Math.hypot(2.683,drop)
  if(wood)tiledRoof(kit,roof,[x,y+2.84,z],4.245,2.733,drop)
  for(const s of sides){
   const Y=y+apex-drop/2,Z=z+s*2.683/2
   box(wood?timber:roof,x,Y-.042,Z,8.432,.134,slope+.099,material,[s*pitch,0,0])
   box(trim,x,y+2.788,z+s*2.705,8.469,.18,.119,material)
   box(iron,x,y+2.831,z+s*2.786,8.499,.102,.103,'metal')
   for(let i=-9;i<=9;i++){
    if(!wood)box(shade(roof,1.24),x+i*.437,Y+.047,Z,.046,.058,slope,'metal',[s*pitch,0,0])
    box(trim,x+i*.44,y+2.868,z+s*2.436,.088,.112,.63,material,[s*pitch,0,0])
   }
   for(const dx of [-4.233,4.233]){
    box(trim,x+dx,Y-.055,Z,.102,.26,slope+.193,material,[s*pitch,0,0])
    box(cream,x+dx*1.013,Y-.059,Z,.022,.094,slope+.187,'wood',[s*pitch,0,0])
   }
   const X=x+s*3.64
   const points=[[X,y+2.756,z-2.72],[X,y+apex,z],[X,y+2.756,z+2.72]]
   face(paint,s>0?points:points.reverse())
   box(trim,X,y+2.774,z,.147,.148,5.382,material)
   box(trim,X,y+2.786+drop/2,z,.146,drop,.117,material)
   for(const k of sides)rod(trim,[X+s*.064,y+2.826,z],[X+s*.064,y+2.81+drop*.48,z+k*1.23],.056,material,4)
  }
  box(shade(roof,.7),x,y+apex+.116,z,8.611,.188,.26,wood?'roof':'metal',null,.028)
  if(wood)entrance(kit,x-.4,y,z+3.134,roof,r.color)
  board(kit,x-.4,y+2.677,z-2.841)
 }
 for(const s of sides){
  rod(iron,[x+s*3.734,y,z+2.386],[x+s*3.734,y+2.466,z+2.386],.052)
  rod(iron,[x+s*3.734,y+2.466,z+2.386],[x+s*3.734,y+2.812,z+2.782],.052)
  for(const h of [.512,2.182])rod(steel,[x+s*3.734,y+h,z+2.386],[x+s*3.734,y+h+.054,z+2.386],.067)
  box(trim,x+s*3.734,y+.091,z+2.386,.167,.182,.162,'metal')
 }
 clock(kit,x+2.709,y+2.247,z+2.375)
 box(trim,x+2.709,y+2.574,z+2.375,.043,.334,.07)
 if(open)board(kit,x-1.006,y+2.425,z+2.515,.78)
}

function shelter(kit,r){
 const {box,rod,panel}=kit
 const x=5.094,z=-1.721,y=floor,long=r.canopy==='Long',w=long?8.4:5.92
 const color=mix(r.finish,steel,.27)
 for(const dx of [-w*.412,0,w*.412]){
  box(iron,x+dx,y+1.451,z,.16,2.902,.17,'metal')
  box(steel,x+dx,y+.19,z,.31,.38,.337)
  for(const s of sides){
   rod(iron,[x+dx,y+2.002,z],[x+dx,y+2.75,z+1.281*s],.061,'metal',4)
   box(iron,x+dx,y+2.772,z+s*.934,.105,.11,1.991,'metal',[-s*.114,0,0])
  }
 }
 for(const s of sides){
  box(color,x,y+2.873,z+s*.973,w,.117,2.006,'metal',[-s*.114,0,0])
  for(let i=0;i<Math.floor(w/.43);i++)
   box(shade(color,.88),x-w/2+.257+i*.43,y+2.946,z+s*.973,.036,.044,1.968,'metal',[-s*.114,0,0])
  box(iron,x,y+2.96,z+s*1.956,w+.041,.19,.103,'metal')
  box(r.color,x,y+2.968,z+s*2.016,w+.042,.079,.024,'metal')
  box(cream,x-1.69,y+2.749,z+s*1.262,2.25,.067,.139,'lamps')
 }
 for(const dx of [-.69,.69])box(iron,x+dx,y+2.852,z+1.825,.043,.221,.042)
 board(kit,x,y+2.426,z+1.825,.78)
 bench(kit,x-1.562,z+.407,r.hall==='Timber'?oak:r.color)
 machine(kit,x+1.31,z-.416,r.amenity==='Tickets')
 box(iron,x,y+1.435,z-1.278,1.631,1.677,.162)
 panel('schedule',x,y+1.435,z-1.19,1.513,1.54,'Z','print')
 box(iron,x,y+.346,z-1.278,.115,.69,.1)
}

function station(r){
 const kit=workshop(r),{box,rod,panel}=kit,rng=random(r.seed)
 track(kit,path);platform(kit,r);hall(kit,r);shelter(kit,r)
 const x=10.381
 for(const a of [-1.018,1.018])box(iron,x+a,floor+1.088,-.376,.078,2.176,.078,'metal')
 board(kit,x,floor+1.713,-.376)
 bench(kit,x,-.015,mix(oak,timber,rng()*.65))
 for(const X of [-11.487,11.49]){
  rod(iron,[X,floor,-1.453],[X,5.36,-1.453],.069)
  box(iron,X,5.318,-.813,.106,.123,1.381,'metal')
  box(steel,X,5.21,-.321,.366,.117,.931,'metal')
  box(cream,X,5.13,-.321,.29,.053,.881,'lamps')
  box(iron,X,3.63,-1.453,.61,.422,.157)
  panel('route',X,3.63,-1.365,.557,.284,'Z','print')
 }
 const model=kit.finish()
 if(r.hall!=='Open'){
  model.bindDoors=bindDoors
  model.animations=doorAnimations
  model.emitters.push({position:[-3.24,3.795,-2.705].map(sceneUnits),color:'#ffebc9',intensity:16,distance:4.6,street:false})
 }
 for(const [x,y,z] of [[-10.81,4.97,-.32],[-3.2,3.74,.094],[4.1,3.92,-.52],[11.1,4.97,-.32]]){
  model.emitters.push({position:[x,y,z].map(sceneUnits),color:'#ffdfa9',intensity:23,distance:7,street:false})
 }
 return model
}
registerType({
 id:'metro-station',tab:'Metro Stations',name:'Metro station',seed:2691,wear:.33,
 fields:{hall:field('Station',['Timber','Open','Kiosk']),canopy:field('Canopy',['Long','Short']),
  amenity:field('Machine',['Drinks','Tickets']),stop:field('Stop',stops)},
 finish:'#943d31',color:'#067864',colors:['Roof','Line colour'],
 palette:['9d4033 03766c','255668 b43e26','374959 256387','507057 e78624','82392a 165a84','504559 c73657','354653 278662'],
 examples:[{},{seed:541,stop:stops[1],hall:'Open',finish:'#236675',color:'#e37022',canopy:'Short'},
  {seed:924,stop:stops[2],hall:'Kiosk',finish:'#384559',color:'#2462b7',amenity:'Tickets'},
  {seed:147,stop:stops[3],finish:'#455566',color:'#a23527',canopy:'Short',amenity:'Tickets'}],
 dimensions:r=>[span,r.hall==='Timber'?floor+4.338:5.38,11.3],
 footprint:()=>[span,11.3],length:span,plan(){
  const {rail,layers}=railPlan(path)
  const rect=(x,z,w,d)=>[[[[x,z],[x+w,z],[x+w,z+d],[x,z+d],[x,z]].map(p=>p.map(sceneUnits))]]
  const footprint=rect(-12,-5.65,span,11.3)
  return {rail,layers:{...layers,footprint,plot:footprint,canopy:footprint,platform:rect(-11.95,back,23.9,edge-back)}}
 },label:r=>r.stop+' · '+r.hall,build:station
})
