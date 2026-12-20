import * as T from 'three'

// A soft pool on each path keeps entry lighting affordable on dense maps.
function entrancePool(){
 const geometry=new T.RingGeometry(0,1,32,12)
 const p=geometry.attributes.position,colors=[]
 for(let i=0;i<p.count;i++){
   const radius=Math.hypot(p.getX(i),p.getY(i))
   colors.push(1,1,1,Math.max(0,1-radius)**2)
 }
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,4))
 const material=new T.MeshBasicMaterial({color:'#ffc468',transparent:true,opacity:.62,
   depthWrite:false,vertexColors:true,blending:T.AdditiveBlending})
 const pool=new T.Mesh(geometry,material)
 pool.rotation.x=-Math.PI/2
 pool.scale.set(3.6,3.3,1)
 return pool
}

export function worldLighting(root){
 const changes=[],fixtures=[]
 let pool
 function glow(material,color,intensity){
   const original=material.emissive.clone(),strength=material.emissiveIntensity
   changes.push(night=>{
     material.emissive.set(night?color:original)
     material.emissiveIntensity=night?intensity:strength
   })
 }
 for(const mesh of root.children){
   if(mesh.name==='Centre lines'||mesh.name==='Lane dividers')glow(mesh.material,mesh.material.color,.36)
 }
 return {
   add(model,plan,seed){
     const {mats,anchors,root}=model
     const tint=plan.station?'#ddf5ff':['#ffbd71','#ffda9d','#ffe8bc','#ffcc86'][seed&3]
     glow(mats.glass,tint,.96)
     glow(mats.frost,tint,.5)
     glow(mats.gold,'#ffb449',.6)
     const day=mats.light.color.clone()
     changes.push(night=>mats.light.color.set(night?tint:day))
     if(plan.station){
       for(const {x,z} of plan.station.pumps){
         const lamp=new T.PointLight('#fff2de',38,8)
         lamp.position.set(x,4,z+.6)
         root.add(lamp)
         fixtures.push(lamp)
       }
     }else{
       const [x,z]=anchors.frontDoor
       pool??=entrancePool()
       const light=pool.clone()
       light.position.set(x,.033,z+.6)
       root.add(light)
       fixtures.push(light)
     }
   },
   set(night){
     for(const change of changes)change(night)
     for(const fixture of fixtures)fixture.visible=night
   }
 }
}
