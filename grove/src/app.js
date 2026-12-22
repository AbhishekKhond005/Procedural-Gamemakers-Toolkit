import {metres,squareMetres,sceneUnits,dimensions,unitMetadata,unitsPerMetre} from '../../shared/units.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import '../../gable/src/registry.js'
import '../../gable/types/suburban.js'
import {draft} from '../../gable/src/core.js'
import {build} from '../../gable/src/model.js'
import {generate,families} from './tree.js'
import {familyHabit} from './families.js'
import {assetOf,key,valid} from './asset.js'
const $=id=>document.getElementById(id)
function library(){
 try{return JSON.parse(localStorage.getItem(key)||'[]').filter(i=>valid(i.asset))}
 catch{return []}
}
if(location.hash==='#map-catalogue'){
 document.body.hidden=true
 const send=()=>parent.postMessage({channel:'grove/1',items:library()},'*')
 send()
 addEventListener('storage',send)
 addEventListener('message',e=>{if(e.source===parent&&e.data==='refresh')send()})
}else start()

function start(){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 $('view').append(renderer.domElement)
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,400)
 const controls=new OrbitControls(camera,renderer.domElement)
 controls.maxPolarAngle=Math.PI*.5
 const sun=new T.DirectionalLight(0xfff1cd,2.45)
 sun.position.set(-30,48,25)
 sun.castShadow=true
 sun.shadow.mapSize.set(2048,2048)
 sun.shadow.normalBias=.013
 sun.shadow.bias=-.00025
 scene.add(sun,new T.HemisphereLight(0xf3fcff,0xe3d5bf,1.65))
 const floor=new T.Mesh(new T.PlaneGeometry(300,300),new T.ShadowMaterial({opacity:.19}))
 floor.rotation.x=-Math.PI/2
 floor.receiveShadow=true
 const grid=new T.GridHelper(70*unitsPerMetre,70,0x789584,0x789584)
 grid.material.transparent=true
 grid.material.opacity=.13
 scene.add(floor,grid)
 let family='Oak',tree,asset,house,top=false,box,frame,outline
 const icons=['M17 31V18M7 24C-2 22 1 12 6 12C4 4 12 3 15 5C20 -1 30 5 28 11C37 15 32 25 26 24Z','M17 2L26 9L25 12L32 18L27 25L17 27L6 24L2 17L10 11L9 8Z','M13 25Q4 22 10 14Q6 10 13 7Q16 -3 22 6Q29 10 25 15Q32 22 21 24Z','M17 2Q22 1 23 19Q23 27 17 28Q9 27 11 18Q12 3 17 2','M2 28Q0 3 17 4Q33 3 32 28L26 22L25 26L20 17L12 20L9 27L7 21Z','M17 1L25 13H22L29 21H25L32 28H2L9 21H5L12 13H9Z']
 Object.keys(families).forEach(name=>{
  const i=['Oak','Maple','Birch','Poplar','Willow','Pine'].indexOf(familyHabit(name))
  const btn=document.createElement('button')
  btn.innerHTML='<svg viewBox="0 0 34 35"><path d="'+icons[i]+'"/><path d="M16 34L17 14L19 34" fill="#574936"/></svg>'+name
  btn.onclick=()=>{family=name;defaults()}
  $('families').append(btn)
 })
 const ranges=[['height','Height',2,24,.1],['spread','Crown width',.6,1.5,.05],['density','Foliage density',0,1.5,.05],['size','Leaf size',.6,1.6,.05]]
 for(const [id,label,min,max,step] of ranges){
  $('sliders').insertAdjacentHTML('beforeend','<label for="'+id+'">'+label+'<output id="'+id+'Value"></output></label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'">')
  $(id).oninput=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(refresh)}
 }
 function defaults(){
  for(const [id] of ranges)$(id).value=id==='height'?families[family][0]:1
  $('season').value='Summer'
  refresh()
 }
 let pending=0,baseHeight
 function render(){
  if(pending)return
  pending=requestAnimationFrame(()=>{pending=0;renderer.render(scene,camera)})
 }
 controls.addEventListener('change',render)
 function fit(){
  const bounds=box.clone()
  if(house?.visible)bounds.expandByObject(house)
  const center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3())
  const w=$('view').clientWidth,h=$('view').clientHeight
  const half=Math.max((top?size.z:size.y+size.z*.16)*.69,(size.x+(top?0:size.z*.3))*.61*h/w)
  Object.assign(camera,{left:-half*w/h,right:half*w/h,top:half,bottom:-half,zoom:1})
  camera.updateProjectionMatrix()
  controls.target.copy(center)
  camera.position.copy(center).add(top?new T.Vector3(0,90,.001):new T.Vector3(15,14,85))
  controls.enableRotate=!top
  if(top&&!outline){
   const ring=plan().silhouette.layers.plot[0][0]
   const points=ring.map(([x,z])=>new T.Vector3(x,tree.userData.height+.01,z))
   outline=new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:0x24654f}))
   scene.add(outline)
  }
  if(outline)outline.visible=top
  controls.update()
  render()
 }
 function plan(){return asset??=assetOf(tree)}
 function refresh(){
  $('status').textContent=''
  const seed=Math.min(4294967295,Math.max(0,Math.floor(+$('seed').value)))
  $('seed').value=seed
  const s={family,seed,season:$('season').value}
  for(const [id] of ranges){
   s[id]=+$(id).value
   $(id+'Value').value=id==='height'?metres(s[id]).toFixed(1)+' m':Math.round(s[id]*100)+'%'
  }
  for(const b of $('families').children)b.classList.toggle('on',b.textContent===family)
  const rebuild=!tree||Object.keys(s).some(k=>k!=='height'&&tree.userData[k]!==s[k])
  if(rebuild){
   if(tree){
    scene.remove(tree)
    for(const m of tree.children){m.geometry.dispose();m.material.dispose()}
   }
   tree=generate(s)
   baseHeight=s.height
   scene.add(tree)
  }else{
   tree.scale.setScalar(s.height/baseHeight)
   tree.userData=s
  }
  asset=null
  if(outline){
   scene.remove(outline)
   outline.geometry.dispose()
   outline.material.dispose()
   outline=null
  }
  box=new T.Box3().setFromObject(tree)
  const width=box.max.x-box.min.x
  $('title').textContent=family+' · '+seed
  $('stats').textContent=metres(s.height).toFixed(1)+' m tall　×　'+metres(width).toFixed(1)+' m wide　·　'+tree.children.reduce((n,m)=>n+m.geometry.index.count/3,0).toLocaleString()+' triangles'
  if(house)house.position.x=box.max.x+house.userData.offset
  const d=house?.visible?Math.max(36,box.max.x+28):Math.max(s.height,width)*1.15
  Object.assign(sun.shadow.camera,{left:-d,right:d,top:d,bottom:-d})
  sun.shadow.camera.updateProjectionMatrix()
  renderer.shadowMap.needsUpdate=true
  fit()
 }
 $('reset').onclick=defaults
 $('random').onclick=()=>{
  $('seed').value=crypto.getRandomValues(new Uint32Array(1))[0]
  refresh()
 }
 $('season').onchange=$('seed').onchange=refresh
 for(const id of ['top','orbit'])$(id).onclick=()=>{
  top=id==='top'
  $('top').classList.toggle('on',top)
  $('orbit').classList.toggle('on',!top)
  fit()
 }
 $('fit').onclick=fit
 $('house').onclick=()=>{
  if(!house){
   house=build(draft(houseTypes.get('suburban'),21,0),21).root
   house.userData.offset=1-new T.Box3().setFromObject(house).min.x
   house.visible=false
   scene.add(house)
  }
  house.visible=!house.visible
  $('house').classList.toggle('on',house.visible)
  refresh()
 }
 function download(blob,ext){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob)
  a.download=tree.userData.family+'-'+tree.userData.seed+'.'+ext
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 function exportTree(){const out=tree.clone();out.scale.multiplyScalar(1/unitsPerMetre);return out}
 $('glb').onclick=async()=>{
  try{download(new Blob([await new GLTFExporter().parseAsync(exportTree(),{binary:true})]),'glb')}
  catch(e){$('status').textContent=e.message}
 }
 $('json').onclick=()=>download(new Blob([JSON.stringify(plan())],{type:'application/json'}),'json')
 function list(){
  $('saved').replaceChildren(new Option('Choose tree…',''),...library().map(({asset:a},i)=>new Option(a.assetId+' · '+metres(a.record.height).toFixed(1)+' m',i)))
 }
 $('saved').onchange=()=>{
  if($('saved').value==='')return
  const s=library()[+$('saved').value]?.asset.record
  if(!s)return
  family=s.family
  for(const id of Object.keys(s))if($(id))$(id).value=s[id]
  refresh()
 }
 $('save').onclick=()=>{
  try{
   const asset=plan()
   const items=library().filter(i=>i.asset.assetId!==asset.assetId)
   items.unshift({asset})
   localStorage.setItem(key,JSON.stringify(items))
   list()
   $('status').textContent='Saved. In Map Maker, open Assets → Trees.'
  }catch{$('status').textContent='Storage unavailable. Import Tree JSON in Map Maker.'}
 }
 list()
 defaults()
 new ResizeObserver(()=>{
  renderer.setSize($('view').clientWidth,$('view').clientHeight,false)
  fit()
 }).observe($('view'))
}
