import {families,heightRange} from './families.js'
import {metres,squareMetres,sceneUnits,dimensions,unitMetadata,unitsPerMetre} from '../../shared/units.js'
export const key='grove.trees.1'
// Match the trunk clearance used by World Maker walking. Canopy outlines remain
// available for previews and framing, including in previously exported assets.
export function trunkFootprint(asset){
 const r=asset.record.height*.024
 const ring=Array.from({length:16},(_,i)=>[r*Math.cos(i*Math.PI/8),r*Math.sin(i*Math.PI/8)])
 ring.push(ring[0])
 return [[ring]]
}
export function valid(a){
 const s=a?.record,l=a?.silhouette?.layers
 return a?.category==='tree'&&a.generatorVersion===1&&s&&a.seed===s.seed&&Number.isInteger(s.seed)&&s.seed>=0&&s.seed<=4294967295&&
 Object.hasOwn(families,s.family)&&['Summer','Autumn'].includes(s.season)&&
 [['height',...heightRange(s.family)],['spread',.6,1.5],['density',0,1.5],['size',.6,1.6]].every(([k,min,max])=>Number.isFinite(s[k])&&s[k]>=min&&s[k]<=max)&&
 a.assetId===s.family+'-'+s.seed&&['width','depth'].every(k=>Number.isFinite(a.silhouette[k])&&a.silhouette[k]>0)&&
 ['plot','footprint'].every(k=>l?.[k]?.length===1&&l[k][0]?.length===1&&l[k][0][0]?.length===49&&Array.isArray(l[k][0][0])&&l[k][0][0].every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))
}
export function assetOf(tree){
 const record=tree.userData,seed=record.seed,assetId=record.family+'-'+seed
 // Sample the actual XZ extent around the trunk, retaining asymmetric lobes.
 const bins=Array(48).fill(.01),step=Math.PI/24
 for(const mesh of tree.children){
  const p=mesh.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   const x=p.getX(i)*tree.scale.x,z=p.getZ(i)*tree.scale.z,j=(48+Math.round(Math.atan2(z,x)/step))%48
   bins[j]=Math.max(bins[j],Math.hypot(x,z))
  }
 }
 const ring=bins.map((r,j)=>{
  const d=Math.max(r,bins[(j+1)%48],bins[(j+47)%48])*1.004
  return [d*Math.cos(j*step),d*Math.sin(j*step)]
 })
 ring.push(ring[0])
 const span=i=>2*Math.max(...ring.map(p=>Math.abs(p[i])))
 return {category:'tree',generatorVersion:1,record,seed,assetId,
  silhouette:{...unitMetadata,id:assetId,width:span(0),depth:span(1),layers:{plot:[[ring]],footprint:[[ring]]}}}
}
