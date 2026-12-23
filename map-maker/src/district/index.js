import {blank} from '../files.js'
import {instance,placed,problem,indexPlacements} from '../tools/place.js'
import {derive,withEntrances} from '../tools/road.js'
import {expandUnits} from '../units.js'
import {stream,streets,metro} from './network.js'
import {parcels,infill} from './parcels.js'
import {passages} from './alleys.js'
import {dressLot,canDress} from './lot.js'
import {furnish} from './services.js'
import {fnv1a} from '../../../shared/core/random.js'
import {wrap} from '../math.js'
import {Cells} from '../../../shared/cells.js'

function plan(options,assets){
 const {size,rows,seed}=options
 if(![size,rows].every(n=>Number.isInteger(n)&&n>=1&&n<=6))throw Error('Use 1 to 6 rows and columns.')
 const groups=new Map()
 for(const a of assets){
  const key=a.category==='tree'?'tree':a.record.plan?.townhouse?'townhouse':a.record.type
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(a)
 }
 const pool=k=>groups.get(k)||[]
 const doc=blank()
 doc.wholePlots=true
 const network=streets(doc,options),{blocks}=network
 const rail=metro(doc,network,options,pool)
 const theme=parcels(doc,blocks,rail,options,pool)
 passages(doc,blocks,rail,seed)
 infill(blocks,rail,pool,theme,seed)
 const geo=derive(doc),items=new Cells(14),units=new Map()
 for(const track of rail)items.add(track,track.box)
 function put(asset,position,rotation=0){
  if(!asset)return false
  const o=instance(asset,position)
  o.instanceId='city-'+doc.objects.length;o.rotation=rotation
  doc.assets[o.assetKey]=asset
  const item=placed(doc,o)
  if(problem(item,geo.plots,items.query(item.box),geo.medians,geo))return false
  items.add(item,item.box);doc.objects.push(o)
  return true
 }
 for(const b of blocks){
  const r=stream(seed,'details-'+b.id)
  for(const lot of b.lots){
   const a=lot.asset
   let choice=a
   if(canDress(a)){
    if(!units.has(a))units.set(a,[])
    const variants=units.get(a),slot=Math.floor(r()*3)
    choice=variants[slot]??=dressLot(a,assets,fnv1a('variant-'+slot,seed))||a
   }
   if(!put(choice,lot.position,lot.rotation))throw Error('Invalid lot in '+b.id+' at '+lot.position.join(', '))
  }
 }
 furnish({doc,blocks,rail,seed,assets,pool,put,geo})
 doc.assets=Object.fromEntries(doc.objects.map(o=>[o.assetKey,doc.assets[o.assetKey]]))
 return {doc,geo:withEntrances(geo,expandUnits(doc)),theme}
}

export function generateDistrict(options,assets){
 for(let attempt=0;attempt<4;attempt++){
  try{
   const settings={density:0,theme:'mixed',transit:'auto',rows:options.size,...options,
    seed:(options.seed+Math.imul(attempt,0x85ebca6b))>>>0}
   // Run rail along the long axis. A tall, narrow map still gets a full
   // route. Quarter turns keep every saved socket in the same frame.
   const turn=settings.rows>settings.size
   if(turn)[settings.size,settings.rows]=[settings.rows,settings.size]
   const result=plan(settings,assets)
   if(turn){
    const {doc}=result
    for(const k of ['land','roads'])doc[k]=doc[k].map(f=>({...f,points:f.points.map(([x,z])=>[z,-x])}))
    for(const o of doc.objects){
     o.position=[o.position[1],-o.position[0]]
     o.rotation=wrap(o.rotation+90)
    }
    result.geo=derive(doc)
   }
   const {doc,geo}=result
   const all=indexPlacements(doc.objects.map(o=>placed(doc,o)))
   for(const item of all){
    const issue=problem(item,geo.plots,all,geo.medians,geo)
    if(issue)throw Error('Invalid lot or track '+item.o.instanceId+': '+issue)
   }
   return result
  }catch(error){
   if(attempt===3||!(error instanceof RangeError||/ring|segment|polygon|rail corridor|invalid lot/i.test(error.message)))throw error
  }
 }
}
