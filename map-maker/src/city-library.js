import '../../gable/src/registry.js'
import '../../gable/types/suburban.js'
import '../../gable/types/apartments.js'
import '../../gable/types/jewelry-shop-counteres.js'
import '../../gable/types/petrol-pumps.js'
import '../../gable/types/construction-sites.js'
import {empty,batch,state} from '../../gable/src/catalogue.js'
import {draft} from '../../gable/src/core.js'
import {build} from '../../gable/src/model.js'
import {silhouette} from '../../gable/src/map.js'
import {generate,families} from '../../grove/src/tree.js'
import {assetOf} from '../../grove/src/asset.js'
import {plantGroup} from '../../grove/src/families.js'
import {starter} from '../../asset-maker/src/assets.js'
import {houseGroups} from './categories.js'

// Narrow two-storey houses use Gable's standard walls, openings, roofs
// and palette. Save the complete plan so World Maker needs no new model.
function townhouse(record){
 const plan=draft({plan:({random,pick})=>({
  title:'Townhouse',townhouse:true,w:7.8+random()*1.2,d:7.5+random(),
  entry:pick([-1.4,1.4]),entryDepth:1.2,pitch:.42,upper:'full',
  roofForm:pick(['gable','flat','hip']),parking:'none',parkingSide:1,
  garage:0,sideDoor:false,dormers:[],fenceStyle:'none',doorStyle:'craftsman',windowStyle:'sash'
 })},record.seed,record.slot)
 plan.plot=[plan.w+1.8,plan.d+6.5]
 return {...record,id:'townhouse-'+record.seed,plan}
}

// Private batches keep generation independent of saved catalogues. Only plan
// snapshots enter the map. No thumbnail, renderer or localStorage is needed.
export async function cityLibrary(seed,extras=[],progress=()=>{},adaptive=false){
 const assets=starter().items.map(i=>i.asset)
 for(const type of houseTypes.values()){
  await progress(type.name)
  const db=empty(),items=[],seenSizes=new Set()
  const count=type.slug==='suburban'?3:type.slug==='apartments'||adaptive&&type.slug==='construction-sites'?2:1
  const fuel=type.slug==='petrol-pumps'
  for(let i=0;i<(fuel?25:count);i++){
   if(fuel&&seenSizes.size===(adaptive?6:3))break
   batch(db,type,(seed+Math.imul(i+type.number,0x9e3779b9))>>>0)
   const records=state(db,type).houses.slice()
   if(type.slug==='suburban')records.push(...records.slice(0,4).map(townhouse))
   for(const record of records){
    const station=record.plan.station
    if(station){
     const variant=station.pumps.length+(station.flow.through?'-through':'-return')
     if(!adaptive&&station.flow.through||seenSizes.has(variant))continue
     seenSizes.add(variant)
    }
    const model=build(record.plan,record.seed)
    items.push({record,planView:silhouette(record,model)})
    model.root.traverse(m=>{if(m.isMesh)m.geometry.dispose()})
    for(const material of Object.values(model.mats))material.dispose()
   }
  }
  const group={name:type.name,slug:type.slug,items}
  assets.push(...houseGroups({generatorVersion:'gable/1.1.0',groups:[group]})[0].items.map(i=>i.asset))
 }
 await progress('Trees')
 for(const [i,[family,[height]]] of Object.entries(families).entries()){
   const compact=plantGroup(family)
   if(compact&&!adaptive)continue
   const tree=generate({family,height:Math.min(10,height),spread:compact?1:.92,density:compact ? .72 : .29,size:compact?1.1:1.3,
   season:'Summer',seed:(seed+Math.imul(i+1,0x85ebca6b))>>>0})
  assets.push(assetOf(tree))
  for(const m of tree.children){m.geometry.dispose();m.material.dispose()}
 }
 if(adaptive)for(const [i,family] of ['Poplar','Birch','Maple'].entries()){
   const tree=generate({family,height:4+i*.4,spread:.76,density:.46,size:1.15,
     season:'Summer',seed:(seed+Math.imul(i+31,0x85ebca6b))>>>0})
   assets.push(assetOf(tree))
   for(const m of tree.children){m.geometry.dispose();m.material.dispose()}
 }
 return assets.concat(extras)
}
