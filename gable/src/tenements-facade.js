// Facade dressing for tenements. Everything here lives in a side's local
// frame: u runs along the wall, y is absolute height and out projects outward.
export function decorateTenement(ctx){
 const {p,t,exposed,w,d,height,groundH,storey,side,entry,frame,trim,panel,strut,pipe,cone,ball,disc,ring,sign,holes,free}=ctx
 const {frontUse}=t
 const G=p.blocks[0]
 const adjacent={front:['left','right'],back:['right','left'],left:['back','front'],right:['front','back']}
 const spanOf=s=>s==='left'||s==='right'?d:w
 const signBaseline=height-.70

 function flowerBox(fr,o,wide=.82){
  const fw=o.w*wide,y=o.y-.31,zc=.27
  trim(fr,'Flower box','wood',o.u,y,zc,fw,.2,.26)
  trim(fr,'Box liner','inside',o.u,y+.096,zc,fw-.08,.012,.19)
  const n=Math.max(3,Math.round(fw/.23))
  for(let i=0;i<n;i++){
   const u=o.u-fw/2+.11+i*(fw-.22)/(n-1)
   const salt=Math.abs(Math.sin((u+o.base)*12.7+o.y*3.3+i*1.7))
   ball(fr,'Foliage',salt>.5?'leaf':'lime',u,y+.15+salt*.05,zc+.02,.075+.045*salt,7)
   if((i+Math.round(salt*5))%3===0)ball(fr,'Bloom','flower',u+.035,y+.23+salt*.04,zc+.055,.046,6)
  }
  for(const s of [-1,1])trim(fr,'Box strap','iron',o.u+s*(fw/2-.1),y+.02,zc+.14,.034,.24,.022)
 }
 function airUnit(fr,o){
  const u=o.u,y=o.y+o.h*.24,zc=.25
  trim(fr,'Air cabinet','panel',u,y,zc,.68,.43,.5)
  trim(fr,'Air grille','iron',u,y+.02,zc+.253,.56,.3,.018)
  for(let i=0;i<5;i++)trim(fr,'Vent louver','zinc',u,y-.075+i*.058,zc+.267,.52,.024,.02)
  for(const s of [-1,1])trim(fr,'AC bracket','iron',u+s*.25,y-.245,zc-.02,.05,.05,.5)
  trim(fr,'AC strap','iron',u,y+.235,zc+.02,.72,.035,.54)
  pipe(fr,'Condensate','zinc',u+.31,y-.32,zc+.02,.018,.52,6)
 }
 function windowGuard(fr,o){
  const y0=Math.max(.16,o.y-.07),y1=o.y+o.h+.07,zc=.155
  const n=Math.max(3,Math.round(o.w/.3))
  for(let i=0;i<=n;i++)trim(fr,'Window bar','iron',o.u-o.w/2+i*(o.w/n),(y0+y1)/2,zc,.03,y1-y0,.03)
  for(const y of [y0+.02,(y0+y1)/2,y1-.02])trim(fr,'Window bar','iron',o.u,y,zc+.025,o.w+.12,.034,.034)
 }
 // Each physical corner gets one pipe. Front and back own their corners while
 // exposed; sides take over the corner when the end wall is joined.
 function downpipe(fr,s,span){
  for(const dir of [-1,1]){
   const a=adjacent[s][dir<0?0:1]
   if((s==='left'||s==='right')&&exposed(a))continue
   const edge=s==='left'||s==='right'?(exposed(a)?.74:.27):.15
   const u=dir*(span/2-edge),yTop=height+.06,yBot=.5,H=yTop-yBot,cy=(yTop+yBot)/2,r=s==='left'||s==='right'?.062:.046
   const out=s==='left'||s==='right'?.125:.07
   pipe(fr,'Downpipe','zinc',u,cy,out,r,H,8)
   trim(fr,'Hopper','zinc',u,yTop-.16,out+.03,.24,.28,.22)
   trim(fr,'Hopper mouth','iron',u,yTop-.02,out+.03,.3,.035,.28)
   for(const b of [G,...p.blocks.slice(1)]){
    const y=b.base?b.base+.36:.95
    trim(fr,'Pipe strap','iron',u,y,out,.16,.052,.18)
   }
   trim(fr,'Pipe shoe','zinc',u,.32,out+.06,.12,.22,.28).rotation.x=s==='left'||s==='right'?0:-.42
   trim(fr,'Splash block','stone',u,.035,out+.28,.3,.07,.46)
  }
 }

 for(const s of ['front','back','left','right']){
  if(!exposed(s))continue
  const fr=frame(s),span=spanOf(s),lo=-span/2,hi=span/2,narrow=s==='left'||s==='right'
  const leftEnd=exposed(adjacent[s][0])?lo+.62:lo,rightEnd=exposed(adjacent[s][1])?hi-.62:hi
  // Stone plinth around ground-floor doors and low openings.
  for(const [a,b] of free(s,leftEnd,rightEnd,0,.65,.13)){
   if(b-a<.08)continue
   trim(fr,'Plinth','stone',(a+b)/2,.285,.045,b-a,.57,.09)
   trim(fr,'Plinth cap','stone',(a+b)/2,.6,.06,b-a,.085,.15)
   for(const y of [.2,.41])trim(fr,'Rustication joint','edge',(a+b)/2,y,.092,b-a,.022,.012)
   const cuts=Math.max(1,Math.round((b-a)/1.25))
   for(let i=1;i<cuts;i++)trim(fr,'Rustication joint','edge',a+i*(b-a)/cuts,.3,.092,.022,.5,.012)
  }
  // Stone belt courses mark every upper storey.
  for(const b of p.blocks.slice(1)){
   const y=b.base+.075
   for(const [a,c] of free(s,leftEnd,rightEnd,y-.08,y+.08,.16)){
    trim(fr,'Belt course','stone',(a+c)/2,y,.05,c-a,.16,.13)
    trim(fr,'Belt shadow','edge',(a+c)/2,y-.076,.062,c-a,.03,.075)
   }
  }
  // Alternating stone quoins wrap the corners of the narrow side elevations.
  if(narrow)for(const dir of [-1,1]){
   if(!exposed(adjacent[s][dir<0?0:1]))continue
   const start=.7,yTop=height-1.02
   const count=Math.max(1,Math.floor((yTop-start)/.385))
   for(let i=0;i<count;i++){
    const wide=i%2===0,width=wide?.56:.34
    trim(fr,'Quoin','stone',dir*(span/2-width/2-.012),start+i*.385+.17,wide?.05:.038,width,.33,wide?.1:.076)
   }
  }
  // Window hoods, sills, spandrels, guards, AC units and flower boxes.
  for(const [idx,o] of holes[s].entries()){
   if(o.kind!=='window')continue
   const shopWin=o.block===G&&s==='front'&&frontUse==='shop'&&o.style==='picture'
   if(shopWin){
    // Paneled bulkhead beneath each clear shop pane.
    trim(fr,'Bulkhead','stone',o.u,o.y/2-.01,.08,o.w+.1,o.y-.04,.16)
    trim(fr,'Bulkhead cap','stone',o.u,o.y-.035,.1,o.w+.18,.075,.21)
    const bays=Math.max(2,Math.round(o.w/.85))
    for(let j=0;j<bays;j++){
     const u=o.u-o.w/2+(j+.5)*o.w/bays,pw=o.w/bays-.14
     trim(fr,'Bulkhead panel','shutter',u,(o.y-.08)/2+.01,.165,pw,Math.max(.12,o.y-.22),.035)
     trim(fr,'Bulkhead bead','trim',u,(o.y-.08)/2+.01,.188,pw+.06,.04,.03)
    }
    trim(fr,'Shop lintel','iron',o.u,o.y+o.h+.13,.06,o.w+.18,.2,.16)
    continue
   }
   // A header course over every non-picture window.
   const head=o.y+o.h
   trim(fr,'Window hood','stone',o.u,head+.245,.08,o.w+.5,.15,.22)
   trim(fr,'Hood drip','stone',o.u,head+.185,.055,o.w+.64,.055,.12)
   if(s==='front'||s==='back')trim(fr,'Keystone','stone',o.u,head+.245,.13,.2,.24,.17)
   for(const dir of [-1,1])trim(fr,'Sill corbel','stone',o.u+dir*(o.w/2+.09),o.y-.2,.07,.15,.17,.15)
   trim(fr,'Sill ledge','stone',o.u,o.y-.14,.05,o.w+.4,.06,.13)
   if(o.base>0&&o.y>.7){
    // Recessed decorative apron below the sill.
    trim(fr,'Apron panel','stone',o.u,o.y-.36,.03,Math.min(o.w-.06,.86),.22,.06)
    trim(fr,'Apron inset','brick',o.u,o.y-.36,.066,Math.min(o.w-.3,.62),.12,.02)
   }
   if(o.block===G&&head<2.45&&!o.clear){
    windowGuard(fr,o)
    if(s==='front'&&frontUse==='flat'&&o.y>.6)flowerBox(fr,{...o,y:o.y+.16},.74)
   }
   if(o.base>0&&o.room!=='bathroom'){
    const hsh=Math.abs(Math.round(o.u*97+o.base*53+o.y*31+s.charCodeAt(0)*17+idx*29))
    if(hsh%7===0)airUnit(fr,o)
    else if(hsh%7===1&&s!=='back')flowerBox(fr,o,.8)
   }
  }
  downpipe(fr,s,span)
  // ---- bracketed cornice, frieze and parapet ----
  trim(fr,'Frieze','trim',0,height-.50,.05,span-.24,.3,.1)
  for(const dir of [-1,1]){
   if(!exposed(adjacent[s][dir<0?0:1]))continue
   trim(fr,'Frieze return','trim',dir*(span/2-.18),height-.50,.15,.2,.34,.3)
  }
  trim(fr,'Bed mould','trim',0,height-.275,.11,span,.115,.23)
  const dentils=Math.max(2,Math.floor((span-.3)/.45))
  for(let i=0;i<=dentils;i++){
   const u=lo+.15+i*(span-.3)/dentils
   trim(fr,'Corbel','trim',u,height-.39,.2,.17,.2,.25)
  }
  trim(fr,'Cornice','trim',0,height-.105,.29,span,.21,.58)
  trim(fr,'Cornice bead','edge',0,height+.008,.52,span,.025,.06)
  // Parapet and stone coping, with capped end piers on open corners.
  trim(fr,'Parapet','brick',0,height+.45,-.11,span-.14,.9,.24)
  trim(fr,'Coping','stone',0,height+.945,-.09,span-.04,.11,.4)
  trim(fr,'Coping step','edge',0,height+.9,-.24,span-.04,.05,.08)
  for(const dir of [-1,1]){
   if(!exposed(adjacent[s][dir<0?0:1]))continue
   const u=dir*(span/2-.3)
   trim(fr,'Parapet pier','brick',u,height+.55,-.06,.4,1.1,.36)
   trim(fr,'Pier cap','stone',u,height+1.14,-.06,.48,.1,.44)
  }
 }

 // ---- rear service door and utility fittings ----
 if(exposed('back')){
  const fr=frame('back'),span=d
  const door=holes.back.find(o=>o.block===G.name&&o.kind==='door')
  if(door){
   trim(fr,'Rear door hood','trim',door.u,door.y+door.h+.22,.25,door.w+.54,.09,.5)
   for(const dir of [-1,1])strut(fr,'Hood bracket','iron',[door.u+dir*.42,door.y+door.h+.16,.03],[door.u+dir*.42,door.y+door.h+.2,.46],.04)
   trim(fr,'Rear step','stone',door.u,.045,.26,door.w+.72,.09,.5)
   trim(fr,'Rear step','stone',door.u,.02,.56,door.w+.96,.04,.24)
   trim(fr,'Rear door light','light',door.u,door.y+door.h+.14,.31,.34,.06,.12)
   trim(fr,'Rear sconce','iron',door.u+.96,2.08,.1,.15,.34,.11)
   trim(fr,'Rear sconce glass','light',door.u+.96,2.08,.165,.1,.23,.07)
   // Recycling bin beside the service door.
   const bu=Math.max(-span/2+.62,Math.min(span/2-.62,door.u+(door.u>0?-1:1)*1.05))
   trim(fr,'Refuse bin','shutter',bu,.44,.3,.58,.82,.52)
   trim(fr,'Bin lid','iron',bu,.9,.29,.64,.07,.58)
   trim(fr,'Bin handle','zinc',bu,.86,.56,.24,.045,.05)
  }
  for(const [a,c] of free('back',-span/2,span/2,.68,.78,.14)){
   if(c-a>1.1)trim(fr,'String course','stone',(a+c)/2,.73,.055,c-a,.085,.13)
  }
 }
 for(const s of ['left','right']){
  if(!exposed(s))continue
  const fr=frame(s),span=d
  // Electric meters and a service conduit on both side elevations.
  const u=s==='left'?-(span/2-1.15):(span/2-1.15)
  trim(fr,'Meter cabinet','zinc',u,1.36,.1,.46,.62,.17)
  trim(fr,'Meter door','panel',u,1.4,.195,.36,.46,.03)
  trim(fr,'Meter latch','gold',u+.12,1.36,.22,.05,.07,.03)
  pipe(fr,'Service conduit','zinc',u+.14,height*.5+.3,.065,.028,height-1.1,6)
  for(const b of [G,...p.blocks.slice(1)])trim(fr,'Conduit strap','iron',u+.14,b.base?b.base+.42:1.1,.07,.09,.045,.09)
  for(const [a,c] of free(s,-span/2,span/2,.7,.8,.14))
   if(c-a>1.2)trim(fr,'String course','stone',(a+c)/2,.75,.05,c-a,.09,.12)
  // Wall lantern over the meter cabinet.
  trim(fr,'Side lantern','iron',u,2.3,.09,.14,.3,.11)
  trim(fr,'Side lantern glass','light',u,2.3,.15,.09,.2,.065)
 }

 // ---- main entrance portal, canopy, sconces and intercom ----
 if(exposed('front')){
  const fr=frame('front'),span=w
  const main=holes.front.find(o=>o.block===G.name&&o.kind==='door'&&o.room==='lobby')
  const u=main?main.u:entry,mw=main?main.w:1.36,mh=main?main.h:2.34
  for(const dir of [-1,1]){
   const pu=u+dir*(mw/2+.33)
   trim(fr,'Portal pier','stone',pu,(mh+.28)/2,.115,.33,mh+.28,.25)
   trim(fr,'Portal base','stone',pu,.23,.165,.42,.46,.33)
   trim(fr,'Portal capital','stone',pu,mh+.35,.2,.44,.15,.36)
   trim(fr,'Portal sconce','iron',u+dir*(mw/2+.9),2.02,.09,.16,.36,.12)
   trim(fr,'Portal sconce light','light',u+dir*(mw/2+.9),2.02,.155,.105,.24,.075)
  }
  trim(fr,'Portal head','stone',u,mh+.48,.17,mw+1.36,.27,.34)
  trim(fr,'Portal cornice','trim',u,mh+.665,.24,mw+1.58,.09,.48)
  trim(fr,'Portal drop','stone',u,mh+.28,.3,.26,.24,.09)
  // Carved street number on the lintel.
  trim(fr,'House tablet','shutter',u,mh+.475,.35,.5,.16,.03)
  // Stoop, canopy and entrance mat.
  trim(fr,'Entrance step','stone',u,.03,.26,mw+1.02,.06,.52)
  trim(fr,'Entrance step','stone',u,.015,.6,mw+1.24,.03,.3)
  trim(fr,'Lobby canopy','trim',u,mh+.62,.52,mw+1.62,.11,1.04)
  trim(fr,'Canopy lip','accent',u,mh+.61,1.05,mw+1.68,.12,.06)
  trim(fr,'Canopy light','light',u,mh+.555,.47,mw-.48,.025,.12)
  for(const dir of [-1,1]){
   const uu=u+dir*(mw/2+.2)
   strut(fr,'Canopy bracket','iron',[uu,mh+.2,.03],[uu,mh+.59,.92],.055)
   trim(fr,'Canopy bracket foot','iron',uu,mh+.24,.075,.16,.22,.12)
  }
  trim(fr,'Doormat','shutter',u,.083,.48,mw+.1,.026,.62)
  // Intercom and tenant directory on the wall beside the entrance.
  const want=u+(u>0?-1:1)*2.0
  const spans=free('front',-span/2,span/2,1.15,2.35,.12)
  let best=null
  for(const [a,b] of spans){
   const cand=Math.max(a+.22,Math.min(b-.22,want))
   if(!best||Math.abs(cand-want)<Math.abs(best-want))best=cand
  }
  if(best!==null&&Math.abs(best-u)>1.5){
   const ix=best
   trim(fr,'Intercom','iron',ix,1.44,.055,.24,.38,.07)
   trim(fr,'Intercom plate','panel',ix,1.5,.095,.17,.2,.02)
   for(let r=0;r<3;r++)for(let c=0;c<2;c++)trim(fr,'Intercom button','gold',ix+(c?.04:-.04),1.45-r*.055,.11,.026,.028,.02)
   trim(fr,'Directory','wood',ix,2.02,.06,.34,.4,.07)
   trim(fr,'Directory list','trim',ix,2.02,.1,.26,.31,.018)
   for(let r=0;r<4;r++)trim(fr,'Directory line','iron',ix,2.14-r*.07,.112,.2,.02,.012)
  }
 }

 // ---- ground-floor front treatments and signs ----
 if(exposed('front')){
  const fr=frame('front'),span=w
  const oL=Math.min(t.other[0],t.other[1]),oR=Math.max(t.other[0],t.other[1]),cx=(oL+oR)/2,ow=oR-oL
  if(frontUse==='flat'){
   for(const [a,c] of free('front',-span/2,span/2,groundH-.46,groundH-.2,.16))
    trim(fr,'Storefront course','stone',(a+c)/2,groundH-.34,.075,c-a,.2,.16)
   // Low stone cheek walls frame the stoop.
   for(const dir of [-1,1]){
    const cu=entry+dir*1.12
    trim(fr,'Stoop cheek','stone',cu,.29,.33,.22,.56,.62)
    trim(fr,'Stoop cheek cap','stone',cu,.6,.33,.3,.075,.7)
   }
  }else if(frontUse==='shop'){
   // Painted fascia and lettering over the storefront.
   trim(fr,'Shop fascia','accent',cx,2.97,.17,ow+.34,.62,.3)
   trim(fr,'Fascia bead','trim',cx,3.3,.21,ow+.42,.07,.38)
   trim(fr,'Fascia bead','trim',cx,2.64,.21,ow+.42,.065,.38)
   trim(fr,'Fascia panel','shutter',cx,2.97,.325,ow+.05,.46,.025)
   sign(fr,t.sign,cx,2.815,.35,.36,'gold',.058,1.42)
   for(const du of [-1,1])for(const sgn of [-1,1])
    trim(fr,'Fascia rivet','gold',cx+du*(ow/2-.05)+sgn*.13,2.97,.345,.05,.05,.02)
   // Canvas awning with alternating stripes on the storefront option.
   if(t.awning){
    const a0=oL+.22,a1=oR-.22,aw=a1-a0,n=Math.max(6,Math.round(aw/.4)),sw=aw/n
    for(let i=0;i<n;i++){
     const uc=a0+(i+.5)*sw,k=i%2?'trim':'accent'
     const cloth=trim(fr,'Shop awning',k,uc,2.41,.49,sw+.006,.055,1.07)
     cloth.rotation.x=.37
     trim(fr,'Valance',k,uc,2.13,1.015,sw+.006,.2,.04)
     trim(fr,'Valance hem','edge',uc,2.035,1.02,sw+.006,.028,.05)
    }
    trim(fr,'Awning rail','iron',cx,2.635,.035,aw+.12,.065,.07)
    for(const uu of [a0+.06,cx,a1-.06])
     strut(fr,'Awning arm','iron',[uu,2.02,.03],[uu,2.36,.94],.045)
   }
   // Gooseneck lamps over the fascia.
   for(const du of [-1,1]){
    const lu=cx+du*Math.min(2.4,ow*.3)
    trim(fr,'Gooseneck arm','iron',lu,groundH-.12,.2,.055,.055,.46)
    cone(fr,'Gooseneck shade','iron',lu,groundH-.18,.46,.18,.16,12).rotation.x=Math.PI
    ball(fr,'Gooseneck bulb','light',lu,groundH-.285,.46,.075,7)
   }
   // Painted sandwich board on the pavement in front of the shop.
   const bsu=Math.max(oL+.8,Math.min(oR-.8,t.shopDoorX+(t.shopDoorX>cx?-.5:.5)))
   for(const dir of [-1,1]){
    const bd=trim(fr,'A-board','shutter',bsu,.335,.44+dir*.092,.56,.7,.045)
    bd.rotation.x=-dir*.27
   }
   for(let r=0;r<3;r++){
    const ln=trim(fr,'A-board text',r?'trim':'gold',bsu,.26+r*.095,.44+.188,.4-r*.07,.035,.02)
    ln.rotation.x=-.27
   }
  }else if(frontUse==='workshop'){
   // Steel lintel, corrugated canopy and branded board over the old loft.
   const sh=holes.front.find(o=>o.block===G.name&&o.kind==='garage')
   if(sh){
    trim(fr,'Steel lintel','iron',sh.u,sh.y+sh.h+.12,.075,sh.w+.6,.2,.2)
    const can=trim(fr,'Canopy','zinc',sh.u,sh.y+sh.h+.3,.38,sh.w+.46,.075,.76)
    can.rotation.x=.13
    for(const dir of [-1,1])strut(fr,'Canopy strut','iron',[sh.u+dir*(sh.w/2+.1),sh.y+sh.h+.06,.03],[sh.u+dir*(sh.w/2+.1),sh.y+sh.h+.28,.7],.045)
    for(let i=0;i<7;i++)trim(fr,'Corrugation','zinc',sh.u-sh.w/2+.16+i*(sh.w-.32)/6,sh.y+sh.h+.34,.73,.045,.035,.05)
    trim(fr,'Garage light','light',sh.u,sh.y+sh.h+.24,.36,.72,.035,.14)
    // Hazard stripes beside the shutter.
    for(const dir of [-1,1])for(let j=0;j<4;j++){
     const st=trim(fr,'Hazard stripe',j%2?'trim':'accent',sh.u+dir*(sh.w/2+.19),.42+j*.36,.035,.14,.3,.03)
     st.rotation.z=dir*.42
    }
   }
   // Brand board sits on the clear pier between the shutter and the side door.
   const ped=holes.front.find(o=>o.block===G.name&&o.kind==='door'&&o.room==='workshop')
   const a0=sh?sh.u+sh.w/2+.34:oL+.4,b0=ped?ped.u-ped.w/2-.34:oR-.4
   const bw=Math.min(4.6,Math.max(2.4,b0-a0-.2)),bx=Math.max(-span/2+.7,Math.min(span/2-.7,(a0+b0)/2))
   const by=groundH-.37
   trim(fr,'Brand board','shutter',bx,by,.13,bw,.52,.18)
   for(const yy of [by+.26,by-.26])trim(fr,'Brand plate','iron',bx,yy,.23,bw+.04,.035,.05)
   sign(fr,t.sign,bx,by-.155,.255,.32,'trim',.058,1.65)
   for(const du of [-1,1])trim(fr,'Brand rivet','gold',bx+du*(bw/2-.12),by,.25,.05,.44,.03)
   if(ped){
    trim(fr,'Door hood','trim',ped.u,ped.y+ped.h+.22,.23,ped.w+.5,.085,.46)
    for(const dir of [-1,1])strut(fr,'Hood bracket','iron',[ped.u+dir*.4,ped.y+ped.h+.15,.03],[ped.u+dir*.4,ped.y+ped.h+.2,.43],.038)
    trim(fr,'Door light','light',ped.u,ped.y+ped.h+.13,.3,.32,.045,.1)
    trim(fr,'Pedestrian mat','shutter',ped.u,.077,.42,ped.w+.08,.022,.5)
   }
  }
  // Carved frieze tablet carrying the building name.
  if(t.signPlace==='frieze'){
   const tw=2.9,ty=height-.535
   trim(fr,'Sign tablet','stone',0,ty,.105,tw,.36,.13)
   for(const yy of [ty+.2,ty-.2])trim(fr,'Tablet border','trim',0,yy,.15,tw+.08,.04,.085)
   for(const dd of [-1,1])trim(fr,'Tablet border','trim',dd*(tw/2+.02),ty,.15,.04,.36,.085)
   sign(fr,t.sign,0,ty-.17,.18,.34,'shutter',.05,1.48)
   for(const dd of [-1,1])for(const yy of [ty+.11,ty-.11])
    trim(fr,'Tablet rosette','gold',dd*(tw/2-.16),yy,.175,.07,.07,.035)
  }
  // Lofts carry their name on a small metal plaque beside the brand board,
  // and a roof-level sign frame.
  if(t.signPlace==='front'&&frontUse==='workshop'){
   const px=-w/2+.62
   trim(fr,'Loft plaque','gold',px,2.05,.07,.34,.26,.04)
   trim(fr,'Loft plaque field','shutter',px,2.05,.09,.27,.19,.02)
   sign(fr,t.sign,px,1.985,.105,.075,'gold',.025,1.35)
  }
 }

 // ---- fire escapes on the street and rear elevations ----
 if(exposed('front')||exposed('back')){
  const bays=t.bays,pitch=t.frontPitch
  const k=side>0?(bays.length>=5?1:0):(bays.length>=5?bays.length-3:bays.length-2)
  const uFire=(bays[k]+bays[k+1])/2
  const levels=p.blocks.slice(1)
  function escape(fr,uc,withLadder){
   const bw=Math.min(pitch*2+.5,w-1.3),half=bw/2,z0=.04,z1=1.04,zc=(z0+z1)/2
   for(const [li,b] of levels.entries()){
    const y=b.base+.13
    trim(fr,'Fire escape','iron',uc,y,zc,bw,.055,z1-z0)
    trim(fr,'Fire escape toe','iron',uc,y+.035,z1,bw,.13,.045)
    for(let i=0;i<6;i++){
     const u=uc-half+.12+i*(bw-.24)/5
     trim(fr,'Grate bar','shutter',u,y+.035,zc,.028,.024,z1-z0-.08)
    }
    for(const dir of [-1,1]){
     const u=uc+dir*(half-.24)
     strut(fr,'Fire escape bracket','iron',[u,y-.64,.03],[u,y-.02,z1-.1],.06)
     trim(fr,'Bracket foot','iron',u,y-.66,.055,.16,.24,.1)
    }
    // Balustrade around the open sides.
    const post=(u,z,yy=1.06,sz=.05)=>trim(fr,'Baluster post','iron',u,y+yy/2,z,sz,yy,sz)
    for(const dir of [-1,1]){
     const u=uc+dir*(half-.03)
     post(u,z1);post(u,z0+.07)
     for(const hh of [.54,1.03])trim(fr,'Handrail','iron',u,y+hh,zc,.05,.055,z1-z0)
     for(let j=1;j<=3;j++)trim(fr,'Baluster','iron',u,y+.52,z0+.07+j*(z1-z0-.07)/4,.032,1.0,.032)
    }
    for(const hh of [.56,1.03])trim(fr,'Handrail','iron',uc,y+hh,z1,bw,.055,.055)
    const count=Math.max(4,Math.round(bw/.3))
    for(let i=0;i<=count;i++){
     const u=uc-half+.05+i*(bw-.1)/count
     if(li===0&&withLadder&&Math.abs(u-(uc+bw*.19))<.16)continue
     trim(fr,'Baluster','iron',u,y+.53,z1,.032,1.0,.032)
    }
    // Counterweighted drop ladder hangs from the lowest balcony.
    if(li===0&&withLadder){
     const lx=uc+bw*.19,lw=.46,yTop=y+1.03,yBot=1.5,cy=(yTop+yBot)/2
     for(const dir of [-1,1]){
      trim(fr,'Drop ladder rail','iron',lx+dir*lw/2,cy,z1+.03,.045,yTop-yBot,.045)
      trim(fr,'Ladder hanger','iron',lx+dir*lw/2,y+1.06,z1,.05,.13,.11)
     }
     for(let j=0;j<Math.floor((yTop-yBot-.3)/.34);j++)
      trim(fr,'Drop ladder rung','iron',lx,yTop-.3-j*.34,z1+.035,lw,.034,.045)
     trim(fr,'Ladder weight','shutter',lx,yBot+.02,z1+.08,lw+.08,.1,.07)
     for(const dir of [-1,1])pipe(fr,'Ladder pulley','iron',lx+dir*lw/2,y+1.05,z1-.05,.055,.05,8)
    }
    // Inclined stair ladders zigzag between successive balconies.
    const next=levels[li+1]
    if(next){
     const dir=li%2?-1:1,run=Math.min(bw-.8,1.55)
     const ua=uc-dir*run/2,ub=uc+dir*run/2,yA=y+.14,yB=next.base+.13+.05
     for(const dz of [-.17,.17])
      strut(fr,'Ladder stringer','iron',[ua,yA,zc+dz],[ub,yB,zc+dz],.046)
     for(let j=0;j<9;j++){
      const tt=(j+.5)/9
      trim(fr,'Ladder rung','iron',ua+(ub-ua)*tt,yA+(yB-yA)*tt,zc,.28,.034,.32)
     }
     for(const uu of [ua,ub])trim(fr,'Ladder landing','iron',uu,yA+(yB-yA)*(uu===ua?0:1)+.02,zc,.36,.035,.4)
    }
   }
   // Wall anchors tying the whole ironwork to the brick.
   for(const b of levels){
    const y=b.base+.13
    for(const dir of [-1,1])trim(fr,'Fire escape anchor','iron',uc+dir*(half-.24),y+.86,.055,.11,.16,.07)
   }
  }
  // The shop awning fills the zone below the first balcony, so its escape
  // stays above the storefront without a hanging drop ladder through the canvas.
  if(exposed('front'))escape(frame('front'),uFire,!(frontUse==='shop'&&t.awning))
  if(t.fireStyle==='front-back'&&exposed('back'))escape(frame('back'),-uFire,true)
 }

 // ---- tall side mural on the reserved two-window elevation ----
 const muralSide=t.muralSide
 if(muralSide&&exposed(muralSide)){
  const fr=frame(muralSide)
  const y0=groundH+.66,y1=height-1.02,mh=y1-y0,cy=(y0+y1)/2,hw=1.3,o=.135
  const hw2=hw-.075,yb=y0+.075,mt=mh-.15
  panel(fr,'Mural ground','trim',[[-hw,y0,o],[hw,y0,o],[hw,y1,o],[-hw,y1,o]])
  panel(fr,'Mural sky','frost',[[-hw2,yb,o+.012],[hw2,yb,o+.012],[hw2,yb+mt,o+.012],[-hw2,yb+mt,o+.012]])
  const sunY=yb+mt*.77
  disc(fr,'Mural sun','gold',0,sunY,o+.02,.56,'z',28)
  ring(fr,'Mural halo','accent',0,sunY,o+.026,.7,.026,'z',32)
  for(let i=0;i<16;i++){
   const ang=i*Math.PI*2/16,len=.1+(i%2?.09:.03),r0=.78
   strut(fr,'Mural ray',i%3?'gold':'accent',
     [Math.cos(ang)*r0,sunY+Math.sin(ang)*r0,o+.02],
     [Math.cos(ang)*(r0+len),sunY+Math.sin(ang)*(r0+len),o+.02],.042)
  }
  // Birds in the open sky above the rooftops.
  for(const [u,v,sc] of [[-.76,.64,.24],[.66,.68,.19],[.5,.82,.14]]){
   const yy=yb+mt*v
   for(const dir of [-1,1]){
    const m=trim(fr,'Mural bird','shutter',u+dir*sc*.5,yy+sc*.16,o+.03,sc,.038,.016)
    m.rotation.z=-dir*.5
   }
  }
  // A church spire peeks out between the middle towers.
  const spTop=yb+mt*.6
  trim(fr,'Mural spire','roof',-0.225,spTop-mt*.12,o+.022,.12,mt*.24,.02)
  cone(fr,'Mural spire cap','shutter',-0.225,spTop+.16,o+.024,.12,.32,8)
  // Tower blocks and rooftop water tanks.
  const towers=[[-.93,.3,'shutter'],[-.46,.42,'accent'],[.01,.5,'trim'],[.48,.36,'shutter'],[.91,.24,'accent']]
  for(const [u,fh,k] of towers){
   const th=mt*fh,tw=.42,front=o+.028
   trim(fr,'Mural tower',k,u,yb+th/2,front,tw,th,.016)
   trim(fr,'Mural tower cap','shutter',u,yb+th+.035,front+.008,tw+.06,.05,.03)
   trim(fr,'Mural tower cornice','trim',u,yb+th-.1,front+.012,tw+.04,.045,.03)
   const rows=Math.max(2,Math.floor((th-.4)/.36)),step=(th-.42)/rows
   for(let r=0;r<rows;r++)for(let c=0;c<2;c++){
    const lit=(r*3+c*5+Math.round(u*17)+40)%5!==0
    trim(fr,'Mural window',lit?'gold':'light',u+(c?.092:-.092),yb+th-.32-r*step,front+.016,.062,.17,.014)
   }
   if(k==='trim'||k==='accent'){
    const ty=yb+th+.05
    for(const dx of [-.1,.1])trim(fr,'Mural tank leg','shutter',u+dx,ty+.09,front+.008,.028,.18,.028)
    trim(fr,'Mural water tank','shutter',u,ty+.27,front+.008,.28,.2,.04)
    cone(fr,'Mural tank roof','shutter',u,ty+.43,front+.008,.2,.13,10)
   }
  }
  // Layered hills and tiny houses along the foot of the wall.
  const hill=(k,pts,dz)=>{
   const poly=[[-hw2,yb,o+dz],[hw2,yb,o+dz],...pts.map(([u,v])=>[u,yb+mt*v,o+dz])]
   for(let i=1;i<poly.length-2;i++)panel(fr,'Mural hill',k,[poly[0],poly[i],poly[i+1]])
  }
  hill('accent',[[hw2,.2],[.7,.25],[.36,.17],[.04,.27],[-.3,.19],[-.7,.24],[-hw2,.17]],.02)
  hill('shutter',[[hw2,.1],[.8,.13],[.44,.08],[.06,.15],[-.34,.09],[-.74,.13],[-hw2,.09]],.032)
  for(const [u,v,wd,k] of [[-.92,.1,.24,'roof'],[-.5,.14,.26,'trim'],[-.06,.11,.24,'roof'],[.38,.13,.26,'shutter'],[.82,.1,.24,'roof']]){
   trim(fr,'Mural house',k,u,yb+mt*v+.11,o+.05,wd,.26,.014)
   trim(fr,'Mural roof','shutter',u,yb+mt*v+.25,o+.055,wd*.72,.055,.018)
   for(let j=0;j<3;j++)trim(fr,'Mural window','gold',u+(j-1)*wd*.24,yb+mt*v+.1,o+.062,.045,.09,.014)
  }
  // Raised border frame with inner and outer beads.
  for(const dd of [-1,1]){
   trim(fr,'Mural frame','shutter',dd*(hw+.04),cy,o+.02,.09,mh+.18,.11)
   trim(fr,'Mural frame','accent',dd*(hw-.055),cy,o+.03,.04,mh-.12,.03)
  }
  for(const yy of [y0-.045,y1+.045])trim(fr,'Mural frame','shutter',0,yy,o+.02,hw*2+.17,.09,.11)
  for(const yy of [y0+.045,y1-.045])trim(fr,'Mural frame','accent',0,yy,o+.03,hw*2-.13,.04,.03)
  trim(fr,'Mural plate','gold',hw-.6,y0-.045,o+.08,.3,.075,.025)
 }

 // ---- painted side sign on the laundry walk-up ----
 if(t.signPlace==='side'&&exposed(t.otherFace)){
  const fr=frame(t.otherFace)
  const y=groundH+storey*1.52
  trim(fr,'Ghost sign border','trim',0,y+.1,.03,3.8,.055,.035)
  trim(fr,'Ghost sign border','trim',0,y-.6,.03,3.8,.055,.035)
  for(const dd of [-1,1])trim(fr,'Ghost sign border','trim',dd*1.9,y-.25,.03,.055,.7,.035)
  sign(fr,t.sign,0,y-.48,.055,.36,'trim',.07,1.28)
  trim(fr,'Ghost underline','accent',0,y-.54,.05,3.5,.045,.03)
  ring(fr,'Soap ring','accent',0,y-1.02,.05,.34,.045)
  for(const [u,v,r] of [[-.48,-.82,.14],[.54,-.78,.11],[.66,-1.34,.09],[-.36,-1.42,.075]])
   ring(fr,'Soap bubble','trim',u,y+v,.04,r,.032)
  ring(fr,'Soap bubble','trim',0,y-1.02,.04,.2,.028)
 }
 function i2c(u){return u<-.4?'roof':u<.25?'trim':'shutter'}
}
