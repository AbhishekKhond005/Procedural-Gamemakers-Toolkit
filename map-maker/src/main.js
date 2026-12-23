import {metres,squareMetres,sceneUnits,dimensions,unitMetadata,unitsPerMetre} from '../../shared/units.js'
import {metrics} from '../../shared/metrics.js'
let generationSeed
const elapsed=metrics('Plan',()=>({pixelRatio:devicePixelRatio,seed:generationSeed,placements:doc.objects.length}))
import {generateCity} from './city.js'
import {generateDistrict} from './district/index.js'
import {expandUnits} from './units.js'
import {cityLibrary} from './city-library.js'
import {Camera} from './camera.js'
import {uid,add,sub,dist,angle,wrap,nearest,contains,area,rotate,mul} from './math.js'
import {blank,serialize as encode,parse,download} from './files.js'
import {createEditorState,copyEditorEntry,deleteEditorEntry,pruneEditor} from '../../shared/core/contracts.js'
import {landTool,simplify} from './tools/land.js'
import {derive,roadTool,withEntrances} from './tools/road.js'
import {instance,placed,indexPlacements,problem,magnet,handle} from './tools/place.js'
import {roadTypes} from './roads.js'
import {catalogue} from './catalogue.js'
import {render} from './render.js'
import {$,init,notify,textNode} from './ui.js'
import {publishPlan} from '../../shared/preview.js'
import {dispatcher,members,selectionOf,selectionIds,transformed} from './commands.js'

const workspace=globalThis.cityProject
init()
const canvas=$('blueprint'),ctx=canvas.getContext('2d'),cam=new Camera()
const tools={land:landTool,roads:roadTool}
const styles=roadTypes.map(t=>({...t}))
let tool='land',style=styles[1]||styles[0],free=false,roadFree=false
let doc=blank(),geo=derive(doc),items=[],selected=null,draft=null,drag=null,preview=null,nav=null
let editorItems={},view={},extras={},lastSelection=''
let pixel=null,space=false,alt=false,hover=-1,frame=0,dragged=false
import {historyEntry,restoreHistory} from './history.js'
let commits=0
const past=[],future=[],draftRedo=[]
const dispatch=dispatcher({
 revision:()=>scene.revision,busy:()=>!!(drag||draft||district.open),
 state:()=>({doc,editor:editorState()}),
 select(selection){selected=selection;tool='select';update();scene.sync()},
 history(redo){
   if(!(redo?future:past).length)throw Error('No history in that direction')
   history(redo)
 },
 commit(next){
   const result=next.doc===doc?{geo}:check(next.doc)
   if(result.error)throw Error(result.error+' · '+[...result.invalid].join(', '))
   commit(next.doc,next.selection,result,next.editor.items,next.editor.view)
 }
})
const scene=publishPlan(()=>serialize(doc,geo),revision=>{
 $('scene').title='Scene showing revision '+revision
},editorState,dispatch)
$('scene').onclick=e=>{
 if(!scene.open(e.shiftKey))notify('Allow pop-ups for Map Maker and click Scene again')
}
const feed=catalogue(startAsset)
const keyOf=o=>o.instanceId||o.id
const feature=()=>selected&&doc[selected.key].find(o=>keyOf(o)===selected.id)
const point=e=>[e.clientX,e.clientY]
const project=p=>cam.project(p)
const ground=()=>pixel&&cam.ground(pixel)
const roadSelection=()=>selected?.key==='roads'&&feature()
const focusUI=e=>e.target.closest?.('input:not([type=checkbox]),select,textarea')
const onMap=()=>pixel&&document.elementFromPoint(...pixel)===canvas

