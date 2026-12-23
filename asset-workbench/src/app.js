import {generate} from '../../grove/src/tree.js'
import {assetOf} from '../../grove/src/asset.js'
import {catalogue} from '../../map-maker/src/catalogue.js'
import {category} from '../../map-maker/src/categories.js'
import {blank,validateUnit} from '../../map-maker/src/files.js'
import {landTool,simplify} from '../../map-maker/src/tools/land.js'
import {roadTool} from '../../map-maker/src/tools/road.js'
import {roadTypes} from '../../map-maker/src/roads.js'
import {instance} from '../../map-maker/src/tools/place.js'
import {uid,add,sub,wrap,dist,rotate} from '../../map-maker/src/math.js'
import {metres,sceneUnits} from '../../shared/units.js'
import {compose,library,storeUnit,publish} from './unit.js'
import {viewport} from './scene.js'
import {sourceCopy} from '../../shared/source-copy.js'
import {dressLot,canDress} from '../../map-maker/src/district/lot.js'
import {starter} from '../../asset-maker/src/assets.js'

if(location.hash==='#map-catalogue')publish()
else editor()

function editor(){
 const $=id=>document.getElementById(id),canvas=$('view'),view=viewport(canvas)
 const status=text=>$('status').textContent=text
 const pens={land:landTool,roads:roadTool},history=[]
 let free=false,drawing=false,buildingLot=false
 let doc=blank(),id=uid(),selected,mode,points=[],pending,drag,snap=false,dirty=false
 const current=()=>doc.objects.find(o=>o.instanceId===selected)
 const key=f=>f.instanceId||f.id
 const snapshot=()=>({...doc,objects:doc.objects.map(o=>({...o,position:[...o.position]}))})
 function remember(before=snapshot()){
  history.push(before)
  if(history.length>50)history.shift()
  dirty=true
 }
 function asset(target=id){
  const result=compose(doc,target,$('name').value.trim()||'Untitled unit',buildingLot)
  if(buildingLot)result.record.buildingLot=true
  return result
 }
 function preview(){
  const c=$('plan'),ctx=c.getContext('2d')
  ctx.clearRect(0,0,c.width,c.height)
  if(!doc.land.length){
   ctx.fillStyle='#d7ece8';ctx.font='24px system-ui';ctx.fillText('Draw land to preview',100,140)
   return
  }
  const a=asset(),scale=Math.min(412/a.silhouette.width,244/a.silhouette.depth)
  category(a).draw(ctx,a,([x,z])=>[220+x*scale,135+z*scale],{card:true})
 }
 function fields(){
  const o=current()
  $('transform').hidden=!o
  $('delete').disabled=!selected
  $('dress').hidden=!o||!canDress(doc.assets[o.assetKey])
  if(o)for(const [k,n] of Object.entries({x:metres(o.position[0]),z:metres(o.position[1]),y:metres(o.elevation),yaw:o.rotation}))
   $(k).value=+n.toFixed(3)
  view.select(selected)
 }
 function select(value){
  selected=value
  $('parts').value=value||''
  fields()
 }
 function refresh(value=selected){
  view.sync(doc)
  $('parts').replaceChildren()
  for(const k of ['land','roads','objects'])doc[k].forEach((f,i)=>{
   const a=doc.assets[f.assetKey]
   const label=a?.record?.type||a?.record?.family||a?.record?.plan?.title||f.type||'Land'
   $('parts').add(new Option((i+1)+' · '+label,key(f)))
  })
  select(value)
  preview()
 }
 function change(next,value){
  const before=snapshot()
  try{doc=next;refresh(value);remember(before)}
  catch(e){doc=before;refresh(null);status(e.message)}
 }
 function tool(k,part){
  if(drag){doc=drag.before;drag=null;refresh()}
  drawing=false;pending=part;mode=k;points=[];view.sketch([])
  for(const name of ['land','roads','select'])$(name).classList.toggle('active',k===name)
  $('free').hidden=!pens[k]
  $('finish').disabled=!pens[k]||free
  $('roadSettings').hidden=k!=='roads'
  canvas.style.cursor=k==='select'?'default':'crosshair'
  if(free&&pens[k])return status('Drag to draw, then release to finish.')
  status(part?'Click to place '+part.assetId:k==='land'?'Click corners, then close the outline or press Enter.':k==='roads'?'Click road points, then press Enter.':'Pick a part from the catalogue or drag an object.')
 }
 function finish(){
  const pen=pens[mode]
  if(!pen)return
  if(points.length<pen.minimum||!pen.valid(points))return status('Add distinct points and avoid crossing the outline.')
  const style={id:$('style').value,width:sceneUnits(Math.min(60,Math.max(1,+$('width').value)))}
  const f=pen.create(uid(),points,style),k=mode
  tool('select')
  change({...doc,[k]:[...doc[k],f]},f.id)
 }
 for(const r of roadTypes)$('style').add(new Option(r.name,r.id))
 $('style').onchange=()=>$('width').value=roadTypes[$('style').selectedIndex].width
 $('style').selectedIndex=1;$('style').onchange()
 for(const k of ['land','roads','select'])$(k).onclick=()=>tool(k)
 $('free').onclick=()=>{
  free=!free
  $('free').classList.toggle('active',free)
  $('free').setAttribute('aria-pressed',String(free))
  tool(mode)
 }
 $('finish').onclick=finish
 $('parts').onchange=()=>{tool('select');select($('parts').value)}
 $('fit').onclick=()=>view.fit()
 $('top').onclick=()=>view.fit(true)
 $('parts').ondblclick=()=>view.fit(false,selected)
 $('undo').onclick=()=>{
  if(points.length){points.pop();view.sketch(points,mode==='land');return}
  tool('select')
  if(history.length){doc=history.pop();refresh(null);dirty=true}
 }
 $('delete').onclick=()=>{
  if(!selected)return
  const next={...doc}
  for(const k of ['objects','land','roads'])next[k]=doc[k].filter(f=>key(f)!==selected)
  select(null);change(next,null)
 }
 function modify(fn){
  const o=current()
  if(!o)return
  remember();fn(o);view.pose(o);fields();preview()
 }
 const turn=n=>modify(o=>o.rotation=wrap(o.rotation+n))
 $('turn').onclick=()=>turn(90)
 $('duplicate').onclick=()=>{
  const o=current()
  if(!o)return
  const copy={...o,instanceId:uid(),position:add(o.position,[.5,.5])}
  change({...doc,objects:[...doc.objects,copy]},copy.instanceId)
 }
 for(const k of ['x','z','y','yaw'])$(k).onchange=()=>modify(o=>{
  const n=Number($(k).value)
  if(!Number.isFinite(n))return
  if(k==='yaw')o.rotation=wrap(n)
  else if(k==='y')o.elevation=sceneUnits(n)
  else o.position[k==='x'?0:1]=sceneUnits(n)
 })
 function place(part,p){
  const o={...instance(part,p),elevation:part.category==='tree'?-.018:0}
  tool('select')
  change({...doc,assets:{...doc.assets,[o.assetKey]:part},objects:[...doc.objects,o]},o.instanceId)
  if(snap&&current()){view.snap(o,false);fields();preview()}
 }
 const starterTrees=['Oak','Maple','Pine'].map((family,i)=>{
  const tree=generate({family,seed:242+i,height:5+i,spread:1,density:.85,size:1,season:i===1?'Autumn':'Summer'})
  const asset=assetOf(tree)
  for(const m of tree.children){m.geometry.dispose();m.material.dispose()}
  return asset
 })
 let garden
 $('dress').onclick=()=>{
  const o=current()
  if(!o)return
  const base=doc.assets[o.assetKey]
  const occupied=doc.objects.filter(p=>p!==o).map(p=>{
   const s=doc.assets[p.assetKey].silhouette
   return {position:rotate(sub(p.position,o.position),-o.rotation),radius:Math.hypot(s.width,s.depth)/2}
  })
  garden??=['Dogwood','Redbud','Cypress','Boxwood','Spirea','Juniper','Fescue','Sedge','Switchgrass'].map((family,i)=>{
   const tree=generate({family,seed:620+i,height:[3.6,3,4,.85,1,.65,.38,.55,.85][i],spread:1,density:.7,size:1,season:'Summer'})
   const asset=assetOf(tree)
   for(const m of tree.children){m.geometry.dispose();m.material.dispose()}
   return asset
  })
  const unit=dressLot(base,[...starterTrees,...garden,...starter().items.map(i=>i.asset)],crypto.getRandomValues(new Uint32Array(1))[0],occupied)
  if(!unit)return status('No clear spaces on this plot. Try a different building.')
  const point=p=>add(o.position,rotate(p,o.rotation))
  const parts=unit.record.doc.objects.slice(1).map(part=>({...part,instanceId:uid(),
   position:point(part.position),rotation:wrap(o.rotation+part.rotation),elevation:(o.elevation||0)+part.elevation}))
  const land=doc.land.length?doc.land:unit.record.doc.land.map(l=>({id:uid(),points:l.points.map(point)}))
  change({...doc,land,assets:{...doc.assets,...unit.record.doc.assets},objects:[...doc.objects,...parts]},null)
  status('Added '+parts.length+' details. Undo to try a different arrangement.')
 }
 catalogue((a,e)=>{
  tool('place',a)
  window.addEventListener('pointerup',up=>{
   if(pending===a&&document.elementFromPoint(up.clientX,up.clientY)===canvas){
    const p=view.plane(up)
    if(p)place(a,p)
   }
  },{once:true})
 },true,starterTrees)
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0)return
  const p=view.plane(e)
  if(pending&&p)return place(pending,p)
  if(pens[mode]){
   if(!p)return
   if(free){
    canvas.setPointerCapture(e.pointerId)
    drawing=true;points=[p];view.sketch(points,false);return
   }
   if(mode==='land'&&points.length>=3&&dist(view.project(points[0]),view.project(p))<10)return finish()
   if(!points.length||dist(points.at(-1),p)>.01)points.push(p)
   view.sketch(points,mode==='land');return
  }
  select(view.pick(e))
  const o=current()
  if(!o)return
  const start=view.plane(e,o.elevation)
  if(!start)return
  canvas.setPointerCapture(e.pointerId)
  drag={before:snapshot(),vertical:e.shiftKey,start,mouseY:e.clientY,scale:view.liftScale(selected),position:o.position,y:o.elevation}
 })
 canvas.addEventListener('pointermove',e=>{
  if(pens[mode]&&points.length){
   const p=view.plane(e)
   if(p&&drawing&&dist(view.project(points.at(-1)),view.project(p))>2)points.push(p)
   if(p)view.sketch([...points,p],mode==='land')
  }
  if(!drag)return
  const o=current(),p=view.plane(e,drag.y)
  if(!p)return
  o.position=drag.vertical?[...drag.position]:add(drag.position,sub(p,drag.start))
  o.elevation=drag.vertical?drag.y+(drag.mouseY-e.clientY)*drag.scale:drag.y
  view.pose(o)
  const hit=snap&&view.snap(o,drag.vertical)
  status(hit?'Surface contact':snap?'Snap on · 8 cm range':drag.vertical?'Adjusting height':'Moving freely')
  drag.moved=true;fields()
 })
 canvas.addEventListener('pointerup',e=>{
  if(e.button===0&&drawing){
   drawing=false
   points=simplify(points,view.project,mode==='roads'?3:2)
   if(mode==='land'&&points.length>3&&dist(view.project(points[0]),view.project(points.at(-1)))<6)points.pop()
   finish();return
  }
  if(e.button!==0||!drag)return
  if(drag.moved){remember(drag.before);preview()}
  drag=null;status('Drag to move · Shift drag to lift · Hold S to snap')
 })
 canvas.onpointercancel=()=>tool('select')
 function list(){
  $('library').replaceChildren()
  for(const a of library())$('library').add(new Option(a.record.name,a.assetId))
  if([...$('library').options].some(o=>o.value===id))$('library').value=id
 }
 function load(a){
  if(dirty&&!confirm('Discard unsaved changes?'))return
  tool('select')
  doc=a?.record.doc??blank();id=a?.assetId??uid();buildingLot=!!a?.record.buildingLot
  $('name').value=a?.record.name??'New unit'
  history.length=0;dirty=false;refresh(null);view.fit()
  if(!a)tool('land')
 }
 function save(copy=false){
  try{
   const a=asset(copy?uid():id)
   storeUnit(a);id=a.assetId;dirty=false;list()
   status('Saved · Map Maker → Assets → Workbench / Saved')
  }catch(e){status(e.message+' You can also export JSON.')}
 }
 $('name').oninput=()=>dirty=true
 $('save').onclick=()=>save()
 $('copy').onclick=()=>save(true)
 $('new').onclick=()=>load()
 $('open').onclick=()=>{
  const a=library().find(a=>a.assetId===$('library').value)
  if(a)load(a)
 }
 $('export').onclick=()=>{
  try{
   const a=asset(),link=document.createElement('a')
   link.href=URL.createObjectURL(new Blob([JSON.stringify(a)],{type:'application/json'}))
   link.download=a.record.name+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)
  }catch(e){status(e.message)}
 }
 $('import').onclick=()=>$('file').click()
 $('file').onchange=async e=>{
  try{
   const a=validateUnit(JSON.parse(await e.target.files[0].text()))
   if(globalThis.cityProject&&library().some(u=>u.assetId===a.assetId)&&!confirm('Duplicate unit '+a.assetId+'. Import as a new copy?'))return
   a.assetId=a.silhouette.id=uid()
   load(a);if(id===a.assetId)dirty=true
  }catch(err){status(err.message)}
  e.target.value=''
 }
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey&&e.key==='s'){e.preventDefault();save();return}
  if(e.target.matches('input,textarea'))return
  const k=e.key.toLowerCase()
  if(k==='s'){snap=true;e.preventDefault()}
  if(k==='r'&&!drag)turn(e.shiftKey?-15:15)
  if(k==='escape')tool('select')
  if(k==='enter'&&pens[mode])finish()
  if(k==='delete')$('delete').click()
  if(e.ctrlKey&&k==='z')$('undo').click()
 })
 window.addEventListener('keyup',e=>{if(e.key.toLowerCase()==='s')snap=false})
 window.addEventListener('blur',()=>{snap=false})
 window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}})
 list();refresh();view.fit();tool('land')
 sourceCopy('unit',a=>load({...validateUnit(a),assetId:uid()}),()=>asset())
}
