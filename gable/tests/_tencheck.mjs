import '../src/registry.js'
import '../types/tenements.js'
import {batch,empty,state} from '../src/catalogue.js'
import {generate} from '../src/rules.js'
const t=houseTypes.get('tenements'),db=empty(),c=state(db,t)
let bad=0, fails={}
for(let seed=0;seed<200;seed++){
  batch(db,t,seed)
  for(const h of c.houses){
    if(h.failures?.length){bad++;for(const f of h.failures)fails[f]=(fails[f]||0)+1}
    if(!t.viable(h.plan)){bad++;fails.viable=(fails.viable||0)+1}
    const p=h.plan
    if(seed<2) console.log(h.label,p.title,p.w,p.d,p.tenements.floors,'holes',p.holes.length,'frontUse',p.tenements.frontUse)
  }
}
console.log('bad',bad,fails)
let gen=0
for(let seed=0;seed<50;seed++) for(let slot=0;slot<4;slot++){try{generate(t,seed,slot,{},[]);gen++}catch(e){console.log('ERR',seed,slot,e.message)}}
console.log('generated',gen)
