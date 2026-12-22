import {registerExtensionType} from '../src/registry.js'
import {field,workshop,tau} from '../src/props/kit.js'
import {TorusGeometry} from '../../gable/node_modules/three/build/three.module.js'

const enamel=['d2cec0 525653','808d7c 424c44','a2adb1 48515a','b99a56 564738','646e69 353939']
const sizes={Small:.8,Medium:1,Large:1.22}
const mounting=field('Clearance',['Flush base','1 m','2 m'])
const handed=field('Service side',['Right','Left'])
const dark=0x555555

// Model in metres with the service face toward +Z. Bake size and clearance
// into the meshes so instancing and standalone exports use the same origin.
function utility(id,name,tab,fields,measure,draw,example,palette=enamel){
 function layout(r){
  const scale=sizes[r.size],lift=parseInt(r.mount)||0
  const [w,h,d]=measure(r)
  return {w,h,d,scale,lift,side:r.side==='Left'?-1:1}
 }
 function dimensions(r){
  const {w,h,d,scale,lift}=layout(r)
  return [w*scale,h*scale+lift,d*scale]
 }
 registerExtensionType({
  id,name,tab,seed:368,wear:.26,finish:'#'+palette[0].split(' ')[0],color:'#'+palette[0].split(' ')[1],
  colors:['Enamel','Trim'],palette,fields:{size:field('Size',Object.keys(sizes),'Medium'),...fields},
  examples:[{},{seed:729,size:'Large',wear:.56,finish:'#'+palette[1].split(' ')[0],color:'#'+palette[1].split(' ')[1],...example}],
  label:r=>r.size+' '+r.shape.toLowerCase()+' '+name.toLowerCase(),
  dimensions,footprint:r=>{const [w,,d]=dimensions(r);return [w,d]},
  build(r){
   const kit=workshop(r),params=layout(r)
   draw(kit,r,params)
   const model=kit.finish()
   for(const mesh of model.root.children){
    const s=params.scale
    mesh.geometry.scale(s,s,s).translate((kit.offsetX??0)*s,params.lift,0)
   }
   return model
  }
 })
}

function screws({rod},x,y,z,w,h){
 for(const i of [-1,1])for(const j of [-1,1]){
  const a=x+i*w/2,b=y+j*h/2
  rod('steel',.006,[a,b,z-.002],[a,b,z+.004],0xaaaaaa,6)
 }
}

function louvers({box},x,y,z,w,h,vertical=false){
 box('stripe',[w,h,.012],[x,y,z+.006],.004,dark)
 const span=vertical?w:h,n=Math.max(4,Math.round(span/.044)),pitch=span/n
 for(let i=0;i<n;i++){
  const offset=(i+.5)*pitch-span/2
  const g=box('paint',[vertical?pitch*.77:w-.012,vertical?h-.012:pitch*.77,.012],[0,0,0],.003)
  if(vertical)g.rotateY(-.48)
  else g.rotateX(-.48)
  g.translate(x+(vertical?offset:0),y+(vertical?0:offset),z+.021)
 }
}

function fan({rod,box,add},x,y,z,seed){
 rod('stripe',.232,[x,y,z],[x,y,z+.014],dark,48)
 for(let i=0;i<5;i++){
  const a=i*tau/5+seed%17
  box('stripe',[.108,.173,.009],[.024,.123,0],.004,0xbcbcbc).rotateZ(a).translate(x,y,z+.019)
 }
 for(let i=0;i<24;i++){
  const a=tau*i/24
  rod('steel',.0027,[x,y,z+.03],[x+.225*Math.cos(a),y+.225*Math.sin(a),z+.03],0x999999,6)
 }
 for(const radius of [.082,.153,.224])
  add('steel',new TorusGeometry(radius,radius>.2?.009:.003,6,48).translate(x,y,z+.031),0xaaaaaa)
 rod('paint',.041,[x,y,z+.024],[x,y,z+.044],0xffffff,24)
}

