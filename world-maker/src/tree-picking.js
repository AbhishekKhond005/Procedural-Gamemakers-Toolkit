import {Box3,Matrix4,Ray,Vector3} from 'three'

// Grove writes neighbouring blades and limbs consecutively. Bound short runs of
// triangles, then combine adjacent bounds without changing the GPU index order.
const indices=new WeakMap()
function indexTree(geometry){
 const p=geometry.attributes.position.array,ids=geometry.index.array
 function node(start,end){
   const box=new Box3()
   if(end-start<=192){
     for(let i=start;i<end;i++){
       const j=ids[i]*3
       box.expandByPoint(a.fromArray(p,j))
     }
     return {box,start,end}
   }
   const mid=3*Math.floor((start+end)/6)
   const left=node(start,mid),right=node(mid,end)
   return {box:box.union(left.box).union(right.box),left,right}
 }
 const root=node(0,ids.length)
 indices.set(geometry,root)
 return root
}

const inverse=new Matrix4(),ray=new Ray(),a=new Vector3(),b=new Vector3(),c=new Vector3()
const point=new Vector3(),best=new Vector3()
// Only rigid tree placements use this path. The camera, ground picker and door
// picker all need just the closest double-sided hit per mesh.
function pick(caster,hits){
 const g=this.geometry,p=g.attributes.position.array,ids=g.index.array
 ray.copy(caster.ray).applyMatrix4(inverse.copy(this.matrixWorld).invert())
 let limit=caster.far*caster.far,face=-1
 const near=caster.near*caster.near
 function visit(n){
   if(!n.box.containsPoint(ray.origin)&&(!ray.intersectBox(n.box,point)||point.distanceToSquared(ray.origin)>limit))return
   if(n.left){visit(n.left);visit(n.right);return}
   for(let i=n.start;i<n.end;i+=3){
     a.fromArray(p,ids[i]*3)
     b.fromArray(p,ids[i+1]*3)
     c.fromArray(p,ids[i+2]*3)
     if(!ray.intersectTriangle(a,b,c,false,point))continue
     const d=point.distanceToSquared(ray.origin)
     if(d>=near&&d<=limit){
       limit=d
       best.copy(point)
       face=i
     }
   }
 }
 visit(indices.get(g))
 if(face<0)return
 const normal=new Vector3()
 a.fromArray(p,ids[face]*3)
 b.fromArray(p,ids[face+1]*3)
 c.fromArray(p,ids[face+2]*3)
 normal.crossVectors(b.sub(a),c.sub(a)).normalize()
 hits.push({object:this,distance:Math.sqrt(limit),point:best.clone().applyMatrix4(this.matrixWorld),faceIndex:face/3,face:{normal}})
}

export function prepareTree(tree){
 for(const mesh of tree.children){
   if(!indices.has(mesh.geometry))indexTree(mesh.geometry)
   mesh.raycast=pick
   mesh.updateMatrix()
   mesh.matrixAutoUpdate=false
 }
 tree.updateMatrix()
 tree.matrixAutoUpdate=false
}
