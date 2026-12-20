export const rad=a=>a*Math.PI/180
export const add=([x,z],[a,b])=>[x+a,z+b]
export const sub=([x,z],[a,b])=>[x-a,z-b]
export const mul=([x,z],t)=>[x*t,z*t]
export const dot=([x,z],[a,b])=>x*a+z*b
export const length=v=>Math.hypot(...v)
export const dist=(a,b)=>length(sub(a,b))
export const unit=v=>mul(v,1/(length(v)||1))
export const normal=([x,z])=>[-z,x]
export function rotate([x,z],degrees){
 const c=Math.cos(rad(degrees)),s=Math.sin(rad(degrees))
 return [x*c+z*s,z*c-x*s]
}
export const angle=([x,z])=>Math.atan2(-z,x)*180/Math.PI
export const wrap=a=>((a+180)%360+360)%360-180
export function nearest(p,a,b){
 const v=sub(b,a)
 return add(a,mul(v,Math.max(0,Math.min(1,dot(sub(p,a),v)/(dot(v,v)||1)))))
}
export function area(ring){
 let sum=0
 for(let i=0,j=ring.length-1;i<ring.length;j=i++)sum+=ring[j][0]*ring[i][1]-ring[i][0]*ring[j][1]
 return sum/2
}
export const surface=multi=>multi.reduce((a,p)=>a+p.reduce((b,r,i)=>b+(i?-1:1)*Math.abs(area(r)),0),0)
export function inside([x,z],ring){
 let yes=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const [a,b]=ring[i],[c,d]=ring[j]
   if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)yes=!yes
 }
 return yes
}
export const contains=(multi,p)=>multi.some(([outer,...holes])=>inside(p,outer)&&!holes.some(h=>inside(p,h)))
export const transform=(polys,o)=>polys.map(poly=>poly.map(ring=>ring.map(v=>add(o.position,rotate(v,o.rotation)))))
export const uid=()=>crypto.randomUUID()
export function path(ctx,points,project,close=false){
 points.forEach((p,i)=>ctx[i?'lineTo':'moveTo'](...project(p)))
 if(close)ctx.closePath()
}
export function outline(ctx,polys,project){
 ctx.beginPath()
 for(const poly of polys)for(const ring of poly)path(ctx,ring,project,true)
}
export function paint(ctx,polys,project,fill,stroke,width=1){
 outline(ctx,polys,project)
 if(fill){ctx.fillStyle=fill;ctx.fill('evenodd')}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
}
export function circle(ctx,p,r,fill,stroke){
 ctx.beginPath();ctx.arc(...p,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.6;ctx.stroke()}
}
