import assert from 'node:assert/strict'
import {generate,families} from '../src/tree.js'
import {plantGroups,heightRange} from '../src/families.js'
import {assetOf,valid} from '../src/asset.js'

for(const [group,names] of Object.entries(plantGroups)){
 for(const family of names){
  const [min,max]=heightRange(family)
  const defaults={family,height:families[family][0],spread:1,density:1,size:1,season:'Summer'}
  const shapes=new Set()
  for(const seed of [21,317,2481]){
   for(const changes of [{},{height:min,density:0},{height:max,spread:1.5,size:1.6,density:1.5,season:'Autumn'}]){
    const settings={...defaults,seed,...changes}
    const tree=generate(settings)
    const saved=JSON.parse(JSON.stringify(assetOf(tree)))
    assert.ok(valid(saved),family)
    const copy=generate(saved.record)
    assert.deepEqual(assetOf(copy),saved)
    const meshes=tree.children.map(m=>m.geometry)
    assert.ok(meshes.length<=(group==='Grasses'?1:2))
    assert.equal(Math.min(...meshes.map(g=>g.boundingBox.min.y)),0)
    assert.ok(Math.abs(Math.max(...meshes.map(g=>g.boundingBox.max.y))-settings.height)<1e-5)
    for(const [i,g] of meshes.entries()){
     assert.ok(g.index.array instanceof Uint16Array)
     for(const [key,attr] of Object.entries(g.attributes)){
      assert.ok(attr.array.every(Number.isFinite))
      assert.deepEqual(attr.array,copy.children[i].geometry.attributes[key].array)
     }
    }
    if(settings.density===1){
     shapes.add(saved.silhouette.width)
     const triangles=meshes.reduce((sum,g)=>sum+g.index.count/3,0)
     assert.ok(triangles<=({'Small trees':4700,Shrubs:3000,Grasses:320})[group],family)
    }
   }
  }
  assert.equal(shapes.size,3)
 }
}
console.log('Plant geometry, budgets and saved records passed')
