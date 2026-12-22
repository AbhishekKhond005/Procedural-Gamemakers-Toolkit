import {characterScale,characterUnits,unitsPerMetre} from '../../shared/units.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import character from '../../third_person_controller/character.glb'

export function followCamera(scene,camera){
 const avatar=new T.Group(),pivot=new T.Vector3(),away=new T.Vector3()
 const ray=new T.Raycaster(),offset=new T.Vector3()
 const actions=new Map()
 let mixer,playing,loading=false,distance=4.6,limit=Infinity,actual=0
 avatar.visible=false
 scene.add(avatar)
 const shadow=new T.Mesh(new T.RingGeometry(0,.38,32,8),new T.MeshBasicMaterial({
   transparent:true,opacity:.35,depthWrite:false,vertexColors:true
 }))
 const vertices=shadow.geometry.attributes.position,colors=[]
 for(let i=0;i<vertices.count;i++){
   const d=Math.hypot(vertices.getX(i),vertices.getY(i))/.38
   colors.push(.01,.018,.023,1-d*d)
 }
 shadow.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,4))
 shadow.rotation.x=-Math.PI/2
 shadow.position.y=.012
 avatar.add(shadow)

 function start(yaw){
   actual=0
   avatar.rotation.y=yaw+Math.PI
   if(loading)return
   loading=true
   new GLTFLoader().parse(character.buffer,'',model=>{
     model.scene.getObjectByName('Shotgun').visible=false
     model.scene.scale.setScalar(unitsPerMetre*characterScale)
     avatar.add(model.scene)
     mixer=new T.AnimationMixer(model.scene)
     for(const clip of model.animations)if(['Idle','Jog','Sprint'].includes(clip.name)){
       actions.set(clip.name,mixer.clipAction(clip))
     }
   })
 }

 // Test the centre and edges of the camera against the world, excluding the player.
 function clearance(root,yaw){
   let max=distance
   for(const [x,y] of [[0,0],[-.15,0],[.15,0],[0,.13],[0,-.13]]){
     offset.set(x*Math.cos(yaw),y,-x*Math.sin(yaw)).add(pivot)
     ray.set(offset,away)
     ray.far=max+.2
     const hit=ray.intersectObject(root)[0]
     if(hit)max=Math.max(0,Math.min(max,hit.distance-.2))
   }
   return max
 }

 function update(root,feet,before,yaw,pitch,dt,changed){
   const dx=feet.x-before.x,dz=feet.z-before.z
   const speed=Math.hypot(dx,dz)/Math.max(.001,dt)
   if(speed>.05){
     const turn=Math.atan2(dx,dz)-avatar.rotation.y
     avatar.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-18*dt))
   }
   avatar.position.copy(feet)
   if(mixer){
     const next=actions.get(speed<.05?'Idle':speed<3.8?'Jog':'Sprint')
     if(next!==playing){
       playing?.fadeOut(.16)
       next.reset().fadeIn(.16).play()
       playing=next
     }
     mixer.update(dt)
   }
   // Frame the head below the reticle, keeping the forward path visible.
   camera.rotation.set(T.MathUtils.clamp(pitch-.18,-1.42,1.3),yaw,0,'YXZ')
   away.set(0,0,1).applyQuaternion(camera.quaternion)
   pivot.copy(feet).y+=characterUnits(1.94)
   if(changed)limit=clearance(root,yaw)
   // Retract immediately at obstructions, ease back when the space opens up.
   actual=Math.min(limit,T.MathUtils.damp(actual,limit,10,dt))
   avatar.visible=actual>1.05
   camera.position.copy(pivot).addScaledVector(away,actual)
 }
 return {start,update,pivot,hide(){avatar.visible=false},zoom(d){distance=T.MathUtils.clamp(distance+d,2.4,8)}}
}
