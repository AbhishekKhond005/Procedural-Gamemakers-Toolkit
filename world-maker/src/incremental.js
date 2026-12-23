import {expandUnits} from '../../map-maker/src/units.js'
import {bounds} from '../../map-maker/src/tools/place.js'
import {transform} from '../../map-maker/src/math.js'

const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
function fixed({position,rotation,elevation,...rest}){return rest}

// A non-emitting prop can move without altering wall cuts, pavement or baked fields.
// Stage only reversible transforms. The caller commits after the first draw.
export function stageTransforms(world,source){
 const {objects,...rest}=source,{objects:before,...prior}=world.source
 if(objects.length!==before.length||!equal(rest,prior))return
 const edits=[]
 for(let i=0;i<objects.length;i++){
   const o=objects[i],old=before[i]
   if(equal(o,old))continue
   if(!equal(fixed(o),fixed(old))||o.category!=='prop')return
   const model=world.models.get(o.instanceId)[0]
   if(!model.userData.staticProp)return
   edits.push({o,old,model})
 }
 const doc=expandUnits(source),footprints=[],plots=[]
 for(const o of doc.objects){
   const layers=doc.assets[o.assetKey].silhouette.layers
   footprints.push(...transform(o.category==='tree'&&!world.safe?layers.plot:layers.footprint,o))
   plots.push(...transform(!world.safe&&o.category==='prop'?layers.canopy:layers.plot,o))
 }
 const previous={source:world.source,footprints:world.footprints,neighborhood:world.neighborhood,height:world.height}
 function apply(key){
   for(const edit of edits){
     const {model}=edit,o=edit[key]
     model.position.set(o.position[0],o.elevation??world.ground(o.position),o.position[1])
     model.rotation.y=o.rotation*Math.PI/180
     model.updateMatrixWorld(true)
     world.manager.move(model)
     const mass=world.manager.owners.get(model).mass
     if(mass)world.distant.move(mass)
   }
 }
 apply('o')
 Object.assign(world,{source,footprints,neighborhood:plots.length?bounds(plots):world.box})
 for(const {model} of edits)world.height=Math.max(world.height,world.manager.owners.get(model).box.max.y)
 return {changed:edits.length,rollback(){apply('old');Object.assign(world,previous)}}
}
