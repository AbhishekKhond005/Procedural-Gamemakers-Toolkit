import {blank} from './files.js'
import {derive,footpathWidth} from './tools/road.js'
import {instance,placed,problem} from './tools/place.js'
import {add,dist,rotate,sub,mul,unit,normal,angle,wrap,nearest} from './math.js'
import {rng} from '../../gable/src/core.js'
import {sceneUnits} from '../../shared/units.js'

const pitch=sceneUnits(24)
const separation={1:135,2:205,4:300}
const clamp=x=>Math.min(1,Math.max(0,x))
const mid=(a,b)=>(a+b)/2
const center=b=>[mid(b.left,b.right),mid(b.top,b.bottom)]
const typeOf=a=>a.record.type

// Work in scene units throughout. Keep every decision, including ties and
// object IDs, reproducible from one seed and an ordered asset catalogue.
export function generateCity(options,assets){
 // A grazing intersection can make polygon-clipping fail during the
 // final pavement union. Retry the street layout before publishing a map.
 for(let attempt=0;attempt<4;attempt++){
  try{
   const doc=layout(options,assets,attempt)
   return {doc,geo:derive(doc)}
  }catch(error){
   if(attempt===3||!(error instanceof RangeError||/ring|segment|polygon/i.test(error.message)))throw error
  }
 }
}

