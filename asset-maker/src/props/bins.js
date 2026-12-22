import {registerType} from '../registry.js'
import {field,workshop} from './kit.js'
import {denting,dents,dentLabel} from './dents.js'

function bin(record){
 const {turn,disc,rod,tube,finish}=workshop(record)
 const dent=dents(record,.75),count=[16,20,24][record.seed%3]
 disc('paint',[[.001,.014],[.202,.014],[.213,.019]],count*7)
 const profile=[[.213,.019]]
 for(let j=0;j<=44;j++){
  const y=.024+.696*j/44
  profile.push([.214+.046*y,y])
 }
 profile.push([.25,.734],[.247,.744],[.242,.742],[.241,.716])
 function shell(a,y,r){
  const flutes=Math.min(1,Math.max(0,Math.min(y-.083,.666-y)*28))
  return r+dent(a,y)+flutes*.011*(.5+.5*Math.cos(count*a))**2
 }
 turn('paint',profile,count*7,shell)
 for(const [r,y] of [[.222,.012],[.225,.068],[.25,.682],[.254,.738]]){
  turn('steel',[[r-.014,y-.011],[r-.003,y-.012],[r,y-.007],[r,y+.006],[r-.004,y+.011],[r-.014,y+.01]],72)
 }
 // Fold-down bail handles hang from riveted ears below the rolled rim.
 for(const side of [-1,1]){
  const x=side*.25
  for(const z of [-.058,.058]){
   rod('steel',.024,[x*.92,.614,z],[x*1.066,.614,z],0x8b9194)
   rod('steel',.009,[x*1.06,.614,z],[x*1.1,.614,z])
  }
  tube('steel',.008,[[x*1.08,.614,-.058],[x*1.18,.585,-.078],[x*1.21,.53,-.064],
   [x*1.21,.525,0],[x*1.21,.53,.064],[x*1.18,.585,.078],[x*1.08,.614,.058]])
 }
 if(record.lid==='Closed'){
  turn('stripe',[[.258,.711],[.266,.71],[.27,.713],[.27,.72],[.265,.723],[.265,.757],
   [.26,.772]],80)
  disc('stripe',[[.26,.772],[.227,.779],[.211,.798],[.204,.799],[.198,.796],[.163,.808],[.152,.818],
   [.145,.818],[.141,.814],[.113,.82],[.001,.821]],80)
  for(const x of [-.075,.075])rod('steel',.021,[x,.816,0],[x,.833,0])
  tube('steel',.01,[[-.075,.826,0],[-.075,.872,0],[-.06,.884,0],[0,.884,0],[.06,.884,0],[.075,.872,0],[.075,.826,0]])
 }
 return finish()
}
registerType({
 id:'garbage-bin',name:'Galvanized bin',tab:'Garbage Bins',seed:127,wear:.36,
 finish:'#979fa3',color:'#767f84',colors:['Body','Lid'],
 fields:{lid:field('Lid',['Closed','Open']),denting},
 palette:['9fa7ab 858f95','757c80 959ca1','b1b2ad 949996','646b71 485157','868885 b0b5b5'],
 examples:[{},{seed:319,lid:'Open',denting:'Heavy',wear:.88,finish:'#757c80'},
  {seed:18,denting:'None',wear:.09,finish:'#b4b6b4',color:'#a4a7a6'}],
 dimensions:r=>[.63,r.lid==='Closed'?.896:.749,.54],footprint:()=>[.51,.51],
 label:r=>r.lid+' bin · '+dentLabel(r),build:bin
})
