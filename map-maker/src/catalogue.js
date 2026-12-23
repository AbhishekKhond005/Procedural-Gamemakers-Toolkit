import {metres,squareMetres,sceneUnits,dimensions,unitMetadata,unitsPerMetre} from '../../shared/units.js'
import {category,categories,houseGroups} from './categories.js'
import {$,textNode} from './ui.js'
import {paint} from './math.js'
import {valid} from '../../grove/src/asset.js'
import {types} from '../../asset-maker/src/assets.js'

function mini(canvas,asset,scale){
 const ctx=canvas.getContext('2d'),w=canvas.width/2,h=canvas.height/2
 ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,w,h)
 const project=([x,z])=>[w/2+x*scale,h/2+z*scale]
 if(asset)category(asset).draw(ctx,asset,project,{card:true})
 else paint(ctx,[[[[-6,-5],[6,-5],[6,5],[-6,5]]]],project,'#add9ef77','#fff')
}
export function catalogue(onDrag,workbench=false,starterTrees=[]){
 const frame=$('generator'),selector=$('group'),cards=$('cards')
 const ref=$('reference'),canvas=ref.querySelector('canvas')
 let groups=[],sample,lastScale,received=false
 function display(){
   cards.replaceChildren()
   const group=groups.find(g=>g.category+'/'+g.slug===selector.value)
   const link=$('catalogue').querySelector('a')
   const unit=group?.category==='unit'
   link.href=unit?'../asset-workbench/index.html':'../gable/index.html'+(group?.category==='house'?'#'+group.slug:'')
   link.textContent=unit?'Workbench \u2197':'Gable \u2197'
   const list=group?.items.map(i=>i.asset)||[]
   const size=a=>a.silhouette.width*a.silhouette.depth
   list.sort((a,b)=>size(a)-size(b))
   sample=list[Math.floor((list.length-1)/2)]
   const old=lastScale;lastScale=null
   if(old)reference(old)
   if(!group?.items.length){
     textNode(cards,'p',group?.category==='unit'?'Save a unit in Workbench to place it here.':group?.category==='tree'?'Save a tree in Grove or import tree JSON.':'Generate designs for this type in Gable.');return
   }
   for(const item of group.items){
     const {image,asset,label,title,bookmarked}=item
     const btn=textNode(cards,'button','')
     const rail=asset.silhouette.rail
     const guide=rail?.train?'Snap to a straight or station':rail?'Match ends by colour':''
     btn.title=title+(guide?' · '+guide:asset.category==='tree'?' · Place the trunk dot · Canopies may overlap':asset.category==='prop'?' · Place the base dot on land or a divider':' · Drag onto land');btn.dataset.asset=asset.assetId
     const plan=document.createElement('canvas')
     plan.width=244;plan.height=204;btn.append(plan)
     mini(plan,asset,Math.min(108/asset.silhouette.width,92/asset.silhouette.depth))
     const img=document.createElement('img')
     if(image){img.alt=title;img.src=image;img.draggable=false;btn.append(img)}
      else textNode(btn,'small',metres(['unit','prop'].includes(asset.category)?asset.silhouette.height:asset.record.height).toFixed(1)+' m tall'+(asset.record.season?' · '+asset.record.season:''))
     const line=textNode(btn,'span',(bookmarked?'★ ':'')+label)
     const apartments=asset.record?.plan?.apartments
     if(apartments){
       const {floors,units,bays}=apartments
       const parking=asset.silhouette.parking
       const spaces=bays.length?bays.length+' '+(parking==='back'?'rear':parking)+' spaces':'No parking'
       textNode(line,'small',floors+' floors / '+floors*units.length+' flats / '+spaces).className='apartment-info'
      }else textNode(line,'small',guide?' · '+guide:asset.category==='tree'?' · Dot marks trunk':asset.assetId==='street-l'?' · Pole at left dot':asset.category==='prop'?' · Dot marks base':' · '+title)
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
      ref.querySelector('span').textContent=sample?(sample.assetId?.startsWith('hydrant-')?'Hydrant':sample.category==='unit'?'Unit':sample.category==='prop'?types.get(sample.record.type).name:sample.category==='tree'?sample.record.family:sample.record?.plan?.apartments?'Apartments':'House')+' · '+metres(width).toFixed(1)+' × '+metres(depth).toFixed(1)+' m':'13.3 × 11.1 m'
   }
 }
 function update(id,incoming){
   const previous=selector.value
   groups=[...groups.filter(g=>g.category!==id),...incoming.map(g=>({...g,category:id}))]
   groups.sort((a,b)=>a.category.localeCompare(b.category))
   if(!workbench&&categories.size>1)$('place').querySelector('span').textContent='Assets'
   selector.replaceChildren()
   for(const g of groups){
     const prefix=categories.size>1?categories.get(g.category).name+' / ':''
     selector.add(new Option(prefix+g.name+' ('+g.items.length+')',g.category+'/'+g.slug))
   }
   if([...selector.options].some(o=>o.value===previous)&&!(id==='house'&&previous==='tree/saved'&&!groups.find(g=>g.category==='tree')?.items.length))selector.value=previous
   display()
 }
 selector.onchange=display
 const grove=document.createElement('iframe')
 grove.hidden=true
 const imported=new Map(starterTrees.map(a=>[a.assetId,a]))
 let saved=[]
 function trees(){
   const all=new Map(saved.map(a=>[a.assetId,a]))
   for(const [id,a] of imported)all.set(id,a)
   update('tree',[{slug:'saved',name:'Saved',items:Array.from(all.values(),asset=>({
     asset,label:asset.assetId,title:metres(asset.silhouette.width).toFixed(1)+' m span'
   }))}])
 }
 window.addEventListener('message',e=>{
   if(e.source!==grove.contentWindow||e.data?.channel!=='grove/1')return
   saved=e.data.items.map(i=>i.asset).filter(valid)
   trees()
 })
 grove.src='../grove/index.html#map-catalogue'
 document.body.append(grove)
 window.addEventListener('focus',()=>grove.contentWindow.postMessage('refresh','*'))
 $('importTree').onclick=()=>$('treeFiles').click()
 $('treeFiles').onchange=async e=>{
   try{
     const files=[...e.target.files]
     e.target.value=''
     const assets=await Promise.all(files.map(async f=>JSON.parse(await f.text())))
     if(!assets.every(valid))throw Error()
     const project=globalThis.cityProject
     if(project){
       const trees=new Map((project.get('grove')?.items||[]).map(i=>[i.asset.assetId,i]))
       const duplicates=[]
       for(const asset of assets){
         if(trees.has(asset.assetId))duplicates.push(asset.assetId)
         trees.set(asset.assetId,{asset})
       }
       if(duplicates.length&&!confirm('Replace duplicate trees? '+duplicates.join(', ')))return
       project.save('grove',{items:[...trees.values()]})
       saved=Array.from(trees.values(),i=>i.asset)
     }else for(const a of assets)imported.set(a.assetId,a)
     trees()
     selector.value='tree/saved'
     display()
   }catch{alert('Choose tree JSON exported by Grove.')}
 }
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
 if(!workbench){
   const units=document.createElement('iframe')
   units.hidden=true
   units.src='../asset-workbench/index.html#map-catalogue'
   window.addEventListener('message',e=>{
    if(e.source!==units.contentWindow||e.data?.channel!=='workbench/1')return
    const items=e.data.items.map(asset=>({asset,label:asset.record.name,title:asset.record.doc.objects.length+' parts'}))
    update('unit',[{slug:'saved',name:'Saved',items}])
   })
   document.body.append(units)
   window.addEventListener('focus',()=>units.contentWindow.postMessage('refresh','*'))
 }
 setTimeout(()=>{if(!received)offline()},12000)
 return {reference,assets:()=>groups.flatMap(g=>g.items.map(i=>i.asset))}
}
