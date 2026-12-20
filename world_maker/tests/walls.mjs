import assert from 'node:assert/strict'
import {resolve} from '../src/walls.js'
import {rotate} from '../../map_editor/src/math.js'
import {build} from '../../procedural_house_generator/src/model.js'
import {parse} from '../../map_editor/src/files.js'
import fs from 'node:fs'

function asset(w,d,h,style='iron'){
 const rect=(w,d)=>[[[[-w,-d],[w,-d],[w,d],[-w,d],[-w,-d]]]]
 return {record:{plan:{plot:[14,14],blocks:[{name:'Main',x:0,z:0,w,d,h}]}},
   silhouette:{fenceStyle:style,layers:{plot:rect(7,7),footprint:rect(w/2,d/2),fence:[[]]}}}
}
const main={name:'Main'}
const objects=(x,z,rotation)=>['a','b'].map((id,i)=>({
 instanceId:id,assetKey:id,position:rotate([x*i,z*i],rotation),rotation
}))
function wallArea(wall,w,h){
 let area=0
 wall.draw(-w/2,w/2,0,h,(l,r,b,t)=>area+=(r-l)*(t-b))
 return area
}
for(const rotation of [0,27,90,-178]){
 const assets={a:asset(10,10,3),b:asset(6,6,5)}
 const {layouts,shared}=resolve({objects:objects(8,4,rotation),assets})
 assert.equal(shared.size,1)
 const win=layouts.get('a').wall(main,'right'),lose=layouts.get('b').wall(main,'left')
 assert.ok(win.blocked({u:-3,w:1,h:1,y:1}))
 assert.ok(!win.blocked({u:3,w:1,h:1,y:1}))
 assert.ok(Math.abs(wallArea(win,10,3)-30)<1e-6)
 assert.ok(Math.abs(wallArea(lose,6,5)-18)<1e-6)
 const apart=resolve({objects:objects(8.1,4,rotation),assets})
 assert.equal(apart.shared.size,0)
 const touching=objects(14,3,rotation)
 for(const list of [touching,[...touching].reverse()]){
   const {layouts,shared}=resolve({objects:list,assets})
   assert.deepEqual(layouts.get('a').fence([6.76,-6.76],[0,1],13.52),[[0,13.52]])
   const kept=layouts.get('b').fence([-6.76,-6.76],[0,1],13.52)
   assert.equal(kept.length,1)
   assert.ok(Math.abs(kept[0][0]-10.52)<1e-6)
   assert.equal(shared.size,1)
 }
 const tied=resolve({objects:objects(14,0,rotation),assets:{a:asset(8,8,3,'rail'),b:asset(8,8,3)}})
 assert.deepEqual(tied.layouts.get('a').fence([-6.76,-6.76],[0,1],13.52),[[0,13.52]])
 assert.deepEqual(tied.layouts.get('a').fence([6.76,-6.76],[0,1],13.52),[])
}

const noop=()=>{}
const ctx={fillRect:noop,beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,closePath:noop,
 fill:noop,ellipse:noop,putImageData:noop,getImageData:()=>({data:[]})}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const map=parse(fs.readFileSync('../map_editor/maps/prototype1.json'))
const {layouts}=resolve(map)
for(const [index,expected] of [[0,false],[2,true]]){
 const o=map.objects[index],a=map.assets[o.assetKey]
 const model=build(a.record.plan,a.record.seed,layouts.get(o.instanceId))
 const x=(index===0?1:-1)*(a.silhouette.width/2-.24)
 const runs=model.fence.runs.filter(([x1,,x2])=>Math.abs(x1-x)<.01&&Math.abs(x2-x)<.01)
 assert.equal(runs.some(([,z1,,z2])=>z2-z1>15),expected)
}
console.log('Rotated, partial, unequal height and tied walls plus prototype fence ownership passed')
