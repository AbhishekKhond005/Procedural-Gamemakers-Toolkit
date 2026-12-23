// @ts-check
/** @param {string} tool @param {()=>object} details */
export function metrics(tool,details=()=>({})){
 const panel=document.createElement('details'),body=document.createElement('pre')
 panel.style.cssText='position:fixed;right:10px;bottom:10px;z-index:9999;background:#122331;color:white;padding:10px;max-height:75vh;overflow:auto;max-width:90vw'
 panel.innerHTML='<summary>F3 Performance</summary><button>Download JSON</button>'
 panel.append(body)
 document.body.append(panel)
 panel.hidden=true
 const times=Object.create(null)
 let stall=0
 if(globalThis.PerformanceObserver?.supportedEntryTypes?.includes('longtask')){
   new PerformanceObserver(entries=>{
     for(const e of entries.getEntries())stall=Math.max(stall,e.duration)
   }).observe({type:'longtask',buffered:true})
 }
 function report(){
   return {tool,browser:navigator.userAgent,viewport:[innerWidth,innerHeight],
     build:document.querySelector('script[src*=".js?"]:last-of-type')?.getAttribute('src'),
     heapBytes:Reflect.get(performance,'memory')?.usedJSHeapSize,
     previewTransferMs:performance.getEntriesByName("preview transfer").at(-1)?.duration,
     editToAckMs:performance.getEntriesByName("edit to acknowledgement").at(-1)?.duration,
     longestTaskMs:stall,timesMs:times,...details()}
 }
 Reflect.set(window,'cityMetrics',report)
 function refresh(){if(!panel.hidden)body.textContent=JSON.stringify(report(),null,2)}
 addEventListener('keydown',e=>{
   if(e.key==='F3'){e.preventDefault();panel.hidden=!panel.hidden;panel.open=true;refresh()}
 })
 setInterval(refresh,750)
 panel.querySelector('button')?.addEventListener('click',()=>{
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify(report(),null,2)],{type:'application/json'}))
   a.download=tool+'-performance.json';a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 })
 /** @param {string} key @param {number} start performance.now() milliseconds */
 return (key,start)=>{times[key]=performance.now()-start}
}
