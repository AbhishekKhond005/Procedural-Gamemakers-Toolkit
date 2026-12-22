import * as T from 'three'
import {unitsPerMetre} from '../../shared/units.js'
// Actual local lights illuminate terrain, buildings and neighbouring objects.
export function attachLights(model){
 for(const e of model.emitters){
  const light=e.street?new T.SpotLight(e.color,e.intensity,e.distance,Math.PI*.396,.42,2):new T.PointLight(e.color,e.intensity,e.distance,2)
  light.position.fromArray(e.position).divideScalar(unitsPerMetre)
  light.userData.power=e.intensity
  if(e.street){light.target.position.copy(light.position);light.target.position.y=0;model.root.add(light.target)}
  light.visible=false
  model.root.add(light);model.lights.push(light)
 }
}
