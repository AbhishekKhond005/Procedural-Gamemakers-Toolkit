import {paint,transform} from './math.js'

export const categories=new Map()
export function registerCategory(def){
 if(!def.id||categories.has(def.id)||!def.shape||!def.draw)throw Error('Invalid or duplicate category')
 categories.set(def.id,def)
}
export function category(asset){
 const def=categories.get(asset.category)
 if(!def)throw Error('Unknown category: '+asset.category)
 return def
}
// Use the stored plot coordinates so parking markings follow rotation and camera tilt.
function apartmentParking(ctx,asset,project){
 const p=asset.record?.plan,a=p?.apartments
 if(!a)return
 if(p.parking==='basement'){
   const {drivewayEdge:[x,z]}=asset.silhouette.anchors
   const arrow=[[x-.32,z-2],[x+.32,z-2],[x+.32,z-5],[x+1.25,z-5],
     [x,z-7],[x-1.25,z-5],[x-.32,z-5],[x-.32,z-2]]
   paint(ctx,[[arrow]],project,'#274b67')
   return
 }
 const spaces=a.bays.map(({x,z,across})=>{
   const w=across?2.5:1.28,d=across?1.28:2.5
   return [[[x-w,z-d],[x+w,z-d],[x+w,z+d],[x-w,z+d],[x-w,z-d]]]
 })
 if(spaces.length)paint(ctx,spaces,project,'#759bad','#eefaff',.9)
}
export function renderPlan(ctx,asset,project,{invalid=false,selected=false,card=false}={}){
 const layers=asset.silhouette.layers
 const color=invalid?'#ff656a':selected?'#70ffdf':'#e2faff'
 paint(ctx,layers.plot,project,card?'#194e75':invalid?'#ed37404a':'#1b517635',card?'#cdefff':color,card?1:.75)
 paint(ctx,layers.driveway,project,'#98b5c6')
 apartmentParking(ctx,asset,project)
 paint(ctx,layers.paths,project,'#ffc678')
 paint(ctx,layers.house,project,invalid?'#de4959':'#73bacd')
 paint(ctx,layers.footprint,project,color,'#1c5a7a',.8)
 if(layers.fence)paint(ctx,layers.fence,project,'#b0cadf')
 if(layers.gates)paint(ctx,layers.gates,project,'#ffa951')
 if(selected||invalid)paint(ctx,layers.footprint,project,null,color,2)
}
registerCategory({
 id:'house',name:'Houses',
 shape:(asset,lots)=>lots?asset.silhouette.layers.plot:asset.silhouette.layers.footprint,
 draw:renderPlan
})
export const worldShape=(asset,o,lots)=>transform(category(asset).shape(asset,lots),o)
export function assetKey(a){
 // Pin each distinct version of a design, including palette edits.
 let hash=2166136261
 for(const c of JSON.stringify([a.generatorVersion,a.record,a.silhouette]))hash=Math.imul(hash^c.charCodeAt(0),16777619)
 return a.category+':'+a.assetId+'@'+(hash>>>0).toString(16)
}
export function houseGroups(message){
 return message.groups.map(t=>({name:t.name,slug:t.slug,category:'house',
  items:t.items.map(({record,planView,image})=>{
   const {bookmarked,...recipe}=record
   const asset={category:'house',assetId:record.id,seed:record.seed,generatorVersion:message.generatorVersion,
     record:recipe,silhouette:planView}
   return {asset,image,bookmarked,label:t.name+' '+record.label,title:record.plan.title}
  }).sort((a,b)=>Number(b.bookmarked)-Number(a.bookmarked))
 }))
}
