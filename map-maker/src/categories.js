import {derive,terrain} from './tools/road.js'
import {paint,transform,add,rotate} from './math.js'
import {drawRail} from './metro.js'
import {trunkFootprint} from '../../grove/src/asset.js'
import {valid as validProp,catalogueGroups,starter,types} from '../../asset-maker/src/assets.js'
import {assetKeyOf} from '../../shared/core/contracts.js'

export const categories=new Map()
export function registerCategory(def){
 if(!def.id||categories.has(def.id)||!def.shape||!def.draw)throw Error('Invalid or duplicate category')
 categories.set(def.id,def)
}
export function category(asset){
 const def=categories.get(asset.category)
 if(!def)throw Error('Unknown category: '+asset.category)
 return def
}
// Use the stored plot coordinates so parking markings follow rotation and camera tilt.
function apartmentParking(ctx,asset,project){
 const p=asset.record?.plan,a=p?.apartments
 if(!a)return
 if(p.parking==='basement'){
   const {drivewayEdge:[x,z]}=asset.silhouette.anchors
   const arrow=[[x-.32,z-2],[x+.32,z-2],[x+.32,z-5],[x+1.25,z-5],
     [x,z-7],[x-1.25,z-5],[x-.32,z-5],[x-.32,z-2]]
   paint(ctx,[[arrow]],project,'#274b67')
   return
 }
 const spaces=a.bays.map(({x,z,across})=>{
   const w=across?2.5:1.28,d=across?1.28:2.5
   return [[[x-w,z-d],[x+w,z-d],[x+w,z+d],[x-w,z+d],[x-w,z-d]]]
 })
 if(spaces.length)paint(ctx,spaces,project,'#759bad','#eefaff',.9)
}
export function renderPlan(ctx,asset,project,{invalid=false,selected=false,card=false}={}){
 const layers=asset.silhouette.layers
 const color=invalid?'#ff656a':selected?'#70ffdf':'#e2faff'
 paint(ctx,layers.plot,project,card?'#194e75':invalid?'#ed37404a':'#1b517635',card?'#cdefff':color,card?1:.75)
 paint(ctx,layers.driveway,project,'#98b5c6')
 apartmentParking(ctx,asset,project)
 paint(ctx,layers.paths,project,'#ffc678')
 paint(ctx,layers.house,project,invalid?'#de4959':'#73bacd')
 paint(ctx,layers.footprint,project,asset.record?.plan?.shop&&!invalid&&!selected?'#ffaccd':color,'#1c5a7a',.8)
 if(layers.excavation){
   paint(ctx,layers.excavation,project,'#c1935b','#84562f')
   paint(ctx,layers.bed,project,'#895d41')
   paint(ctx,layers.stock,project,'#d8b277','#71543c')
 }
 if(layers.fence)paint(ctx,layers.fence,project,'#b0cadf')
 if(layers.gates)paint(ctx,layers.gates,project,'#ffa951')
 if(selected||invalid)paint(ctx,layers.footprint,project,null,color,2)
}
registerCategory({
 id:'house',name:'Houses',
 shape:(asset,lots)=>lots||asset.record?.plan?.site?asset.silhouette.layers.plot:asset.silhouette.layers.footprint,
 draw:renderPlan
})
export const worldShape=(asset,o,lots)=>transform(category(asset).shape(asset,lots),o)
registerCategory({
 id:'tree',name:'Trees',
 shape:trunkFootprint,
 draw(ctx,a,project,{invalid,selected,scale}={}){
   if(scale<6&&!invalid&&!selected){
    const [x,y]=project([0,0])
    ctx.beginPath()
    ctx.arc(x,y,Math.max(.8,scale*(a.silhouette.width+a.silhouette.depth)*.21),0,Math.PI*2)
    ctx.fillStyle=a.record.height<2?'#91bf66':'#427e53ca'
    ctx.fill()
    return
   }
   const ring=a.silhouette.layers.plot[0][0]
   const fall=a.record.season==='Autumn'&&a.record.family!=='Pine'
   const outline=invalid?'#ff6868':selected?'#fff':'#d4ffbd'
   paint(ctx,[[ring]],project,invalid?'#aa343455':fall?'#b55c2966':'#286b4966',outline,selected?2:1)
   for(const scale of [.74,.42]){
     const inner=ring.map(([x,z])=>[x*scale,z*scale])
     paint(ctx,[[inner]],project,fall?'#ffd14b77':'#aeed7277')
   }
   if(a.assetId.startsWith('hydrant-')){
   // The large hose outlet faces local +Z. Projecting all points follows rotation.
   const front=depth*.48,back=-depth*.17
   const points=[[0,back],[0,front],[-width*.18,front-depth*.19],[0,front],[width*.18,front-depth*.19]].map(project)
   ctx.save()
   ctx.beginPath()
   points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
   ctx.lineJoin='round';ctx.lineCap='round'
   ctx.strokeStyle='#143550';ctx.lineWidth=5;ctx.stroke()
   ctx.strokeStyle=invalid?'#ff656a':'#ffffff';ctx.lineWidth=2;ctx.stroke()
   ctx.restore()
  }
  const [x,y]=project([0,0])
   ctx.beginPath()
   ctx.arc(x,y,4.5,0,Math.PI*2)
   ctx.fillStyle='#493b27'
   ctx.fill()
   ctx.strokeStyle=selected?'#60ffe2':'#ffdd88';ctx.lineWidth=2;ctx.stroke()
 }
})
// Draw at the saved orientation, including which half of a dumpster is open.
function drawProp(ctx,{record:r,silhouette:{layers,width,depth}},project,outline){
 const rect=(l,t,w,h)=>[[[[l,t],[l+w,t],[l+w,t+h],[l,t+h],[l,t]]]]
 const ring=scale=>[[Array.from({length:33},(_,i)=>{
  const angle=i*Math.PI/16
  return [width*scale*Math.sin(angle),depth*scale*Math.cos(angle)]
 })]]
 paint(ctx,layers.canopy,project,r.finish+'33',outline)
 if(['wall-condenser','service-panel','switch-cabinet','wall-louver','utility-pipe'].includes(r.type)){
  paint(ctx,layers.footprint,project,r.finish,outline)
  paint(ctx,rect(-width/2,depth*.28,width,depth*.22),project,r.color)
  if(r.type==='switch-cabinet'&&r.shape==='Double')paint(ctx,rect(-width*.012,0,width*.024,depth*.5),project,r.color)
  if(r.type==='wall-condenser')paint(ctx,rect((r.side==='Left'?-.34:.18)*width,depth*.34,width*.16,depth*.16),project,r.finish)
 }else if(r.type==='dumpster'){
  paint(ctx,layers.footprint,project,r.finish,outline)
  for(const side of ['Left','Right']){
   const open=r.lids==='Both open'||r.lids===side+' open'
   paint(ctx,rect(side==='Left'?-.43*width:.01*width,-.21*depth,.42*width,.65*depth),
    project,open?'#122b24':r.color,'#bac4bf')
  }
 }else if(r.type==='cardboard-box'){
  paint(ctx,layers.footprint,project,r.finish,outline)
  if(r.flaps==='Closed')paint(ctx,rect(-width/2,-depth*.055,width,depth*.11),project,r.color)
  else paint(ctx,rect(-width*.21,-depth*.21,width*.42,depth*.42),project,'#775135')
 }else{
  paint(ctx,ring(.46),project,r.finish,outline,1.5)
  const fill=r.type==='garbage-bin'&&r.lid==='Open'?'#293338':r.color
  paint(ctx,ring(r.type==='garbage-bag'?.11:.34),project,fill,outline)
  if(r.type==='metal-barrel'||r.type==='pipe-bollard')paint(ctx,ring(.27),project,r.finish)
 }
}
export function assetKey(a){
 // Pin each distinct version of a design, including palette edits.
 return assetKeyOf(a)
}
registerCategory({
 id:'prop',name:'Asset Maker',
 shape:a=>a.silhouette.layers.footprint,
 draw(ctx,a,project,{invalid=false,selected=false,scale}={}){
  const {width,depth,layers}=a.silhouette
  const outline=selected?'#ffffff':'#d39b36'
  if(a.silhouette.rail)return drawRail(ctx,a,project,outline,invalid)
  if(scale<6&&!invalid&&!selected){
   paint(ctx,layers.footprint,project,a.record.finish||'#b77f35')
   return
  }
  const variable=types.get(a.record.type)?.fields
  if(variable&&!invalid)drawProp(ctx,a,project,outline)
  else if(a.assetId.startsWith('hydrant-')&&!invalid){
   paint(ctx,layers.canopy,project,a.record.color,outline,1)
   paint(ctx,layers.footprint,project,a.record.finish,outline,1)
  }else if(a.assetId==='street-l'||a.assetId==='street-t'){
   // Local zero is the mounting plate. The single arm extends along +X.
   for(const sign of a.assetId==='street-l'?[1]:[-1,1]){
    const tip=sign*width/2
    const rect=(start,end,r)=>[[[[start,-r],[end,-r],[end,r],[start,r],[start,-r]]]]
    paint(ctx,rect(0,tip*.64,depth*.095),project,invalid?'#ff656a':'#ffda83',outline,1)
    paint(ctx,rect(tip*.59,tip,depth*.36),project,invalid?'#ff656a':'#fff3bd',outline,1)
   }
  }else paint(ctx,layers.canopy,project,invalid?'#ff656a55':'#f8d78a55',outline,1)
  if(invalid||(!variable&&!a.assetId.startsWith('hydrant-')))paint(ctx,a.silhouette.layers.footprint,project,invalid?'#ff656a':'#ffdd88',selected?'#ffffff':'#705b31',2)
  if(a.assetId.startsWith('hydrant-')){
   // The large hose outlet faces local +Z. Projecting all points follows rotation.
   const front=depth*.48,back=-depth*.17
   const points=[[0,back],[0,front],[-width*.18,front-depth*.19],[0,front],[width*.18,front-depth*.19]].map(project)
   ctx.save()
   ctx.beginPath()
   points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
   ctx.lineJoin='round';ctx.lineCap='round'
   ctx.strokeStyle='#143550';ctx.lineWidth=5;ctx.stroke()
   ctx.strokeStyle=invalid?'#ff656a':'#ffffff';ctx.lineWidth=2;ctx.stroke()
   ctx.restore()
  }
  const [x,y]=project([0,0])
  ctx.save()
  ctx.beginPath();ctx.arc(x,y,4.5,0,Math.PI*2)
  ctx.fillStyle=invalid?'#ff3434':'#143550';ctx.fill()
  ctx.strokeStyle=selected?'#60ffe2':'#ffda83';ctx.lineWidth=2;ctx.stroke()
  ctx.restore()
 },
 subscribe(publish){
  publish(catalogueGroups(starter()))
  const frame=document.createElement('iframe')
  frame.hidden=true;frame.title='Asset Maker catalogue'
  window.addEventListener('message',e=>{
   if(e.source!==frame.contentWindow||e.data?.channel!=='asset-maker.catalogue/1'||(location.protocol!=='file:'&&e.origin!==location.origin))return
   if(!Array.isArray(e.data.groups)||!e.data.groups.every(g=>typeof g.slug==='string'&&typeof g.name==='string'&&Array.isArray(g.items)&&g.items.every(i=>validProp(i.asset))))return
   publish(e.data.groups)
  })
  frame.src='../asset-maker/index.html#map-catalogue';document.body.append(frame)
 }
})
export function houseGroups(message){
 return message.groups.map(t=>({name:t.name,slug:t.slug,category:'house',
  items:t.items.map(({record,planView,image})=>{
   const {bookmarked,...recipe}=record
   const asset={category:'house',assetId:record.id,seed:record.seed,generatorVersion:message.generatorVersion,
     record:recipe,silhouette:planView}
   return {asset,image,bookmarked,label:t.name+' '+record.label,title:record.plan.title}
  }).sort((a,b)=>Number(b.bookmarked)-Number(a.bookmarked))
 }))
}

const unitPlans=new WeakMap()
registerCategory({
 id:'unit',name:'Workbench',shape:a=>a.silhouette.layers.plot,
 draw(ctx,a,project,{card,selected,invalid,scale}={}){
  const {doc}=a.record
  if(card){
   if(!unitPlans.has(a))unitPlans.set(a,derive(doc))
   const [x,z]=project([0,0]),[u,v]=project([1,0])
   terrain(ctx,project,unitPlans.get(a),null,Math.hypot(u-x,v-z))
  }
  for(const o of doc.objects){
   const part=doc.assets[o.assetKey]
   category(part).draw(ctx,part,p=>project(add(o.position,rotate(p,o.rotation))),{invalid,scale})
  }
  paint(ctx,a.silhouette.layers.plot,project,null,invalid?'#ff656a':selected?'#60ffe2':'#b4e2dc',1)
 }
})
