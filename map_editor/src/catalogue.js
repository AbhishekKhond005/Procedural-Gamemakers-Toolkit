import {category,categories,houseGroups} from './categories.js'
import {$,textNode} from './ui.js'
import {paint} from './math.js'

function mini(canvas,asset,scale){
 const ctx=canvas.getContext('2d'),w=canvas.width/2,h=canvas.height/2
 ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,w,h)
 const project=([x,z])=>[w/2+x*scale,h/2+z*scale]
 if(asset)category(asset).draw(ctx,asset,project,{card:true})
 else paint(ctx,[[[[-6,-5],[6,-5],[6,5],[-6,5]]]],project,'#add9ef77','#fff')
}
export function catalogue(onDrag){
 const frame=$('generator'),selector=$('group'),cards=$('cards')
 const ref=$('reference'),canvas=ref.querySelector('canvas')
 let groups=[],sample,lastScale,received=false
 function display(){
   cards.replaceChildren()
   const group=groups.find(g=>g.category+'/'+g.slug===selector.value)
   $('catalogue').querySelector('a').hash=group?.category==='house'?group.slug:''
   const list=group?.items.map(i=>i.asset)||[]
   const size=a=>a.silhouette.width*a.silhouette.depth
   list.sort((a,b)=>size(a)-size(b))
   sample=list[Math.floor((list.length-1)/2)]
   const old=lastScale;lastScale=null
   if(old)reference(old)
   if(!group?.items.length){
     textNode(cards,'p','Generate designs for this type in Gable.');return
   }
   for(const item of group.items){
     const {image,asset,label,title,bookmarked}=item
     const btn=textNode(cards,'button','')
     btn.title=title+' · Drag onto land';btn.dataset.asset=asset.assetId
     const plan=document.createElement('canvas')
     plan.width=244;plan.height=204;btn.append(plan)
     mini(plan,asset,Math.min(108/asset.silhouette.width,92/asset.silhouette.depth))
     const img=document.createElement('img')
     img.alt=title;img.src=image;img.draggable=false;btn.append(img)
     const line=textNode(btn,'span',(bookmarked?'★ ':'')+label)
     const apartments=asset.record?.plan?.apartments
     if(apartments){
       const {floors,units,bays}=apartments
       const parking=asset.silhouette.parking
       const spaces=bays.length?bays.length+' '+(parking==='back'?'rear':parking)+' spaces':'No parking'
       textNode(line,'small',floors+' floors / '+floors*units.length+' flats / '+spaces).className='apartment-info'
     }else textNode(line,'small',' · '+title)
     btn.onpointerdown=e=>{if(e.button===0){e.preventDefault();onDrag(asset,e)}}
   }
 }
 function reference(scale){
   if(scale===lastScale)return
   lastScale=scale
   const {width,depth}=sample?.silhouette||{width:12,depth:10}
   ref.hidden=width*scale>152||depth*scale>108
   if(!ref.hidden){
     mini(canvas,sample,scale)
     ref.querySelector('span').textContent=sample?(sample.record?.plan?.apartments?'Apartments':'House')+' · '+width.toFixed(1)+' × '+depth.toFixed(1)+' m':'12 × 10 m'
   }
 }
 function update(id,incoming){
   const previous=selector.value
   groups=[...groups.filter(g=>g.category!==id),...incoming.map(g=>({...g,category:id}))]
   if(categories.size>1)$('place').querySelector('span').textContent='Assets'
   selector.replaceChildren()
   for(const g of groups){
     const prefix=categories.size>1?categories.get(g.category).name+' / ':''
     selector.add(new Option(prefix+g.name+' ('+g.items.length+')',g.category+'/'+g.slug))
   }
   if([...selector.options].some(o=>o.value===previous))selector.value=previous
   display()
 }
 selector.onchange=display
 function offline(){
   if(groups.length)return
   cards.replaceChildren()
   textNode(cards,'p','Gable is unavailable. Keep both app folders side by side and enable WebGL in this browser.')
   const retry=textNode(cards,'button','Reconnect')
   retry.onclick=()=>{frame.src=frame.dataset.src}
 }
 window.addEventListener('message',e=>{
   if(e.source!==frame.contentWindow||e.data?.channel!=='gable.catalogue/1')return
   received=true
   if(e.data.error){offline();return}
   update('house',houseGroups(e.data))
 })
 for(const def of categories.values())def.subscribe?.(groups=>update(def.id,groups))
 frame.src=frame.dataset.src
 setTimeout(()=>{if(!received)offline()},12000)
 return {reference}
}