utility('wall-condenser','Condenser','AC Units',{
 shape:field('Fans',['Single','Twin']),side:handed,mount:mounting
},r=>[.9,r.shape==='Twin'?1.24:.72,.4],(kit,r,{h,side:s})=>{
 const {box,rod,tube}=kit
 for(const i of [-1,1]){
  const x=i*.28
  box('stripe',[.044,.32,.026],[x,.16,-.187],.003)
  box('stripe',[.044,.026,.35],[x,.167,-.025],.003)
  rod('stripe',.014,[x,.024,-.18],[x,.16,.087])
 }
 box('paint',[.78,h-.18,.31],[-s*.06,(h+.18)/2,0],.016)
 for(let j=0;j<(r.shape==='Twin'?2:1);j++)fan(kit,-s*.18,.45+j*.52,.155,r.seed+j)
 const x=s*.205
 box('paint',[.193,h-.245,.014],[x,(h+.18)/2,.158],.006,0xeaeaea)
 louvers(kit,x,(h+.18)/2,.165,.158,h-.34)
 screws(kit,x,(h+.18)/2,.165,.165,h-.28)
 for(const y of [.31,.375]){
  tube('stripe',.013,[[s*.32,y,0],[s*.403,y,0],[s*.432,y,-.056],[s*.432,y,-.2]])
  rod('steel',.021,[s*.33,y,0],[s*.366,y,0],0xffffff,8)
 }
},{shape:'Twin',side:'Left'})

utility('service-panel','Service box','Service Boxes',{
 shape:field('Case',['Tall','Wide','Square']),side:handed,feed:field('Feed',['Conduit','Cables'])
},r=>[r.shape==='Wide'?.58:.36,(r.shape==='Tall'?.55:r.shape==='Wide'?.29:.36)+(r.feed==='Conduit'?.86:.18),.19],
(kit,r,{w,h,side:s})=>{
 const {box,rod,tube}=kit
 const b=r.feed==='Conduit'?.86:.18,y=(b+h)/2
 box('paint',[w-.016,h-b-.018,.146],[0,y,-.022],.008)
 box('stripe',[w-.026,h-b-.035,.009],[0,y,.053],.003)
 box('paint',[w-.036,h-b-.046,.018],[0,y,.065],.005)
 box('paint',[w,.018,.19],[0,h-.009,0],.004)
 box('stripe',[.042,.033,.021],[-s*(w/2-.047),y,.084],.004)
 box('steel',[.078,.034,.003],[s*(w/2-.073),h-.069,.075])
 for(const a of [-1,1])box('steel',[.012,.043,.014],[s*(w/2-.018),y+a*(h-b)*.29,.07],.003)
 if(r.feed==='Conduit'){
  const x=s*(w/2-.045)
  rod('paint',.03,[x,0,-.061],[x,b+.02,-.061])
  for(const t of [.035,.43,.815])rod('stripe',.034,[x,t-.014,-.061],[x,t+.014,-.061])
 }
 for(let i=0;i<3;i++){
  const x=s*(i*.036-.09),end=r.feed==='Conduit'?b-.13:.009
  tube('stripe',.009,[[x,b+.018,0],[x,end+.03,0],[x,end,-.024],[x,end,-.095]])
 }
},{shape:'Wide',side:'Left',feed:'Cables',finish:'#c5a356'})

