import {preview} from './view.js'
import {silhouette} from './map.js'
import {empty,batch} from './catalogue.js'
import {starterSeed} from './core.js'

// Only the catalogue iframe publishes. Normal Gable windows keep the existing UI.
export function publishCatalogue(key,types){
 const target=location.protocol==='file:'?'*':location.origin
 const cache=new Map()
 let last
 function refresh(){
   const raw=globalThis.cityProject?JSON.stringify(globalThis.cityProject.get('gable')??null):localStorage.getItem(key)
   if(raw===last)return
   try{
     const db=JSON.parse(raw)||empty()
     // Match Gable's first visit without writing to its catalogue from the map.
     // A positive counter with no remaining records means the user cleared this group.
     for(const t of types){
       const saved=db.types[t.slug]
       if((t.starter||((!raw||raw==='null')&&t===types[0]))&&!saved?.high&&!saved?.houses?.length)
         batch(db,t,starterSeed)
     }
     const live=new Set()
     const groups=types.map(t=>({
       slug:t.slug,name:t.name,number:t.number,
       items:(db.types[t.slug]?.houses||[]).map(h=>{
         live.add(h.id)
         const signature=JSON.stringify([h.seed,h.plan])
         if(cache.get(h.id)?.signature!==signature){
           let planView
           const image=preview(h,obj=>{planView=silhouette(h,obj)})
           cache.set(h.id,{signature,image,planView})
         }
         const {image,planView}=cache.get(h.id)
         return {image,planView,record:h}
       })
     }))
     for(const id of cache.keys())if(!live.has(id))cache.delete(id)
     parent.postMessage({channel:'gable.catalogue/1',generatorVersion:'gable/1.1.0',groups},target)
     last=raw
   }catch(error){
     console.error(error)
     parent.postMessage({channel:'gable.catalogue/1',error:'Could not render the Gable catalogue.'},target)
   }
 }
 window.addEventListener('storage',e=>{
   if(e.key==='gable.registry.1'&&e.newValue!==JSON.stringify(types.map(t=>[t.slug,t.number,t.name])))location.reload()
   else if(e.key===key||!e.key)refresh()
 })
 window.setInterval(refresh,1000)
 refresh()
}
