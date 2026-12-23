// @ts-check
// Deterministic helpers shared by generators, the editor and the runtime.
// Keep the sequences unchanged so existing seeds reproduce their designs.

/** Linear congruential generator used by Gable and Asset Maker. @param {number} seed */
export function rng(seed){
 let n=seed>>>0
 return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296}
}

// Asset Maker's historical name for the same sequence.
export const random=rng

/** Gable's per-slot batch offset. @param {number} slot */
export const slotOffset=slot=>Math.imul(slot,2246822507)

/** FNV-1a over a string, as an unsigned 32-bit integer. @param {string} text @param {number} [seed] */
export function fnv1a(text,seed=2166136261){
 let hash=seed>>>0
 for(const ch of String(text))hash=Math.imul(hash^ch.charCodeAt(0),16777619)
 return hash>>>0
}

/** Canonical JSON text with sorted object keys for stable hashes. @param {unknown} value */
export function stableStringify(value){
 if(Array.isArray(value))return '['+value.map(item=>stableStringify(item===undefined?null:item)).join(',')+']'
 if(value&&typeof value==='object'){
  const record=/** @type {Record<string, unknown>} */ (value)
  return '{'+Object.keys(record).filter(key=>record[key]!==undefined).sort()
   .map(key=>JSON.stringify(key)+':'+stableStringify(record[key])).join(',')+'}'
 }
 return JSON.stringify(value)??'null'
}

/** Short deterministic revision string for a record or any JSON value. @param {unknown} value */
export const revisionOf=value=>fnv1a(stableStringify(value)).toString(16).padStart(8,'0')
