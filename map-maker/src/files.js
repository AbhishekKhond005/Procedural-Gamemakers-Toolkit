import {derive,roadTool,footpathWidth,footpathHeight} from './tools/road.js'
import {validLand} from './tools/land.js'
import {placed,problem,indexPlacements} from './tools/place.js'
import {category} from './categories.js'
import {valid} from '../../grove/src/asset.js'
import {types as propTypes,valid as validProp} from '../../asset-maker/src/assets.js'
import {roadTypes} from './roads.js'
import {createDocument,point,polygons} from '../../shared/core/document.js'
import {checkGeneratorVersion} from '../../shared/core/versions.js'

// Bind the pure shared document helpers to this editor's geometry and asset checks.
const documents=createDocument({validLand,roadTool,roadTypes,category,validTree:valid,validProp,propTypes,
 derive,placed,problem,indexPlacements,footpathWidth,footpathHeight,validateCategory:checkGeneratorVersion})
export const blank=documents.blank
export const serialize=documents.serialize
export const parse=documents.parse
export function validateParts(doc,nested){return documents.validateParts(doc,nested)}
// Parts may share a footprint at different heights, including wall fixtures.
export function validateUnit(a){return documents.validateUnit(a)}
export {point,polygons}
export function download(data){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
 link.download='map-'+new Date().toISOString().slice(0,10)+'.json'
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