function serialize(...args){
 const start=performance.now(),value=encode(...args)
 elapsed('serialization',start)
 return value
}
function refresh(){
 if(!frame)frame=requestAnimationFrame(()=>{
   const started=performance.now()
   frame=0
   render({cam,ctx,selected,draft,catalogue:feed,cursor:ground(),hover,doc,geo,items,invalid:new Set(),...preview,
     visible,selection:new Set(selectionIds(selected))})
   elapsed("redraw",started)
 })
}
function resize(){
 cam.resize(innerWidth,innerHeight)
 const dpr=Math.min(2,devicePixelRatio)
 canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px'
 canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr)
 ctx.setTransform(dpr,0,0,dpr,0,0);refresh()
}
function analyze(next,known){
 const terrain=known||(next.land===doc.land&&next.roads===doc.roads&&!next.objects.some(o=>o.category==='unit')&&!doc.objects.some(o=>o.category==='unit')?withEntrances(geo,next):derive(next))
 const list=indexPlacements(next.objects.map(o=>placed(next,o))),invalid=new Set()
 let error=''
 const began=performance.now()
 for(const item of list){
   const reason=problem(item,terrain.plots,list,terrain.medians,terrain)
   if(reason){invalid.add(item.o.instanceId);error=reason}
 }
 elapsed("collision",began)
 return {doc:next,geo:terrain,items:list,invalid,error}
}
function check(next){
 try{return analyze(next)}
 catch{return {doc:next,geo,items,invalid:new Set(),error:'Move the points farther apart'}}
}
function editorState(){
 return createEditorState({...extras,tool,selection:feature()?selected:null,items:editorItems,view})
}
function visible(o){
 return !editorItems[o.instanceId]?.hidden&&(!view.isolated?.length||view.isolated.includes(o.instanceId))
}
function restoreEditor(state){
 const {items,view:preferences,selection,tool:mode,version,...other}=state
 editorItems=items;view=preferences||{};extras=other
 tool=mode==='place'?'place':'select'
 return selection
}
function setDoc(next,selection=null,known,record=true){
 doc=next;geo=known||derive(doc);items=indexPlacements(doc.objects.map(o=>placed(doc,o)))
 selected=selection;preview=drag=draft=null;hover=-1;draftRedo.length=0
 $('degrees').hidden=true
 scene.changed()
 update()
 if(record&&workspace)workspace.edit(serialize(doc,geo),editorState())
}
function commit(next,selection=null,validated=null,nextItems=editorItems,nextView=view){
 const result=validated||check(next)
 if(result.error){notify(result.error);return false}
 past.push(historyEntry(doc,next,editorState(),commits++%10===0))
 if(past.length>100)past.shift()
 future.length=0
 editorItems=nextItems
 view=nextView
 setDoc(next,selection,result.geo)
 return true
}
function update(){
 const obj=feature(),road=roadSelection()
 if(!drag&&!draft&&lastSelection!==JSON.stringify(selected)){
   lastSelection=JSON.stringify(selected)
   scene.sync()
 }
 $('undo').disabled=!past.length&&!draft
 $('redo').disabled=draft?!draftRedo.length:!future.length
 for(const k of ['land','roads','select','place'])$(k).classList.toggle('active',tool===k)
 $('pane').hidden=!!drag||!(tool==='land'||tool==='roads'||tool==='place'||road)
 $('landOptions').hidden=tool!=='land'
 $('roadOptions').hidden=tool!=='roads'&&!road
 $('catalogue').hidden=tool!=='place'
 $('lots').checked=doc.wholePlots
 $('polygon').classList.toggle('active',!free)
 $('freehand').classList.toggle('active',free)
 $('roadMode').hidden=tool!=='roads'
 $('roadPoints').classList.toggle('active',!roadFree)
 $('roadFreehand').classList.toggle('active',roadFree)
 $('landHint').textContent=free?'Drag a coastline and release to close it.':'Click around the coastline. Return to the first point to close it.'
 $('drawing').hidden=!draft||draft.free
 $('finish').disabled=!draft||draft.points.length<draft.tool.minimum
 $('editing').hidden=!obj||!!drag||!!draft
 $('rotate').hidden=selected?.key!=='objects'
 $('selectedName').textContent=!obj?'':selectionIds(selected).length>1?selectionIds(selected).length+' selected':obj.assetId||(road?'Road':'Landmass')
 $('hint').hidden=!!draft||!!obj&&!drag
 $('hint').textContent=drag?(drag.kind==='copy'?'Click to place copy · Esc to cancel':drag.key==='objects'?'Alt to ignore snapping · Esc to cancel':'Move to adjust · Esc to cancel'):
   tool==='land'?(free?'Drag to trace land':'Click to start drawing land')+' · Scroll to zoom':
   tool==='roads'?(roadFree?'Drag to draw a road · Release to finish':'Click to draw a road · Enter to finish'):
   tool==='place'?'Drag onto land or place lamp poles on dividers · R to rotate':
   'Select to edit · Space + drag to pan · Right-drag to tilt'
 const active=road?styles.find(t=>t.id===road.type):style
 for(const b of $('roadList').children)b.classList.toggle('active',b.dataset.id===active.id)
 $('width').value=+(metres(road?road.width:active.width).toFixed(2))
 canvas.style.cursor=nav||space?'grab':drag?'grabbing':tools[tool]?'crosshair':'default'
 refresh()
}
function cancel(){
 const existing=feature()
 if(!existing)selected=null
 draft=preview=drag=null;draftRedo.length=0
 $('degrees').hidden=true;update()
}
function choose(k){
 if(k==='roads'&&!geo.land.length){notify('Draw a landmass first');return}
 cancel();selected=null;tool=k;update()
}
function history(redo){
 if(drag){cancel();return}
 if(draft){
   if(redo&&draftRedo.length)draft.points.push(draftRedo.pop())
   else if(!redo)draftRedo.push(draft.points.pop())
   if(!draft.points.length)cancel()
   else{update();sketch()}
   return
 }
 const from=redo?future:past,to=redo?past:future
 if(!from.length)return
 const began=performance.now(),entry=from.pop(),next=restoreHistory(doc,entry)
 to.push(historyEntry(doc,next,editorState(),!!entry.doc))
 setDoc(next,restoreEditor(entry.editor))
 elapsed("history",began)
}
function replace(key,obj){
 const list=doc[key],exists=list.some(o=>keyOf(o)===keyOf(obj))
 const next=exists?list.map(o=>keyOf(o)===keyOf(obj)?obj:o):[...list,obj]
 return {...doc,[key]:next}
}
function modifyRoad(type,width){
 const r=roadSelection()
 if(r)commit(replace('roads',{...r,type,width}),selected)
 else{style=styles.find(t=>t.id===type);style.width=width;sketch()}
 update()
}
function measure(points){
 const len=points.reduce((d,p,i)=>i?d+dist(p,points[i-1]):0,0)
 $('measure').textContent=draft.tool.closed&&points.length>=3?Math.round(squareMetres(Math.abs(area(points)))).toLocaleString()+' m²':metres(len).toFixed(1)+' m'
}
function strokePoints(){
 return draft.free?simplify(draft.points,project,draft.tool===roadTool?3:2):draft.points.slice()
}
function sketch(){
 preview=null
 if(!draft)return refresh()
 const t=draft.tool,pts=strokePoints(),q=ground()
 if(!draft.free&&q&&onMap()&&dist(project(pts.at(-1)),pixel)>2&&!(t.closed&&dist(project(pts[0]),pixel)<10))pts.push(q)
 measure(pts)
 if(pts.length>=t.minimum){
   if(t.valid(pts))preview=check(replace(t.key,t.create(draft.id,pts,style)))
   else preview={error:'Outline crosses itself'}
 }
 refresh()
}
function finish(){
 if(!draft)return
 const {tool:t,id}=draft
 let pts=strokePoints()
 if(t.closed&&pts.length>3&&dist(project(pts[0]),project(pts.at(-1)))<6)pts=pts.slice(0,-1)
 if(!t.valid(pts)){
   notify(t.closed?'Draw a closed outline without crossing its edges':'Choose at least two distinct points')
   if(draft.free)cancel()
   return
 }
 if(commit(replace(t.key,t.create(id,pts,style)))){
   if(t.closed)choose('select')
 }else if(draft?.free)cancel()
}
function drawPoint(){
 const t=tools[tool],p=ground()
 if(!draft){
   draft={tool:t,id:uid(),points:[p],free:t===roadTool?roadFree:free}
   selected=null;draftRedo.length=0
 }else{
   if(t.closed&&draft.points.length>=3&&dist(pixel,project(draft.points[0]))<=10)return finish()
   if(dist(pixel,project(draft.points.at(-1)))>3)draft.points.push(p)
   draftRedo.length=0
 }
 update();sketch()
}
function startAsset(asset,e){
 if(!geo.land.length&&asset.category!=='unit')return notify('Draw land first')
 cancel();pixel=point(e);alt=e.altKey
 const raw=instance(asset,ground())
 drag={kind:'new',key:'objects',raw,asset,offset:[0,0],start:pixel}
 selected={key:'objects',id:raw.instanceId}
 update();moveDrag()
}
function moveDrag(dropping=false){
 if(!drag||!pixel)return
 const {key,raw,kind,offset}=drag,p=ground()
 if(key==='objects'){
   let pose={...raw},snap
   if(kind==='rotate')pose.rotation=wrap(raw.rotation+angle(sub(p,raw.position))-drag.origin)
   else pose.position=add(p,offset)
   if(selectionIds(selected).length>1){
     const ids=new Set(selectionIds(selected))
     const delta={offset:sub(pose.position,raw.position),yaw:pose.rotation-raw.rotation}
     preview=check({...doc,objects:doc.objects.map(o=>ids.has(o.instanceId)?transformed(o,raw.position,delta):o)})
     refresh();return
   }
   const assets=drag.asset?{...doc.assets,[pose.assetKey]:drag.asset}:doc.assets
   if(!alt&&kind!=='rotate'){
     snap=magnet({...doc,assets},pose,items,geo.plots,cam,drag.sticky,geo.medians,geo)
     drag.sticky=snap?.id
     if(snap){
       if(dropping||assets[pose.assetKey].silhouette.rail)pose=snap.pose
       else{
         // Ease in near the edge. On release use the exact validated contact.
         const t=Math.max(0,Math.min(1,(12-snap.motion)/8)),f=t*t*(3-2*t)
         const eased={...pose,position:add(pose.position,mul(sub(snap.pose.position,pose.position),f)),
           rotation:pose.rotation+wrap(snap.pose.rotation-pose.rotation)*f}
         pose=problem(placed({...doc,assets},eased),geo.plots,items,geo.medians,geo)?snap.pose:eased
       }
     }
   }
   const next={...replace(key,pose),assets}
   // Unit transforms change both terrain and object placements.
   if(next.objects.some(o=>o.category==='unit')||(assets[pose.assetKey].silhouette.rail?.berth&&kind!=='new'&&kind!=='copy')){
     // Moving a viaduct out from under a train can invalidate the train.
     preview={...check(next),snap};refresh();return
   }
   const item=placed(next,pose),error=problem(item,geo.plots,items,geo.medians,geo)
   preview={doc:next,geo:withEntrances(geo,next),items:[...items.filter(i=>i.o.instanceId!==pose.instanceId),item],snap,error,
     invalid:new Set(error?[pose.instanceId]:[])}
 }else{
   const points=kind==='node'?raw.points.map((v,i)=>i===drag.index?add(p,offset):v):
     raw.points.map(v=>add(v,sub(p,drag.origin)))
   const next=replace(key,{...raw,points})
   preview=tools[key].valid(points)?check(next):{doc:next,error:'Invalid outline or repeated point'}
 }
 refresh()
}
function drop(){
 if(!drag)return
 if(!preview||!onMap()){cancel();return}
 if(preview.error){
   notify(preview.error)
   if(drag.kind!=='copy')cancel()
 }else if(drag.kind==='copy'){
  const target=keyOf(drag.raw)
  const nextItems=copyEditorEntry(createEditorState({tool,selection:selected,items:editorItems}),drag.sourceId,target).items
  commit(preview.doc,selected,preview,nextItems)
 }else commit(preview.doc,selected,preview)
}
function objectAction(action,payload){
 try{dispatch({baseRevision:scene.revision,action,ids:selectionIds(selected),payload})}
 catch(error){notify(error.message)}
}
function duplicate(){
 const current=feature()
 if(!current||drag||draft)return
 if(selectionIds(selected).some(id=>editorItems[id]?.locked))return notify('Unlock the selection in Scene first')
 if(selectionIds(selected).length>1)return objectAction('duplicate')
 const key=selected.key,raw={...current},id=uid(),sourceId=selected.id
 if(key==='objects')raw.instanceId=id
 else raw.id=id
 const origin=raw.position||mulCenter(raw.points)
 drag={kind:'copy',key,raw,origin,offset:[0,0],sourceId}
 selected={key,id}
 if(!pixel||!onMap())pixel=project(add(origin,[4,4]))
 update();moveDrag()
}
function mulCenter(points){
 return points.reduce(([x,z],[a,b])=>[x+a/points.length,z+b/points.length],[0,0])
}
function remove(){
 if(draft)return history(false)
 if(drag)return cancel()
 if(!feature())return
 if(selected.key==='objects')return objectAction('delete')
 const {key,id}=selected
 const next={...doc,[key]:doc[key].filter(o=>keyOf(o)!==id)}
 if(key==='objects')next.assets=Object.fromEntries(next.objects.map(o=>[o.assetKey,doc.assets[o.assetKey]]))
 const nextItems=deleteEditorEntry(createEditorState({tool,selection:selected,items:editorItems}),id).items
 commit(next,null,null,nextItems)
}
function angleInput(){
 if(drag||selected?.key!=='objects'||!feature())return
 $('degrees').hidden=false
 $('angle').value=+feature().rotation.toFixed(6);$('angle').focus();$('angle').select()
}
$('degrees').onsubmit=e=>{
 e.preventDefault()
 const value=$('angle').valueAsNumber
 if(!Number.isFinite(value)||selected?.key!=='objects')return
 objectAction('transform',{yaw:value-feature().rotation})
}
function vertexAt(){
 const current=feature()
 return current?.points?current.points.findIndex(v=>dist(pixel,project(v))<=8):-1
}
function hit(){
 const p=ground()
 const reverse=items.filter(i=>visible(i.o)).reverse()
 for(const {o,shape} of reverse)if(contains(shape,p)||(['prop','tree'].includes(o.category)&&dist(project(o.position),pixel)<=6))return {key:'objects',id:o.instanceId}
 for(const r of [...geo.routes].reverse())if(contains(r.polys,p))return {key:'roads',id:r.id}
 for(const {o,asset} of reverse){
   if(o.category==='tree')continue
   if(contains(asset.silhouette.layers.plot,rotate(sub(p,o.position),-o.rotation)))return {key:'objects',id:o.instanceId}
 }
 for(const land of [...doc.land].reverse())if(contains([[land.points]],p))return {key:'land',id:land.id}
 return null
}
function pick(e){
 $('degrees').hidden=true
 const p=ground(),current=feature(),idx=vertexAt()
 if(current&&selected.key==='objects'&&!selectionIds(selected).some(id=>editorItems[id]?.locked)){
   const item=items.find(i=>i.o===current)
   if(dist(handle(item,cam)[1],pixel)<12){
     drag={kind:'rotate',raw:current,key:'objects',origin:angle(sub(p,current.position)),start:pixel}
     update();return
   }
 }
 if(idx>=0){
   if(e.altKey){
     const pts=current.points.filter((_,i)=>idx!==i)
     if(tools[selected.key].valid(pts))commit(replace(selected.key,{...current,points:pts}),selected)
     else notify('This point is needed for a valid shape')
     return
   }
   drag={kind:'node',key:selected.key,raw:current,index:idx,start:pixel,offset:sub(current.points[idx],p)}
   return
 }
 if(current?.points&&e.detail>=2){
   const pts=current.points.slice()
   let index=-1,best=Infinity
   for(let i=0;i<pts.length-(selected.key==='roads'?1:0);i++){
     const a=project(pts[i]),b=project(pts[(i+1)%pts.length])
     const d=dist(pixel,nearest(pixel,a,b))
     if(d<best){best=d;index=i+1}
   }
   if(best<16||selected.key==='roads'&&hit()?.id===current.id){
     pts.splice(index,0,p)
     if(tools[selected.key].valid(pts))commit(replace(selected.key,{...current,points:pts}),selected)
     return
   }
 }
 const old=selected
 selected=hit()
 if(selected?.key==='objects'){
   const ids=members(doc,editorItems,[selected.id]),was=selectionIds(old)
   if(e.shiftKey){
     selected=selectionOf(was.includes(selected.id)?was.filter(id=>!ids.includes(id)):[...was,...ids])
     update();return
   }
   selected=selectionOf(was.includes(selected.id)?[selected.id,...was.filter(id=>id!==selected.id)]:ids)
   if(selectionIds(selected).some(id=>editorItems[id]?.locked)){update();return}
 }
 if(tool==='place'&&selected?.key!=='objects')selected=null
 const raw=feature()
 if(raw&&(selected.key==='objects'||old?.id===selected.id)){
   drag={kind:'move',key:selected.key,raw,start:pixel,origin:p,offset:raw.position?sub(raw.position,p):null}
 }
 update()
}
function fit(){
 cam.fit(geo.land.flat(2),$('pane').hidden?0:$('pane').offsetWidth+24)
 refresh()
}
function zoom(factor,p=[innerWidth/2,innerHeight/2]){
 cam.zoom(p,factor)
 if(drag)moveDrag()
 else sketch()
}
function resetPointer(){pixel=null;hover=-1;refresh()}

