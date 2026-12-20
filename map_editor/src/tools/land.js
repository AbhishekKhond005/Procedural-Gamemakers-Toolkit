import {area,sub,normal,dot,dist,nearest} from '../math.js'
// Douglas-Peucker simplification in screen space keeps freehand precision tied to zoom.
export function simplify(points,project,tolerance=2){
 const pixels=points.map(project),keep=new Set([0,points.length-1]),stack=[[0,points.length-1]]
 while(stack.length){
   const [i,j]=stack.pop()
   let largest=tolerance,index
   for(let k=i+1;k<j;k++){
     const d=dist(pixels[k],nearest(pixels[k],pixels[i],pixels[j]))
     if(d>largest){largest=d;index=k}
   }
   if(index!=null){keep.add(index);stack.push([i,index],[index,j])}
 }
 return [...keep].sort((a,b)=>a-b).map(i=>points[i])
}
function crosses(a,b,c,d){
 const side=(p,q,r)=>dot(normal(sub(q,p)),sub(r,p))
 if(Math.max(a[0],b[0])<Math.min(c[0],d[0])||Math.max(c[0],d[0])<Math.min(a[0],b[0])||
    Math.max(a[1],b[1])<Math.min(c[1],d[1])||Math.max(c[1],d[1])<Math.min(a[1],b[1]))return false
 return side(a,b,c)*side(a,b,d)<=0&&side(c,d,a)*side(c,d,b)<=0
}
export function validLand(points){
 const n=points.length
 if(n<3||Math.abs(area(points))<.1)return false
 for(let i=0;i<n;i++){
   const a=points[i],b=points[(i+1)%n]
   if(dist(a,b)<.001)return false
   for(let j=i+2;j<n;j++){
     if(i===0&&j===n-1)continue
     if(crosses(a,b,points[j],points[(j+1)%n]))return false
   }
 }
 return true
}
export const landTool={key:'land',name:'Land',minimum:3,closed:true,valid:validLand,
 create:(id,points)=>({id,points})}
