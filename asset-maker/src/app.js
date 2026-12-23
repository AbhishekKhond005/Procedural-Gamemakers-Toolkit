import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {types,assetName,randomHydrant,randomProp,patterns,assetOf,buildAsset,storageKey,starter,restore,catalogueGroups} from './assets.js'
import {attachLights} from './lighting.js'
import {metres} from '../../shared/units.js'
import {pickDoor,toggleDoor} from '../../shared/door-controls.js'
import {moveLeaf} from '../../gable/src/fence.js'
import {sourceCopy,sourceMode} from '../../shared/source-copy.js'
const $=id=>document.getElementById(id),feed=location.hash==='#map-catalogue'
const project=globalThis.cityProject
const stored=()=>project?JSON.stringify(project.get('props')??null):localStorage.getItem(storageKey)
let db=starter()
read()
function read(){try{
 db=restore(JSON.parse(stored()))
 // Add examples once to older catalogues, preserving user removals and edits.
 const oldHydrants=!db.hydrants&&!db.items.some(i=>types.get(i.asset.record.type).patterns)
 const seen=new Set(db.extensionTypes??[])
 const installed=[...types.values()].filter(t=>t.extension).map(t=>t.id)
 const newTypes=new Set(installed.filter(id=>!seen.has(id)))
 if(oldHydrants||!db.props||!db.metro||!db.metroBridge||!db.metroCurve||newTypes.size){
  const used=new Set(db.items.map(i=>i.asset.assetId))
  for(const i of starter().items){
   const t=types.get(i.asset.record.type)
   if(db.items.length>=500)break
   const bridgePiece=['metro-supported','metro-bridge','metro-supported-bend'].includes(t.id)
   const add=t.extension?newTypes.has(t.id):i.asset.silhouette.rail?(!db.metro||(!db.metroBridge&&bridgePiece)||(!db.metroCurve&&t.id==='metro-supported-bend')):(t.patterns&&oldHydrants)||(t.fields&&!db.props)
   if(add&&!used.has(i.asset.assetId))db.items.push(i)
  }
 }
 db.metroCurve=db.metroBridge=db.metro=db.hydrants=db.props=true
}catch{}}
function publish(){parent.postMessage({channel:'asset-maker.catalogue/1',groups:catalogueGroups(db)},location.protocol==='file:'?'*':location.origin)}
if(feed){
 document.body.hidden=true
 let last
 const refresh=()=>{const raw=stored();if(raw===last)return;last=raw;read();publish()}
 addEventListener('storage',e=>{if(e.key===storageKey||!e.key)refresh()})
 setInterval(refresh,1500);refresh()
}else start()
function start(){
 const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(360,300)
 renderer.toneMapping=T.ACESFilmicToneMapping
 const scene=new T.Scene();scene.background=new T.Color('#e6ebe6')
 const room=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer)
 scene.environment=pmrem.fromScene(room,.04).texture
 room.dispose();pmrem.dispose()
 const camera=new T.PerspectiveCamera(36,1.2,.05,150),controls=new OrbitControls(camera,renderer.domElement)
 const sun=new T.DirectionalLight('#fff5df',3),sky=new T.HemisphereLight('#f6fbff','#827867',2)
 sun.position.set(4,12,7);scene.add(sun,sky)
 const ground=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshStandardMaterial({color:'#9aaba2',roughness:.85}))
 ground.rotation.x=-Math.PI/2;ground.position.y=-.012;scene.add(ground)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 ground.receiveShadow=true
 sun.castShadow=true
 sun.shadow.mapSize.set(2048,2048)
 sun.shadow.normalBias=.005
 Object.assign(sun.shadow.camera,{left:-6,right:6,top:8,bottom:-7,near:.1,far:30})
 sun.shadow.camera.updateProjectionMatrix()
 let model,item,on=false,tab='Lighting'
 let moving,doorFrame,press
 const animated=new Set()
 function doorPreview(){
  $('doors').hidden=!moving?.size
  $('doors').textContent=moving&&[...moving].some(p=>p.userData.open)?'Close doors':'Open doors'
  if(!animated.size||doorFrame)return
  let last=performance.now()
  function step(now){
   const dt=Math.min(.1,(now-last)/1000)
   last=now
   for(const pivot of animated)if(!moveLeaf(pivot,dt))animated.delete(pivot)
   render()
   doorFrame=animated.size?requestAnimationFrame(step):null
  }
  doorFrame=requestAnimationFrame(step)
 }
 $('doors').onclick=()=>{
  const open=![...moving].some(p=>p.userData.open)
  for(const pivot of moving){
   pivot.userData.open=open
   animated.add(pivot)
  }
  doorPreview()
 }
 const canvas=renderer.domElement
 canvas.addEventListener('pointerdown',e=>{press=[e.clientX,e.clientY]})
 canvas.addEventListener('click',e=>{
  if(!moving?.size||!press||Math.hypot(e.clientX-press[0],e.clientY-press[1])>5)return
  const rect=canvas.getBoundingClientRect(),ray=new T.Raycaster()
  ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},camera)
  const pivot=pickDoor(ray,model.root,moving)
  if(!pivot)return
  toggleDoor(pivot,moving,animated)
  doorPreview()
 })
 function dispose(){
  if(!model)return
  cancelAnimationFrame(doorFrame)
  doorFrame=null
  moving=null
  animated.clear()
  scene.remove(model.root)
  const geometry=new Set(),materials=new Set(),textures=new Set()
  model.root.traverse(o=>{
   if(o.geometry)geometry.add(o.geometry)
   if(o.material){
    materials.add(o.material)
    if(!o.material.userData.sharedFinish)
     for(const value of Object.values(o.material))if(value?.isTexture)textures.add(value)
   }
  })
  for(const resource of [...geometry,...materials,...textures])resource.dispose()
 }
 function lighting(){
  const rail=tab.startsWith('Metro ')
  scene.environmentIntensity=on?.09:rail?.29:.67
  ground.material.envMapIntensity=.28
  sun.color.set(rail?'#ffffff':'#fff5df')
  sky.color.set(rail?'#ffffff':'#f6fbff')
  sky.groundColor.set(rail?'#dadada':'#827867')
  sun.intensity=rail?(on?.55:2.73):(on?.18:3)
  sky.intensity=rail?(on?.45:1.63):(on?.18:2)
  renderer.toneMapping=rail?T.NoToneMapping:T.ACESFilmicToneMapping
  scene.background.set(on?'#152332':'#e6ebe6')
  model?.setLighting(on)
 }
 function load(asset){
  dispose()
  model=buildAsset(asset)
  attachLights(model)
  scene.add(model.root)
  moving=model.bindDoors?.(model.root)
  doorPreview()
  lighting()
 }
 function frame(asset){
  const {height:h,width,rail}=asset.silhouette
  const size=rail?Math.max(width*.64,7):6
  ground.scale.setScalar(rail?Math.max(3,width/5):1)
  sun.position.set(...(rail?[-7,9.67,5.67]:[4,12,7])).multiplyScalar(Math.max(1,size/6))
  sun.shadow.normalBias=rail?.00096*size:.005
  sun.shadow.bias=rail?-.000007*size:0
  Object.assign(sun.shadow.camera,{left:-size,right:size,top:size+2,bottom:-size-1,far:5*size})
  sun.shadow.camera.updateProjectionMatrix()
  camera.fov=rail?29:36
  camera.far=Math.max(150,width*6)
  camera.updateProjectionMatrix()
  controls.target.set(0,h*.48,0)
  if(!types.get(asset.record.type).fields&&!rail){
   camera.position.set(h*(asset.assetId==='lantern-heritage'?.32:.81),h*.67,h*1.88)
  }else{
   // Fit the actual shape, including wide flaps, to both viewport axes.
   const dir=new T.Vector3(...(rail?.train?[.94,.32,1]:rail?[.58,.48,1]:[.52,.5,1])).normalize()
   const right=new T.Vector3().crossVectors(camera.up,dir).normalize()
   const up=new T.Vector3().crossVectors(dir,right),p=new T.Vector3()
   const slope=Math.tan(T.MathUtils.degToRad(camera.fov/2))*(rail?.9:.84)
   let distance=0,left=-Infinity,rightmost=-Infinity,top=-Infinity,bottom=-Infinity
   model.root.updateMatrixWorld(true)
   model.root.traverse(o=>{
    if(!o.isMesh)return
    const points=o.geometry.attributes.position
    for(let i=0;i<points.count;i++){
     p.fromBufferAttribute(points,i).applyMatrix4(o.matrixWorld).sub(controls.target)
     const x=p.dot(right),y=p.dot(up),z=p.dot(dir)
     if(rail){
      left=Math.max(left,-x+z*slope*camera.aspect)
      rightmost=Math.max(rightmost,x+z*slope*camera.aspect)
      bottom=Math.max(bottom,-y+z*slope)
      top=Math.max(top,y+z*slope)
     }else distance=Math.max(distance,z+Math.max(Math.abs(x)/camera.aspect,Math.abs(y))/slope)
    }
   })
   if(rail){
    // Long diagonal objects rarely have a centred projected bounding box.
    // Fit both opposing planes at once, including their perspective offsets.
    distance=Math.max((left+rightmost)/camera.aspect,top+bottom)/(2*slope)
    controls.target.addScaledVector(right,(rightmost-left)/2).addScaledVector(up,(top-bottom)/2)
   }
   camera.position.copy(controls.target).addScaledVector(dir,distance)
  }
  controls.update()
 }
 function render(){renderer.render(scene,camera)}
 function download(value,name,type='application/json'){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([value],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 function save(){
  if(sourceMode)return
  db.extensionTypes=[...new Set([...(db.extensionTypes??[]),...db.items
   .map(i=>types.get(i.asset.record.type)).filter(t=>t.extension).map(t=>t.id)])]
  db.metroCurve=db.metroBridge=db.metro=db.hydrants=db.props=true
  if(project)return project.save('props',db)
  localStorage.setItem(storageKey,JSON.stringify(db));$('status').textContent='Catalogue saved. Available in Map Maker.'}
 const thumbnails=new WeakMap()
 let page=0
 const size=12
 $('prev').onclick=()=>{page--;cards()}
 $('next').onclick=()=>{page++;cards()}
 function cards(){
  $('grid').replaceChildren()
  const entries=db.items.filter(i=>types.get(i.asset.record.type).tab===tab).sort((a,b)=>Number(b.bookmarked)-Number(a.bookmarked))
  const pages=Math.ceil(entries.length/size)
  page=Math.max(0,Math.min(page,pages-1))
  $('prev').hidden=$('next').hidden=pages<=1
  $('prev').disabled=page===0
  $('next').disabled=page>=pages-1
  $('page').textContent=pages>1?(page+1)+' / '+pages:''
  for(const i of entries.slice(page*size,(page+1)*size)){
   const t=types.get(i.asset.record.type),article=document.createElement('article')
   if(!thumbnails.has(i.asset)){
    on=false;load(i.asset);renderer.setSize(660,550);camera.aspect=1.2;camera.updateProjectionMatrix();frame(i.asset);render()
    thumbnails.set(i.asset,renderer.domElement.toDataURL('image/webp'))
   }
   const img=document.createElement('img');img.src=thumbnails.get(i.asset);img.alt=assetName(i.asset);img.onclick=()=>open(i);article.append(img)
   const div=document.createElement('div'),name=document.createElement('h2'),small=document.createElement('small')
   name.textContent=assetName(i.asset)
   const details=t.fields?Math.round(100*i.asset.record.wear)+'% weathering':t.patterns?Math.round(t.base*100)+' cm base':'Fixed design'
   small.textContent=t.length?t.length+' m · '+(t.fixed?'Standard track':'Includes track'):metres(i.asset.silhouette.height).toFixed(2)+' m tall · '+details
   div.append(name,small)
   for(const [label,action] of [['Inspect',()=>open(i)],[i.bookmarked?'★ Saved':'☆ Bookmark',()=>{i.bookmarked=!i.bookmarked;save();cards()}],['Remove',()=>{db.items=db.items.filter(x=>x!==i);save();cards()}]]){
    const b=document.createElement('button');b.textContent=label;b.onclick=action;div.append(b)
   }
   article.append(div);$('grid').append(article)
  }
  dispose();model=null
 }
 function fields(container,t,record){
  const target=$(container)
  target.replaceChildren()
  if(!t?.fields)return
  const options={...t.fields}
  if(!record)options.wear={label:'Wear',choices:['Clean','Used','Weathered']}
  for(const [key,{label,choices}] of Object.entries(options)){
   const row=document.createElement('label'),select=document.createElement('select')
   row.append(label,select);target.append(row)
   select.name=key
   if(!record)select.add(new Option('Random',''))
   for(const value of choices)select.add(new Option(value,value))
   if(!record)continue
   select.value=record[key]
   select.onchange=()=>{
    item.asset=assetOf(item.asset.record.type,{...item.asset.record,[key]:select.value})
    load(item.asset);describe();frame(item.asset);render();save()
   }
  }
 }
 function describe(){
  const r=item.asset.record
  const fixed=!!types.get(r.type).fixed
  $('primary').parentElement.hidden=fixed
  $('accent').parentElement.hidden=fixed||r.lid==='Open'||r.bands==='Plain'
  $('title').textContent=assetName(item.asset)
  const {rail,width,height}=item.asset.silhouette
  const length=types.get(r.type).length??metres(width)
  $('dimensions').textContent=(rail?length+' m long · ':'')+metres(height).toFixed(2)+' m tall'
 }
 function open(i){
  item=i;on=false;load(i.asset);describe()
  const t=types.get(i.asset.record.type),variable=t.seed!==undefined
  fields('edit',t,i.asset.record)
  $('primary').textContent=t.colors?.[0]??'Metal finish'
  $('accent').textContent=t.colors?.[1]??(variable?'Cap paint':'Light colour')
  $('brightness').style.display=variable||t.fixed?'none':''
  $('vary').disabled=db.items.length>=500
  for(const k of ['age','vary'])$(k).style.display=variable?'':'none'
  if(!t.fixed)for(const k of ['finish','color',variable?'wear':'power'])$(k).value=i.asset.record[k]
  $('night').textContent='Night preview'
  $('stage').append(renderer.domElement);$('viewer').showModal();resize();frame(i.asset);render()
 }
 function resize(){if(!$('viewer').open)return;const stage=$('stage');renderer.setSize(stage.clientWidth,stage.clientHeight);camera.aspect=stage.clientWidth/stage.clientHeight;camera.updateProjectionMatrix();render()}
 new ResizeObserver(resize).observe($('stage'));controls.addEventListener('change',render)
 $('night').onclick=()=>{on=!on;lighting();$('night').textContent=on?'Day preview':'Night preview';render()}
 $('reset').onclick=()=>{frame(item.asset);render()}
 $('close').onclick=()=>$('viewer').close()
 $('viewer').addEventListener('close',()=>{save();cards()})
 $('vary').onclick=()=>{
  const r=item.asset.record
  const copy=generateBatch(1,r.type,'',types.get(r.type).fields?r:{})
  if(copy)open(copy)
 }
 for(const k of ['finish','color','power','wear'])$(k).oninput=()=>{
  item.asset=assetOf(item.asset.record.type,{...item.asset.record,wear:Number($('wear').value),finish:$('finish').value,color:$('color').value,power:Number($('power').value)})
  load(item.asset);render();save()
 }
 $('json').onclick=()=>download(JSON.stringify(item.asset,null,2),item.asset.assetId+'.json')
 $('glb').onclick=async()=>{
  const asset=item.asset
  let exportModel
  try{
   exportModel=buildAsset(asset);exportModel.setLighting(true)
   // GLB consumers use physical metres.
   exportModel.root.scale.setScalar(1)
   const animations=exportModel.animations?.(exportModel.root)??[]
   const data=await new GLTFExporter().parseAsync(exportModel.root,{binary:true,animations})
   download(data,asset.assetId+'.glb','model/gltf-binary')
  }catch(e){$('dimensions').textContent='GLB export failed. '+e.message}
  finally{exportModel?.root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}
 }
 for(const name of new Set([...types.values()].map(t=>t.tab))){
  const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',name===tab)
  b.onclick=()=>{tab=name;for(const x of $('tabs').children)x.setAttribute('aria-pressed',x===b);picker();cards()};$('tabs').append(b)
 }
 $('pattern').replaceChildren(new Option('Random paint',''),...patterns.map(p=>new Option(p,p)))
 function picker(){
  page=0
  const definitions=[...types.values()].filter(t=>t.tab===tab)
  const [t]=definitions,variable=t.seed!==undefined
  $('pattern').hidden=!t.patterns
  $('batch').hidden=!variable
  const noun=t.patterns?'hydrant':'asset'
  $('batch').replaceChildren(...[1,6,12,48].map(n=>new Option(n+' '+noun+(n===1?'':'s'),n)))
  $('hint').hidden=variable
  $('hint').textContent=t.fixed?'Standard gauge · 7.2 m rise · Rotate the ramp 180° to descend':'Choose a design · Customize a finish in the viewer'
  $('generate').textContent=variable?'Generate random':'Generate design'
  fields('options',t)
  const choices=definitions.map(t=>new Option(t.patterns?t.name.split(' ')[0]:t.name,t.id))
  if(t.patterns)choices.unshift(new Option('All hydrant shapes',''))
  $('type').hidden=choices.length===1
  $('type').replaceChildren(...choices)
 }
 function generateBatch(count,type,pattern,settings){
  const used=new Set(db.items.map(i=>i.asset.assetId))
  const batch=[],paints=[],shapes=[]
  function draw(bag,choices){
   if(!bag.length)bag.push(...choices)
   return bag.splice(Math.floor(Math.random()*bag.length),1)[0]
  }
  const models=[...types.values()].filter(t=>t.patterns).map(t=>t.id)
  const fields=types.get(type)?.fields,bags={}
  while(batch.length<count&&used.size<500){
   let asset
   if(fields){
    const options={...settings}
    for(const [k,f] of Object.entries(fields))options[k]??=draw(bags[k]??=[],f.choices)
    asset=randomProp(used,type,options)
   }else asset=randomHydrant(used,type||draw(shapes,models),pattern||draw(paints,patterns))
   used.add(asset.assetId)
   batch.push({asset,bookmarked:false})
  }
  db.items.unshift(...batch)
  page=Math.floor(db.items.filter(i=>i.bookmarked&&types.get(i.asset.record.type).tab===tab).length/size)
  save()
  $('status').textContent=batch.length+' generated. '+(500-used.size)+' catalogue spaces remaining.'
  return batch[0]
 }
 $('generate').onclick=()=>{
  const id=$('type').value,existing=db.items.find(i=>i.asset.assetId===id)
  if(!id||types.get(id).seed!==undefined){
   const options={}
   for(const s of $('options').querySelectorAll('select')){
    if(s.value)options[s.name]=s.name==='wear'?{Clean:.04,Used:.46,Weathered:.88}[s.value]:s.value
   }
   generateBatch(Number($('batch').value),id,$('pattern').value,options)
   cards()
   return
  }
  if(existing){$('status').textContent='This design is already in your catalogue.';open(existing);return}
  if(db.items.length>=500){$('status').textContent='Catalogue full. Remove a design first.';return}
  db.items.push({asset:assetOf(id),bookmarked:false});save();cards()
 }
 $('export').onclick=()=>download(JSON.stringify(db,null,2),'asset-maker-catalogue.json')
 $('import').onclick=()=>$('file').click()
 $('file').onchange=async e=>{
  try{
   const input=JSON.parse(await e.target.files[0].text())
   const next=restore(input.category==='prop'?{format:'asset-maker',version:1,items:[{asset:input,bookmarked:false}]}:input)
   if(project){
    const ids=new Set(db.items.map(i=>i.asset.assetId))
    const duplicates=next.items.map(i=>i.asset.assetId).filter(id=>ids.has(id))
    if(!confirm('Replace the project catalogue? Duplicate IDs: '+(duplicates.join(', ')||'none')))return
   }
   db=next;save();cards()
  }
  catch(err){$('status').textContent=err.message}e.target.value=''
 }
 addEventListener('storage',e=>{if(e.key===storageKey&&!$('viewer').open){read();cards()}})
 picker()
 if(sourceMode)sourceCopy('prop',asset=>open({asset,bookmarked:false}),()=>item.asset)
 else cards()
}
