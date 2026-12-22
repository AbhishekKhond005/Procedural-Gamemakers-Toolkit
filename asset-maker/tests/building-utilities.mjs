import assert from 'node:assert/strict'
import {Box3} from '../../gable/node_modules/three/build/three.module.js'
import {types,assetOf,buildAsset,valid,randomProp} from '../src/registry.js'
import '../extensions/building-utilities.js'

for(const t of types.values()){
 const choices=Object.entries(t.fields)
 const count=Math.max(...choices.map(([,f])=>f.choices.length))
 for(let i=0;i<count;i++){
  const options=Object.fromEntries(choices.map(([key,f])=>[key,f.choices[i%f.choices.length]]))
  const asset=assetOf(t.id,options)
  assert.ok(valid(JSON.parse(JSON.stringify(asset))))
  assert.ok(valid(randomProp(new Set(),t.id)))
  const {root}=buildAsset(asset)
  const {width,height,depth}=asset.silhouette
  const {min,max}=new Box3().setFromObject(root,true)
  const expected=[-width/2,(parseInt(options.mount)||0)*asset.silhouette.unitsPerMetre,-depth/2,width/2,height,depth/2]
  const actual=[...min.toArray(),...max.toArray()]
  assert.ok(actual.every((n,j)=>Math.abs(n-expected[j])<.004),JSON.stringify({options,actual,expected}))
  for(const mesh of root.children){
   mesh.geometry.dispose()
   mesh.material.dispose()
  }
 }
 console.log(t.tab,'passed')
}
