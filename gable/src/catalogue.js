import {groups,slotOffset} from './core.js'
import {generate} from './rules.js'
export function empty(){return {version:1,types:{}}}
export function state(db,t){
 const c=db.types[t.slug]??={number:t.number,high:0,rules:{...Object.fromEntries(Object.keys(groups).map(k=>[k,true])),...t.defaults},houses:[]}
 c.issued??={}
 return c
}
function identity(h){
 const {palette,weathering,...shape}=h.plan
 let hash=2166136261
 for(const ch of JSON.stringify(shape))hash=Math.imul(hash^ch.charCodeAt(0),16777619)
 return h.seed+'-'+(hash>>>0)
}
export function batch(db,t,seed){
 const c=state(db,t), fresh=[]
 for(let slot=0;slot<t.count;slot++){
   const n=c.high+slot+1,label=t.number+'.'+n,houseSeed=(seed+slotOffset(slot))>>>0
   const {plan,failures,attempt}=generate(t,houseSeed,slot,c.rules,fresh)
   fresh.push({id:t.slug+'-'+label,label,type:t.slug,seed:houseSeed,batchSeed:seed,slot,
     rules:{...c.rules},bookmarked:false,plan,failures,attempt})
 }
 c.high+=fresh.length
 for(const h of fresh)c.issued[h.id]=identity(h)
 c.houses=[...c.houses.filter(h=>h.bookmarked),...fresh]
}
export function restore(db,input){
 if(input?.version!==1||!input.types||typeof input.types!=='object'||Array.isArray(input.types))throw Error('Expected a Gable catalogue.')
 for(const key of Object.keys(input.types))if(!houseTypes.has(key))throw Error('Install the missing type first: '+key)
 const next=empty()
 for(const t of houseTypes.values()){
   // An unvisited type has no settings or ID history to merge.
   if(!Object.hasOwn(db.types,t.slug)&&!Object.hasOwn(input.types,t.slug))continue
   const old=state(db,t),c=state(input,t)
   if(c.number!==t.number||!Number.isSafeInteger(c.high)||c.high<0||!Array.isArray(c.houses)||!Object.keys(groups).every(k=>typeof c.rules[k]==='boolean'))throw Error('Invalid type record')
   const seen=new Set()
   for(const h of c.houses){
     const n=Number(h.label.split('.')[1])
     if(h.plan.weathering!==undefined&&(!Number.isInteger(h.plan.weathering)||h.plan.weathering<0||h.plan.weathering>100))
       throw Error('Invalid house weathering')
     if(!Number.isSafeInteger(n)||n<1||h.label!==t.number+'.'+n||h.id!==t.slug+'-'+h.label||h.type!==t.slug||seen.has(n)||
       !Number.isInteger(h.seed)||!Array.isArray(h.plan.blocks)||!Array.isArray(h.plan.holes)||!h.plan.plot?.every(Number.isFinite)||
       !Object.values(h.plan.palette).every(v=>/^#[0-9a-f]{6}$/i.test(v)))throw Error('Invalid house record')
     seen.add(n);c.high=Math.max(c.high,n)
     if(c.issued[h.id]!==identity(h)||old.issued[h.id]&&old.issued[h.id]!==identity(h))
       throw Error('Conflicting design for '+h.id+'. Import in a separate browser profile.')
   }
   for(const [id,value] of Object.entries(old.issued)){
     if(c.issued[id]&&c.issued[id]!==value)throw Error('Conflicting ID history for '+id+'. Import in a separate browser profile.')
     c.issued[id]=value
   }
   c.high=Math.max(c.high,old.high)
   next.types[t.slug]=c
 }
 return next
}
