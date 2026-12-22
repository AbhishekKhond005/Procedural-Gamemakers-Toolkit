import {registerType} from '../registry.js'
import {field,workshop} from './kit.js'
import {dents,denting,dentLabel} from './dents.js'

function barrel(record){
 const {turn,disc,rod,finish}=workshop(record)
 const dent=dents(record,.89)
 const shape=(a,y,r)=>r+dent(a,y)
 const bands={Twin:[[.144,.218],[.67,.744]],Center:[[.352,.54]],Triple:[[.1,.14],[.402,.49],[.75,.79]]}[record.stripes]
 // Sample identical radius functions at stripe boundaries, including dents.
 const cuts=[.016,...bands.flat(),.874]
 for(let i=1;i<cuts.length;i++){
  const lo=cuts[i-1],hi=cuts[i],steps=Math.ceil((hi-lo)/.019)
  const profile=Array.from({length:steps+1},(_,j)=>[.285,lo+(hi-lo)*j/steps])
  turn(i%2?'paint':'stripe',profile,80,shape)
 }
 for(const y of [.285,.605]){
  turn('paint',[[-.03,.284],[-.019,.288],[-.011,.297],[-.005,.299],[.005,.299],[.011,.297],
   [.019,.288],[.03,.284]].map(([dy,r])=>[r,y+dy]),80,shape)
 }
 for(const top of [false,true]){
  const lip=[[.28,0],[.289,0],[.294,.005],[.294,.017],[.29,.024],[.284,.026],[.279,.017],[.275,.015]]
  const cap=[[.001,.021],[.225,.021],[.238,.027],[.25,.027],[.259,.017],[.281,.017]]
  turn('steel',top?lip.map(([r,y])=>[r,.89-y]).reverse():lip,80)
  disc('paint',top?cap.map(([r,y])=>[r,.89-y]).reverse():cap,80)
 }
 // Two recessed bung sockets and hex plugs with a raised key across each.
 for(const sign of [-1,1]){
  const x=.173*sign,r=sign>0?.039:.023
  rod('steel',r,[x,.865,0],[x,.878,0],0x999da2,32)
  rod('steel',r*.8,[x,.877,0],[x,.883,0],0xc4bca7,6)
  rod('steel',r*.58,[x,.882,0],[x,.884,0],0x4b4b4b,16)
  rod('steel',.004,[x-r*.52,.884,0],[x+r*.52,.884,0])
 }
 return finish()
}
registerType({
 id:'metal-barrel',name:'Steel drum',tab:'Metal Barrels',seed:758,wear:.42,
 finish:'#16263a',color:'#ffac19',colors:['Body','Stripes'],
 fields:{stripes:field('Stripes',['Twin','Center','Triple']),denting},
 palette:['18283a fbb11e','262627 ff511f','163c3d d8f53c','302439 24e8e7','31242a ffe566','0f2439 fc403d'],
 examples:[{},{seed:42,stripes:'Center',denting:'Heavy',finish:'#252224',color:'#ff5024',wear:.85},
  {seed:178,stripes:'Triple',denting:'None',finish:'#163638',color:'#dcff4a',wear:.12}],
 dimensions:[.65,.89,.65],footprint:()=>[.598,.598],
 label:r=>r.stripes+' · '+dentLabel(r),build:barrel
})
