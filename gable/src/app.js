import {metres,squareMetres,sceneUnits,dimensions,unitMetadata,unitsPerMetre} from '../../shared/units.js'
import {floorPlan} from './floor-plan.js'
import {trafficPlan} from './traffic-plan.js'
import {groups,starterSeed} from './core.js'
import {publishCatalogue} from './feed.js'
import {empty,state,batch,restore} from './catalogue.js'
import {preview,show,lighting,recolor} from './view.js'
import {silhouette,drawMap} from './map.js'
import {sourceCopy,sourceMode} from '../../shared/source-copy.js'
const $=id=>document.getElementById(id),key='gable.catalogue.1',cache=new Map()
const types=[...houseTypes.values()].sort((a,b)=>a.number-b.number)
const project=globalThis.cityProject
const stored=project?project.get('gable'):JSON.parse(localStorage.getItem(key)||'null')
let db=stored||empty(),type=houseTypes.get(location.hash.slice(1))||types[0],session
function save(){
 if(sourceMode)return
 if(project)return project.save('gable',db)
 try{localStorage.setItem(key,JSON.stringify(db))}
 catch{alert('Storage is full or unavailable. Export your catalogue now.')}
}
function download(file,url){
 const a=document.createElement('a');a.download=file;a.href=url;a.click()
}
function json(name,value){
 const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}))
 download(name+'.json',url);setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function el(tag,parent,text){
 const n=document.createElement(tag);parent.append(n);if(text)n.textContent=text;return n
}
function settings(){
 const c=state(db,type)
 $('rules').replaceChildren()
 for(const [k,label] of Object.entries({...groups,noFence:'No fence'})){
   const l=el('label',$('rules')),check=el('input',l)
   check.type='checkbox';check.checked=!!c.rules[k];l.append(label)
   check.onchange=()=>{c.rules[k]=check.checked;save()}
 }
}
const icons={
 mark:'M6 3h12v18l-6-4-6 4z',
 remove:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'}
function icon(parent,k,title){
 const b=el('button',parent);b.title=title;b.ariaLabel=title
 b.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
 return b
}
function render(){
 const c=state(db,type)
 $('count').textContent=c.houses.length+' designs  ·  '+c.houses.filter(h=>h.bookmarked).length+' saved'
 $('grid').replaceChildren()
 $('status').textContent=c.houses.length?'':'Generate a batch to start your catalogue.'
 for(const h of c.houses){
   const card=el('article',$('grid')),open=el('button',card),image=el('img',open)
   if(!cache.has(h))cache.set(h,preview(h))
   image.src=cache.get(h);image.alt=h.plan.title
   el('b',open,type.name+' '+h.label);el('small',open,h.plan.title);el('small',open,dimensionsText(h.plan))
   open.onclick=()=>view(h)
   const actions=el('div',card),mark=icon(actions,'mark',h.bookmarked?'Unbookmark':'Bookmark')
   mark.ariaPressed=h.bookmarked;mark.onclick=()=>{h.bookmarked=!h.bookmarked;save();render()}
   icon(actions,'remove','Remove').onclick=()=>{
     if(confirm('Remove '+h.id+' from your catalogue?')){
       c.houses=c.houses.filter(v=>v!==h);cache.delete(h);save();render()
     }
   }
 }
}
function dimensionsText(p){
 return (p.site?'':dimensions([p.w,p.d])+' m building / ')+dimensions(p.plot)+' m plot'
}
function generate(initial){
 const n=initial===true?starterSeed:$('seed').value===''?crypto.getRandomValues(new Uint32Array(1))[0]:Number($('seed').value)
 if(!Number.isInteger(n)||n<0||n>4294967295)return alert('Choose a whole seed from 0 to 4294967295.')
 const c=state(db,type)
 for(const h of c.houses)if(!h.bookmarked)cache.delete(h)
 batch(db,type,n);save();render()
 $('status').textContent='Batch seed '+n+'   ·   Bookmark any designs you want to keep before generating again.'
}
function view(h){
 const p=h.plan
 $('title').textContent=type.name+' '+h.label+'  /  '+p.title
 const levels=p.floorPlans||[],level=$('level')
 $('viewer').classList.toggle('apartments',!!p.apartments||!!p.station?.flow||levels.length>0)
 $('viewer').showModal()
 let map=false,layout=false,basement=false,night=false,data,pic,drawing
 let traffic=!!p.station?.flow
 level.replaceChildren(...levels.map((floor,i)=>new Option(floor.name,i)))
 level.onchange=()=>{drawing=null;mode()}
 const lanes=p.station?.flow?.lanes,route=$('route'),distance=$('distance')
 route.replaceChildren(new Option('All lanes',''))
 for(const lane of lanes||[])route.add(new Option('Test pump '+lane.pumpId,lane.route))
 route.onchange=()=>{drawing=null;distance.value=0;mode()}
 distance.oninput=()=>{$('hint').textContent='Green car · '+drawing.seek(distance.value/1000)}
 function mode(){
   $('routeTest').hidden=!layout||!lanes
   $('cargo').hidden=!p.site||layout||map
   $('basement').hidden=p.parking!=='basement'||layout||map
   $('basement').textContent=basement?'Building':'Basement'
   $('traffic').hidden=!p.station?.flow||map||layout
   $('traffic').textContent=traffic?'Hide traffic':'Show traffic'
   level.hidden=!layout||!!p.station||levels.length<2
   $('layout').hidden=!p.apartments&&!p.station?.flow&&!levels.length
   $('layout').textContent=layout?'3D view':p.station?'Traffic plan':'Floor plan'
   $('mode').textContent=map?'3D view':'Silhouette'
   for(const k of ['scene','time','reset','rear','colors'])$(k).hidden=map||layout
   $('rear').hidden=$('colors').hidden=map||layout||basement
   $('map').hidden=!map&&!layout
   $('downloads').hidden=!map
   $('stats').hidden=layout
   if(layout){
     if(p.station){
       $('hint').textContent=(lanes?'Q = queue · P = pump · Pick a pump to trace its route':'Blue route · Amber queue · White fuel bays')+' · '+p.plot.map(v=>metres(v).toFixed(1)).join(' × ')+' m'
       data??=silhouette(h,session.obj)
       const active=lanes?.[route.value]
       drawing??=trafficPlan(p,data,active)
       distance.hidden=!active
       if(active)distance.oninput()
     }else{
       $('hint').textContent=p.shop?'Ground floor. The staff room has a separate rear exit.':'Suggested room layout. Blue windows are frosted. Dimensions and areas are approximate.'
       drawing??=floorPlan(p,Number(level.value))
     }
     $('map').replaceChildren(drawing)
     return
   }
   $('hint').textContent=map?'Front down (+Z)  ·  Gold entrances  ·  Blue street connections':'Drag to orbit  ·  Right-drag to pan  ·  Scroll to zoom  ·  Click doors and gates'
   if(basement&&!map)$('hint').textContent='Underground parking and stair access. Drag to orbit or scroll to zoom.'
   if(traffic&&!map)$('hint').textContent='Scale preview · 5.3 m cars · Amber waiting spaces · White fuel bays'
   if(map){
     data??=silhouette(h,session.obj)
     pic??=drawMap(data)
     $('map').replaceChildren(pic)
   }
 }
 mode();session=show(h,$('scene'))
 $('title').title=h.id+' · seed '+h.seed
 $('stats').textContent=dimensionsText(p)+' / '+session.obj.triangles.toLocaleString()+' triangles · '+session.obj.draws+' batches'
 if(p.site){
   const cargo=session.obj.doors.filter(d=>d.userData.cargo)
   const update=()=>$('moveCargo').textContent=cargo.every(d=>d.userData.open)?'Close cargo doors':'Open cargo doors'
   $('inspectCargo').onclick=session.inspectCargo
   $('moveCargo').onclick=()=>{
     const open=!cargo.every(d=>d.userData.open)
     for(const d of cargo)d.userData.open=open
     update()
   }
   $('scene').onclick=update
   update()
 }else $('scene').onclick=null
 $('mode').onclick=()=>{layout=false;map=!map;mode()}
 $('traffic').onclick=()=>{traffic=!traffic;session.traffic(traffic);mode()}
 $('layout').onclick=()=>{map=false;layout=!layout;mode()}
 let rear=false
 const rearLabel=p.station||p.site||p.shop?'Rear':'Backyard'
 function orient(back){
   rear=back;session.reset(back);$('rear').textContent=back?'Front':rearLabel
 }
 $('rear').textContent=rearLabel
 $('rear').onclick=()=>orient(!rear)
 $('basement').onclick=()=>{
   basement=!basement;rear=false;$('rear').textContent='Backyard'
   session.cutaway(basement);mode()
 }
 $('reset').onclick=()=>orient(false)
 $('time').textContent='Night';$('stage').classList.remove('night')
 $('time').onclick=()=>{
   night=!night;lighting(night);$('time').textContent=night?'Day':'Night'
   $('stage').classList.toggle('night',night)
 }
 $('vector').onclick=()=>json(h.id,data)
 $('png').onclick=()=>download(h.id+'.png',pic.toDataURL())
 $('colors').replaceChildren()
 for(const k of ['accent','trim','roof','shutter']){
   if(k==='shutter'&&!p.shutters&&!p.holes.some(o=>o.shutters))continue
   const names=p.shop?{accent:'Frames',trim:'Trim',roof:'Coping'}:p.site?{accent:'Container',trim:'Timber',roof:'Steel',shutter:'Other containers'}:
     {accent:p.station?'Brand':'Door',trim:'Trim',roof:'Roof',shutter:'Shutters'}
   if(p.site&&k==='roof'&&!p.site.frame)continue
   const label=el('label',$('colors'),names[k])
   const input=el('input',label);input.type='color';input.value=p.palette[k]
   input.oninput=()=>{p.palette[k]=input.value;recolor(k,input.value);cache.delete(h);save()}
 }
 $('viewer').onclose=()=>{session.close();if(!cache.has(h))render()}
}
$('close').onclick=()=>$('viewer').close()
$('settings').onclick=()=>{$('options').hidden=!$('options').hidden;$('settings').ariaExpanded=!$('options').hidden}
 $('save').onclick=()=>json('gable-catalogue',{...db,metadata:unitMetadata})
$('read').onclick=()=>$('file').click()
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 e.target.value=''
 try{
   const input=JSON.parse(await file.text())
   if(project){
     const ids=Object.values(db.types).flatMap(c=>c.houses.map(h=>h.id))
     const duplicates=Object.values(input.types).flatMap(c=>c.houses.map(h=>h.id)).filter(id=>ids.includes(id))
     if(!confirm('Replace the project catalogue? Duplicate IDs: '+(duplicates.join(', ')||'none')))return
   }else if(!confirm('Replace your catalogue with this file? Export first to keep a backup.'))return
   const next=restore(project?empty():structuredClone(db),input)
   const old=db
   try{db=next;cache.clear();settings();render();save()}
   catch(error){db=old;settings();render();throw error}
 }catch(error){alert('Import failed. '+error.message)}
}
for(const t of types)$('types').add(new Option(t.name,t.slug))
$('types').onchange=()=>{type=houseTypes.get($('types').value);settings()
 if(type.starter&&!db.types[type.slug].high)generate(true)
 else render()}
$('generate').onclick=generate
if(window.parent!==window&&location.hash==='#map-catalogue'){
 publishCatalogue(key,types)
}else if(sourceMode){
 let copy
 sourceCopy('house',asset=>{
   copy=asset
   type=houseTypes.get(asset.record.type)||types[0]
   $('types').value=type.slug
   view(asset.record)
 },()=>({...copy,silhouette:silhouette(copy.record,session.obj)}))
}else{
 // A newly installed type may change the registry while Map Maker is open.
 const registry=JSON.stringify(types.map(t=>[t.slug,t.number,t.name]))
 if(!project&&localStorage.getItem('gable.registry.1')!==registry)localStorage.setItem('gable.registry.1',registry)
 window.addEventListener('storage',e=>{if(e.key===key)location.reload()})
 $('types').value=type.slug
 settings()
 if(!stored&&type!==types[0])batch(db,types[0],starterSeed)
 if(!stored||(type.starter&&!state(db,type).high))generate(true)
 else render()
}
