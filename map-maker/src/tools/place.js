import {Cells} from '../../../shared/cells.js'
import clip from 'polygon-clipping'
import {worldShape,assetKey} from '../categories.js'
import {railSnaps,mounted} from '../metro.js'
import {uid,add,sub,dot,normal,unit,mul,dist,angle,wrap,area,surface,rotate,transform} from '../math.js'

export function instance(asset,position){
 return {instanceId:uid(),category:asset.category,assetId:asset.assetId,assetKey:assetKey(asset),
   position,rotation:0,seed:asset.seed,generatorVersion:asset.generatorVersion}
}
export function bounds(shape){
 let x=Infinity,z=Infinity,right=-Infinity,end=-Infinity
 for(const poly of shape)for(const [a,b] of poly[0]){
   x=Math.min(x,a);z=Math.min(z,b);right=Math.max(right,a);end=Math.max(end,b)
 }
 return {x,z,right,end}
}
function overlaps(a,b){
 return a.x<b.right&&a.right>b.x&&a.z<b.end&&a.end>b.z
}
const plotBounds=new WeakMap()
function plotBox(poly){
 if(!plotBounds.has(poly))plotBounds.set(poly,bounds([poly]))
 return plotBounds.get(poly)
}
// A joined pair of bends shares an entire end edge. Trig roundoff at
// 45 degrees can turn it into a microscopic polygon. Test both sets of
// vertices against the socket plane before clipping a genuine crossing.
function separatedAtSocket(a,b){
 const rail=a.asset.silhouette.rail
 if(!rail?.connectors||!b.asset.silhouette.rail?.connectors)return false
 return rail.connectors.some(c=>{
   const origin=add(a.o.position,rotate(c.point,a.o.rotation))
   const axis=rotate([1,0],a.o.rotation+c.yaw)
   const beyond=(shape,sign)=>shape.every(([ring])=>ring.every(v=>sign*dot(sub(v,origin),axis)>=-1e-8))
   return beyond(a.shape,-1)&&beyond(b.shape,1)
 })
}
export function placed(doc,o){
 const asset=doc.assets[o.assetKey],shape=worldShape(asset,o,doc.wholePlots)
 return {o,asset,shape,box:bounds(shape)}
}
// Only memoize immutable editor snapshots. Generators append to their own arrays.
const indices=new WeakMap()
export function indexPlacements(items){
 const index=new Cells()
 for(const item of items){
   const {o,asset,box}=item
   const b={...box}
   for(const layer of ['plot','canopy']){
     const shape=asset.silhouette.layers[layer]
     if(!shape?.length)continue
     const extra=bounds(transform(shape,o))
     b.x=Math.min(b.x,extra.x);b.z=Math.min(b.z,extra.z)
     b.right=Math.max(b.right,extra.right);b.end=Math.max(b.end,extra.end)
   }
   index.add(item,b)
 }
 indices.set(items,index)
 return items
}
export function nearby(items,box){
 return indices.get(items)?.query(box)??items
}
export function problem(item,plots,others,medians=[],terrain){
 try{
   const {shape,box,o}=item
   if(o.category==='unit'&&!item.asset.record.buildingLot)return ''
   const fits=poly=>overlaps(box,plotBox(poly))&&surface(clip.difference(shape,[poly]))<1e-6
   const lamp=o.category==='prop'&&['street-l','street-t','lantern-garden','lantern-heritage'].includes(o.assetId)
   const supports=o.category==='prop'&&item.asset.silhouette.layers.supports
   const ground=o.category==='prop'&&['metro-ground','metro-bend'].includes(o.assetId)
   if(ground&&terrain){
     if(!terrain.land.some(fits))return 'Keep ground track on land'
     for(const road of terrain.routes){
       if(road.type!=='local'&&road.type!=='alley'&&surface(clip.intersection(shape,road.polys))>1e-6)
         return 'Use elevated track to cross a four-lane road'
     }
   }else if(supports){
     if(!supports.length&&terrain&&!terrain.land.some(fits))return 'Keep the bridge over mapped land'
     // The deck can cross a street. Only abutments and pier feet need land.
     for(const foot of transform(supports,o)){
       if(!plots.some(plot=>surface(clip.difference([foot],[plot]))<1e-6)&&
          !medians.some(plot=>surface(clip.difference([foot],[plot]))<1e-6))
         return 'Keep each metro pier and the ramp base on land or a divider'
     }
   }else if(!plots.some(fits)&&!(lamp&&medians.some(fits))&&
     !(item.asset.silhouette.rail?.train&&others.some(host=>mounted(item,host))))
     return lamp?'Keep the pole base completely on land or a raised divider':'Stay inside one plot, clear of roads'
   for(const other of nearby(others,box)){
     if(other.o.instanceId===o.instanceId||!overlaps(box,other.box))continue
     if(mounted(item,other)||mounted(other,item)||separatedAtSocket(item,other))continue
     if(surface(clip.intersection(shape,other.shape))>1e-6)return 'Placements cannot overlap'
   }
   return ''
 }catch{return 'Too close to a boundary. Move slightly and try again.'}
}
function edges(shape){
 const result=[]
 for(const [ring] of shape){
   const ccw=area(ring)>0
   for(let j=1;j<ring.length;j++){
     const a=ring[j-1],b=ring[j]
     if(dist(a,b)>.03)result.push(ccw?[a,b]:[b,a])
   }
 }
 return result
}
// Always evaluate against the free cursor pose. The snapped pose never feeds back
// into the next drag, so pulling away or pressing Alt restores the raw position.
export function magnet(doc,raw,others,plots,cam,previous,medians=[],terrain){
 const item=placed(doc,raw)
 if(raw.category==='unit')return
 if(item.asset.silhouette.rail)return railSnaps(item,others,cam,previous)
  .find(c=>!problem(placed(doc,c.pose),plots,others,medians,terrain))
 const moving=edges(item.shape)
 const choices=[],screen=p=>cam.project(p)
 const center=screen(raw.position)
 const corners=item.shape.flatMap(([ring])=>ring)
 const radius=Math.max(...corners.map(p=>dist(center,screen(p))))
 for(const other of others){
   if(other.o.instanceId===raw.instanceId)continue
   const {x,z,right,end}=other.box
   const nearest=[Math.max(x,Math.min(right,raw.position[0])),Math.max(z,Math.min(end,raw.position[1]))]
   if(dist(center,screen(nearest))>2*radius+24)continue
   edges(other.shape).forEach(([a,b],i)=>{
     const tangent=unit(sub(b,a)),n=normal(tangent),len=dist(a,b)
     moving.forEach(([c,d],j)=>{
       const delta=wrap(angle(tangent)-angle(sub(c,d)))
       if(Math.abs(delta)>9)return
       const align=v=>add(raw.position,rotate(sub(v,raw.position),delta))
       const C=align(c),D=align(d)
       const start=Math.max(0,dot(sub(D,a),tangent)),stop=Math.min(len,dot(sub(C,a),tangent))
       if(stop-start<Math.min(.6,len*.3,dist(c,d)*.3))return
       const correction=mul(n,dot(sub(a,C),n))
       const id=other.o.instanceId+':'+i+':'+j
       const sticky=previous===id
       const shift=dist(center,screen(add(raw.position,correction)))
       if(shift>(sticky?12:8))return
       let max=0
       for(const p of corners){
         max=Math.max(max,dist(screen(p),screen(add(align(p),correction))))
         if(max>(sticky?15:11))return
       }
       choices.push({id,motion:max,score:shift+.4*max-(sticky?3:0),
         line:[add(a,mul(tangent,start)),add(a,mul(tangent,stop))],
         pose:{...raw,rotation:wrap(raw.rotation+delta),position:add(raw.position,correction)}})
     })
   })
 }
 return choices.sort((a,b)=>a.score-b.score).find(c=>!problem(placed(doc,c.pose),plots,others,medians,terrain))
}
export function handle(item,cam){
 const {o,asset}=item
 const top=add(o.position,rotate([0,-asset.silhouette.depth/2],o.rotation))
 const pos=cam.project(top)
 return [pos,add(pos,mul(unit(sub(pos,cam.project(o.position))),27))]
}
