import {Matrix4,Ray,Triangle,Vector3} from 'three'
import {Cells} from '../../shared/cells.js'
import {sceneUnits} from '../../shared/units.js'

export const height=sceneUnits(1.8)
const radius=sceneUnits(.21),step=sceneUnits(.25)

// Index the finished house, including setback transforms and instanced trim.
// Doors are tested separately against their current poses.
export function walkingSurface(obj){
 const cells=new Cells(1),matrix=new Matrix4(),normal=new Vector3()
 const moving=new Set(obj.moving)
 obj.root.updateMatrixWorld(true)
 obj.root.traverse(mesh=>{
   if(!mesh.isMesh||mesh.userData.movingInstances)return
   for(let o=mesh.parent;o;o=o.parent)if(moving.has(o))return
   const {index,attributes:{position}}=mesh.geometry
   for(let i=0;i<(mesh.isInstancedMesh?mesh.count:1);i++){
     if(mesh.isInstancedMesh){
       mesh.getMatrixAt(i,matrix)
       matrix.premultiply(mesh.matrixWorld)
     }else matrix.copy(mesh.matrixWorld)
     const vertex=j=>new Vector3().fromBufferAttribute(position,index?index.getX(j):j).applyMatrix4(matrix)
     for(let j=0;j<(index?.count??position.count);j+=3){
       const a=vertex(j),b=vertex(j+1),c=vertex(j+2)
       const tri=new Triangle(a,b,c),flat=Math.abs(tri.getNormal(normal).y)>.8
       cells.add({tri,flat,low:Math.min(a.y,b.y,c.y),high:Math.max(a.y,b.y,c.y)},{
         x:Math.min(a.x,b.x,c.x),right:Math.max(a.x,b.x,c.x),
         z:Math.min(a.z,b.z,c.z),end:Math.max(a.z,b.z,c.z)
       })
     }
   }
 })
 const down=new Ray(new Vector3(),new Vector3(0,-1,0))
 const hit=new Vector3(),probe=new Vector3(),center=new Vector3(Infinity,0,0)
 let nearby
 function support(p){
   if(center.distanceToSquared(p)>.3*.3){
     center.copy(p)
     nearby=cells.query({x:p.x-.55,z:p.z-.55,right:p.x+.55,end:p.z+.55})
   }
   down.origin.copy(p).y+=step
   let floor=-Infinity
   for(const {tri,flat,low,high} of nearby){
     if(!flat||low>down.origin.y||high<p.y-step)continue
     if(down.intersectTriangle(tri.a,tri.b,tri.c,false,hit))floor=Math.max(floor,hit.y)
   }
   if(floor<p.y-step)return false
   for(const {tri,low,high} of nearby){
     if(high<=floor+step||low>=floor+height)continue
     for(let y=.38;y<=height-.14;y+=.27){
       probe.set(p.x,floor+y,p.z)
       if(tri.closestPointToPoint(probe,hit).distanceToSquared(probe)<radius*radius)return false
     }
   }
   p.y=floor
   return true
 }
 function clearance(p,door){
   const {dir=1,w,h,garage}=door.userData
   probe.copy(p).applyMatrix4(matrix.copy(door.matrixWorld).invert())
   if(garage){
     probe.y-=door.children[0].position.y
     probe.z+=.12
   }
   if(probe.y>h||probe.y+height<0)return Infinity
   return Math.hypot(Math.max(0,-probe.x*dir,probe.x*dir-w),probe.z)
 }
 const candidate=new Vector3()
 function tryStep(feet,dx,dz){
   candidate.copy(feet)
   candidate.x+=dx;candidate.z+=dz
   if(!support(candidate))return false
   for(const door of moving){
     const d=clearance(candidate,door)
     // A swinging panel can approach a stationary visitor. Always permit retreat.
     if(d<radius+.045&&d<=clearance(feet,door))return false
   }
   feet.copy(candidate)
   return true
 }
 function move(feet,dx,dz){
   const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.065))
   dx/=n;dz/=n
   for(let i=0;i<n;i++){
     if(tryStep(feet,dx,dz))continue
     if(dx&&dz){tryStep(feet,dx,0);tryStep(feet,0,dz)}
   }
 }
 return {move,support}
}

export function locationAt(plan,feet){
 if(plan.motels){
  const {motels:m}=plan,levels=plan.floorPlans,x=feet.x,z=feet.z
  const levelsNear=()=>levels.reduce((a,b)=>Math.abs(a.base-feet.y)<=Math.abs(b.base-feet.y)?a:b)
  const stair=(m.stairs||[]).find(s=>{
    const [a,b,c,d]=s.rect,pad=.04
    return x>=a-pad&&x<=c+pad&&z>=b-pad&&z<=d+pad&&feet.y>=s.fromY-.35&&feet.y<=s.toY+.3
  })
  if(stair)return {name:stair.name,room:{name:stair.name,rect:stair.rect},floor:levelsNear()}
  let idx=0
  if(levels.length>2&&feet.y>=(levels[1].base+.02+levels[2].base)/2)idx=2
  else if(levels.length>1&&feet.y>=1.55)idx=1
  const floor=levels[idx]
  const hits=floor.rooms.filter(({rect:[l,b,r,f]})=>x>=l&&x<=r&&z>=b&&z<=f)
  const room=hits.sort((a,b)=>(a.rect[2]-a.rect[0])*(a.rect[3]-a.rect[1])-(b.rect[2]-b.rect[0])*(b.rect[3]-b.rect[1]))[0]
  return {name:room?.name||'Outside',room,floor}
 }
 const x=feet.x,z=feet.z+(plan.frontYard?plan.setback:0)
 const [ground,upper]=plan.floorPlans
 const stair=ground.fixtures[0]?.rect
 if(stair&&x>=stair[0]&&x<=stair[2]&&z>=stair[1]&&z<=stair[3])return {name:'Stairs'}
 const floor=upper&&feet.y>=upper.base-.05?upper:ground
 const room=floor.rooms.find(({rect:[l,b,r,f],polygon})=>{
   if(x<l||x>r||z<b||z>f)return false
   if(!polygon)return true
   return polygon.reduce((inside,[u,v],i)=>{
     const [a,c]=polygon.at(i-1)
     return (v>z)!==(c>z)&&x<u+(a-u)*(z-v)/(c-v)?!inside:inside
   },false)
 })
 return {name:room?.name||'Outside',room,floor}
}
