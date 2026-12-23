export {rad,add,sub,mul,dot,length,dist,unit,normal,rotate,angle,wrap,nearest,area,surface,inside,contains,transform} from '../../shared/core/geometry.js'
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
