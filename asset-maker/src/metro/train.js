import {registerType} from '../registry.js'
import {field,random} from '../props/kit.js'
import {sides,workshop,dark,rubber,cream,steel,mix,shade} from './mesh.js'
import {railOffset} from './lines.js'
import {stops} from './signs.js'

const length=19.6,half=1.41,end=9.32
function underframe({box,rod,panel}){
 box(dark,0,.78,0,18.2,.32,2.54)
 for(const x of [-4.35,-2.1,.18,2.39,4.5]){
  box('#45525b',x,.52,0,1.94,.53,1.93,'metal',null,.038)
  for(const s of sides){
   box('#657079',x,.5,s*.98,1.85,.39,.06,'metal')
   for(const dx of [-.78,.78])box(steel,x+dx,.5,s*1.026,.07,.4,.04,'metal')
   panel('grille',x-.33,.54,s*1.013,.653,.228,s>0?'Z':'-Z','print')
   box('#c1b084',x+.51,.55,s*1.017,.206,.093,.012,'metal')
  }
 }
 for(const s of sides){
  const x=s*6.53
  for(const dx of [-1.06,1.06]){
   rod(rubber,[x+dx,.39,-1.08],[x+dx,.39,1.08],.088)
   for(const side of sides){
    const z=side*railOffset
    rod('#333b40',[x+dx,.39,z-.09],[x+dx,.39,z+.09],.39,'metal',16)
    rod('#6e7678',[x+dx,.39,z+side*.09],[x+dx,.39,z+side*.13],.29,'metal',12)
    rod(dark,[x+dx,.39,z+side*.13],[x+dx,.39,z+side*.42],.155)
    box('#515b60',x+dx,.39,side*1.115,.36,.29,.18,'metal',null,.026)
    rod('#a5aeae',[x+dx,.39,side*1.2],[x+dx,.39,side*1.24],.101)
   }
  }
  for(const side of sides){
   box('#3b454d',x,.51,side*1.025,2.97,.29,.22,'metal')
   for(const dx of [-.57,.57]){
    box(rubber,x+dx,.61,side*1.095,.49,.28,.24)
    for(const y of [.501,.588,.675])box('#757a7e',x+dx,y,side*1.12,.5,.036,.23,'metal')
   }
   rod('#747a7b',[x-.22,.392,side*1.167],[x+.22,.667,side*1.167],.046)
   rod('#979a95',[x-.914,.311,side*1.112],[x+.914,.311,side*1.112],.033)
  }
  box(rubber,s*9.31,.62,0,.57,.21,.23)
  box(dark,s*9.65,.62,0,.3,.33,.44,'metal')
  box(steel,s*9.795,.62,0,.01,.21,.28,'metal')
 }
}

function roof({box,rod,panel},r){
 const rng=random(r.seed)
 for(const x of [-4.42,3.62]){
  box('#515c62',x,3.735,0,3.56,.14,1.78,'metal')
  box('#bdc2c0',x,3.869,0,3.44,.198,1.67,'metal',null,.049)
  for(const dx of [-.98,0,.98]){
   rod(dark,[x+dx,3.96,0],[x+dx,3.99,0],.397,'metal',12)
   rod(steel,[x+dx,3.99,0],[x+dx,4.006,0],.08)
   for(let i=-4;i<=4;i++)box(steel,x+dx,4.001,i*.082,2*Math.sqrt(.144-i*i*.0067),.018,.017,'metal')
  }
  for(const s of sides)for(const dx of [-.89,.89])
   panel('grille',x+dx,3.866,s*.838,1.51,.128,s>0?'Z':'-Z','print')
 }
 for(const s of sides){
  for(const z of [.683,.903,1.087]){
   box('#a4aaa7',0,3.731-(z-.683)*.139,s*z,16.432,.04,.039,'metal')
  }
  box('#888e8f',s*8.21,3.756,0,.51,.12,.42,'metal')
  box('#4d5a65',s*8.18,3.885,0,.18,.21,.11,'metal')
 }
 for(const x of [-1.92,.92,5.98])box('#90999e',x,3.745,0,.68,.11,1.47,'metal')
 if(r.roof==='Pantograph'){
  const x=7
  for(const s of sides){
   const z=s*.39
   for(const dx of [-.63,.63])rod(cream,[x+dx,3.69,z],[x+dx,3.91,z],.087)
   box(dark,x,3.92,z,1.61,.09,.09,'metal')
   rod(dark,[x+.63,3.96,z],[x-.74,4.24,z],.039)
   rod(dark,[x-.74,4.24,z],[x+.24,4.56,z],.033)
   rod('#d46a44',[x-.74,4.24,z-.067],[x-.74,4.24,z+.067],.071)
   rod(steel,[x+.24,4.56,s*.74],[x+.24,4.4,s*.98],.032)
  }
  box(dark,x+.24,4.56,0,.13,.08,1.5,'metal')
 }else{
  for(let i=0;i<3;i++)box(steel,6.6+i*.63,3.82,0,.45,.17,.87+rng()*.51,'metal')
 }
}

