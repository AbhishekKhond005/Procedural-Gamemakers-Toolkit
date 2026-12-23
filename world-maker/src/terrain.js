import * as T from 'three'
import clip from 'polygon-clipping'
import {derive,footpathHeight} from '../../map-maker/src/tools/road.js'
import {roadTypes,laneOffset} from '../../map-maker/src/roads.js'
import {add,mul,sub,dist,normal,unit,transform} from '../../map-maker/src/math.js'
import {surface} from '../../gable/src/surfaces.js'
import {bounds} from '../../map-maker/src/tools/place.js'

// Split through each hole before triangulation. Long bridges between aligned
// holes can otherwise put triangles across whole city blocks.
export function simplePolygons(polygon,span=Infinity){
 if(polygon.length===1&&span===Infinity)return [polygon]
 const {x,z,right,end}=bounds([polygon])
 const cuts=polygon.slice(1).map(ring=>{
   const b=bounds([[ring]])
   return (b.x+b.right)/2
 })
 // Narrow strips that double back around a block can span long diagonals
 // during triangulation. Break these into shorter runs as well.
 const step=Math.max(span,(right-x)/64)
 for(let u=x+step;u<right;u+=step)cuts.push(u)
 if(!cuts.length)return [polygon]
 const xs=[x,...new Set(cuts.sort((a,b)=>a-b)),right]
 return xs.slice(1).flatMap((r,i)=>{
   const l=xs[i]
   return clip.intersection(polygon,[[[l,z],[r,z],[r,end],[l,end],[l,z]]])
 })
}

function sheet(group,polys,name,y,color,finish,baseY){
 const pos=[],uv=[],indices=[]
 // Bound every terrain triangulation, including road networks with medians.
 // Long narrow rings around intersections can otherwise bridge across plots.
 const span=16
 for(const polygon of polys.flatMap(p=>simplePolygons(p,span))){
   const rings=polygon.map(r=>r.map(([x,z])=>new T.Vector2(x,z)))
   const faces=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1))
   const base=pos.length/3
   for(const ring of rings)for(const p of ring){
     pos.push(p.x,y,p.y)
     uv.push(p.x,p.y)
   }
   for(const [a,b,c] of faces)indices.push(base+a,base+c,base+b)
 }
 // Use the unsplit boundaries so triangulation cuts never create internal walls.
 if(baseY!==undefined)for(const polygon of polys)for(const ring of polygon){
   for(let i=1;i<ring.length;i++){
     const a=ring[i-1],b=ring[i],k=pos.length/3,len=dist(a,b)
     for(const [x,z] of [a,b])pos.push(x,baseY,z,x,y,z)
     uv.push(0,baseY,0,y,len,baseY,len,y)
     indices.push(k,k+1,k+2,k+2,k+1,k+3)
   }
 }
 if(!indices.length)return
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 // Base response only. The outdoor pass adds the same moisture variation
 // across this surface, pavement edges and the neighbouring buildings.
 const mat=new T.MeshStandardMaterial({name,color,roughness:finish==='plot'?.935:.88,
   side:T.DoubleSide,...surface(finish,0)})
 const mesh=new T.Mesh(geometry,mat)
 mesh.name=name
 mesh.receiveShadow=true
 group.add(mesh)
}

// Sweep each painted line along the editor's sampled centreline, carrying
// dash phase over bends. Clip paint to pavement and clear it at junctions.
function stripe(path,solid){
 const polys=[]
 let s=0
 for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i],len=dist(a,b)
   const v=unit(sub(b,a)),n=mul(normal(v),solid?.09:.07)
   for(let t=0;t<len;){
     const phase=(s+t+1e-7)%6
     const stop=solid?len:Math.min(len,t+(phase<3?3:6)-phase)
     if(solid||phase<3){
       const l=add(a,mul(v,t)),r=add(a,mul(v,stop))
       polys.push([[sub(l,n),sub(r,n),add(r,n),add(l,n),sub(l,n)]])
     }
     t=stop
   }
   s+=len
 }
 return polys
}
function markings(group,routes){
 const yellow=[],white=[]
 for(const route of routes){
   const lanes=roadTypes.find(t=>t.id===route.type).lanes
   if(!lanes||!route.polys.length)continue
   const mask=clip.difference(route.polys,...routes.filter(r=>r!==route&&r.polys.length).map(r=>r.polys))
   for(let i=1;i<lanes;i++){
     if(route.type==='broad'&&i===lanes/2)continue
     const line=route.line,offset=laneOffset(route,i,lanes)
     const points=line.map((p,k)=>add(p,mul(normal(unit(sub(line[k+1]||p,line[k-1]||p))),offset)))
     const middle=i===lanes/2
     const paint=stripe(points,middle&&lanes>2)
     if(paint.length)(middle?yellow:white).push(...clip.intersection(mask,clip.union(...paint)))
   }
 }
 sheet(group,yellow,'Centre lines',.025,'#dfb563')
 sheet(group,white,'Lane dividers',.025,'#e0ddcf')
}

const roadY=.006
export const kerbY=roadY+footpathHeight
export function terrain(doc,group){
 const geo=derive(doc)
 if(!geo.land.length)throw Error('This map has no land. Draw land in Map Maker first.')
 const decks=!group.userData.safe&&geo.entrances.length?[geo.entrances]:[]
 for(const o of doc.objects){
   const a=doc.assets[o.assetKey]
    if(!group.userData.safe&&a.category==='house'&&(a.record.plan.parking==='basement'||a.record.plan.station||a.record.plan.site))
     decks.push(transform(a.silhouette.layers.plot,o))
 }
 const grass=decks.length?clip.difference(geo.plots,...decks):geo.plots
 sheet(group,grass,'Grass',-.018,'#939970','plot')
 sheet(group,geo.pavement,'Pavement',roadY,'#626565','drive')
  sheet(group,geo.footpaths,'Footpaths',kerbY,'#b4aea0','drive',-.018)
  sheet(group,geo.medians,'Medians',kerbY,'#b4aea0','drive',-.018)
 markings(group,geo.routes)
 return geo
}