canvas.oncontextmenu=e=>e.preventDefault()
canvas.onwheel=e=>{e.preventDefault();pixel=point(e);zoom(Math.exp(-Math.max(-300,Math.min(300,e.deltaY))*.0018),pixel)}
canvas.onpointerdown=e=>{
 pixel=point(e);alt=e.altKey;dragged=false
 canvas.focus({preventScroll:true})
 if(e.button===2||e.button===1||space){
   nav={rotate:e.button===2,start:pixel,yaw:cam.yaw,tilt:cam.tilt,anchor:ground()}
   canvas.style.cursor='grabbing';return
 }
 if(e.button!==0)return
 if(drag?.kind==='copy'){moveDrag(true);drop();return}
 if(tools[tool]){
   drawPoint()
   if(draft?.free)canvas.setPointerCapture(e.pointerId)
 }
 else pick(e)
}
canvas.ondblclick=e=>{
 if(draft&&!draft.free&&draft.points.length>=draft.tool.minimum)finish()
 else if(tool==='select'&&feature()?.points&&vertexAt()<0)pick(e)
}
window.addEventListener('pointermove',e=>{
 pixel=point(e);alt=e.altKey
 if(nav){
   if(nav.rotate)cam.orbit(nav.yaw+(pixel[0]-nav.start[0])*.32,nav.tilt+(nav.start[1]-pixel[1])*.32)
   else cam.pin(nav.anchor,pixel)
   if(drag)moveDrag();else sketch()
   return
 }
 if(drag){
   if(drag.kind==='copy'||!drag.start||dist(pixel,drag.start)>2||dragged){dragged=true;moveDrag()}
   return
 }
 if(draft){
   if(draft.free){
     if(dist(project(draft.points.at(-1)),pixel)<=4)return
     draft.points.push(ground())
     if(draft.tool===roadTool){
       // Trace every sample, but limit expensive road unions while dragging.
       const stroke=draft
       if(!stroke.timer)stroke.timer=setTimeout(()=>{
         stroke.timer=null
         if(draft===stroke)sketch()
       },60)
       refresh();return
     }
   }
   sketch();return
 }
 const next=vertexAt()
 if(hover!==next){hover=next;refresh()}
})
window.addEventListener('pointerup',e=>{
 pixel=point(e)
 if(nav){nav=null;update();return}
 if(e.button!==0)return
 if(draft?.free){
   if(draft.tool===roadTool){
     if(draft.points.length===1&&dist(project(draft.points[0]),pixel)<=4)return cancel()
     if(dist(project(draft.points.at(-1)),pixel)>1)draft.points.push(ground())
   }
   finish();return
 }
 if(!drag||drag.kind==='copy')return
 if(!dragged&&drag.kind==='new'&&dist(pixel,drag.start)<3){cancel();notify('Drag a design onto the map');return}
 if(!dragged&&drag.kind!=='new'){drag=null;update();return}
 alt=e.altKey;moveDrag(true);drop()
})
window.addEventListener('blur',()=>{nav=null;space=alt=false;if(drag||draft?.free)cancel()})
window.addEventListener('pointercancel',()=>{nav=null;cancel()})
canvas.onpointerleave=()=>{if(!drag&&!nav&&!draft?.free)resetPointer()}
window.addEventListener('resize',resize)

