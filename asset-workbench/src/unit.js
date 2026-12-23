import clip from 'polygon-clipping'
import {bounds} from '../../map-maker/src/tools/place.js'
import {transform,sub} from '../../map-maker/src/math.js'
import {unitMetadata} from '../../shared/units.js'
import {validateUnit} from '../../map-maker/src/files.js'

export function compose(source,id,name,buildingLot=false){
 if(!source.land.length)throw Error('Draw land before saving a unit.')
 const shapes=source.land.map(l=>[l.points])
 let height=0
 for(const o of source.objects){
  const s=source.assets[o.assetKey].silhouette
  // A crown can reach over a fence without enlarging or recentering the lot.
  if(!buildingLot||o.category!=='tree')shapes.push(transform(s.layers.plot,o))
  height=Math.max(height,(o.elevation??0)+(s.height??source.assets[o.assetKey].record.height??0))
 }
 const outline=clip.union(...shapes)
 const {x,z,right,end}=bounds(outline),center=[(x+right)/2,(z+end)/2]
 const shift=p=>sub(p,center)
 const feature=f=>({...f,points:f.points.map(shift)})
 const objects=source.objects.map(o=>({...o,position:shift(o.position)}))
 const doc={land:source.land.map(feature),roads:source.roads.map(feature),objects,
  assets:Object.fromEntries(objects.map(o=>[o.assetKey,source.assets[o.assetKey]]))}
 const plot=outline.map(poly=>poly.map(ring=>ring.map(shift)))
 return validateUnit({category:'unit',assetId:id,seed:0,generatorVersion:'workbench/1',record:{name,doc},
  silhouette:{...unitMetadata,id,width:right-x,depth:end-z,height,layers:{plot,footprint:plot}}})
}

const prefix='workbench.unit.1.'
export function library(){
 if(globalThis.cityProject)return globalThis.cityProject.get('units').map(validateUnit).sort((a,b)=>a.record.name.localeCompare(b.record.name))
 const items=[]
 for(let i=0;i<localStorage.length;i++){
  const key=localStorage.key(i)
  if(key.startsWith(prefix))try{items.push(validateUnit(JSON.parse(localStorage.getItem(key))))}
  catch(e){console.warn('Cannot load saved unit',key,e)}
 }
 return items.sort((a,b)=>a.record.name.localeCompare(b.record.name))
}
export function storeUnit(unit){
 if(globalThis.cityProject)return globalThis.cityProject.save('units',unit)
 localStorage.setItem(prefix+unit.assetId,JSON.stringify(unit))
}
export function publish(){
 const send=()=>parent.postMessage({channel:'workbench/1',items:library()},'*')
 window.addEventListener('storage',send)
 window.addEventListener('message',e=>{if(e.source===parent&&e.data==='refresh')send()})
 send()
}
