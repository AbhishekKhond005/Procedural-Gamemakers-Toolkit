import {expandUnits} from '../units.js'
import clip from 'polygon-clipping'
import {trunkFootprint} from '../../../grove/src/asset.js'
import {dist,sub,add,unit,mul,normal,outline,path,paint,surface,transform,rotate,contains,nearest} from '../math.js'
import {roadTypes,medianWidth,laneOffset} from '../roads.js'
export const roadTool={key:'roads',name:'Roads',minimum:2,closed:false,
 valid:points=>points.length>=2&&points.slice(1).every((v,i)=>dist(v,points[i])>.01),
 create:(id,points,style)=>({id,points,type:style.id,width:style.width})}

// Cubic Hermite interpolation with short tangents near tightly spaced controls.
export function curve(points){
 if(points.length<=2)return points
 const out=[points[0]]
 const tangent=points.map((p,i)=>{
   const a=points[i-1]||p,b=points[i+1]||p
   return mul(unit(sub(b,a)),Math.min(i?dist(a,p):Infinity,i<points.length-1?dist(p,b):Infinity))
 })
 for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],count=Math.min(56,Math.max(6,Math.ceil(dist(a,b)/3)))
   for(let j=1;j<=count;j++){
     const t=j/count,s=1-t
     out.push(a.map((x,k)=>x*s*s*(1+2*t)+b[k]*t*t*(1+2*s)+t*s*(s*tangent[i-1][k]-t*tangent[i][k])))
   }
 }
 return out
}
const snap=p=>p.map(n=>Math.round(n*1e5)/1e5)
// Sweep a common circular cross section between samples. Adjacent capsules
// share their entire end disk, even where the curve turns more tightly than its width.
function hull(points){
 const sorted=points.sort((a,b)=>a[0]-b[0]||a[1]-b[1])
 function half(list){
   const chain=[]
   for(const c of list){
     while(chain.length>1){
       const a=chain.at(-2),b=chain.at(-1)
       if((b[0]-a[0])*(c[1]-a[1])>(b[1]-a[1])*(c[0]-a[0]))break
       chain.pop()
     }
     chain.push(c)
   }
   chain.pop();return chain
 }
 return half(sorted).concat(half(sorted.reverse()))
}
export const footpathWidth=2.5,footpathHeight=.1
function sweep(line,r){
 const pieces=[]
 const ring=Array.from({length:32},(_,j)=>[r*Math.cos(j*Math.PI/16),r*Math.sin(j*Math.PI/16)])
 const disks=line.map(p=>ring.map(offset=>snap(add(p,offset))))
 for(let i=1;i<disks.length;i++)pieces.push([hull([...disks[i-1],...disks[i]])])
 return clip.union(...pieces)
}
const cache=new WeakMap()
export function buffer(road){
 if(cache.has(road))return cache.get(road)
 const line=curve(road.points),r=road.width/2
 const shape={line,polys:sweep(line,r),outer:road.type==='alley'?null:sweep(line,r+footpathWidth)}
 cache.set(road,shape)
 return shape
}
export function derive(doc){
 doc=expandUnits(doc)
 const land=doc.land.length?clip.union(...doc.land.map(l=>[l.points])):[]
 const strips=doc.roads.map(buffer)
 const routes=doc.roads.map((r,i)=>{
   const {line,polys}=strips[i]
   return {...r,line,polys:clip.intersection(land,polys)}
 })
 const union=strips.length?clip.union(...strips.map(r=>r.polys)):[]
 const roads=union.length?clip.intersection(land,union):[]
 const plots=(union.length?clip.difference(land,union):land).filter(poly=>surface([poly])>1e-6)
 const outer=strips.map(s=>s.outer).filter(Boolean)
 // Keep the original plots for placement and old maps. All carriageways,
 // including crossing alleys, are already excluded from these polygons.
 const verge=outer.length?clip.intersection(plots,clip.union(...outer)):[]
 const islands=[]
 for(const [i,road] of doc.roads.entries()){
   const width=medianWidth(road)
   if(!width)continue
   // Leave turn space at junctions and rounded ends on isolated roads.
   let line=strips[i].line.map(p=>[...p])
   for(let end=0;end<2;end++){
     if(end)line.reverse()
     let remaining=2
     while(line.length>1&&dist(line[0],line[1])<=remaining){
       remaining-=dist(line[0],line[1]);line.shift()
     }
     if(line.length>1)line[0]=add(line[0],mul(unit(sub(line[1],line[0])),remaining))
   }
   if(line.length<2)continue
   const cuts=doc.roads.filter((r,j)=>j!==i).map(r=>sweep(curve(r.points),r.width/2+1))
   const island=clip.difference(clip.intersection(land,sweep(line,width/2)),...cuts)
   islands.push(...island)
 }
 const medians=islands.length?clip.union(...islands):[]
 return withEntrances({land,roads,plots,routes,verge,medians},doc)
}
export function withEntrances(geo,doc){
 const cuts=[],buildings=[]
 if(geo.verge.length)for(const o of doc.objects||[]){
   const asset=doc.assets[o.assetKey],s=asset.silhouette
   // Street furniture stands on the kerb. Its base must not excavate it.
   if(asset.category==='prop')continue
   // Only trunks at the pavement can cut a hole in it. Keep the thousands
   // of garden plants out of the polygon union on every editor refresh.
   if(asset.category==='tree'&&geo.routes&&!geo.routes.some(r=>r.type!=='alley'&&
     r.line.some((q,i)=>i&&dist(o.position,nearest(o.position,r.line[i-1],q))<=
       r.width/2+footpathWidth+asset.record.height*.024+.01)))continue
   if(asset.record?.plan?.site){
     buildings.push(...transform(s.layers.plot,o))
     continue
   }
   const {paths=[],driveway=[],gates=[]}=s.layers
   const footprint=asset.category==='tree'?trunkFootprint(asset):s.layers.footprint||[]
   const openings=[]
   // Extend the actual frontage of a walk or drive across the remaining
   // kerb when it ends on the footpath, including at its outer boundary.
   const edge=s.depth/2
   // Through forecourts need curb cuts on the far side too. Only cut
   // the driveway openings, never the entire back of the plot.
   if(asset.record?.plan?.station?.flow?.through){
     for(const {x,width} of asset.record.plan.station.flow.exits){
       const l=x-width/2,r=x+width/2,far=-edge-2*footpathWidth
       openings.push([[[l,-edge+.01],[l,far],[r,far],[r,-edge+.01]]])
     }
   }
   for(const [ring] of [...paths,...driveway])for(let i=1;i<ring.length;i++){
     const [a,z]=ring[i-1],[b,w]=ring[i]
     if(Math.abs(z-edge)>.001||Math.abs(w-edge)>.001||a===b)continue
     const probe=add(o.position,rotate([(a+b)/2,edge+.02],o.rotation))
     if(!contains(geo.verge,probe))continue
     // Allow for an oblique approach. Only the verge is clipped.
     const end=edge+2*footpathWidth
     openings.push([[[a,edge-.01],[b,edge-.01],[b,end],[a,end]]])
   }
   const rounded=polys=>polys.map(poly=>poly.map(ring=>ring.map(snap)))
   buildings.push(...rounded(transform(footprint,o)))
   cuts.push(...rounded(transform([...paths,...driveway,...gates,...openings],o)))
 }
 // Only pave entrance cuts. A building that overlaps the verge still
 // removes the kerb, but does not extend the road under its floor.
 const openings=cuts.length?clip.union(...cuts):[]
 const entrances=cuts.length?clip.intersection(geo.verge,openings):[]
 // On angled streets, clipping the same edge twice can form a cyclic
 // ring. Subtract the original openings for generated lots. Keep the
 // existing polygon ordering for earlier map snapshots.
 const dressed=Object.values(doc.assets||{}).some(a=>a.record?.buildingLot)
 const footpaths=clip.difference(geo.verge,dressed?openings:entrances,...buildings)
 const paved=entrances.length?clip.union(geo.roads,entrances):geo.roads
 const pavement=geo.medians?.length?clip.difference(paved,geo.medians):paved
 return {...geo,footpaths,entrances,pavement}
}
export function terrain(ctx,project,geo,selected,scale){
 paint(ctx,geo.land,project,'#8fd5ed30','#effcff',2)
 for(const poly of geo.plots)paint(ctx,[poly],project,'#94edee16','#bbf5ff99',1)
 paint(ctx,geo.footpaths,project,'#b3cad6','#dbeef7',.7)
 if(!geo.roads.length)return
 paint(ctx,geo.pavement,project,'#103f74','#f2fbff',1.8)
 paint(ctx,geo.medians,project,'#b3cad6','#dbeef7',.7)
 ctx.save()
 outline(ctx,geo.roads,project);ctx.clip('evenodd')
 for(const r of geo.routes){
   if(r.id===selected)paint(ctx,r.polys,project,'#58dce447')
   const lanes=roadTypes.find(t=>t.id===r.type)?.lanes||0
   if(!lanes||scale*r.width<8)continue
   ctx.save()
   // Mask lane dividers inside another road's pavement.
   for(const other of geo.routes){
     if(r.id===other.id||!other.polys.length)continue
     outline(ctx,other.polys,project);ctx.rect(-1,-1,ctx.canvas.width+2,ctx.canvas.height+2);ctx.clip('evenodd')
   }
   for(let i=1;i<lanes;i++){
     if(r.type==='broad'&&i===lanes/2)continue
     const points=r.line.map((p,k)=>{
       const direction=sub(r.line[k+1]||p,r.line[k-1]||p)
       return add(p,mul(normal(unit(direction)),laneOffset(r,i,lanes)))
     })
     ctx.strokeStyle=i===lanes/2?'#fff2bc':'#ffffffbb'
     ctx.lineWidth=1.2;ctx.setLineDash(lanes>2&&i===lanes/2?[]:[7,6])
     ctx.beginPath();path(ctx,points,project);ctx.stroke()
   }
   ctx.restore()
 }
 ctx.restore()
}
