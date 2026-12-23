import * as T from 'three'
import {metres,sceneUnits} from '../../shared/units.js'
import {selectionIds,members,canLift} from '../../map-maker/src/commands.js'
import {transformTool} from './transform.js'
import {openSource} from '../../shared/source-copy.js'

const $=id=>document.getElementById(id)
const controlsMarkup=`
 <div class="row"><strong id="count">Placements</strong><button id="back">Undo</button><button id="forward">Redo</button></div>
 <input type="search" id="filter" placeholder="Find by name, type or ID" aria-label="Search placements">
 <div id="hierarchy"></div>
 <div class="row"><button id="groupSelection">Group</button><button id="lock">Lock</button><button id="hide">Hide</button><button id="isolate">Isolate</button></div>
 <div class="row"><button id="move">Move</button><button id="turn">Yaw</button><button id="lift">Lift</button><button id="axes">World</button></div>
 <div class="row"><label><input id="grid" type="checkbox" checked>0.25 m</label><label><input id="steps" type="checkbox" checked>15°</label><label><input id="surface" type="checkbox" checked>8 cm snap</label></div>
 <form id="pose">
 <div class="row"><label>X (m)<input id="posX" type="number" step="any" required></label><label>Z (m)<input id="posZ" type="number" step="any" required></label>
 <label>Yaw (°)<input id="yaw" type="number" step="any" required></label><label>Y (m)<input id="height" type="number" step="any"></label></div>
 <div class="row"><button id="applyPose">Apply pose</button><button type="button" id="duplicate">Duplicate</button><button type="button" id="remove">Delete</button></div>
 </form>
 <div id="editNotice" role="status"></div>
 <details id="design"><summary>Replace or edit source</summary>
 <div class="row"><select id="replacement" aria-label="Replacement"></select><button id="source">Edit source</button></div>
 <div class="row"><button id="applyAsset">Apply to selection</button></div></details>
 <details id="views"><summary>Camera bookmarks</summary>
 <div class="row"><input id="markName" maxlength="60" placeholder="View name" aria-label="View name"><button id="storeView">Save view</button></div>
 <div class="row"><select id="marks" aria-label="Saved views"></select><button id="recall">Go to view</button></div></details>
 <small>Shift-click to add · Alt skips snaps · Esc cancels</small>`

