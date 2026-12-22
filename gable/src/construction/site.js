import {CylinderGeometry} from 'three'
import {rng} from '../core.js'
import {parts,siteMaterials,markings} from './parts.js'
import {shippingContainer} from './container.js'
import {structure} from './frame.js'
import {earthworks,heap} from './earth.js'
import {stock,crate,toolBench,pitSupplies,toilet,cement,cableDrum} from './supplies.js'

function perimeter(ctx,p){
 const style=p.fenceStyle,runs=[],boundary={style,runs,gates:[],leaves:[]}
 if(style==='none')return boundary
 const [half,edge]=p.plot.map(v=>v/2-.24)
 const entry=p.site.yard?.entry??0
 function run(x,z,angle,length,front=false){
   const count=Math.ceil(length/3.4),size=length/count,H=front?.87:1.52
   const rail=parts(ctx).group('Temporary fence',x,0,z,angle)
   const {box,beam}=parts(ctx,rail)
   runs.push([x,z,x+Math.cos(angle)*length,z-Math.sin(angle)*length,.09])
   for(let i=0;i<=count;i++){
     const u=i*size
     box('Fence foot','floor',u,.078,0,.225,.156,.411)
     box('Site post','zinc',u,H/2,0,.057,H,.062)
     box('Post marker','safety',u,H,0,.066,.086,.077)
     if(!i)continue
     const center=u-size/2
     for(const Y of [.24,H-.06])box('Site rail','zinc',center,Y,0,size,.051,.051)
     if(front){
       box('Safety barrier','safety',center,.556,0,size-.12,.22,.062)
       for(let j=-2;j<=2;j++)
         box('Reflector','white',center+j*Math.min(.5,size*.17),.556,.034,.176,.206,.012).rotation.z=-.35
     }else{
       for(let j=1;j<12;j++)box('Wire infill','steel',u-size*j/12,H*.55,0,.012,H-.28,.012)
       for(const Y of [.52,.84,1.16])box('Wire tie','steel',center,Y,0,size,.013,.014)
       if(i%3===0)beam('Panel brace','zinc',[u-size,.24,0],[u,H-.06,0],.041)
     }
   }
 }
 run(-half,-edge,0,2*half)
 for(const s of [-1,1])run(s*half,-edge,-Math.PI/2,2*edge)
 run(-half,edge,0,half+entry-2.42,true)
 run(entry+2.42,edge,0,half-entry-2.42,true)
 return boundary
}

function controls(ctx,p){
 const {side,yard}=p.site,edge=p.plot[1]/2,entry=yard?.entry??0
 const {box,rod}=parts(ctx)
 const X=entry-side*3.46,Z=edge-.45
 for(const s of [-1,1])box('Notice post','wood',X+s*.574,.848,Z,.092,1.696,.084)
 box('Site notice','steel',X,1.317,Z,1.637,.758,.088)
 ctx.mark(ctx.root,'site',X,1.317,Z+.046,1.596,.72)
 for(const s of [-1,1])for(let i=0;i<3;i++){
   const x=entry+s*(1.99-i*.19),z=edge-1-i*1.28
   box('Cone foot','seal',x,.034,z,.368,.068,.368).rotation.y=i*.179
   for(const [y,h,a,b,k] of [[.068,.5,.152,.018,'safety'],[.27,.1,.101,.074,'white']]){
     const cone=ctx.mesh('Traffic cone',new CylinderGeometry(b,a,h,12),k)
     cone.position.set(x,y+h/2,z)
   }
 }
 const mast=entry+side*2.83
 box('Floodlight base','steel',mast,.104,edge-1,.51,.208,.488)
 rod('Light stand','zinc',[mast,.2,edge-1],[mast,3.44,edge-1],.044)
 box('Light yoke','steel',mast,3.4,edge-1,1.12,.054,.094)
 for(const s of [-1,1]){
   box('Site light','safety',mast+s*.309,3.605,edge-1,.46,.292,.18).rotation.x=-.537
   box('Lamp lens','light',mast+s*.309,3.565,edge-1.086,.407,.235,.014).rotation.x=-.537
 }
 ctx.anchors.frontDoor=[mast,edge-1]
 ctx.anchors.pathEdge=[entry,edge]
}

