import clip from 'polygon-clipping'
import {worldShape,assetKey} from '../categories.js'
import {uid,add,sub,dot,normal,unit,mul,dist,angle,wrap,area,surface,rotate} from '../math.js'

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
export function placed(doc,o){
 const asset=doc.assets[o.assetKey],shape=worldShape(asset,o,doc.wholePlots)
 return {o,asset,shape,box:bounds(shape)}
}
export function problem(item,plots,others){
 try{
   const {shape,box,o}=item
   if(!plots.some(poly=>surface(clip.difference(shape,[poly]))<1e-6))return 'Stay inside one plot, clear of roads'
   for(const other of others){
     if(other.o.instanceId===o.instanceId||!overlaps(box,other.box))continue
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
export function magnet(doc,raw,others,plots,cam,previous){
 const item=placed(doc,raw),moving=edges(item.shape)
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
 return choices.sort((a,b)=>a.score-b.score).find(c=>!problem(placed(doc,c.pose),plots,others))
}
export function handle(item,cam){
 const {o,asset}=item
 const top=add(o.position,rotate([0,-asset.silhouette.depth/2],o.rotation))
 const pos=cam.project(top)
 return [pos,add(pos,mul(unit(sub(pos,cam.project(o.position))),27))]
}