export function sceneEditor({scene,camera,controls,canvas,render,send}){
 const panel=document.createElement('div')
 panel.id='inspector';panel.className='panel';panel.hidden=true
 panel.innerHTML=controlsMarkup
 document.body.append(panel)
 const toggle=$('editScene'),notice=$('editNotice')
 const help=$('help'),originalHelp=help.innerHTML
 let world,snapshot,state,ids=[],objects=[],press,copy
 const playing=()=>document.body.matches('.walking,.placing')
 const enabled=()=>world&&!panel.hidden&&!playing()&&(!$('walk').disabled||world.safe)
 const issue=(action,payload={},targets=ids)=>{
   if(!enabled())return
   notice.textContent=''
   send({action,ids:targets,payload,baseRevision:snapshot.revision})
 }
 const tool=transformTool({scene,camera,controls,canvas,render,issue,enabled})
 toggle.hidden=false
 toggle.onclick=()=>{
   panel.hidden=!panel.hidden
   toggle.setAttribute('aria-pressed',!panel.hidden)
   refresh()
 }
 function select(id,shift){
   const set=id?members(world.source,state.items,[id]):[]
   const next=shift&&id?(ids.includes(id)?ids.filter(v=>!set.includes(v)):[...ids,...set]):set
   issue('select',{},next)
 }
 function hierarchy(){
   const query=$('filter').value.toLowerCase(),rows=[]
   const groups=new Map()
   for(const o of world.source.objects){
     const id=o.instanceId,item=state.items[id]||{}
     const unit=o.category==='unit'?world.source.assets[o.assetKey].record:null
     const label=unit?.name||o.assetId
     const children=unit?.doc.objects||[]
     if(![label,o.assetId,id,o.category,item.group,...children.map(child=>child.assetId)].join(' ').toLowerCase().includes(query))continue
     let parent
     if(item.group){
       if(!groups.has(item.group)){
         const group=document.createElement('details'),heading=document.createElement('summary')
         heading.textContent='Group · '+item.group.slice(0,7)
         group.open=true;group.append(heading)
         groups.set(item.group,group);rows.push(group)
       }
       parent=groups.get(item.group)
     }
     const row=document.createElement('button')
     row.dataset.id=id;row.title=id
     row.setAttribute('aria-pressed',ids.includes(id))
     row.textContent=label+' · '+id.slice(0,7)+(item.locked?' · locked':'')+(item.hidden?' · hidden':'')
     row.onclick=e=>select(id,e.shiftKey)
     if(parent)parent.append(row)
     else rows.push(row)
     if(children.length){
       const parts=document.createElement('details'),heading=document.createElement('summary')
       heading.textContent=children.length+' parts · Edit source in Workbench'
       parts.append(heading)
       for(const child of children){
         const part=document.createElement('button')
         part.textContent=child.assetId
         part.onclick=row.onclick
         parts.append(part)
       }
       if(parent)parent.append(parts)
       else rows.push(parts)
     }
   }
   $('hierarchy').replaceChildren(...rows)
 }
 $('filter').oninput=hierarchy
 function refresh(){
   if(!world)return
   tool.cancel()
   if(!playing()){
     if(panel.hidden)help.innerHTML=originalHelp
     else help.textContent='Click to select · Shift-click to add · Drag handles to edit'
   }
   ids=selectionIds(state.selection)
   world.pinned=new Set(ids)
   objects=ids.map(id=>world.source.objects.find(o=>o.instanceId===id)).filter(Boolean)
   const isolated=state.view?.isolated
   for(const [id,roots] of world.models){
     const visible=playing()||!state.items[id]?.hidden&&(!isolated?.length||isolated.includes(id))
     for(const root of roots){
       if(root.visible!==visible)world.shadowsDirty=true
       root.visible=visible
     }
   }
   if(playing()||panel.hidden){tool.attach(world,[]);render();return}
   hierarchy()
   const first=objects[0],locked=ids.some(id=>state.items[id]?.locked)
   const eligible=!!first&&!locked
   const lift=eligible&&objects.every(o=>canLift(o,world.source.assets[o.assetKey]))
   $('count').textContent=ids.length+' selected'
   $('groupSelection').textContent=ids.length&&ids.every(id=>state.items[id]?.group===state.items[ids[0]]?.group)&&state.items[ids[0]]?.group?'Ungroup':'Group'
   $('lock').textContent=locked?'Unlock':'Lock'
   $('hide').textContent=ids.some(id=>state.items[id]?.hidden)?'Show':'Hide'
   $('isolate').textContent=isolated?.length?'Show all':'Isolate'
   for(const id of ['lock','hide'])$(id).disabled=!first
   $('isolate').disabled=!first&&!isolated?.length
   for(const id of ['groupSelection','duplicate','remove','move','turn','posX','posZ','yaw','applyPose'])$(id).disabled=!eligible
   $('lift').disabled=$('height').disabled=!lift
   const y=first&&(first.elevation??world.models.get(first.instanceId)?.[0]?.position.y??0)
   const values=first?[metres(first.position[0]),metres(first.position[1]),first.rotation,metres(y)]:[]
   for(const [i,id] of ['posX','posZ','yaw','height'].entries()){
     $(id).value=values[i]===undefined?'':+values[i].toFixed(6)
     $(id).defaultValue=$(id).value
   }
   const assets=Object.entries(world.source.assets).filter(([,a])=>first&&a.category===first.category)
   $('replacement').replaceChildren(...assets.map(([key,a])=>new Option(a.assetId,key)))
   if(copy&&first?.category===copy.category)$('replacement').add(new Option('Edited · '+copy.assetId,'copy'))
   if(first)$('replacement').value=first.assetKey
   $('applyAsset').disabled=$('source').disabled=!eligible||objects.some(o=>o.category!==first.category)
   $('marks').replaceChildren(...(state.view?.bookmarks||[]).map((b,i)=>new Option(b.name,i)))
   $('recall').disabled=!$('marks').options.length
   tool.attach(world,eligible?objects:[],lift)
   render()
 }
 const watch=new MutationObserver(refresh)
 watch.observe(document.body,{attributes:true,attributeFilter:['class']})
 function update(next,data){
   world=next;snapshot=data;state=data.editor||{items:{}}
   notice.textContent=''
   refresh()
 }
 function reject(error){
   refresh()
   notice.textContent=error
 }
 $('pose').onsubmit=e=>{
   e.preventDefault()
   const first=objects[0]
   if(!first)return
   const changed=id=>$(id).value!==$(id).defaultValue
   const offset=['posX','posZ'].map((id,i)=>changed(id)?sceneUnits($(id).valueAsNumber)-first.position[i]:0)
   const yaw=changed('yaw')?$('yaw').valueAsNumber-first.rotation:0
   const delta={offset,yaw}
   if(!$('height').disabled&&$('height').value!==''&&changed('height'))
     delta.elevation=sceneUnits($('height').valueAsNumber)
   issue('transform',delta)
 }
 for(const id of ['groupSelection','lock','hide'])$(id).onclick=()=>issue($(id).textContent.toLowerCase())
 $('isolate').onclick=()=>issue('isolate',{},state.view?.isolated?.length?[]:ids)
 $('back').onclick=()=>issue('undo')
 $('forward').onclick=()=>issue('redo')
 $('remove').onclick=()=>issue('delete')
 $('duplicate').onclick=()=>issue('duplicate')
 $('source').onclick=()=>{
   const asset=world.source.assets[objects[0].assetKey]
   if(!openSource(asset,result=>{
     copy=result
     if(!enabled())return
     refresh()
     $('replacement').value='copy'
     notice.textContent='Edited copy ready. Select matching placements and apply.'
   }))notice.textContent='Allow pop-ups to edit a copy.'
 }
 $('applyAsset').onclick=()=>{
   const key=$('replacement').value
   issue('replace',{asset:key==='copy'?copy:world.source.assets[key]})
 }
 $('storeView').onclick=()=>issue('bookmark',{name:$('markName').value.trim(),position:camera.position.toArray(),target:controls.target.toArray()})
 $('recall').onclick=()=>{
   const b=state.view.bookmarks[$('marks').value]
   camera.position.fromArray(b.position);controls.target.fromArray(b.target)
   controls.update();render()
 }
 const ray=new T.Raycaster()
 canvas.addEventListener('pointerdown',e=>{
   press=enabled()&&e.button===0&&!tool.dragging?[e.clientX,e.clientY]:null
 })
 canvas.addEventListener('click',e=>{
   if(!enabled())return
   e.stopImmediatePropagation()
   if(!press||Math.hypot(e.clientX-press[0],e.clientY-press[1])>4)return
   const rect=canvas.getBoundingClientRect()
   ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},camera)
   const roots=[...world.models.values()].flat().filter(o=>o.visible)
   const hits=ray.intersectObjects(roots,true).filter(hit=>!world.manager.reverse.has(hit.object))
   ray.editorBatches=true
   for(const {batch} of world.manager.batches)batch.raycast(ray,hits)
   ray.editorBatches=false
   let hit=hits.sort((a,b)=>a.distance-b.distance)[0]?.object
   while(hit&&!hit.userData.ownerId)hit=hit.parent
   select(hit?.userData.ownerId,e.shiftKey)
 },true)
 window.addEventListener('keydown',e=>{
   if(!enabled()||e.target.closest?.('input,textarea,select,[contenteditable]'))return
   if(e.key==='Escape'){tool.cancel();return}
   if(tool.dragging)return
   const key=e.key.toLowerCase(),id=e.ctrlKey||e.metaKey?{d:'duplicate',z:e.shiftKey?'forward':'back',y:'forward'}[key]:{delete:'remove',backspace:'remove',r:'turn',g:'move'}[key]
   if(id){e.preventDefault();if(!e.repeat)$(id).click()}
 })
 return {update,reject,cancel:tool.cancel}
}
