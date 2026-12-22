import {registerType} from '../registry.js'
import {field,workshop} from './kit.js'

const radii={Slim:.067,Standard:.087,Heavy:.111}
function bollard(record){
 const {turn,disc,rod,finish}=workshop(record)
 const r=radii[record.gauge],h=1.02+(r-.087)*2
 const b=r+.066
 // Welded foot plate with four anchor nuts on washers.
 disc('paint',[[.001,0],[b-.004,0],[b,.004],[b,.021],[b-.004,.026],[r+.01,.026],[r,.036]],48)
 for(let i=0;i<4;i++){
  const x=(i%2?1:-1)*(r+.032)*Math.SQRT1_2,z=(i<2?1:-1)*(r+.032)*Math.SQRT1_2
  for(const [radius,start,end,sides] of [[.02,.025,.03,16],[.015,.03,.044,6],[.009,.044,.05,12]])
   rod('steel',radius,[x,start,z],[x,end,z],0xffffff,sides)
 }
 turn('steel',[[r,.03],[r+.007,.036],[r+.007,.041],[r,.047]])
 const bands={Double:[.69,.742,.793,.845],Wide:[.69,.82],Plain:[]}[record.bands]
 const cuts=[.03,...bands,h-.056]
 for(let i=1;i<cuts.length;i++){
  turn(i%2?'paint':'stripe',[[r,cuts[i-1]],[r,cuts[i]]])
 }
 turn('steel',[[r-.001,h-.06],[r+.002,h-.057],[r+.002,h-.053],[r,h-.052]])
 disc('paint',[[r,h-.056],[r,h-.04],[r*.97,h-.028],[r*.86,h-.018],[r*.68,h-.009],[r*.4,h-.003],[.001,h]])
 return finish()
}
registerType({
 id:'pipe-bollard',name:'Pipe bollard',tab:'Bollards',seed:524,wear:.33,
 finish:'#ffb400',color:'#242429',colors:['Pipe','Bands'],
 fields:{gauge:field('Pipe',['Slim','Standard','Heavy'],'Standard'),bands:field('Bands',['Double','Wide','Plain'])},
 palette:['ffbb00 191b1f','ee351d f9ede1','0085f7 ebfeff','9ee800 252231','ff6413 fcf8ed','eb1763 ffffff'],
 examples:[{},{seed:53,gauge:'Heavy',bands:'Wide',wear:.83,finish:'#f53819',color:'#fff4db'},
  {seed:142,gauge:'Slim',bands:'Plain',finish:'#0674da',wear:.06},{seed:198,finish:'#94db06',wear:.57}],
 dimensions:r=>[2*radii[r.gauge]+.132,1.02+2*(radii[r.gauge]-.087),2*radii[r.gauge]+.132],
 footprint:r=>Array(2).fill(2*radii[r.gauge]+.132),
 label:r=>r.gauge+' pipe · '+r.bands.toLowerCase(),build:bollard
})
