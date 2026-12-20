import {terrain} from './tools/road.js'
import {handle} from './tools/place.js'
import {category} from './categories.js'
import {add,rotate,circle,path,paint} from './math.js'
import {$} from './ui.js'
export function render(state){
 const {cam,ctx,geo,doc,selected,items,invalid,draft,snap,cursor,hover}=state
 const project=p=>cam.project(p)
 ctx.clearRect(0,0,cam.width,cam.height)
 ctx.lineJoin='round';ctx.lineCap='round'
 cam.grid(ctx)
 terrain(ctx,project,geo,selected?.id,cam.scale)
 const selectedObject=items.find(i=>i.o.instanceId===selected?.id)
 for(const item of items){
   const {asset,o}=item
   const toScreen=p=>project(add(o.position,rotate(p,o.rotation)))
   const bad=invalid.has(o.instanceId)
   category(asset).draw(ctx,asset,toScreen,{invalid:bad,selected:item===selectedObject})
   if(item===selectedObject)paint(ctx,item.shape,project,null,bad?'#ff5c68':'#60ffe2',2)
 }
 if(selectedObject&&!draft){
   const [p,q]=handle(selectedObject,cam)
   ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.strokeStyle='white';ctx.lineWidth=1.6;ctx.stroke()
   circle(ctx,q,7,'#1477b2','white');circle(ctx,q,2.6,'white')
 }
 if(snap){
   ctx.beginPath();path(ctx,snap.line,project);ctx.strokeStyle='#41ffe0';ctx.lineWidth=4;ctx.stroke()
 }
 const feature=selected&&selected.key!=='objects'?doc[selected.key].find(o=>o.id===selected.id):null
 if(feature||draft){
   const closed=draft?draft.tool.closed:selected.key==='land'
   const points=draft?draft.points:feature.points
   const line=draft&&!draft.free&&cursor?[...points,cursor]:points
   const bad=state.error||invalid.size
   const color=bad?'#ff8382':'#fff'
   ctx.beginPath();path(ctx,line,project,closed)
   if(draft&&closed){ctx.fillStyle=bad?'#ff655333':'#7ce4fa30';ctx.fill()}
   ctx.setLineDash([5,5]);ctx.lineWidth=1.7;ctx.strokeStyle=color;ctx.stroke();ctx.setLineDash([])
   if(!draft?.free)for(const [i,point] of points.entries()){
     const size=hover===i?6:draft&&i===0?5:4.2
     circle(ctx,project(point),size,i===0&&draft?'#50ffe0':'#1764a1',color)
   }
   if(draft&&cursor&&!draft.free)circle(ctx,project(cursor),4,color)
 }
 const {pixels,meters}=cam.ruler([25,cam.height-25])
 $('scale').style.width=pixels+'px'
 $('scale').firstElementChild.textContent=Number(meters.toPrecision(5))+' m'
 $('north').firstElementChild.style.transform='rotate('+(-cam.yaw)+'deg)'
 $('tilt').textContent=Math.round(cam.tilt)+'°'
 $('stats').textContent=geo.land.length?geo.plots.length+(geo.plots.length===1?' plot':' plots')+'  ·  '+doc.objects.length+' placed':''
 state.catalogue.reference(cam.scale)
}