utility('switch-cabinet','Utility cabinet','Cabinets',{
 shape:field('Doors',['Double','Single']),vent:field('Louvers',['Horizontal','Vertical'])
},r=>[r.shape==='Double'?1.02:.61,1.62,.558],(kit,r,{w,h})=>{
 const {box}=kit,n=r.shape==='Double'?2:1,dw=(w-.05)/n
 box('paint',[w-.084,.48,.46],[0,.24,0],.009,0xbebebe)
 box('stripe',[w-.06,.042,.48],[0,.48,0],.004)
 box('paint',[w-.02,1.096,.48],[0,1.042,-.02],.01)
 box('paint',[w,.032,.558],[0,h-.016,0],.006)
 box('stripe',[w-.04,1.073,.012],[0,1.042,.222],.003,dark)
 for(let i=0;i<n;i++){
  const x=(i-(n-1)/2)*dw
  box('paint',[dw-.008,1.06,.019],[x,1.042,.235],.006)
  louvers(kit,x,1.32,.244,dw-.12,.224,r.vent==='Vertical')
  for(const y of [.66,1.44])box('steel',[.012,.068,.014],[x+(i?1:-1)*(dw/2-.007),y,.24],.003)
 }
 const x=n===2?-.032:w/2-.069
 box('stripe',[.029,.112,.024],[x,1,.257],.005)
 box('steel',[.013,.064,.012],[x,1.008,.263],.003)
},{shape:'Single',vent:'Vertical'},[enamel[1],enamel[2],enamel[0],enamel[4]])

utility('wall-louver','Wall vent','Vents',{
 shape:field('Frame',['Square','Wide','Tall']),vent:field('Louvers',['Horizontal','Vertical']),mount:mounting
},r=>[r.shape==='Wide'?.75:.42,r.shape==='Tall'?.65:.42,.08],(kit,r,{w,h})=>{
 kit.box('paint',[w,h,.046],[0,h/2,-.017],.007)
 louvers(kit,0,h/2,.006,w-.054,h-.054,r.vent==='Vertical')
 screws(kit,0,h/2,.006,w-.028,h-.028)
},{shape:'Wide',vent:'Vertical'},[enamel[4],...enamel])

utility('utility-pipe','Pipe','Pipes',{
 shape:field('Bend',['Gooseneck','Guard','Elbow']),side:field('Direction',['Right','Left'])
},r=>[r.shape==='Guard'?1.2:r.shape==='Gooseneck'?.377:.42,r.shape==='Guard'?.33:1.21,.19],(kit,r,{w,h,side:s})=>{
 const {rod,tube}=kit,guard=r.shape==='Guard',elbow=r.shape==='Elbow'
 const x=s*(guard?w/2-.095:.115),radius=guard?.13:.115,y=h-(elbow?.052:guard?.047:.046)-radius
 function foot(a){
  rod('paint',.046,[a,0,0],[a,y,0],0xffffff,24)
  rod('stripe',.095,[a,0,0],[a,.019,0],0xffffff,24)
  rod('stripe',.055,[a,.018,0],[a,.062,0])
  for(const i of [-1,1])for(const j of [-1,1])
   rod('steel',.008,[a+i*.054,.017,j*.054],[a+i*.054,.03,j*.054],0xffffff,6)
 }
 function bend(a,dir){
  const points=[]
  for(let i=0;i<=10;i++){
   const t=i*tau/40
   points.push([a+dir*radius*(1-Math.cos(t)),y+radius*Math.sin(t),0])
  }
  tube('paint',.046,points)
 }
 foot(-x)
 bend(-x,s)
 if(guard){
  foot(x)
  for(const offset of [.23,.29]){
   const a=x-s*offset
   rod('stripe',.047,[a-.016,h-.046,0],[a+.016,h-.046,0])
  }
  bend(x,-s)
  rod('paint',.046,[-x+s*radius,h-.046,0],[x-s*radius,h-.046,0])
 }else{
  if(elbow)rod('paint',.046,[0,y+radius,0],[x+s*.076,y+radius,0])
  else bend(x,-s)
  const p=elbow?[x+s*.076,y+radius,0]:[x,y-.19,0],axis=elbow?0:1
  const at=d=>p.map((v,i)=>i===axis?v+d*(elbow?s:-1):v)
  if(!elbow)rod('paint',.046,[x,y,0],p)
  rod('stripe',.052,at(-.013),at(.018))
  rod('stripe',.04,at(.018),at(.019),0x333333)
  if(!elbow){
   // Centre the unequal flange and outlet over the plan rectangle.
   kit.offsetX=s*.0215
  }
 }
},{shape:'Guard',side:'Left'},['776052 493c36','c29742 594931',...enamel])



