import {add,sub,mul,rotate,dot,normal,dist,transform,contains} from '../../map-maker/src/math.js'

const directions={front:[1,0],right:[0,-1],back:[-1,0],left:[0,1]}
const key=(block,side)=>block.name+'/'+side
function edges(o,b){
 return Object.entries(directions).map(([side,v])=>{
   const dir=rotate(v,o.rotation),out=normal(dir)
   const half=(v[0]?b.w:b.d)/2
   const center=add(add(o.position,rotate([b.x,b.z],o.rotation)),mul(out,(v[0]?b.d:b.w)/2))
   return {id:key(b,side),dir,out,center,half,base:b.base||0,top:(b.base||0)+b.h}
 })
}

function property(doc,o){
 const {record,silhouette:s}=doc.assets[o.assetKey],p=record.plan
 const blocks=p.blocks.map(b=>({...b,z:b.z-(p.frontYard?p.setback:0)}))
 const area=blocks.reduce((n,b)=>n+b.w*b.d,0)
 const finish=({none:0,rail:1,picket:2,cedar:3,concrete:4,iron:5}[s.fenceStyle]||0)
 const [w,d]=p.plot
 return {o,area,quality:finish+(p.apartments?.premium?6:0),radius:Math.hypot(w,d)/2,
   sides:edges(o,{x:0,z:0,w:w-.48,d:d-.48,h:2}),fenced:!!s.layers.fence?.length,
   plot:transform(s.layers.plot,o),floor:transform(s.layers.footprint,o),
   walls:blocks.flatMap(b=>edges(o,b)),contacts:new Map(),neighbors:[]}
}

// Compare facing edges along their local axes, including rotated and partial joins.
function overlap(a,b,degrees,tolerance,inset){
 if(dot(a.dir,b.dir)>-Math.cos(degrees*Math.PI/180))return
 const delta=sub(b.center,a.center),u=dot(delta,a.dir)
 const l=Math.max(-a.half,u-b.half),r=Math.min(a.half,u+b.half)
 if(r-l<.005||Math.abs(dot(delta,a.out)-inset)>tolerance)return
 return [l,r]
}

function join(a,b,loses){
 let joined=false
 for(const face of a.walls)for(const other of b.walls){
   const low=Math.max(face.base,other.base),high=Math.min(face.top,other.top)
   if(high-low<.001)continue
   const span=overlap(face,other,.002,.002,0)
   if(!span)continue
   if(!a.contacts.has(face.id))a.contacts.set(face.id,[])
   a.contacts.get(face.id).push([...span,low-face.base,high-face.base,loses])
   joined=true
 }
 return joined
}

// Keep exposed wall sections, including storeys above a shorter neighbour.
function sharedWall(contacts){
 return {
   blocked:o=>contacts.some(([l,r,b,t])=>o.u+o.w/2>l&&o.u-o.w/2<r&&o.y+o.h>b&&o.y<t),
   draw(l,r,b,t,emit){
     let pieces=[[l,r,b,t]]
     for(const [x,u,y,v,loses] of contacts){
       if(!loses)continue
       pieces=pieces.flatMap(([a,c,d,e])=>{
         if(c<=x||a>=u||e<=y||d>=v)return [[a,c,d,e]]
         const left=Math.max(a,x),right=Math.min(c,u)
         return [[a,left,d,e],[right,c,d,e],[left,right,d,y],[left,right,v,e]]
           .filter(([i,j,k,m])=>j-i>.0001&&m-k>.0001)
       })
     }
     for(const piece of pieces)emit(...piece)
   }
 }
}

