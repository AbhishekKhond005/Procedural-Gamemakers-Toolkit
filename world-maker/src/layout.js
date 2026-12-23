// @ts-check
// Positions and conservative plot radii in scene units. Self-contained so that
// file launchers can run the same function in a Blob worker or locally.
/** @param {Float64Array} data packed X, Z, radius */
export function neighbors(data){
 const pairs=[]
 for(let i=0;i<data.length;i+=3)for(let j=i+3;j<data.length;j+=3){
   if(Math.hypot(data[i]-data[j],data[i+1]-data[j+1])<=data[i+2]+data[j+2]+.5){
     if(pairs.length>=131072)return null
     pairs.push(i/3,j/3)
   }
 }
 return new Uint32Array(pairs)
}
/** @param {any[]} sites sorted wall sites @param {AbortSignal} signal */
export async function layoutPairs(sites,signal){
 if(sites.length<32||sites.length>4096||typeof Worker==='undefined')return null
 const packed=new Float64Array(sites.flatMap(s=>[...s.o.position,s.radius]))
 const src='onmessage=e=>{const p=('+neighbors.toString()+')(e.data);postMessage(p,p?[p.buffer]:[])}'
 const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}))
 let worker
 try{
   worker=new Worker(url)
   const job=worker
   /** @type {Uint32Array|null} */
   const result=await new Promise(resolve=>{
     const done=(/** @type {Uint32Array|null} */ value)=>{
       clearTimeout(timeout)
       signal.removeEventListener('abort',abort)
       resolve(value)
     }
     const abort=()=>done(null),timeout=setTimeout(abort,3000)
     job.onmessage=e=>done(e.data)
     job.onerror=e=>{e.preventDefault();abort()}
     signal.addEventListener('abort',abort,{once:true})
     job.postMessage(packed,[packed.buffer])
   })
   return result
 }catch{return null}
 finally{worker?.terminate();URL.revokeObjectURL(url)}
}
