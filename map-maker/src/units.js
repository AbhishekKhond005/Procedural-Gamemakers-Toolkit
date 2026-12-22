import {add,rotate} from './math.js'

// A saved unit owns a centred local map. Keep it intact during editing and
// compose its transforms only when calculating terrain or building the world.
export function expandUnits(doc){
 if(!doc.objects?.some(o=>o.category==='unit'))return doc
 const land=[...doc.land],roads=[...doc.roads],objects=[],assets={...doc.assets}
 for(const parent of doc.objects){
  if(parent.category!=='unit'){objects.push(parent);continue}
  const unit=assets[parent.assetKey].record.doc
  const point=p=>add(parent.position,rotate(p,parent.rotation))
  const key=id=>parent.instanceId+'/'+id
  for(const [from,to] of [[unit.land,land],[unit.roads,roads]])
   for(const f of from)to.push({...f,id:key(f.id),points:f.points.map(point)})
  for(const o of unit.objects){
   const assetKey=parent.assetKey+'/'+o.assetKey
   assets[assetKey]=unit.assets[o.assetKey]
   objects.push({...o,instanceId:key(o.instanceId),assetKey,position:point(o.position),
    rotation:o.rotation+parent.rotation,elevation:o.elevation??0})
  }
 }
 return {...doc,land,roads,objects,assets}
}
