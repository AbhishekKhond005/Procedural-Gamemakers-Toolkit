import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {generate} from '../../grove/src/tree.js'
import {build} from '../../gable/src/model.js'
import {buildAsset} from '../../asset-maker/src/assets.js'
import {terrain} from '../../world-maker/src/terrain.js'
import {sceneUnits} from '../../shared/units.js'

const V=T.Vector3
function discard(group){
 group.removeFromParent()
 group.traverse(o=>{
  o.geometry?.dispose()
  if(Array.isArray(o.material))o.material.forEach(m=>m.dispose())
  else o.material?.dispose()
 })
}
function create(a){
 if(a.category==='tree')return generate(a.record)
 if(a.category==='house')return build(a.record.plan,a.record.seed).root
 return buildAsset(a).root
}
export function viewport(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,logarithmicDepthBuffer:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.025,3000)
 scene.background=new T.Color('#d9e3e2')
 const controls=new OrbitControls(camera,canvas)
 controls.mouseButtons={LEFT:null,MIDDLE:T.MOUSE.PAN,RIGHT:T.MOUSE.ROTATE}
 controls.maxPolarAngle=Math.PI*.497
 const sun=new T.DirectionalLight(0xfff3df,2.1)
 sun.position.set(14,26,10)
 const grid=new T.GridHelper(180,200,0x748c89,0xacbfbc)
 grid.position.y=-.08
 grid.material.transparent=true
 grid.material.opacity=.48
 const marker=new T.Box3Helper(new T.Box3(),0xff9e30)
 marker.visible=false
 scene.add(grid,sun,new T.HemisphereLight(0xfaffff,0xe5d7c4,1.8),marker)
 const models=new Map(),ray=new T.Raycaster()
 let ground=new T.Group(),line,frame
 function render(){
  if(!frame)frame=requestAnimationFrame(()=>{frame=null;renderer.render(scene,camera)})
 }
 controls.addEventListener('change',render)
 new ResizeObserver(()=>{
  camera.aspect=canvas.clientWidth/canvas.clientHeight
  camera.updateProjectionMatrix()
  renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
  render()
 }).observe(canvas)
 function pose(o){
  const root=models.get(o.instanceId).root
  root.position.set(o.position[0],o.elevation??0,o.position[1])
  root.rotation.y=T.MathUtils.degToRad(o.rotation)
  root.updateMatrixWorld(true)
  render()
 }
 function sync(doc){
  const next=new T.Group()
  if(doc.land.length)terrain(doc,next)
  discard(ground);ground=next;scene.add(ground)
  for(const [id,m] of models)if(!doc.objects.some(o=>o.instanceId===id&&o.assetKey===m.key)){
   discard(m.root);models.delete(id)
  }
  for(const o of doc.objects){
   if(!models.has(o.instanceId)){
    const root=create(doc.assets[o.assetKey])
    const box=new T.Box3().setFromObject(root,true)
    models.set(o.instanceId,{root,box,key:o.assetKey})
    scene.add(root)
   }
   pose(o)
  }
  render()
 }
 function select(id){
  const m=models.get(id)
  marker.visible=!!m
  if(m)marker.box.copy(m.box).applyMatrix4(m.root.matrixWorld)
  render()
 }
 function fit(top=false,id){
  const box=new T.Box3()
  if(models.has(id))box.setFromObject(models.get(id).root)
  else{
   box.setFromObject(ground)
   for(const {root} of models.values())box.expandByObject(root)
  }
  const radius=box.isEmpty()?20:Math.max(1,box.getSize(new V()).length()*.56)
  controls.target.copy(box.getCenter(new V()))
  camera.position.copy(controls.target).addScaledVector((top?new V(0,1,.0001):new V(.6,.9,1)).normalize(),
   radius/Math.sin(camera.fov*Math.PI/360)/Math.min(camera.aspect,1))
  controls.update();render()
 }
 function project([x,z]){
  const v=new V(x,0,z).project(camera)
  return [v.x*canvas.clientWidth/2,v.y*canvas.clientHeight/2]
 }
 function pointer(e){
  const b=canvas.getBoundingClientRect()
  ray.setFromCamera(new T.Vector2(2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height),camera)
 }
 function plane(e,height=0){
  pointer(e)
  const p=ray.ray.intersectPlane(new T.Plane(new V(0,1,0),-height),new V())
  return p&&[p.x,p.z]
 }
 function pick(e){
  pointer(e)
  const hit=ray.intersectObjects([...models.values()].map(m=>m.root),true)[0]
  if(!hit)return
  let root=hit.object
  while(root.parent&&root.parent!==scene)root=root.parent
  for(const [id,m] of models)if(root===m.root)return id
 }
 // Probe from the centres of the oriented box faces. Only accept actual
 // triangle hits within eight centimetres either side of each face.
 function snap(o,vertical){
  const m=models.get(o.instanceId),center=m.box.getCenter(new V()),half=m.box.getSize(new V()).multiplyScalar(.5)
  const targets=[ground,...[...models.values()].filter(other=>other!==m).map(other=>other.root)]
  const range=sceneUnits(.08),probe=new T.Raycaster()
  probe.far=range*2
  let best=range,delta
  for(const axis of vertical?['y']:['x','z','y'])for(const sign of [-1,1]){
   if(axis==='y'&&sign===-1&&delta)break
   const direction=new V()
   direction[axis]=sign
   const start=center.clone().addScaledVector(direction,half[axis]-range)
   start.applyQuaternion(m.root.quaternion).add(m.root.position)
   direction.applyQuaternion(m.root.quaternion)
   probe.set(start,direction)
   const hit=probe.intersectObjects(targets,true)[0]
   if(!hit||Math.abs(hit.distance-range)>=best)continue
   if(hit.face){
    const normal=hit.face.normal.clone().transformDirection(hit.object.matrixWorld)
    if(Math.abs(normal.dot(direction))<.85)continue
   }
   best=Math.abs(hit.distance-range)
   delta=direction.multiplyScalar(hit.distance-range)
  }
  if(delta){
   o.position[0]+=delta.x;o.position[1]+=delta.z;o.elevation+=delta.y
   pose(o)
  }
  return !!delta
 }
 function sketch(points,closed){
  if(line)discard(line)
  if(!points.length){line=null;render();return}
  const geometry=new T.BufferGeometry().setFromPoints(points.map(([x,z])=>new V(x,.15,z)))
  const Shape=closed?T.LineLoop:T.Line
  line=new Shape(geometry,new T.LineBasicMaterial({color:0x00796b,depthTest:false}))
  line.renderOrder=100
  scene.add(line);render()
 }
 return {sync,fit,project,pose,select,pick,plane,snap,sketch,
  liftScale:id=>2*camera.position.distanceTo(models.get(id).root.position)*Math.tan(camera.fov*Math.PI/360)/canvas.clientHeight}
}
