import {metres,squareMetres,sceneUnits,dimensions,unitMetadata,unitsPerMetre} from '../../shared/units.js'
// Draw in local wall coordinates, facing the doorway from outside.
function slideSymbol(ctx,w,motion,ink){
 ctx.save()
 if(motion==='slide-left')ctx.scale(-1,1)
 ctx.fillStyle=ink
 ctx.fillRect(-w/2,-.16,w,.052)
 ctx.beginPath()
 ctx.moveTo(-w*.32,.18);ctx.lineTo(w*.32,.18)
 ctx.moveTo(w*.18,.08);ctx.lineTo(w*.32,.18);ctx.lineTo(w*.18,.28)
 ctx.strokeStyle=ink;ctx.lineWidth=.035;ctx.stroke()
 ctx.restore()
}

// Schematic ground floor in plot metres, using the same wall and opening coordinates as the model.
export function floorPlan(p,index=0){
 if(p.floorPlans?.length)return customPlan(p,p.floorPlans[index])
 const c=document.createElement('canvas'),ctx=c.getContext('2d')
 const {w,d,x,z,entry,apartments:{units,core,floors}}=p
 const ink='#254941',paper='#f7f5ee',fx=x+entry,back=z-d/2,front=z+d/2
 c.width=1800;c.height=Math.ceil(1800*(d+3.2)/(w+1.6))
 const scale=c.width/(w+1.6)
 ctx.scale(scale,scale);ctx.translate(w/2+.8-x,1.7-back)
 ctx.textAlign='center';ctx.textBaseline='middle'
 function label(text,x,z,size=.32,color=ink){
   ctx.fillStyle=color;ctx.font='600 '+(size*100)+'px Segoe UI, sans-serif'
   ctx.save();ctx.translate(x,z);ctx.scale(.01,.01);ctx.fillText(text,0,0);ctx.restore()
 }
 function rect(x,z,w,d,fill,border=0){
   ctx.fillStyle=fill;ctx.fillRect(x,z,w,d)
   if(border){ctx.strokeStyle=ink;ctx.lineWidth=border;ctx.strokeRect(x,z,w,d)}
 }
 function door(x,z,width,side=false,motion){
   ctx.save();ctx.translate(x,z)
   if(side)ctx.rotate(side*Math.PI/2)
   rect(-width/2,-.14,width,.28,paper)
   if(motion==='slide-left'||motion==='slide-right'){
     slideSymbol(ctx,width,motion,ink)
     ctx.restore();return
   }
   rect(-width/2,-width,.045,width,ink)
   ctx.strokeStyle='#79938b';ctx.lineWidth=.023;ctx.beginPath()
   ctx.arc(-width/2,0,width,-Math.PI/2,0);ctx.stroke();ctx.restore()
 }
 const colors={bedroom:'#d8e5da',hall:'#f4dfbf',kitchen:'#eed0b7',bathroom:'#c8dfe8',passage:paper}
 rect(fx-core/2,back,core,d,'#e1e3dc',.1)
 for(const {rooms,dir} of units){
   let area=0
   for(const [name,[a,b,u,v]] of Object.entries(rooms)){
     area+=(u-a)*(v-b)
     rect(a,b,u-a,v-b,colors[name],.085)
     label(name[0].toUpperCase()+name.slice(1),(a+u)/2,(b+v)/2-.12,name==='passage'?.26:.34)
     if(name!=='passage')label(metres(u-a).toFixed(1)+' × '+metres(v-b).toFixed(1)+' m',(a+u)/2,(b+v)/2+.32,.235,'#506860')
   }
   const inner=fx+dir*core/2,outer=x+dir*w/2
   label('Flat '+(dir<0?'A':'B')+'   ·   '+Math.round(squareMetres(area))+' m²',(inner+outer)/2,back-.8,.43)
   door(inner+dir*1.46,back+3.5,.84)
   door(inner+dir*3.42,back+3.5,.88)
   rect(inner+dir*1.5-.71,back+4.67,1.42,.16,paper)
   rect(outer-dir*2.7-.09,back+5.25,.18,1.17,paper)
   door(inner,back+5.43,1.05,dir)
 }
 rect(fx-1.4,back+.23,2.8,3.97,'#f6f4eb',.06)
 for(let i=0;i<=9;i++)rect(fx-1.4,back+1.5+i*.3,2.8,.032,'#81918b')
 rect(fx-.035,back+1.5,.07,2.7,ink)
 label('Stairs',fx,back+.87)
 label('Lobby',fx,front-2.34,.38)
 for(const o of p.holes.filter(o=>o.block===p.blocks[0].name)){
   if(o.kind==='door'){door(fx,front,o.w,false,o.motion);continue}
   const side=['left','right'].includes(o.face),reverse=['back','right'].includes(o.face)
   const coord=o.u*(reverse?-1:1)
   const cx=side?x+(o.face==='left'?-1:1)*w/2:x+coord
   const cz=side?z+coord:o.face==='front'?front:back
   ctx.save();ctx.translate(cx,cz);if(side)ctx.rotate(side*Math.PI/2)
   rect(-o.w/2,-.09,o.w,.18,o.room==='bathroom'?'#67b4bc':'#ffffff',.04)
   ctx.restore()
 }
 label('Ground floor   ·   '+floors*2+' flats in total   ·   Street side',x,front+.78,.36)
 return c
}

