import {compose} from '../../../asset-workbench/src/unit.js'
import {instance} from '../tools/place.js'
import {fnv1a,rng} from '../../../shared/core/random.js'
import {contains,dist,nearest,add,rotate} from '../math.js'
import {plantGroup} from '../../../grove/src/families.js'

// Test a circle against both the filled polygons and their boundaries. A
// trunk-sized test alone lets a young tree grow through an awning or stair.
function clear(point,radius,polys){
 if(contains(polys,point))return false
 for(const poly of polys)for(const ring of poly)
  for(let i=1;i<ring.length;i++)
   if(dist(point,nearest(point,ring[i-1],ring[i]))<radius)return false
 return true
}

export function canDress(a){
 const p=a?.record?.plan
 return a?.category==='house'&&p&&!p.site&&!p.station&&!p.tenements
}

// Build around the original +Z frontage. The land, pivot and reservation
// match the base plot, so a row can be solved before choosing any furniture.
export function dressLot(base,assets,seed,existing=[]){
 const random=rng(fnv1a('lot:'+base.assetId,seed))
 const pool=type=>assets.filter(a=>a.record.type===type)
 const pick=items=>items[Math.floor(random()*items.length)]
 const {layers,width,depth,anchors={}}=base.silhouette
 const w=width/2,d=depth/2,p=base.record.plan
 const points=[[-w,-d],[w,-d],[w,d],[-w,d]]
 const doc={land:[{id:'lot',points}],roads:[],objects:[],assets:{}}
 const occupied=existing.slice()
 function part(asset,position,rotation,radius,elevation){
  const o=instance(asset,position)
  o.instanceId='part-'+doc.objects.length
  o.rotation=rotation
  o.elevation=elevation??(asset.category==='tree'?-.018:(p.shop&&asset!==base ? .011 : 0))
  doc.objects.push(o)
  doc.assets[o.assetKey]=asset
  occupied.push({position,radius})
 }
 part(base,[0,0],0,0)
 const obstacles=[...layers.house,...layers.footprint,...layers.driveway,...(layers.gates||[]),
  ...(layers.fence||[]),...(p.shop?[]:layers.paths)]
 const bays=p.apartments?.bays||[]
 const side=random()<.5?1:-1
 const plants=assets.filter(a=>a.category==='tree'&&a.record.density>0)
 const trees=plants.filter(a=>!['Grasses','Shrubs'].includes(plantGroup(a.record.family)))
 const parked=([x,z],r)=>bays.some(b=>Math.abs(x-b.x)<r+(b.across?2.6:1.4)&&Math.abs(z-b.z)<r+(b.across?1.4:2.6))
 const crowded=(point,r)=>occupied.some(q=>dist(q.position,point)<q.radius+r+.08)
 // Each facade uses Gable's local opening coordinates, +Z outwards.
 // Prefer the two side elevations, keeping shop glazing and balconies clear.
 const block=p.blocks?.[0]
 if(block){
  const faces=side>0?['right','left','back']:['left','right','back']
  if(random()<.45)faces.unshift(faces.pop())
  const service=type=>{
   const asset=pick(pool(type))
   if(!asset)return
   const {width,depth,height}=asset.silhouette
   const y=type==='utility-pipe'?(p.shop ? .011 : 0):type==='service-panel' ? .35 :
    type==='wall-louver'?2.16:Math.min(1.58,block.h-height-.35)
   const r=width/2
   for(const face of faces){
    const yaw={left:-90,right:90,back:180}[face],back=face==='back'
    const span=(back?block.w:block.d)/2,wall=(back?block.d:block.w)/2
    const holes=(p.holes||[]).filter(h=>h.face===face&&h.block===block.name)
    for(let i=0;i<32;i++){
     const u=(i%2?1:-1)*(span-r-.48-(i>>1)*.28)
     if(Math.abs(u)>span-r-.4||holes.some(h=>Math.abs(u-h.u)<r+h.w/2+.21&&
      (h.kind==='door'||y<h.y+h.h+.15&&y+height>h.y-.15)))continue
     const point=add([block.x,block.z],rotate([u,wall+depth/2-.006],yaw))
     const [x,z]=point
     if(Math.abs(x)+(back?r:depth/2)>w-.12||Math.abs(z)+(back?depth/2:r)>d-.12||
      crowded(point,r)||parked(point,.2)||!clear(point,.09,[...layers.driveway,...(p.shop?[]:layers.paths),...(layers.fence||[])]))continue
     if(p.blocks.some(b=>b!==block&&(b.base||0)<y+height&&
       Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r))continue
     part(asset,point,yaw,r,y)
     return
    }
   }
  }
  for(const type of ['wall-condenser','service-panel','utility-pipe','wall-louver'])service(type)
  if(p.apartments)service('wall-condenser')
 }
 function fit(asset,zone){
  if(!asset)return
  const s=asset.silhouette
  const r=asset.record.type.startsWith('lantern-')?s.width/2:Math.hypot(s.width,s.depth)/2
  const edge=r+.16
  if(edge>=Math.min(w,d))return
  const corner=p.shop&&zone==='front'
  for(let i=0;i<(corner?2:24);i++){
   const sign=i%2?side:-side
   const front=zone==='front'
   const along=i<8?i*.32:random()*(w-edge)
   // Place the lantern on the outside corner of the apron, beyond
   // the projecting trim and the opening end of the sliding door.
   const x=sign*(w-(corner?r+.035:edge+along))
   const z=(front?1:-1)*(d-(corner?r+.035:edge+(i<8?.08:random()*Math.min(d*.62,3))))
   const point=[x,z]
   if(front&&p.shop&&Math.abs(x)<p.w/2+.12)continue
   if(front&&(Math.abs(x-anchors.pathEdge?.[0])<r+1||Math.abs(x-anchors.drivewayEdge?.[0])<r+2))continue
   if(!front&&p.holes?.some(h=>h.face==='back'&&h.kind==='door'&&Math.abs(x-(p.x||0)+h.u)<r+1.15))continue
   if(parked(point,r))continue
   if(occupied.some(q=>dist(q.position,point)<q.radius+r+.28)||!clear(point,r+(corner ? .04 : .1),obstacles))continue
   // Shop aprons carry a thin paving slab. Ground fittings on its top.
   part(asset,point,front?0:180,r)
   return
  }
 }
 if(p.shop||p.apartments||random()<.46)fit(pick(pool('switch-cabinet')),'rear')
 if(p.shop||random()<.73)fit(pick(pool('garbage-bin')),'rear')
 if(random()<(p.shop ? .86 : .68)||doc.objects.length===1)
  fit(pick(pool(p.shop?'lantern-heritage':'lantern-garden')),'front')
 if(!p.shop){
  // Test roots against paving and fences. The crown may shade the pavement
  // but needs room beside walls. Low plants can tuck beneath the crown.
  const crowns=[]
  function plant(a,point,low){
   if(!a)return false
   const [x,z]=point,r=Math.max(a.silhouette.width,a.silhouette.depth)/2
   const root=low?Math.min(.28,r*.46):Math.max(.27,a.record.height*.036)
   if(Math.abs(x)>w-root-.22||Math.abs(z)>d-root-.22||parked(point,root)||
    crowded(point,root)||!clear(point,root,obstacles))return false
   if(!low){
    if(!clear(point,r*.72,layers.house)||crowns.some(c=>dist(c.point,point)<(c.r+r)*.72))return false
    crowns.push({point,r})
   }
   part(a,point,360*random(),root)
   return true
  }
  const target=Math.min(14,Math.round(width*depth/58)+3)
  for(let i=0;i<target*11&&crowns.length<target;i++){
   const front=i%5<3
   const x=(random()*2-1)*(w-.6),z=(front?1:-1)*(d-.62-random()*(i<24?.78:d*.72))
   plant(pick(trees),[x,z],false)
  }
  const low=plants.filter(a=>!trees.includes(a))
  for(let i=0;i<target*2&&low.length;i++){
   const sign=random()<.5?-1:1,sides=i%3===2
   const center=sides?[sign*(w-.55),random()*depth-d]:[random()*width-w,sign*(d-.55)]
   const species=pick(low)
   for(let j=-1;j<=2;j++){
    const delta=[j*.67,random()*.65-.32]
    plant(random()<.72?species:pick(low),add(center,sides?delta.reverse():delta),true)
   }
  }
 }
 if(doc.objects.length===1)return
 const unit=compose(doc,'lot-'+base.assetId+'-'+seed,p.title+' · '+base.assetId,true)
 unit.record.buildingLot=true
 return unit
}
