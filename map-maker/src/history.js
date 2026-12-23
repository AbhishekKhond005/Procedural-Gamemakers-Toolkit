// @ts-check
/** Immutable snapshots share asset records. Store sparse inverse replacements
 * between checkpoints, falling back to a full snapshot for structural changes.
 * @param {any} previous @param {any} next @param {any} editor @param {boolean} checkpoint */
export function historyEntry(previous,next,editor,checkpoint){
 if(!checkpoint&&previous.objects.length===next.objects.length){
   const changes=[]
   for(let i=0;i<previous.objects.length;i++){
     if(previous.objects[i]!==next.objects[i])changes.push([i,previous.objects[i]])
   }
   if(changes.length<=previous.objects.length/4){
     const {objects,...fields}=previous
     return {editor,fields,changes}
   }
 }
 return {editor,doc:previous}
}
/** @param {any} current @param {any} entry */
export function restoreHistory(current,entry){
 if(entry.doc)return entry.doc
 const objects=current.objects.slice()
 for(const [i,old] of entry.changes)objects[i]=old
 return {...entry.fields,objects}
}