// Drop-in modules supply room layouts in block coordinates. Read outside
// openings from the model so edits to a facade also move the plan symbols.
function customPlan(p,level){
 const blocks=p.blocks.filter(b=>(b.base||0)===level.base)
 const rooms=level.rooms
 const bounds=[...rooms.map(r=>r.rect),...(level.fixtures||[]).map(f=>f.rect),...blocks.map(b=>[b.x-b.w/2,b.z-b.d/2,b.x+b.w/2,b.z+b.d/2])]
 const left=Math.min(...bounds.map(r=>r[0])),back=Math.min(...bounds.map(r=>r[1]))
 const right=Math.max(...bounds.map(r=>r[2])),front=Math.max(...bounds.map(r=>r[3]))
 const c=document.createElement('canvas'),ctx=c.getContext('2d')
 const w=right-left,d=front-back,scale=2000/Math.max(w+1.6,d+2.8)
 c.width=Math.ceil((w+1.6)*scale);c.height=Math.ceil((d+2.8)*scale)
 c.setAttribute('aria-label',level.name+' · '+rooms.map(r=>r.name).join(', '))
 ctx.scale(scale,scale);ctx.translate(.8-left,1.55-back)
 const ink='#213f3c',paper='#f7f5ee'
 const colors={public:'#f8dda7',private:'#d0e6d6',work:'#f0bfa5',service:'#badfe5',
   circulation:'#f5f1de',outdoor:'#c3dfb0',storage:'#ded4eb'}
 function box(x,z,w,d,color,line=0){
   ctx.fillStyle=color;ctx.fillRect(x,z,w,d)
   if(line){ctx.strokeStyle=ink;ctx.lineWidth=line;ctx.strokeRect(x,z,w,d)}
 }
 function text(name,x,z,size,max,color=ink){
   ctx.save();ctx.translate(x,z);ctx.scale(.01,.01)
   ctx.fillStyle=color;ctx.font='600 '+(size*100)+'px Segoe UI, sans-serif'
   ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillText(name,0,0,100*max);ctx.restore()
 }
 for(const {rect:[a,b,u,v],use,polygon} of rooms){
   if(!polygon){box(a,b,u-a,v-b,colors[use]||paper,.085);continue}
   ctx.beginPath()
   for(const [x,z] of polygon)ctx.lineTo(x,z)
   ctx.closePath()
   ctx.fillStyle=colors[use]||paper;ctx.fill()
   ctx.lineWidth=.085;ctx.strokeStyle=ink;ctx.stroke()
 }
 for(const {rect:[a,b,u,v],kind,name,arrow} of level.fixtures||[]){
   const width=u-a,depth=v-b
   box(a,b,width,depth,kind==='counter'?'#bf8867':'#fffaf0',.035)
   if(level.walls&&kind==='stairs'){
     // Both runs meet at the rear half landing. The arrow points along
     // the route from the selected floor to the other one.
     const mid=(a+u)/2,dir=level.base?-1:1
     for(let i=0;i<8;i++)box(a,v-2+i*.25,width,.018,'#879891')
     box(mid-.02,v-2,.04,2,ink)
     const from=mid-dir*width/4,to=mid+dir*width/4
     ctx.beginPath()
     ctx.moveTo(from,v-.16);ctx.lineTo(from,b+.66)
     ctx.lineTo(to,b+.66);ctx.lineTo(to,v-.16)
     ctx.moveTo(to-.14,v-.41);ctx.lineTo(to,v-.16);ctx.lineTo(to+.14,v-.41)
     ctx.lineWidth=.045;ctx.strokeStyle=ink;ctx.stroke()
     text(name,mid,b+.32,.28,width-.24)
     continue
   }
   if(kind==='stairs'||kind==='shelf'){
     const across=width>depth,n=kind==='stairs'?10:4
     for(let i=1;i<n;i++){
       if(across)box(a+i*width/n,b,.025,depth,'#778c86')
       else box(a,b+i*depth/n,width,.025,'#778c86')
     }
   }
   if(kind==='stairs'&&arrow){
     const [ax,az]=arrow,cx=(a+u)/2,cz=(b+v)/2,half=(az?depth:width)*.34
     const sx=cx-ax*half,sz=cz-az*half,ex=cx+ax*half,ez=cz+az*half
     ctx.strokeStyle=ink;ctx.lineWidth=.055;ctx.lineCap='round'
     ctx.beginPath();ctx.moveTo(sx,sz);ctx.lineTo(ex,ez)
     ctx.moveTo(ex-ax*.25-az*.17,ez-az*.25+ax*.17);ctx.lineTo(ex,ez)
     ctx.lineTo(ex-ax*.25+az*.17,ez-az*.25-ax*.17);ctx.stroke();ctx.lineCap='butt'
     if(name)box(cx-.34,cz-.21,.68,.42,'#fffaf0')
   }
   if(name){
     ctx.save();ctx.translate((a+u)/2,(b+v)/2)
     if(depth>width)ctx.rotate(-Math.PI/2)
     text(name,0,0,Math.min(.23,width*.6,depth*.6),Math.max(width,depth)*.91)
     ctx.restore()
   }
 }
 for(const {name,rect:[a,b,u,v],label,polygon,use} of rooms){
   const [x,z]=label||[(a+u)/2,(b+v)/2]
   const span=Math.min(x-a,u-x)*1.85
   const dims=!polygon&&v-b>1.25&&span>1.6&&(!level.walls||use!=='circulation')
   text(name,x,z-(dims?.16:0),.34,span)
   if(dims)text(metres(u-a).toFixed(1)+' × '+metres(v-b).toFixed(1)+' m',x,z+.22,.225,span,'#475f5b')
 }
 function mark({x,z,face,w,open,kind,room,motion,hinge=-1,swing=1}){
   ctx.save();ctx.translate(x,z)
   ctx.rotate(({front:0,left:1,back:2,right:-1})[face]*Math.PI/2)
   box(-w/2,-.068,w,.136,paper)
   if(kind==='window'||kind==='garage'){
     box(-w/2,-.065,w,.13,kind==='garage'?'#819a95':room==='bathroom'?'#65b9cc':'#fff',.03)
   }else if(motion==='slide-left'||motion==='slide-right'){
     slideSymbol(ctx,w,motion,ink)
   }else if(!open){
     if(hinge===-1&&swing===1){
       box(-w/2,-w,.04,w,ink)
       ctx.beginPath();ctx.arc(-w/2,0,w,-Math.PI/2,0)
       ctx.strokeStyle='#607873';ctx.lineWidth=.025;ctx.stroke()
     }else{
       const hx=hinge*w/2
       if(swing===1)box(hx-.02,-w,.04,w,ink)
       else box(hx-.02,0,.04,w,ink)
       ctx.beginPath();ctx.arc(hx,0,w,hinge===-1?0:Math.PI,swing===1?-Math.PI/2:Math.PI/2,hinge!==swing)
       ctx.strokeStyle='#607873';ctx.lineWidth=.025;ctx.stroke()
     }
   }
   ctx.restore()
 }
 for(const opening of level.doors||[])mark(opening)
 for(const b of blocks)for(const o of p.holes.filter(o=>o.block===b.name)){
   const x=b.x+({left:-b.w/2,right:b.w/2,front:o.u,back:-o.u})[o.face]
   const z=b.z+({left:o.u,right:-o.u,front:b.d/2,back:-b.d/2})[o.face]
   mark({...o,x,z})
 }
 text(level.name,(left+right)/2,back-.8,.48,w)
 text('Street side   ·   Dimensions in metres',(left+right)/2,front+.72,.3,w)
 return c
}