function save(){
 if(draft||drag)return notify('Finish or cancel the current edit first')
 download(serialize(doc,geo));notify('Map exported')
}
$('file').onchange=async e=>{
 const f=e.target.files[0];e.target.value=''
 if(!f)return
 try{
   const next=parse(await f.text())
   tool='select'
   if(commit(next,null,null,{},{})){fit();notify('Map loaded · Undo restores the previous map')}
 }catch(error){notify('Cannot load map. '+error.message)}
}
for(const k of ['land','roads','place','select'])$(k).onclick=()=>choose(k)
for(const k of ['polygon','freehand'])$(k).onclick=()=>{cancel();free=k==='freehand';update()}
for(const k of ['roadPoints','roadFreehand'])$(k).onclick=()=>{cancel();roadFree=k==='roadFreehand';update()}
for(const t of styles){
 const b=textNode($('roadList'),'button','');b.dataset.id=t.id
 textNode(b,'b','').style.height=Math.min(15,t.width)+'px'
 const info=textNode(b,'span',t.name);textNode(info,'small',t.description)
 b.onclick=()=>modifyRoad(t.id,t.width)
}
$('width').onchange=()=>{
 const w=sceneUnits($('width').valueAsNumber)
 if(!(w>=sceneUnits(.5)&&w<=sceneUnits(200))){notify('Use a width from 0.5 to 200 meters');update();return}
 modifyRoad(roadSelection()?.type||style.id,w)
}
$('lots').onchange=e=>{
 if(!commit({...doc,wholePlots:e.target.checked},selected))update()
}
const district=$('district')
function shuffleCity(){
 $('citySeed').value=crypto.getRandomValues(new Uint32Array(1))[0]
}
shuffleCity()
$('rollCity').onclick=shuffleCity
$('closeCity').onclick=()=>district.close()
$('cityPlan').onchange=()=>{
 const classic=$('cityPlan').value==='classic'
 for(const id of ['cityColumns','cityTheme','cityTransit'])$(id).closest('label').hidden=classic
 for(const id of ['citySize','cityDensity','cityRail'])$(id).closest('label').hidden=!classic
}
$('cityPlan').onchange()
$('cityRail').onchange=()=>{
 if($('cityRail').value==='high')$('citySize').value='5'
}
$('citySize').onchange=()=>{
 if($('citySize').value!=='5'&&$('cityRail').value==='high')$('cityRail').value='ground'
}
$('cityForm').onsubmit=async e=>{
 e.preventDefault()
 const adaptive=$('cityPlan').value==='adaptive'
 const options=adaptive?{seed:$('citySeed').valueAsNumber,size:Number($('cityColumns').value),
  rows:Number($('cityRows').value),theme:$('cityTheme').value,transit:$('cityTransit').value}:
  {seed:$('citySeed').valueAsNumber,size:Number($('citySize').value),
  density:Number($('cityDensity').value),transit:$('cityRail').value}
 const extra=$('citySaved').checked?feed.assets():[]
 const note=$('cityNote')
 const controls=[...e.target.elements]
 for(const input of controls)if(input.id!=='closeCity')input.disabled=true
 $('city').disabled=true
 note.textContent='Generating buildings and streets...'
 try{
   async function progress(name){
     note.textContent='Generating... '+name
     await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
     if(!district.open)throw new Error('Cancelled')
   }
   const began=performance.now()
   const library=await cityLibrary(options.seed,extra,progress,adaptive)
   await progress('Streets and plots')
   const {doc:next,geo:terrain}=adaptive?generateDistrict(options,library):generateCity(options,library)
   generationSeed=options.seed
   elapsed("generation",began)
   const result=adaptive?{geo:terrain}:analyze(next,terrain)
   if(result.error)throw Error(result.error)
   tool='select'
   commit(next,null,result,{},{})
   fit()
   district.close()
   const expanded=expandUnits(next)
   const count=expanded.objects.filter(o=>o.category==='house').length
   const shops=expanded.objects.filter(o=>expanded.assets[o.assetKey].record.plan?.shop).length
   notify(count+' buildings, '+shops+' jewelry shops \u00b7 Seed '+options.seed+' \u00b7 Undo restores your previous map')
 }catch(error){
   if(!district.open)return
   console.error(error)
   note.textContent='Could not generate district. '+error.message
 }finally{
   $('city').disabled=false
   for(const input of controls)input.disabled=false
 }
}
const actions={
 city:()=>{
   $('cityNote').textContent='Generate a new map. Undo restores your current map.'
   district.showModal()
 },
 undo:()=>history(false),redo:()=>history(true),load:()=>$('file').click(),save,
 cancel,finish,duplicate,delete:remove,rotate:angleInput,fit,
 north:()=>{cam.orbit(0,0);refresh()},tilt:()=>{cam.orbit(cam.yaw,cam.tilt>=59?0:Math.min(60,cam.tilt+20));refresh()},
 plus:()=>zoom(1.35),minus:()=>zoom(1/1.35),help:()=>$('guide').showModal(),dismiss:()=>$('guide').close()
}
for(const [id,action] of Object.entries(actions))$(id).onclick=action
window.addEventListener('keydown',e=>{
 if(workspace&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s')return
 if($('guide').open||district.open)return
 if(e.key==='Escape'){
   if(!$('degrees').hidden){$('degrees').hidden=true;canvas.focus();return}
   if(draft||drag)cancel();else choose('select')
   return
 }
 if(focusUI(e))return
 const k=e.key.toLowerCase(),ctrl=e.ctrlKey||e.metaKey
 if(k==='alt'){alt=true;if(drag)moveDrag();e.preventDefault();return}
 if(k===' '){space=true;e.preventDefault();canvas.style.cursor='grab';return}
 const cmd=ctrl?{z:e.shiftKey?'redo':'undo',y:'redo',s:'save',o:'load',d:'duplicate'}[k]:
   {r:'rotate',delete:'delete',backspace:'delete',f:'fit','?':'help',enter:draft?'finish':null,'+':'plus','-':'minus'}[k]
 if(cmd){e.preventDefault();if(!e.repeat||cmd==='undo'||cmd==='redo')actions[cmd]();return}
 const kTool={l:'land',v:'select',p:'roads',h:'place'}[k]
 if(kTool&&!ctrl)choose(kTool)
})
window.addEventListener('keyup',e=>{
 if(e.key===' '){space=false;update()}
 if(e.key==='Alt'){alt=false;if(drag)moveDrag()}
})
resize();update()
if(workspace){
 const button=$('save')
 button.title='Export JSON'
 button.setAttribute('aria-label',button.title)
 button.querySelector('span').textContent=button.title
 if(workspace.world){
   try{
     const loaded=parse(JSON.stringify(workspace.world))
     const saved=pruneEditor(workspace.getEditor?.(),loaded)
     setDoc(loaded,restoreEditor(saved),undefined,false)
     fit()
   }catch(error){notify('Cannot open map. '+error.message)}
 }
}