function insideSpans(start,dir,length,polys){
 const points=[0,length],n=normal(dir)
 for(const polygon of polys)for(const ring of polygon){
   for(let i=1;i<ring.length;i++){
     const a=sub(ring[i-1],start),b=sub(ring[i],start),y=dot(a,n),z=dot(b,n)
     if((y>0)===(z>0))continue
     const x=dot(a,dir)+dot(sub(b,a),dir)*y/(y-z)
     if(x>0&&x<length)points.push(x)
   }
 }
 points.sort((a,b)=>a-b)
 return points.slice(1).flatMap((r,i)=>{
   const l=points[i]
   return r>l&&contains(polys,add(start,mul(dir,(l+r)/2)))?[[l,r]]:[]
 })
}
function remaining(length,cuts){
 const result=[]
 let cursor=0
 for(const [l,r] of cuts.sort((a,b)=>a[0]-b[0])){
   if(l-cursor>.05)result.push([cursor,l])
   cursor=Math.max(cursor,r)
 }
 if(length-cursor>.05)result.push([cursor,length])
 return result
}

export function wallSites(doc){
  return doc.objects.filter(o=>o.category==='house'||!o.category).map(o=>property(doc,o)).sort((a,b)=>
   b.area-a.area||b.quality-a.quality||a.o.instanceId.localeCompare(b.o.instanceId))
}
function* candidates(sites,pairs){
 if(pairs){
   for(let k=0;k<pairs.length;k+=2)yield [sites[pairs[k]],sites[pairs[k+1]]]
 }else for(let i=0;i<sites.length;i++)for(let j=i+1;j<sites.length;j++)yield [sites[i],sites[j]]
}
export function resolve(doc,roads=[],sites=wallSites(doc),pairs=null){
 const shared=new Set(),layouts=new Map()
 for(const [a,b] of candidates(sites,pairs)){
   if(dist(a.o.position,b.o.position)>a.radius+b.radius+.5)continue
   const joined=join(a,b,false)
   join(b,a,true)
   const pair=a.o.instanceId+'/'+b.o.instanceId
   if(joined)shared.add(pair)
   a.neighbors.push({other:b,loses:false,joined,pair})
   b.neighbors.push({other:a,loses:true,joined,pair})
 }
 for(const {o,contacts,sides,neighbors} of sites){
   layouts.set(o.instanceId,{
     wall(block,side){
       const hits=contacts.get(key(block,side))
       return hits&&sharedWall(hits)
     },
     fence(origin,axis,length,connect){
       const start=add(o.position,rotate(origin,o.rotation)),dir=rotate(axis,o.rotation)
       const center=add(start,mul(dir,length/2))
       const side=sides.find(s=>Math.abs(dot(dir,s.dir))>.999&&Math.abs(dot(sub(center,s.center),s.out))<.001)
       // Preserve a roadside fence on a slightly overhanging plot. Trim
       // sections extending into a traffic lane in footprint-only maps.
       const inner=side?sub(start,mul(side.out,.35)):start
       const cuts=insideSpans(inner,dir,length,roads)
       for(const {other,loses,joined,pair} of neighbors){
         // Both fences sit 24 cm inside their plots. Allow small hand-placement errors.
         const run={...side,center,half:length/2}
         const winner=other.fenced&&side&&loses&&other.sides.find(s=>overlap(run,s,1.5,.35,.48))
         if(winner){
           const match=overlap(run,winner,1.5,.35,.48)
           const sign=dot(dir,side.dir)
           const [l,r]=match.map(x=>length/2+sign*x).sort((a,b)=>a-b)
           const cut=[l<.35?0:l,r>length-.35?length:r]
           cuts.push(cut)
           // Return the losing fence to the winning wall at each end.
           for(const u of cut){
             const end=add(start,mul(dir,u))
             const span=dot(sub(winner.center,end),winner.out)/dot(side.out,winner.out)
             if(span>.02)connect?.(u,rotate(side.out,-o.rotation),span)
           }
           shared.add(pair)
         }
         cuts.push(...insideSpans(start,dir,length,joined?other.plot:other.floor))
       }
       return remaining(length,cuts)
     }
   })
 }
 // Only structural footprints contribute to contact at ground level.
 return {layouts,shared,wallBases:sites.flatMap(site=>site.floor)}
}