function carriage(kit,r){
 const {sweep,box,panel,face,frame}=kit
 const retro=r.cab==='Heritage',express=r.cab==='Panorama',c=r.color
 const base=mix(r.finish,'#997e63',.13*r.wear)
 const skirt=shade(c,.73),roofColor=mix(base,steel,.62)
 const ring=(x,z)=>[[.79,-z+.17],[.96,-z],[3.3,-z],[3.435,-z+.032],[3.561,-z+.13],[3.642,-z+.25],[3.68,-z+.36],[3.72,-.55],
  [3.72,.55],[3.68,z-.36],[3.642,z-.25],[3.561,z-.13],[3.435,z-.032],[3.3,z],[.96,z],[.79,z-.17]].map(([y,d])=>[x,y,d])
 const nose=retro?.09:express?.24:.16
 const corners=[-end,-end+nose,end-nose,end].map(x=>ring(x,Math.abs(x)===end?half-nose:half))
 sweep([skirt,base,base,...Array(9).fill(roofColor),base,base,skirt,dark],corners,'metal',false)
 for(const s of sides){
  face(base,s>0?corners.at(-1):corners[0].slice().reverse(),'metal')
  const dir=s>0?'Z':'-Z'
  const side=(t,x,y,w,h,offset=0,kind='metal',cut=0)=>panel(t,x,y,s*(half+.004+offset),w,h,dir,kind,cut)
  const seal=(x,y,w,h,cut,offset)=>frame('#73818a',x,y,s*(half+offset),w,h,dir,.031,.015,cut)
  const width=2*(end-nose)
  const belt=r.livery==='Two-tone'
  side(c,0,belt?1.386:1.683,width,belt?.84:.25)
  side(c,0,3.191,width,.133)
  side(belt?cream:skirt,0,1.482,width,.045,.004)
  if(r.livery==='Arrow'){
   for(const sign of sides){
    const pts=[[3.58,1.79],[5.05,1.12],[8.94,1.12],[8.94,1.57],[4.98,1.57]].map(([x,y])=>[sign*x,y,s*1.421])
    face(c,sign===s?pts:pts.reverse(),'metal')
   }
  }
  box(dark,0,.915,s*1.374,width,.066,.095,'metal')
  box('#a9b1b1',0,.961,s*1.399,width,.037,.063,'metal')
  box(roofColor,0,3.311,s*1.41,width,.054,.064,'metal')
  box('#495962',0,3.269,s*1.418,width,.025,.041,'metal')
  // Pairs of sliding leaves interrupt the continuous waist stripes.
  const count=Number(r.doors),gap=13.5/(count-1),doorWidth=1.46
  const doorPaint=belt?base:mix(base,c,express?.93:.15)
  for(let i=0;i<count;i++){
   const x=-6.75+i*gap
   side(rubber,x,2.044,doorWidth+.072,2.155,.014,'body',.067)
   frame('#9fa8ad',x,2.044,s*1.455,doorWidth+.139,2.224,dir,.046,.027,.079)
   for(const dx of [-.365,.365]){
    side(doorPaint,x+dx,2.044,.709,2.109,.018,'metal',.045)
    side(rubber,x+dx,2.433,.508,.978,.022,'body',.087)
    side('#74929a',x+dx,2.433,.449,.916,.027,'glass',.062)
    seal(x+dx,2.433,.542,1.013,.097,.048)
    side(belt?c:shade(doorPaint,.86),x+dx,1.33,.63,.415,.023)
    side('#b3b6af',x+dx,1.071,.669,.102,.025)
    side(steel,x+Math.sign(dx)*.055,2.053,.024,2.017,.026)
    side('#f7bd29',x+Math.sign(dx)*.093,1.512,.035,.829,.027)
    side('caution',x+dx,1.811,.334,.109,.028,'print')
    side('#374149',x+dx*1.78,1.787,.046,.202,.027)
   }
   side('route',x-.581,3.19,.308,.103,.032,'print')
   if(i===0||i===count-1)side('access',x+Math.sign(x)*.906,2.97,.166,.166,.036,'print')
   side(cream,x,3.052,.159,.049,.027,'lamps')
   box(steel,x,.982,s*1.412,1.51,.052,.085,'metal')
   side('#f8c864',x,.988,1.36,.027,.047)
   if(i===count-1)continue
   const panes=count===3?3:2,step=(gap-doorWidth-.38)/panes
   const mid=x+gap/2
   if(!retro)side(rubber,mid,2.47,panes*step+.04,1.184,.008,'body',.085)
   for(let k=0;k<panes;k++){
    const X=mid+(k-(panes-1)/2)*step,w=step-(retro?.133:.04)
    side(dark,X,2.47,w,1.145,.012,'metal',.091)
    side('#879ca3',X,2.47,w-.086,1.049,.018,'glass',.074)
    seal(X,2.47,w-.018,1.123,.091,.039)
    side('#516875',X,2.86,w-.125,.146,.023,'metal',.032)
    box('#48565d',X,2.787,s*1.44,w-.063,.029,.023,'metal')
    if(retro)side(steel,X,1.885,w+.053,.045,.021)
   }
   if(i===0||i===count-2)side('led',mid,3.202,1.08,.238,.024,'print')
   side('serial',mid,1.225,.538,.129,.014,'print')
   for(const dx of [-1,1]){
    const a=mid+dx*(gap/2-.933)
    side(shade(base,.58),a,1.401,.017,.814,.012)
    for(const y of [1.031,1.763])side(steel,a+.057*dx,y,.027,.023,.018)
   }
   const inset=(gap-2.1-.706)/2
   for(const sign of sides)for(let j=0;j<3;j++){
    const x=mid+sign*(inset+.706)/2
    side(shade(steel,.8),x,1.14+.085*j,inset-.077,.019,.009)
    side(cream,x,1.156+.085*j,inset-.077,.009,.009)
   }
  }
  for(const sign of sides){
   side(dark,sign*8.257,2.045,.944,2.139,.012,'body',.053)
   side(base,sign*8.257,2.045,.898,2.096,.019)
   side(rubber,sign*8.257,2.476,.716,1.114,.022,'body',.085)
   side('#607981',sign*8.257,2.476,.638,1.03,.026,'glass',.067)
   seal(sign*8.257,2.476,.738,1.124,.089,.048)
   side('grille',sign*8.257,1.254,.518,.24,.021,'print')
   side('local',sign*8.257,3.177,.352,.137,.022,'print')
   box(steel,sign*7.615,2.108,s*1.434,.036,.714,.039,'metal')
   side(c,sign*8.257,1.671,.886,.24,.025)
   side(dark,sign*7.925,1.965,.051,.29,.032)
  }
 }
}