// The footprint covers structures, with dedicated layers for the earth cut
// and supplies. Reserve the entire active yard in the placement editor.
function plans(){
 const layers={plot:[],house:[],footprint:[],paths:[],driveway:[],excavation:[],bed:[],stock:[]}
 function rect(key,x,z,w,d){
   layers[key].push([[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b])=>
     [Math.round((x+a*w/2)*10000),Math.round((z+b*d/2)*10000)])])
 }
 return {layers,rect}
}

export function constructionSite(p,seed,ctx){
 const {site,plot}=p,{frame,pit,containers,yard}=site
 const r=rng(seed^0x61572)
 const {layers,rect}=plans()
 rect('plot',0,0,...plot)
 siteMaterials(ctx.mats)
 ctx.mark=markings(ctx,site)
 earthworks(ctx,p,r)
 if(pit){
   rect('excavation',pit.x,pit.z,pit.w,pit.d)
   rect('bed',pit.x,pit.z,pit.w-2*pit.run,pit.d-2*pit.run)
   pitSupplies(ctx,pit)
 }
 if(frame){
   rect('footprint',frame.x,frame.z,frame.w+.52,frame.d+.52)
   structure(ctx,frame,r)
 }
 for(const c of containers){
   shippingContainer(ctx,c)
   if(!c.y)rect('footprint',c.x,c.z,...(c.yaw?[c.length+.24,2.2]:[2.2,c.length+.24]))
 }
 for(const {x,z} of site.toilets){
   toilet(ctx,x,z)
   rect('footprint',x,z,1.16,1.21)
 }
 if(yard){
   for(const {kind,x,z,w,d,radius,turn} of yard.items){
     if(radius)heap(ctx,x,z,radius,kind,r)
     else if(kind==='Bench')toolBench(ctx,x,z-.15)
     else if(kind==='Reels'){
       cableDrum(ctx,x,0,z-.64)
       cableDrum(ctx,x,0,z+.72,.85)
     }else if(kind==='Cement')cement(ctx,x,z,r)
     else if(kind==='Crate'){
       crate(ctx,x,0,z,.947,(r()-.5)*.194)
       if(r()<.42)crate(ctx,x,.945,z,.836,.046)
     }else stock(ctx,x,z,kind,r,turn)
     rect('stock',x,z,w,d)
   }
 }else legacySupplies(ctx,p,r,rect)
 layers.house.push(...layers.footprint)
 controls(ctx,p)
 return {boundary:perimeter(ctx,p),projected:layers}
}

// Previously saved maps already contain a silhouette of the original rows.
function legacySupplies(ctx,p,r,rect){
 const {side,containers,frame,pit}=p.site,[half,edge]=p.plot.map(v=>v/2)
 const supplies=['Timber','Pipe','Rebar']
 for(let i=2;i>0;i--){
   const j=Math.floor(r()*(i+1))
   ;[supplies[i],supplies[j]]=[supplies[j],supplies[i]]
 }
 for(const [i,kind] of supplies.entries()){
   const x=side*(5.16+r()*.18),z=edge-5.58+i*1.74
   stock(ctx,x,z,kind,r)
   rect('stock',x,z,5.5,1.39)
 }
 for(const [i,kind] of ['sand','gravel'].entries()){
   const x=-side*(4.43+i*3.98),z=edge-4.73+i*(containers.length>1?1.67:.74),radius=1.56+r()*.26
   heap(ctx,x,z,radius,kind,r)
   rect('stock',x,z,radius*2,radius*1.74)
 }
 // Keep the full 2.58-wide top clear of the longest rebar and the reels.
 const benchX=side*(half-1.75)
 toolBench(ctx,benchX,edge-2.63)
 rect('stock',benchX,edge-2.56,2.57,1.34)
 if(frame&&pit){
   const X=side*10.26
   cement(ctx,X,edge-2.24,r)
   cableDrum(ctx,X+side*1.36,0,edge-3.11)
   cableDrum(ctx,X+side*1.49,0,edge-1.79,.84)
   rect('stock',X+side*.75,edge-2.49,3.02,2.38)
 }else{
   const X=-side*(half-1.39)
   cableDrum(ctx,X,0,-5.31)
   cableDrum(ctx,X,0,-3.97,.85)
   rect('stock',X,-4.64,1.24,2.62)
 }
 for(let j=0;j<4;j++){
   const x=-side*((containers.length>1?10.98:5.21)+1.18*j),z=edge-1.36-r()*.25
   crate(ctx,x,0,z,.947,(r()-.5)*.194)
   if(j===1||j===3&&r()>.47)crate(ctx,x,.945,z,.836,.046)
   rect('stock',x,z,.97,.97)
 }
}
