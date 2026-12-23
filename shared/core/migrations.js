// @ts-check
// Explicit schema migrations. Every migration works on a copy and leaves input untouched.
import {EDITOR_VERSION,MAP_FORMAT,MAP_VERSION,PROJECT_SCHEMA,createProjectExport,validateEditor,validatePortableMap} from './contracts.js'

/** @typedef {(copy:any)=>void} Migration */

/** Ordered map migrations, keyed by the source version. Version 1 needs no map step. */
export const mapMigrations=new Map()
/** Ordered project export migrations, keyed by source schema. Schema 1 is current. */
export const projectMigrations=new Map()

/** Migrate a portable map on a copy. Future versions are rejected before any work.
 * @param {any} input @param {number} [target] */
export function migratePortableMap(input,target=MAP_VERSION){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Expected a map document')
 const copy=structuredClone(input)
 if(copy.format!==MAP_FORMAT)throw Error('Expected a Map Maker v1 file in meters')
 const version=copy.version
 if(!Number.isInteger(version)||version<1)throw Error('Invalid map schema version')
 if(version>target)throw Error('Unsupported map schema version '+version)
 for(let v=version;v<target;v++){
  const step=mapMigrations.get(v)
  if(!step)throw Error('Missing map migration from version '+v)
  step(copy)
  copy.version=v+1
 }
 validatePortableMap(copy)
 return copy
}

/** Migrate legacy editor metadata ({tool,selected}) to keyed items on a copy.
 * @param {unknown} input */
export function migrateEditor(input){
 if(input===undefined||input===null)return validateEditor(undefined)
 if(typeof input!=='object'||Array.isArray(input))throw Error('Invalid editor metadata')
 const copy=structuredClone(input)
 return validateEditor(copy)
}

/** Migrate a self-contained project export on a copy.
 * @param {unknown} input */
export function migrateProjectExport(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Expected a project export')
 const copy=structuredClone(input)
 const next=/** @type {any} */ (copy)
 const schema=next.schema
 if(typeof schema!=='number')throw Error('Missing project export schema')
 if(schema>PROJECT_SCHEMA)throw Error('Unsupported project export schema '+schema)
 if(schema!==PROJECT_SCHEMA)throw Error('Unsupported project export schema '+schema)
 for(const [from,step] of [...projectMigrations].sort((a,b)=>a[0]-b[0])){
  if(from>=PROJECT_SCHEMA)continue
  if(next.schema===from){step(next);next.schema=from+1}
 }
 next.map=migratePortableMap(next.map)
 next.editor=migrateEditor(next.editor)
 return createProjectExport(next)
}

/** Migrate a stored project revision on a copy. Runtime state never enters this object.
 * @param {any} input */
export function migrateProjectRevision(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Expected a project revision')
 const copy=structuredClone(input)
 if(copy.world!==null&&copy.world!==undefined)copy.world=migratePortableMap(copy.world)
 copy.editor=migrateEditor(copy.editor)
 return copy
}

export {EDITOR_VERSION,PROJECT_SCHEMA}