function cab({panel,face,box,rod,frame},r,s){
 const retro=r.cab==='Heritage',express=r.cab==='Panorama',c=r.color
 const dir=s>0?'X':'-X',w=retro?2.55:express?2.31:2.46
 const front=(t,u,y,width,h,d,kind='metal',cut=0)=>panel(t,s*(end+d),y,-s*u,width,h,dir,kind,cut)
 front(c,0,1.51,w,.99,.007,'metal',.123)
 front(express?rubber:dark,0,2.68,w,1.62,.014,'body',express?.31:.145)
 frame('#556068',s*(end+.036),2.68,0,w+.039,1.672,dir,.045,.02,express?.31:.145)
 const mask=express?1.86:1.992
 for(const sign of sides){
  const u=sign*(retro?.787:.539),pane=retro?.692:express?1.022:1.008
  front('#748b95',u,2.514,pane,1.032,.022,'glass',.099)
  frame('#48545a',s*(end+.042),2.514,-s*u,pane+.055,1.091,dir,.033,.017,.103)
  front('#344856',u,2.946,pane-.07,.089,.026,'metal',.029)
  rod(rubber,[s*9.374,2.029,-s*(u-.236)],[s*9.374,2.432,-s*(u+.135)],.015)
  rod(dark,[s*9.38,2.197,-s*(u-.09)],[s*9.38,2.619,-s*(u+.251)],.021)
  if(retro){
   const z=sign*.927
   rod(dark,[s*9.327,1.587,z],[s*9.4,1.587,z],.184,'metal',16)
   rod(cream,[s*9.4,1.587,z],[s*9.433,1.587,z],.121,'lamps',16)
  }else{
   const z=sign*.829
   front(rubber,z,1.582,.567,.372,.025,'body',.104)
   frame(steel,s*(end+.057),1.582,-s*z,.618,.421,dir,.04,.028,.11)
   front(cream,z,1.626,.424,express?.071:.134,.03,'lamps',.034)
   front('#ef603d',z,1.473,.273,.041,.039)
  }
  front(steel,sign*.851,1.111,.46,.052,.018)
  box('#515d66',s*9.273,.737,sign*.769,.328,.53,.816,'metal',[0,-s*sign*.149,0],.055)
  const yaw=-s*sign*.149
  panel('grille',s*(9.273+.167*Math.cos(yaw)),.739,sign*.769-s*.167*Math.sin(yaw),.453,.185,dir,'print',0,yaw)
  rod('#c9c7b9',[s*9.485,.436,sign*.238],[s*9.485,.715,sign*.343],.039)
  rod(steel,[s*9.485,.715,sign*.343],[s*9.26,.831,sign*.35],.036)
 }
 if(retro){
  front(dark,0,2.021,.866,2.131,.033)
  front(r.finish,0,2.021,.801,2.103,.039)
  front('#657b85',0,2.486,.674,1.011,.046,'glass',.073)
  frame(steel,s*(end+.074),2.486,0,.75,1.089,dir,.04,.022,.077)
  front(c,0,1.511,.804,.54,.044)
 }else{
  front(c,0,mask,express?1.964:2.191,.069,.034)
  // Tapered enamel chevron below the cab windows.
  for(const k of sides){
   const points=[[0,1.196],[.53,1.595],[.53,1.683],[0,1.334]].map(([u,y])=>[s*9.36,y,-s*k*u])
   face(cream,k>0?points:points.reverse(),'metal')
  }
 }
 front('led',0,3.232,1.285,.325,.048,'print')
 frame('#2e393f',s*(end+.066),3.232,0,1.344,.382,dir,.034,.016,.038)
 front('route',-.863,3.202,.42,.142,.047,'print')
 front('serial',.857,3.202,.424,.123,.047,'print')
 box(dark,s*9.331,.934,0,.139,.119,2.28,'metal')
}
function train(r){
 const kit=workshop(r)
 underframe(kit);carriage(kit,r);roof(kit,r)
 for(const s of sides)cab(kit,r,s)
 const model=kit.finish()
 // The glass, body shell, headlights and wipers all follow the same rake.
 const rake={Panorama:.134,Commuter:.061,Heritage:0}[r.cab]
 if(rake)for(const {geometry:g} of model.root.children){
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i)
   if(Math.abs(x)>8.87&&y>.96)p.setX(i,x-Math.sign(x)*(y-.96)*rake)
  }
  g.computeVertexNormals()
 }
 return model
}
registerType({
 id:'metro-train',tab:'Metro Trains',name:'Metro train',seed:4102,wear:.2,
 finish:'#dce5e6',color:'#008681',colors:['Body','Line colour'],
 fields:{cab:field('Cab',['Panorama','Heritage','Commuter']),livery:field('Livery',['Arrow','Twin stripe','Two-tone']),
  doors:field('Doors per side',['3','4']),roof:field('Roof',['Pantograph','Low profile']),stop:field('Destination',stops)},
 palette:['dce5e6 008681','f9ead0 aa2036','c4cdd2 1649ac','f4f3df e76421','c1ced6 9c265f','fff0ce 165849','dde2ee 502e77','c8d2d4 e4851a'],
 examples:[{},{seed:5309,cab:'Heritage',livery:'Two-tone',roof:'Low profile',finish:'#fff0cb',color:'#9e2237',stop:stops[1]},
  {seed:7215,cab:'Commuter',doors:'4',finish:'#b8c8d3',color:'#1659a9',livery:'Twin stripe',stop:stops[2]},
  {seed:6092,doors:'4',finish:'#faf0d8',color:'#ef651a',roof:'Low profile',stop:stops[3]}],
 dimensions:r=>[length,r.roof==='Pantograph'?4.6:4.01,2.922],footprint:()=>[length,2.922],
 plan:()=>({rail:{train:true}}),label:r=>r.cab+' · '+r.stop,build:train
})
