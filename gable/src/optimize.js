import * as T from 'three'
const key=v=>Math.round(v*100000)
// Preserve authored data across UV seams and hard edges. Only weld vertices
// whose transformed normals and all attribute values agree.
function combine(parts,inverse){
 const positions=[],normals=[],uvs=[],indices=[],vertices=new Map(),faces=new Set()
 const channels=new Map()
 for(const m of parts){
   for(const [name,attribute] of Object.entries(m.geometry.attributes)){
     if(['position','normal','uv'].includes(name)||channels.has(name))continue
     channels.set(name,{size:attribute.itemSize,values:[]})
   }
 }
 if(parts[0].material.vertexColors&&!channels.has('color'))channels.set('color',{size:3,values:[]})
 const matrix=new T.Matrix4(),normalMatrix=new T.Matrix3(),v=new T.Vector3(),n=new T.Vector3()
 const rotation=new T.Matrix4(),corner=new T.Vector3()
 for(const m of parts){
   matrix.multiplyMatrices(inverse,m.matrixWorld)
   normalMatrix.getNormalMatrix(matrix)
   const box=m.geometry.type==='BoxGeometry'
   if(box)rotation.extractRotation(matrix)
   if(!m.geometry.attributes.normal)m.geometry.computeVertexNormals()
   const {index,attributes}=m.geometry
   const {position,uv,normal}=attributes
   const count=index?index.count:position.count
   const ids=[],coords=[]
   for(let j=0;j<position.count;j++){
     v.fromBufferAttribute(position,j).applyMatrix4(matrix)
     n.fromBufferAttribute(normal,j).applyNormalMatrix(normalMatrix)
     // Keep six distinct planes but lean the edge normals slightly towards
     // their neighbours. Ignore nonuniform scale on thin battens.
     if(box)n.addScaledVector(corner.fromBufferAttribute(position,j).transformDirection(rotation),.058).normalize()
     const point=[v.x,v.y,v.z].map(key).join(',')
     let u=uv?.getX(j)??0,w=uv?.getY(j)??0
     if(m.material.name==='glass'){
       // Only full windows show the edges of the drapery. Use the centre
       // for small panes, garage insets and commercial glazing.
       if(!['Glazing','Sliding glazing','Garden glass'].includes(m.name)||m.material.userData.commercial)
         u=.25+.5*u
     }else if(m.material.map&&box){
       // Match the physical texel density on all six faces, including narrow beams.
       const width=normal.getX(j)?m.scale.z:m.scale.x
       const height=normal.getY(j)?m.scale.z:m.scale.y
       u*=width;w*=height
       if(['trim','wood','cedar','edge','shutter','accent','panel'].includes(m.material.name)){
         if(height>width)[u,w]=[w,u]
         u+=m.position.x;w+=m.position.y+m.position.z
       }
     }
     let id=point+':'+[n.x,n.y,n.z,u,w].map(key).join(',')
     for(const [name,channel] of channels){
       const attr=attributes[name]
       const value=[]
       for(let k=0;k<channel.size;k++){
         const fallback=name==='color'||name==='roughness'?1:0
         let x=attr?attr.getComponent(j,k):fallback
         if(name==='color'&&k<3&&m.userData.tint)x*=m.userData.tint[k]
         value.push(x)
       }
       channel.current=value
       id+=':'+value.join(',')
     }
     if(!vertices.has(id)){
       vertices.set(id,positions.length/3);positions.push(v.x,v.y,v.z);uvs.push(u,w)
       normals.push(n.x,n.y,n.z)
       for(const channel of channels.values())channel.values.push(...channel.current)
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
 g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
 for(const [name,{size,values}] of channels)g.setAttribute(name,new T.Float32BufferAttribute(values,size))
 g.setIndex(indices)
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
   else if(['Casing','Sash','Mullion','Baluster','Picket'].includes(m.name))
     collect(instances,m.geometry.uuid+m.material.uuid,m)
   else collect(buckets,m.material,m)
 })
 for(const list of instances.values()){
   const first=list[0]
   if(list.length<6){for(const m of list)collect(buckets,m.material,m);continue}
   let geo=first.geometry
   if(first.material.vertexColors&&!geo.attributes.color){
     geo=geo.clone()
     const white=new Float32Array(geo.attributes.position.count*3).fill(1)
     geo.setAttribute('color',new T.BufferAttribute(white,3))
   }
   const batch=new T.InstancedMesh(geo,first.material,list.length)
   list.forEach((o,i)=>{
     batch.setMatrixAt(i,o.matrixWorld)
     if(o.userData.tint)batch.setColorAt(i,new T.Color(...o.userData.tint))
   })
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
