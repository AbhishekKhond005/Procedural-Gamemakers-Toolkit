import {sceneUnits} from '../../shared/units.js'
import {add,sub,rotate,wrap,dist,paint,circle} from './math.js'

const point=(o,p)=>add(o.position,rotate(p,o.rotation))

// Mounting is derived from the two saved poses. No fragile object references
// or duplicate elevation values need to be stored in the map.
export function trainHeight(o,track,asset){
 const berth=asset.silhouette.rail?.berth
 if(berth&&Math.abs(wrap(2*(o.rotation-track.rotation)))<.0001&&dist(o.position,point(track,berth.point))<.00001)
  return berth.height
}
export function mounted(train,host){
 return train.o.category==='prop'&&host.o.category==='prop'&&train.asset.silhouette.rail?.train&&
  trainHeight(train.o,host.o,host.asset)!==undefined
}
export function railSnaps(item,others,cam,previous){
 const {asset,o}=item,rail=asset.silhouette.rail,choices=[]
 for(const other of others){
  const target=other.asset.silhouette.rail
  if(!target?.connectors||other.o.instanceId===o.instanceId)continue
  function offer(id,position,rotation,anchor){
   id=other.o.instanceId+':rail:'+id
   const sticky=id===previous
   const motion=dist(cam.project(position),cam.project(o.position))
   const gap=dist(position,o.position)
   if(gap>7||motion>(sticky?34:24)&&gap>1.35)return
   const line=[-1,1].map(s=>add(anchor,rotate([0,s*1.84],rotation)))
   choices.push({id,motion,line,score:motion-(sticky?4:0)+Math.abs(wrap(rotation-o.rotation))*.01,
    pose:{...o,position,rotation:wrap(rotation)}})
  }
  if(rail.train&&target.berth){
   const position=point(other.o,target.berth.point)
   const flip=Math.abs(wrap(o.rotation-other.o.rotation))>90
   offer('train',position,other.o.rotation+(flip?180:0),position)
  }
  for(const [i,a] of (rail.connectors??[]).entries()){
   for(const [j,b] of target.connectors.entries()){
    if(a.height!==b.height)continue
    const rotation=other.o.rotation+b.yaw+180-a.yaw
    const anchor=point(other.o,b.point)
    offer(i+'-'+j,sub(anchor,rotate(a.point,rotation)),rotation,anchor)
   }
  }
 }
 return choices.sort((a,b)=>a.score-b.score)
}

export function drawRail(ctx,asset,project,outline,invalid){
 const {rail,layers}=asset.silhouette
 const tint=invalid?'#ff656a':asset.record.color
 paint(ctx,layers.footprint,project,invalid?'#b33246':rail.train?asset.record.finish:'#53626d',outline)
 if(rail.train){
  const {width:w,depth:d}=asset.silhouette
  const rect=(x,y,a,b)=>[[[[x,y],[x+a,y],[x+a,y+b],[x,y+b],[x,y]]]]
  for(const s of [-1,1]){
   paint(ctx,rect(-.47*w,d*s*.39-.05*d,w*.94,.1*d),project,tint)
   paint(ctx,rect(w*s*.21-w*.094,-.23*d,.188*w,.46*d),project,'#72858a')
   paint(ctx,rect(w*s*.45-w*.024,-.37*d,.048*w,.74*d),project,'#20384c')
  }
  return
 }
 if(layers.platform)paint(ctx,layers.platform,project,invalid?tint:asset.record.finish,'#fff1a3')
 if(layers.supports)paint(ctx,layers.supports,project,'#b2bdc8','#182e3f')
 paint(ctx,layers.rails,project,'#f6f3e7','#e9fafb',1)
 for(const port of rail.connectors)
  circle(ctx,project(port.point),3.6,port.height===sceneUnits(4)?'#c199ff':port.height?'#ffb548':'#45e8ba','#0f344c')
}
