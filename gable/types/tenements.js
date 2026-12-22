(()=>{
// Dense urban walk-ups: brick tenements, converted lofts and storefront rows.
// The building fills its whole plot. Two sides can join neighbours in World Maker.
const palettes=[
 ['#8f4b3a','#423c38','#e2d8c6','#355f5b','#2e3335'],
 ['#7c4a3b','#3d4044','#d8cab5','#8e3b2d','#2b3033'],
 ['#a86a4b','#4a4846','#e6dac5','#2f5c68','#30363a'],
 ['#996752','#504640','#dfd4c1','#b06a2c','#2c3135'],
 ['#724638','#3a3b3f','#d2c6b2','#4f5f3a','#282c2f'],
 ['#ad7757','#473f3a','#e8dfcd','#7b3d36','#2f3437']
]
const concepts=[
 {kind:'loft',name:'Converted brick loft',floors:5,w:13.6,d:16.2,groundH:3.55,storey:3.12,
  frontUse:'workshop',windowStyle:'grid',doorStyle:'glass',sign:'LOFTS',signPlace:'front',
  roofStyle:'tank-hvac',fireStyle:'front',sideCols:[2,2],awning:0},
 {kind:'tenement',name:'Cold-water tenement',floors:6,w:11.2,d:16.8,groundH:3.45,storey:3.05,
  frontUse:'flat',windowStyle:'sash',doorStyle:'classic',sign:'ALTON',signPlace:'frieze',
  roofStyle:'tank',fireStyle:'front-back',sideCols:[2,3],awning:0},
 {kind:'row',name:'Storefront row house',floors:5,w:14.2,d:15.8,groundH:3.7,storey:3.12,
  frontUse:'shop',windowStyle:'transom',doorStyle:'glass',sign:'MARKET',signPlace:'shop',
  roofStyle:'vents',fireStyle:'front',sideCols:[2,2],awning:1},
 {kind:'railroad',name:'Railroad walk-up',floors:7,w:10.6,d:15.6,groundH:3.45,storey:3.02,
  frontUse:'flat',windowStyle:'sash',doorStyle:'classic',sign:'LAUNDRY',signPlace:'side',
  roofStyle:'tank-condensers',fireStyle:'front-back',sideCols:[2,2],awning:0}
]
const frontNames={workshop:['Bike workshop','work'],shop:['Corner shop','public'],flat:['Flat 1A','private']}
const rnd3=v=>Math.round(v*1000)/1000
function plan({slot,random:r,batchRandom:batch}){
  const c=concepts[slot%concepts.length]
  batch();batch();batch()
  const order=[0,1,2,3,4,5]
  for(let i=order.length-1;i>0;i--){const j=Math.floor(batch()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  const [wall,roof,trim,accent,shutter]=palettes[order[slot%order.length]]
  const w=rnd3(c.w+r()*.56-.22),d=rnd3(c.d+r()*.6-.24)
  const spineW=3.5,side=r()<.5?-1:1
  const sL=side>0?rnd3(w/2-spineW):-w/2,sR=side>0?w/2:rnd3(-w/2+spineW)
  const entry=rnd3((sL+sR)/2)
  const oL=side>0?-w/2:sR,oR=side>0?sL:w/2
  const back=-d/2,front=d/2
  const lobbyDepth=rnd3(c.frontUse==='shop'?3.8+r()*.25:3.6+r()*.3)
  const vestDepth=1.45
  const frontRoomDepth=rnd3(lobbyDepth+(c.frontUse==='flat'?.9+r()*.4:.65+r()*.25))
  const rearDepth=rnd3(4.5+r()*.45)
  const zLobby=rnd3(front-lobbyDepth),zVest=rnd3(back+vestDepth),zFront=rnd3(front-frontRoomDepth),zMidBack=rnd3(back+rearDepth)
  const lobby=[sL,zLobby,sR,front],hall=[sL,zVest,sR,zLobby],vestibule=[sL,back,sR,zVest]
  const frontRoom=[oL,zFront,oR,front],middleRoom=[oL,zMidBack,oR,zFront],rearRoom=[oL,back,oR,zMidBack]
  const midDepth=zFront-zMidBack
  const muralSide=c.sideCols[0]===2?(c.sideCols[1]===2&&r()<.5?'right':'left'):'right'
  const cols=sideName=>sideName===muralSide?2:c.sideCols[sideName==='left'?0:1]
  const colsFor=(name,n)=>{
    const span=d-.7
    if(n===2)return [rnd3(back+d*.27),rnd3(front-d*.27)]
    return [rnd3(back+d*.215),0,rnd3(front-d*.215)]
  }
  const leftZ=colsFor('left',cols('left')),rightZ=colsFor('right',cols('right'))
  const frontBays=Math.max(4,Math.round((w-1.3)/2.25))
  const bayMargin=.85,frontPitch=(w-2*bayMargin)/frontBays
  const bays=Array.from({length:frontBays},(_,j)=>rnd3(-w/2+bayMargin+frontPitch*(j+.5)))
  const stairW=1.12
  const stairX0=side>0?rnd3(sR-stairW):sL,stairX1=side>0?sR:rnd3(sL+stairW)
  const stairZ0=rnd3(zLobby-.62)
  const stairRect=[stairX0,zMidBack+1.1,stairX1,zLobby]
  const blocks=[],holes=[]
  const groundName='Ground'
  blocks.push({name:groundName,x:0,z:0,w,d,h:c.groundH,base:0,pitch:.26,axis:'x'})
  function add(block,face,u,o){holes.push({block,face,u:rnd3(u),...o})}
  // ---- ground floor exterior openings ----
  const mainW=1.36,mainH=2.34
  add(groundName,'front',entry,{kind:'door',style:'glass',clear:true,motion:entry>0?'slide-left':'slide-right',
    automatic:true,w:mainW,h:mainH,y:0,room:'lobby'})
  let shopDoorX=null,shutterX=null,shutterW=null
  const openW=oR-oL,cx=(oL+oR)/2
  if(c.frontUse==='shop'){
    const dw=1.26,dh=2.3,dir=r()<.5?-1:1
    shopDoorX=rnd3(cx+dir*openW*.14)
    add(groundName,'front',shopDoorX,{kind:'door',style:'glass',clear:true,motion:dir>0?'slide-left':'slide-right',
      automatic:true,w:dw,h:dh,y:0,room:'shop'})
    const gap=.36,m=.5
    const spans=[[oL+m,shopDoorX-dw/2-gap],[shopDoorX+dw/2+gap,oR-m]]
    for(const [a,b] of spans){
      const len=b-a
      if(len<.9)continue
      if(len<2.5)add(groundName,'front',(a+b)/2,{kind:'window',style:'picture',clear:true,w:rnd3(len),h:1.94,y:.54,room:'shop'})
      else{
        const ww=(len-gap)/2
        add(groundName,'front',a+ww/2,{kind:'window',style:'picture',clear:true,w:rnd3(ww),h:1.94,y:.54,room:'shop'})
        add(groundName,'front',b-ww/2,{kind:'window',style:'picture',clear:true,w:rnd3(ww),h:1.94,y:.54,room:'shop'})
      }
    }
  }else if(c.frontUse==='workshop'){
    shutterW=rnd3(Math.min(3.3,openW*.42))
    shutterX=rnd3(oL+.56+shutterW/2)
    add(groundName,'front',shutterX,{kind:'garage',style:'slatted',w:shutterW,h:2.56,y:0,room:'workshop'})
    const dw=1.04,dh=2.22,pedX=rnd3(oR-.56-dw/2)
    add(groundName,'front',pedX,{kind:'door',style:'glass',clear:true,motion:'slide-left',
      automatic:true,w:dw,h:dh,y:0,room:'workshop'})
    const a=shutterX+shutterW/2+.36,b=pedX-dw/2-.36,len=b-a
    if(len>=1.2){
      const ww=(len-.34)/2
      for(const x of [a+ww/2,b-ww/2])
        add(groundName,'front',x,{kind:'window',style:'grid',clear:true,w:rnd3(ww),h:1.9,y:.82,room:'workshop'})
    }
  }else{
    const len=openW-.92,ww=Math.min(2.75,(len-.62)/2)
    for(const x of [cx-(len-ww)/2,cx+(len-ww)/2])
      add(groundName,'front',x,{kind:'window',style:c.windowStyle,w:rnd3(ww),h:1.72,y:.86,room:'flat'})
  }
  // Rear service door into the vestibule.
  add(groundName,'back',-entry,{kind:'door',style:'flush',motion:entry>0?'slide-right':'slide-left',
    automatic:true,w:1.02,h:2.16,y:0,room:'vestibule'})
  // Back windows of the closed rear flat.
  const rw=oR-oL
  add(groundName,'back',-(oL+rw*.27),{kind:'window',style:'bathroom',w:.88,h:.82,y:1.62,room:'bathroom'})
  add(groundName,'back',-(oL+rw*.68),{kind:'window',style:'sash',w:Math.min(1.55,rw*.24),h:1.5,y:.96,room:'flat'})
  // Side walls: spine side carries lobby and stair windows, the other side carries room windows.
  const spineFace=side>0?'right':'left',otherFace=side>0?'left':'right'
  const sideU=(face,worldZ)=>face==='right'?-worldZ:worldZ
  add(groundName,spineFace,sideU(spineFace,(zLobby+front)/2),
    {kind:'window',style:'sash',w:1.15,h:1.65,y:.92,room:'lobby'})
  add(groundName,spineFace,sideU(spineFace,zLobby-2.35),
    {kind:'window',style:c.windowStyle==='grid'?'grid':'transom',w:1.05,h:1.55,y:1.15,room:'stairhall'})
  add(groundName,otherFace,sideU(otherFace,(zFront+front)/2-(c.frontUse==='shop'?0:.18)),
    {kind:'window',style:c.frontUse==='shop'?'picture':c.windowStyle,clear:c.frontUse==='shop',w:1.25,h:c.frontUse==='shop'?1.55:1.6,
      y:c.frontUse==='shop'?1.02:.95,room:c.frontUse==='shop'?'shop':c.frontUse==='workshop'?'workshop':'flat'})
  for(const k of [.3,.7])
    add(groundName,otherFace,sideU(otherFace,zFront-midDepth*k),
      {kind:'window',style:'casement',w:1.3,h:1.22,y:1.5,room:'laundry'})
  add(groundName,otherFace,sideU(otherFace,back+rearDepth*.5),
    {kind:'window',style:'sash',w:1.3,h:1.55,y:.95,room:'flat'})
  // ---- upper storeys: closed shells with repeated window grids ----
  const totalH=rnd3(c.groundH+(c.floors-1)*c.storey)
  for(let f=1;f<c.floors;f++){
    const name='Storey '+(f+1),base=rnd3(c.groundH+(f-1)*c.storey)
    blocks.push({name,x:0,z:0,w,d,h:c.storey,base,pitch:.26,axis:'x'})
    // The top storey keeps a shorter window head so the cornice and sign band
    // stay clear of the stone hoods on every concept.
    const top=f===c.floors-1
    bays.forEach((bx,j)=>{
      add(name,'front',bx,{kind:'window',style:c.windowStyle,w:Math.min(1.12,rnd3(frontPitch-.55)),
        h:top?1.26:1.76,y:top?.68:.84,room:'flat',shutters:((f*3+j)%4===0)})
      if(j%2===0)add(name,'back',-bx,{kind:'window',style:'bathroom',w:.86,h:top?.72:.82,
        y:top?1.05:1.62,room:'bathroom'})
      else add(name,'back',-bx,{kind:'window',style:'sash',w:Math.min(1.16,rnd3(frontPitch-.55)),
        h:top?1.26:1.66,y:top?.68:.95,room:'kitchen'})
    })
    for(const face of ['left','right']){
      const zs=face==='left'?leftZ:rightZ
      for(const z of zs)
        add(name,face,sideU(face,z),{kind:'window',style:'sash',w:1.04,h:top?1.26:1.72,y:top?.68:.9,room:'bedroom'})
    }
  }
  // ---- ground floor room layout shared by floor plans and the 3D builder ----
  const [frontName,frontUse]=frontNames[c.frontUse]
  const rooms=[
    {name:'Entrance lobby',use:'circulation',rect:lobby},
    {name:'Stair hall',use:'circulation',rect:hall},
    {name:'Rear vestibule',use:'circulation',rect:vestibule},
    {name:frontName,use:frontUse,rect:frontRoom},
    {name:'Laundry & mail',use:'service',rect:middleRoom},
    {name:'Flat 1B',use:'private',rect:rearRoom}
  ]
  const zLobbyMid=rnd3((zLobby+front)/2),zMidMid=rnd3((zMidBack+zFront)/2)
  const zFlatDoor=rnd3(back+vestDepth+.85),zUpperFront=rnd3(zLobbyMid)
  const boundaryX=rnd3(entry-side*spineW/2),doorFace=side>0?'left':'right'
  // Three doorways pierce the spine wall: front room, laundry/mail room, rear flat.
  const groundDoors=[
    {x:boundaryX,z:zLobbyMid,w:.96,face:doorFace,kind:'door',open:false,room:'front'},
    {x:boundaryX,z:zMidMid,w:.94,face:doorFace,kind:'door',open:false,room:'middle'},
    {x:boundaryX,z:zFlatDoor,w:.94,face:doorFace,kind:'door',open:false,room:'rear'}
  ]
  // The laundry shelf hugs the outer side wall, whichever side the stair spine is on.
  const shelfX0=side>0?oL+.6:oR-1.15,shelfX1=side>0?oL+1.15:oR-.6
  const laundryShelf={rect:[shelfX0,zMidBack+midDepth*.36,shelfX1,zMidBack+midDepth*.36+2.1],kind:'shelf',name:''}
  const fixtures=[
    {rect:stairRect,kind:'stairs',name:'Up'},
    ...(c.frontUse==='shop'?[
      {rect:[oL+1.5,zFront+1.0,oR-1.5,zFront+1.62],kind:'counter',name:''},
      laundryShelf
    ]:c.frontUse==='flat'?[
      {rect:[oL+1.8,zFront+.22,oL+4.1,zFront+.68],kind:'counter',name:'Kitchenette'},
      laundryShelf
    ]:[
      {rect:[oL+1.4,zFront+.25,oL+4.4,zFront+.72],kind:'counter',name:'Bench'},
      laundryShelf
    ]),
    {rect:[oL+1.7,back+rearDepth*.26,oL+3.3,back+rearDepth*.26+.67],kind:'counter',name:''}
  ]
  const groundPlan={name:'Ground floor',base:0,rooms,doors:groundDoors,fixtures}
  const upperRooms=[
    {name:'Stair landing',use:'circulation',rect:[sL,back,sR,zLobby]},
    {name:'Front landing',use:'circulation',rect:lobby},
    {name:'Flat 2F',use:'private',rect:frontRoom},
    {name:'Flat 2R',use:'private',rect:[oL,back,oR,zFront]}
  ]
  const upperPlan={name:'Typical upper floor',base:blocks[1].base,rooms:upperRooms,doors:[
    {x:boundaryX,z:zUpperFront,w:.94,face:doorFace,kind:'door',open:false,room:'front'},
    {x:boundaryX,z:zMidMid,w:.94,face:doorFace,kind:'door',open:false,room:'rear'},
    {x:boundaryX,z:zFlatDoor,w:.94,face:doorFace,kind:'door',open:false,room:'stair'}
  ],fixtures:[{rect:[stairX0,zLobby-3.6,stairX1,zLobby-.6],kind:'stairs',name:'Stairs'}]}
  const palette={wall,roof,trim,accent,shutter}
  const title=c.name+' · '+c.floors+' floors'
  return {title,w,d,x:0,z:0,entry,plot:[w,d],parkX:null,parkZ:null,parking:'none',garage:0,fenceStyle:'none',
    palette,blocks,holes,shutters:false,windowStyle:c.windowStyle,doorStyle:c.doorStyle,garageStyle:'slatted',
    floorPlans:[groundPlan,upperPlan],
    tenements:{kind:c.kind,name:c.name,floors:c.floors,groundH:c.groundH,storey:c.storey,height:totalH,
      side,entry,spineW,spine:[sL,sR],other:[oL,oR],z:{back,front,zLobby,zVest,zFront,zMidBack,lobbyDepth,vestDepth,frontRoomDepth,rearDepth,midDepth},
      frontUse:c.frontUse,frontName,frontUseKind:frontUse,sign:c.sign,signPlace:c.signPlace,
      muralSide,leftZ,rightZ,bays,frontPitch,spineFace,otherFace,stair:{x0:stairX0,x1:stairX1,z0:stairZ0,w:stairW,width:stairW,rect:stairRect},
      shopDoorX,shutterX,shutterW,boundaryX,zLobbyMid,zMidMid,zFlatDoor,roofStyle:c.roofStyle,fireStyle:c.fireStyle,awning:c.awning,
      groundPlan}
  }
}
function pointIn(rect,x,z,margin=0){
  const [l,b,r,f]=rect
  return x-margin>=l&&x+margin<=r&&z-margin>=b&&z+margin<=f
}
function touchingRoom(rooms,x,z,face,w){
  return rooms.filter(({rect:[l,b,r,f]})=>face==='left'||face==='right'?
    (Math.abs(x-l)<1e-6||Math.abs(x-r)<1e-6)&&z-w/2>=b-1e-9&&z+w/2<=f+1e-9:
    (Math.abs(z-b)<1e-6||Math.abs(z-f)<1e-6)&&x-w/2>=l-1e-9&&x+w/2<=r+1e-9)
}
function viable(p){
  const t=p.tenements
  if(!t||p.blocks.length!==t.floors||p.plot[0]!==p.w||p.plot[1]!==p.d)return false
  if(p.fenceStyle!=='none'||p.parkX!==null)return false
  if(p.blocks.some((b,i)=>b.x!==0||b.z!==0||b.w!==p.w||b.d!==p.d||
    (i===0?b.base!==0:Math.abs(b.base-(t.groundH+(i-1)*t.storey))>1e-6)))return false
  const [level,upper]=p.floorPlans
  if(p.floorPlans.length!==2||!level||level.rooms.length!==6)return false
  const area=level.rooms.reduce((a,{rect:[l,b,r,f]})=>a+(r-l)*(f-b),0)
  if(Math.abs(area-p.w*p.d)>1e-6)return false
  for(const [i,{rect:[l,b,r,f]}] of level.rooms.entries()){
    if(l>=r||b>=f||l<-p.w/2-1e-9||r>p.w/2+1e-9||b<-p.d/2-1e-9||f>p.d/2+1e-9)return false
    for(const {rect:[a,c,u,v]} of level.rooms.slice(i+1))
      if(l<u-1e-9&&r>a+1e-9&&b<v-1e-9&&f>c+1e-9)return false
  }
  const upperArea=upper.rooms.reduce((a,{rect:[l,b,r,f]})=>a+(r-l)*(f-b),0)
  if(Math.abs(upperArea-p.w*p.d)>1e-6||upper.base!==p.blocks[1].base)return false
  // Every exterior opening must fit its block and, on the ground floor, exactly one room.
  const found=new Set()
  for(const o of p.holes){
    const b=p.blocks.find(b=>b.name===o.block)
    if(!b)return false
    const span=o.face==='left'||o.face==='right'?b.d:b.w
    if(o.y<0||o.y+o.h>b.h||Math.abs(o.u)+o.w/2+.12>span/2)return false
    const x=b.x+({left:-b.w/2,right:b.w/2,front:o.u,back:-o.u})[o.face]
    const z=b.z+({left:o.u,right:-o.u,front:b.d/2,back:-b.d/2})[o.face]
    if(o.block==='Ground'){
      const alongX=o.face==='front'||o.face==='back'
      const hits=level.rooms.filter(({rect:[l,b,r,f]})=>alongX?
        Math.abs(z-(o.face==='front'?f:b))<.03&&x-o.w/2>=l+.14&&x+o.w/2<=r-.14:
        Math.abs(x-(o.face==='left'?l:r))<.03&&z-o.w/2>=b+.14&&z+o.w/2<=f-.14)
      if(hits.length!==1)return false
      found.add(hits[0].name)
    }
  }
  if(!p.holes.some(o=>o.block==='Ground'&&o.face==='front'&&o.kind==='door'&&o.y===0&&o.automatic))return false
  if(!(found.has('Entrance lobby')&&found.has('Flat 1B')&&found.has('Rear vestibule')&&found.has('Laundry & mail')))return false
  // Adjacent openings on the same face must keep a solid pier between them.
  for(const b of p.blocks)for(const face of ['front','back','left','right']){
    const list=p.holes.filter(o=>o.block===b.name&&o.face===face).sort((a,c)=>a.u-c.u)
    for(const [i,o] of list.entries()){
      const next=list[i+1]
      if(!next)continue
      if(next.y<o.y+o.h&&o.y<next.y+next.h&&next.u-o.u<(o.w+next.w)/2+.25)return false
    }
  }
  return true
}
registerHouseType({number:8,slug:'tenements',name:'Tenements',starter:true,count:4,plan,viable})
})()