function layout({seed,size=4,transit='ground',density=0},assets,attempt){
 if(transit==='high'&&size!==5)throw Error('The ramp requires 25 blocks.')
 seed=(seed+Math.imul(attempt,0x85ebca6b))>>>0
 const rand=rng(Math.imul(seed^0x6a09e667,0x9e3779b9))
 const range=(a,b)=>a+(b-a)*rand()
 const pick=list=>list[Math.floor(rand()*list.length)]
 const ranked=(list,score)=>list.map(value=>({value,score:score(value)}))
  .sort((a,b)=>b.score-a.score).map(x=>x.value)
 const doc=blank()
 doc.wholePlots=true
 const groups=new Map()
 for(const a of assets){
  const key=a.category==='tree'?'tree':a.record.plan?.townhouse?'townhouse':typeOf(a)
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(a)
 }
 const pool=key=>groups.get(key)||[]
 const asset=key=>pick(pool(key))
 const half=Math.floor(size/2)
 const high=transit==='high',bridge=transit==='bridge'
 const west=high?3:half
 const north=half
 const xs=Array.from({length:size+1},(_,i)=>(i-west)*4*pitch)
 // Place local crossings midway between supports and leave space
 // before the long ramp for its ground-level abutment.
 if(bridge)for(let i=1;i<size;i++)xs[i]+=Math.sign(xs[i])*pitch/2
 if(high)xs[1]-=pitch/2
 const zs=Array(size+1).fill(0)
 for(let i=north-1;i>=0;i--)zs[i]=zs[i+1]-(i===north-1?90:range(70,81))
 for(let i=north+1;i<=size;i++)zs[i]=zs[i-1]+range(71,82)
 const railZ=-18
 const x0=xs[0],x1=xs[size],z0=zs[0],z1=zs[size]
 // The outer residential street follows two diagonal runs. Lots along
 // them use the same tangent as the road, even at the district boundary.
 const margin=13
 const ridge=range(x0*.34,x1*.34)
 const rise=range(23,46)
 const outer=x=>z1+rise*(1-Math.abs(x-ridge)/(x<ridge?ridge-x0:x1-ridge))
 const startX=x0-margin,endX=x1+margin
 doc.land.push({id:'district',points:[[startX,z0-margin],[endX,z0-margin],
  [endX,outer(endX)+margin],[ridge,outer(ridge)+margin],[startX,outer(startX)+margin]]})
 function road(type,start,end,width){
  doc.roads.push({id:'street-'+doc.roads.length,type,points:[start,end],width})
 }
 const xWidth=x=>x===0&&(bridge||high)?16:7
 const zWidth=z=>z===0?16:7
 road('local',[startX,outer(startX)],[ridge,outer(ridge)],7)
 road('local',[ridge,outer(ridge)],[endX,outer(endX)],7)
 for(const z of zs.slice(0,-1))road(z===0?'broad':'local',[x0-margin,z],[x1+margin,z],zWidth(z))
 // Keep the transit grid aligned with the viaduct bearings. Across the
 // boulevard, residential cross streets meet the avenue at offset junctions.
 const south=xs.map((x,i)=>!i||i===size||x===0?x:x+(rand()<.5?-1:1)*range(17,21))
 const blocks=[]
 for(const [i,x] of xs.entries()){
  const width=xWidth(x),type=width===16?'broad':'local'
  const rampGap=high&&i===west-1
  road(type,[x,z0-margin],[x,rampGap?zs[north-1]:south[i]===x?outer(x)+margin:0],width)
  if(south[i]!==x||rampGap)road(type,[south[i],0],[south[i],outer(south[i])+margin],width)
 }
 const coreX=pick([-1,1])*range(24,53)
 const intensity=([x,z])=>clamp(1.06+ density-.63*Math.hypot((x-coreX)/145,z/126)
   +.12*Math.exp(-Math.abs(z)/32)+.07*Math.sin((x+z)/55))
 for(let row=0;row<size;row++){
  const streets=row<north?xs:south
  for(let col=0;col<size;col++){
   const rail=row===north-1&&transit!=='none'
   const b={row,col,rail,left:streets[col]+xWidth(streets[col])/2+2.35,
    right:streets[col+1]-xWidth(streets[col+1])/2-2.35,
    top:zs[row]+zWidth(zs[row])/2+2.35,bottom:zs[row+1]-zWidth(zs[row+1])/2-2.35}
   if(rail)b.bottom=railZ-4
   b.urban=clamp(intensity(center(b))+range(-.11,.11))
   b.trackside=transit!=='none'&&row===north-2&&(col===0||col===size-1||transit==='ground')
   b.avenue=row===north
   b.outer=row===size-1
   b.sideRoad=!(high&&rail&&(col===west-1||col===west-2))
   b.corner=col===west||col===west-1
   b.vertical=!b.outer&&!b.avenue&&b.sideRoad&&b.right-b.left>=61&&(rail||b.corner||rand()<.35)
   blocks.push(b)
  }
 }
 // Give the busiest avenue block first choice of the shopfronts.
 const commercial=ranked(blocks.filter(b=>b.avenue),b=>b.urban+rand()*.13)[0]
 commercial.retail=3
 const fuel=[]
 const capacities=[4,2,1]
 const count=Math.max(1,Math.round(blocks.length/6))
 for(let i=0;i<count;i++){
  let requested=1
  if(i===0)requested=size>=4&&rand()<.65?4:2
  else if(i===1&&size===5)requested=2
  for(const n of capacities.filter(n=>n<=requested)){
   const stations=pool('petrol-pumps').filter(a=>a.record.plan.station.pumps.length===n&&!a.record.plan.station.flow.through)
   if(!stations.length)continue
   const choices=[]
   for(const b of blocks){
    if(b.retail||b.trackside||b.rail||b.fuel||(!b.avenue&&!b.corner&&n>1))continue
    const station=pick(stations),{width,depth}=station.silhouette
    if(width>b.right-b.left||depth>b.bottom-b.top-15)continue
    const nearTop=b.avenue||(!b.corner&&rand()<.5)||b.row>north
    for(const sign of [-1,1]){
     const x=sign<0?b.left+width/2:b.right-width/2
     const position=[x,nearTop?b.top+depth/2:b.bottom-depth/2]
     const clearance=Math.min(...fuel.map(f=>dist(position,f.position)/
       sceneUnits(Math.max(separation[n],separation[f.n]))))
     if(clearance<1)continue
     const score=(b.avenue?2:0)+(b.corner?1:0)+Math.min(2,clearance)+rand()
     choices.push({b,n,station,position,nearTop,sign,score})
    }
   }
   const chosen=choices.sort((a,b)=>b.score-a.score)[0]
   if(!chosen)continue
   chosen.b.fuel=chosen
   chosen.b.vertical=false
   fuel.push(chosen)
   break
  }
 }
 const park=ranked(blocks.filter(b=>!b.rail&&!b.trackside&&!b.fuel&&!b.retail),
  b=>1-Math.abs(b.urban-.56)+rand()*.26)[0]
 if(park){
  park.park=true
  const [x,z]=center(park)
  const width=park.right-park.left
  // A pedestrian cut-through, framed by two small lanterns at the bend.
  doc.roads.push({id:'park-walk',type:'alley',width:2.25,points:[
   [x-width*.27,zs[park.row]],[x-width*.18,z-9],[x+4,z+6],
   [x+width*.24,park.outer?outer(x+width*.24):zs[park.row+1]]]})
 }
 // A few secondary shopping corners and active building sites spread
 // redevelopment beyond the avenue. Small districts can share a frontage.
 const free=blocks.filter(b=>!b.park&&!b.fuel&&!b.rail&&!b.trackside)
 const shops=ranked(free.filter(b=>!b.retail),b=>b.urban+(b.corner?.12:0)+rand()*.5)
 for(const b of shops.slice(0,size-2)){
  b.retail=2
  b.vertical=false
 }
 // Redevelop a station approach as well as the blocks south of the tracks.
 const approaches=blocks.filter(b=>b.rail&&b.vertical&&b.col>0&&b.col<size-1)
 if(approaches.length)pick(approaches).work=true
 const sites=ranked(free.filter(b=>b.bottom-b.top>=54),b=>b.urban+rand()*.85-(b.retail?.8:0))
 for(const b of sites.slice(0,Math.round(size*size*.32))){
  b.work=true
  b.vertical=false
 }
 for(const b of blocks){
  // Short access lanes open up the middle of the wide railway blocks.
  // Stop short of the station platforms and keep the curved ends clear.
  if(b.rail&&b.col>0&&b.col<size-1&&b.right-b.left>67){
   b.lane=mid(b.left,b.right)
   road('alley',[b.lane,zs[b.row]],[b.lane,b.bottom-5],3)
  }
  if(b.park||b.fuel||b.trackside||b.vertical||b.rail||b.bottom-b.top<(b.retail||b.work?54:59))continue
  const deepLot=b.outer&&outer(center(b)[0])-b.top>98
  if(!b.work&&!b.retail&&!deepLot&&rand()>.12+.48*b.urban)continue
  b.alley=mid(b.top,b.bottom)
  road('alley',[southOrNorth(b,b.col),b.alley],[southOrNorth(b,b.col+1),b.alley],3)
 }
 function southOrNorth(b,col){return (b.row<north?xs:south)[col]}
 const terrain=derive(doc),items=[],trees=[],buildings=[]
 function put(a,position,rotation=0){
  if(!a)return false
  const o=instance(a,position)
  o.rotation=rotation
  o.instanceId='city-'+doc.objects.length
  doc.assets[o.assetKey]=a
  const item=placed(doc,o)
  if(problem(item,terrain.plots,items,terrain.medians,terrain))return false
  doc.objects.push(o)
  items.push(item)
  if(a.category==='tree')trees.push(item)
  if(a.category==='house')buildings.push(item)
  return true
 }

 // Follow the outgoing tangent through every bend. Station platforms
 // are asymmetric, so attach their track sockets, never the model origin.
 function transitLine(){
  const grade=transit==='ground'
  const loop=grade&&size>=4
  const stops=[asset('metro-station')]
  for(const a of pool('metro-station')){
   if(!stops.some(s=>s.record.stop===a.record.stop))stops.push(a)
  }
  let stopIndex=0
  const radius=2*pitch/(Math.PI/4)
  const inset=bridge?3.5:3
  const arm=size===3?0:3
  let heading=loop?0:-90
  let end=loop?[x0+inset*pitch,railZ]:[x0+inset*pitch-radius,railZ-radius-arm*pitch]
  function segment(key,flip=false){
   const a=key==='metro-station'?stops[stopIndex++]:asset(key)
   const {connectors,berth}=a.silhouette.rail
   const first=connectors[flip?1:0],last=connectors[flip?0:1]
   const yaw=wrap(heading+180-first.yaw)
   const position=sub(end,rotate(first.point,yaw))
   if(!put(a,position,yaw))throw Error('Could not align '+key+' at '+position.join(', '))
   end=add(position,rotate(last.point,yaw))
   heading=wrap(yaw+last.yaw)
   if(key==='metro-station'||key==='metro-bridge'){
    const destination=key==='metro-station'?a.record.stop:stops[0].record.stop
    const train=pool('metro-train').find(t=>t.record.stop===destination)||asset('metro-train')
    put(train,add(position,rotate(berth.point,yaw)),yaw)
   }
  }
  function corner(bend){
   segment(bend)
   segment(bend)
  }
  const bend=bridge?'metro-supported-bend':'metro-bend'
  const run=size*4-2*inset
  if(!loop){
   for(let i=0;i<arm;i++)segment(bridge?'metro-supported':i===0?'metro-station':'metro-ground')
   corner(bend)
  }
  // Keep station ends off cross streets, and centre the unsupported
  // span over the boulevard. The long ramp consumes eight straight bays.
  const stop=pick([2,3])
  for(let i=0;i<run;i++){
   if(bridge)segment(i===west*4-4?'metro-bridge':'metro-supported')
   else if(high&&i===1){segment('metro-ramp');i+=7}
   else if(grade&&(i===stop||size===5&&i===stop+8))segment('metro-station',true)
   else segment(high&&i>=9?'metro-elevated':'metro-ground')
  }
  corner(high?'metro-elevated-bend':bend)
  if(loop){
   segment('metro-ground')
   corner(bend)
   for(let i=0;i<run;i++)segment(i===stop+4?'metro-station':'metro-ground')
   corner(bend)
   segment('metro-ground')
   corner(bend)
  }else{
   for(let i=0;i<arm;i++)segment(bridge?'metro-supported':'metro-elevated')
  }
 }
 if(transit!=='none')transitLine()

 // Reserve full lots, face doors towards the street and use the other
 // frontage for the second row. Vary height locally as density changes.
 const recent=[]
 function rowOfLots(b,side){
  const vertical=b.vertical
  let start=vertical?b.top:b.left
  let end=vertical?b.bottom:b.right
  const depth=vertical?b.right-b.left:b.bottom-b.top
  const edge=vertical?(side<0?b.left:b.right):(side<0?b.top:b.bottom)
  let allowance=depth/2-(b.alley?3.5:.2)
  const f=b.fuel
  if(f){
   const {width,depth:stationDepth}=f.station.silhouette
   if(f.nearTop===(side<0)){
    if(f.sign<0)start+=width+1
    else end-=width+1
   }else allowance=Math.min(allowance,depth-stationDepth-.7)
  }
  const commercialSide=b.retail&&side<0
  if(b.work&&side<0)allowance=Math.max(allowance,24)
  if(b.rail&&!vertical)allowance=side<0?depth-.6:0
  if(b.lane&&vertical)allowance-=2.2
  const yaw=vertical?90*side:side<0?180:0
  let last=null
  for(let lot=0;end-start>=7.5&&allowance>8;lot++){
   const front=vertical?[edge,start+9]:[start+9,edge]
   const urban=clamp(.6*b.urban+.4*intensity(front))
   const apartment=rand()<.13+.88*urban**1.25
   const compact=rand()<.54+.42*urban
   const kinds=compact?['townhouse','suburban']:['suburban','townhouse']
   if(apartment)kinds.unshift('apartments')
   if(b.work&&lot===0&&side<0)kinds.unshift('construction-sites')
   else if(commercialSide&&lot<b.retail+Number(!!b.work))kinds.unshift('jewelry-shop-counteres')
   else if(urban>.58&&end-start<12&&rand()<.45)kinds.unshift('jewelry-shop-counteres')
   let chosen
   for(const kind of kinds){
    const choices=pool(kind).filter(a=>a.silhouette.width<=end-start&&a.silhouette.depth<=allowance)
    if(!choices.length)continue
    chosen=ranked(choices,a=>{
     const floors=a.record.plan.apartments?.floors
     const heightFit=floors?-.45*Math.abs(floors-3-urban*3)-a.silhouette.width*.055:0
     return rand()+heightFit-(recent.includes(a.assetId)?.6:0)-(last===a.assetId?2:0)
    })[0]
    break
   }
   if(!chosen)break
   const {width,depth:d}=chosen.silhouette
   const along=start+width/2
   const at=edge-side*d/2
   if(put(chosen,vertical?[at,along]:[along,at],yaw)){
    recent.push(chosen.assetId)
    if(recent.length>6)recent.shift()
    last=chosen.assetId
    start+=width+range(.18,.45)+(1-urban)*.55
   }else start+=3
  }
 }
 function hillside(b){
  const splits=[b.left,b.right]
  if(ridge>b.left&&ridge<b.right)splits.splice(1,0,ridge)
  let previous
  for(let i=1;i<splits.length;i++){
   const l=splits[i-1],r=splits[i]
   const a=[l,outer(l)],end=[r,outer(r)],dir=unit(sub(end,a))
   const inward=mul(normal(dir),-1)
   const yaw=angle(dir)
   // Reserve room for projecting rear corners on the downhill side.
   let run=dir[1]>0?1:Math.abs(dir[1])*35+1
   const limit=dist(a,end)-(dir[1]>0?Math.abs(dir[1])*35+1:1)
   while(run<limit){
    const fits=h=>h.silhouette.width<=limit-run&&h.assetId!==previous
    let available=rand()<.5?pool('suburban').filter(fits):[]
    if(!available.length)available=pool('townhouse').filter(fits)
    if(!available.length)break
    const home=pick(available),{width,depth}=home.silhouette
    const at=add(add(a,mul(dir,run+width/2)),mul(inward,5.85+depth/2))
    if(put(home,at,yaw))previous=home.assetId
    run+=width+range(.4,1.1)
   }
  }
 }
 for(const b of blocks){
  if(b.park)continue
  if(b.fuel)put(b.fuel.station,b.fuel.position,b.fuel.nearTop?180:0)
  rowOfLots(b,-1)
  if(b.outer){
   hillside(b)
   // Deep wedges can support a second lane of homes. Place them after
   // the angled lots so their back gardens keep priority.
   if(b.alley){
    for(let x=b.left;x<b.right-9;){
     const choices=pool('townhouse').filter(a=>a.silhouette.width<=b.right-x)
     if(!choices.length)break
     const home=pick(choices),{width,depth}=home.silhouette
     if(put(home,[x+width/2,b.alley+2+depth/2],180))x+=width+1.2
     else x+=6
    }
   }
  }else rowOfLots(b,1)
  if(b.lane){
   for(const side of [-1,1]){
    let z=b.top
    while(z+10<b.bottom-4){
     const home=asset('townhouse'),{width,depth}=home.silhouette
     const x=b.lane+side*(2.25+depth/2)
     if(put(home,[x,z+width/2],-side*90))z+=width+.35
     else z+=3
    }
   }
  }
  // Turn narrow infill lots toward the cross street in the gaps between
  // rear gardens. Reject occupied rectangles before testing exact polygons.
  if(!b.sideRoad)continue
  for(const side of [-1,1]){
   if(b.vertical&&b.rail&&side>0)continue
   const edge=b.vertical?(side<0?b.top:b.bottom):(side<0?b.left:b.right)
   const limit=b.vertical?b.right:b.outer?outer(edge)-8:b.bottom
   let u=b.vertical?b.left:b.top
   while(u+9.6<=limit){
    const home=asset('townhouse'),{width:w,depth:d}=home.silhouette
    const at=edge-side*d/2
    const [x,z]=b.vertical?[u+w/2,at]:[at,u+w/2]
    const dx=(b.vertical?w:d)/2,dz=(b.vertical?d:w)/2
    const occupied=buildings.some(({box})=>x+dx>box.x&&x-dx<box.right&&z+dz>box.z&&z-dz<box.end)
    if(!occupied&&u+w<=limit&&put(home,[x,z],b.vertical?(side<0?180:0):side*90))u+=w+.35
    else u+=2
   }
  }
 }

 // Keep curb objects clear of front walks and driveway mouths.
 function streetItem(a,x,z,yaw=0){
  for(const {asset,o,box} of buildings){
   if(x<box.x-4||x>box.right+4||z<box.z-4||z>box.end+4)continue
   const [u,v]=rotate(sub([x,z],o.position),-o.rotation)
   if(Math.abs(v-asset.silhouette.depth/2)>3)continue
   if(asset.record.plan.shop&&Math.abs(u)<asset.silhouette.width/2+.8)return
   const {anchors}=asset.silhouette
   if(Math.abs(u-anchors.pathEdge?.[0])<1.45||Math.abs(u-anchors.drivewayEdge?.[0])<3.7)return
   for(const port of asset.record.plan.station?.entrances||[])
    if(Math.abs(u-port.x)<3)return
  }
  return put(a,[x,z],yaw)
 }
 const hydrants=assets.filter(a=>a.assetId.startsWith('hydrant-'))
 for(const b of blocks){
  const x=mid(b.left,b.right),z=mid(b.top,b.bottom)
  if(b.avenue){
   for(let u=b.left+7;u<b.right;u+=28)streetItem(asset('street-t'),u,0,90)
  }
  if((bridge||high)&&b.col===west){
   for(let v=b.top+9;v<b.bottom;v+=30)streetItem(asset('street-t'),0,v)
  }
  if(!b.avenue){
   for(let u=b.left+6;u<b.right;u+=35)streetItem(asset('street-l'),u,b.top-1.37,90)
  }
  if(b.sideRoad)streetItem(asset('street-l'),b.left-1.35,z,180)
  const hydrant=pick(hydrants)
  streetItem(hydrant,b.right-2.4,b.top-1.45)
  if(b.park){
   for(const side of [-1,1])streetItem(asset('lantern-garden'),x+side*6,z)
  }
  if(b.retail){
   for(const sign of [-1,1]){
    streetItem(asset('lantern-heritage'),x+sign*12,b.top-1.3)
    streetItem(asset('pipe-bollard'),b.left-.72,b.top+2+sign)
   }
  }
  if(b.alley){
   const offset=b.alley-2.46
   const u=b.left+range(5,12)
   for(const [key,dx] of [['dumpster',0],['garbage-bag',1.7],['cardboard-box',2.8],['metal-barrel',4]])
    put(asset(key),[u+dx,offset])
  }
  if(b.urban>.48)streetItem(asset('garbage-bin'),b.left+4,b.top-1.4)
 }
 // Vary tree spacing, leaving an open lawn and a route through the park.
 const storefronts=buildings.filter(t=>t.asset.record.plan.shop)
 const rails=items.filter(t=>t.asset.silhouette.rail)
 function plant(x,z,a,curb=false){
  if(terrain.routes.some(road=>road.type!=='alley'&&road.line.some((q,i)=>i&&
   dist([x,z],nearest([x,z],road.line[i-1],q))<road.width/2+footpathWidth+.4)))return
  const r=Math.max(a.silhouette.width,a.silhouette.depth)/2
  if(trees.some(t=>dist(t.o.position,[x,z])<r*.65+2.4))return
  const gap=r*(curb?.25:.42)
  if(buildings.some(({box})=>x>box.x-gap&&x<box.right+gap&&z>box.z-gap&&z<box.end+gap))return
  for(const {asset,o} of storefronts){
   const [u,v]=rotate(sub([x,z],o.position),-o.rotation)
   const front=v-asset.silhouette.depth/2
   if(front>=0&&front<10&&Math.abs(u)<asset.silhouette.width/2+r*.65)return
  }
  if(rails.some(({box})=>x>box.x-r&&x<box.right+r&&z>box.z-r&&z<box.end+r))return
  if(terrain.routes.some(route=>route.id==='park-walk'&&route.line.some(pt=>dist(pt,[x,z])<3)))return
  streetItem(a,x,z,range(-180,180))
 }
 for(const b of blocks){
  const attempts=b.park?220:Math.round(145+85*(1-b.urban))
  const dominant=asset('tree')
  // Repeat a species along a street, with occasional gaps at entrances.
  for(let u=b.left+range(4,10);u<b.right-3;u+=range(9,14))
   plant(u,b.top+.8,dominant,true)
  if(b.sideRoad)for(let v=b.top+range(5,10);v<b.bottom-3;v+=range(10,15))
   plant(b.left+.8,v,dominant,true)
  if(!b.rail&&!b.outer)for(let u=b.left+6;u<b.right-4;u+=range(11,17))
   plant(u,b.bottom-.8,dominant,true)
  for(let j=0;j<attempts;j++){
   const x=range(b.left,b.right),z=range(b.top,b.outer?outer(x)-6:b.bottom)
   if(b.alley&&Math.abs(z-b.alley)<3.5)continue
   if(b.park&&(Math.abs(x-center(b)[0])<3||dist(center(b),[x,z])<10))continue
   plant(x,z,rand()<.56?dominant:asset('tree'))
  }
 }
 // A failed candidate must not leave an unused asset in the undo snapshot.
 doc.assets=Object.fromEntries(doc.objects.map(o=>[o.assetKey,doc.assets[o.assetKey]]))
 return doc
}
