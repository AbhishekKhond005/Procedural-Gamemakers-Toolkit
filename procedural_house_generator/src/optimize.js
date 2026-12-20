import * as T from 'three'
const key=v=>Math.round(v*100000)
// Bake into parent coordinates. Preserve UV seams, with flat normals in the shader.
function combine(parts,inverse){
 const positions=[],uvs=[],indices=[],vertices=new Map(),faces=new Set()
 const matrix=new T.Matrix4(),v=new T.Vector3()
 for(const m of parts){
   matrix.multiplyMatrices(inverse,m.matrixWorld)
   const {index,attributes:{position,uv}}=m.geometry
   const count=index?index.count:position.count
   const ids=[],coords=[]
   for(let j=0;j<position.count;j++){
     v.fromBufferAttribute(position,j).applyMatrix4(matrix)
     const point=[v.x,v.y,v.z].map(key).join(',')
     let u=uv.getX(j),w=uv.getY(j)
     if(m.material.map&&m.geometry.type==='BoxGeometry'){
       // Match the physical texel density on all six faces, including narrow beams.
       const normal=m.geometry.attributes.normal
       const width=normal.getX(j)?m.scale.z:m.scale.x
       const height=normal.getY(j)?m.scale.z:m.scale.y
       u*=width;w*=height
       if(['trim','wood','cedar','edge','shutter','accent','panel'].includes(m.material.name)){
         if(height>width)[u,w]=[w,u]
         u+=m.position.x;w+=m.position.y+m.position.z
       }
     }
     const id=m.material.map?point+':'+key(u)+','+key(w):point
     if(!vertices.has(id)){
       vertices.set(id,positions.length/3);positions.push(v.x,v.y,v.z);uvs.push(u,w)
     }
     ids.push(vertices.get(id));coords.push(point)
   }
   for(let j=0;j<count;j+=3){
     // Trim backs embedded in walls and undersides of grounded parts.
     if(m.geometry.type==='BoxGeometry'){
       if(j>=30&&['Shutter','Casing','Lintel','Mullion','Sash','Upper pane','Raised panel','Inset','Crossbar','Lantern'].includes(m.name))continue
       if(j>=18&&j<24&&Math.abs(m.position.y-m.scale.y/2)<.00001)continue
     }
     const tri=[j,j+1,j+2].map(k=>index?index.getX(k):k)
     const f=tri.map(k=>coords[k]).sort().join(';')
     if(faces.has(f))continue
     faces.add(f);indices.push(...tri.map(k=>ids[k]))
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
 g.setIndex(indices);g.computeVertexNormals()
 return g
}
export function optimize(source,doors){
 const root=new T.Group(),below=new Map(),buckets=new Map(),instances=new Map(),moving=new Set()
 let triangles=0,draws=0,fenceTriangles=0,fenceDraws=0
 for(const pivot of doors)pivot.traverse(o=>moving.add(o))
 function emit(parent,mesh,list){
   mesh.name=mesh.material.name+' / '+[...new Set(list.map(o=>o.name))].join(', ')
   mesh.userData.parts=list.map(o=>o.name)
   mesh.receiveShadow=true;mesh.castShadow=list.some(o=>o.castShadow);parent.add(mesh)
   const count=(mesh.geometry.index?.count??mesh.geometry.attributes.position.count)/3*(mesh.count||1)
   triangles+=count
   if(list.every(m=>m.userData.boundary)){
     fenceTriangles+=count;fenceDraws++
   }else{
     // In shared material batches count the boundary boxes before face culling.
     for(const m of list)if(m.userData.boundary)fenceTriangles+=m.geometry.index.count/3
   }
   draws++
 }
 const collect=(map,key,m)=>{if(!map.has(key))map.set(key,[]);map.get(key).push(m)}
 source.traverse(m=>{
   if(!m.isMesh||moving.has(m))return
   if(m.userData.underground)collect(below,m.material,m)
   else if(['Bloom','Shrub','Casing','Sash','Mullion','Baluster','Picket'].includes(m.name))
     collect(instances,m.geometry.uuid+m.material.uuid,m)
   else collect(buckets,m.material,m)
 })
 for(const list of instances.values()){
   const first=list[0]
   if(list.length<6){for(const m of list)collect(buckets,m.material,m);continue}
   const batch=new T.InstancedMesh(first.geometry,first.material,list.length)
   list.forEach((o,i)=>batch.setMatrixAt(i,o.matrixWorld))
   emit(root,batch,list)
 }
 function bake(parent,map){
   const inv=parent.matrixWorld.clone().invert()
   for(const [mat,list] of map)emit(parent,new T.Mesh(combine(list,inv),mat),list)
 }
 if(below.size){
   const garage=new T.Group()
   garage.name='Basement';garage.userData.underground=true
   root.add(garage);bake(garage,below)
 }
 bake(root,buckets)
 for(const pivot of doors){
   root.attach(pivot)
   // Garage sections must keep independent transforms around the track bend.
   for(const part of pivot.userData.garage?pivot.children:[pivot]){
     const map=new Map()
     for(const m of part.children)collect(map,m.material,m)
     part.clear();bake(part,map)
   }
   pivot.userData.closed=pivot.quaternion.clone()
   if(pivot.userData.slideDistance)pivot.userData.origin=pivot.position.clone()
   pivot.userData.inverse=pivot.matrixWorld.clone().invert()
 }
 root.updateMatrixWorld()
 return {root,triangles,draws,fenceTriangles,fenceDraws}
}
