(() => {
// A single court plan drives the model, floor diagrams, cutaway and walk.
// The finish controls physical texture. The five paint colours remain editable.
const finishes = [
  {wall:'plaster', base:'stone', office:'timber', colors:[
    ['#eab5a2','#76675d','#fff1da','#197d80','#467978'],
    ['#ead4b0','#665b56','#fff5dc','#b64f40','#587577']]},
  {wall:'wall', base:'brick', office:'stone', colors:[
    ['#a9c9c3','#4e6264','#fff5de','#c1603c','#325963'],
    ['#b5c8d6','#515e6a','#fff8e6','#b74e42','#354e66']]},
  {wall:'brick', base:'cement', office:'plaster', colors:[
    ['#d09373','#534e49','#f9e7cc','#306372','#366369'],
    ['#dbb190','#696155','#fff7df','#903c34','#67483b']]},
  {wall:'cement', base:'stone', office:'wall', colors:[
    ['#dad5c7','#505764','#fbf4e1','#337d8c','#3c5c68'],
    ['#c3c4ae','#5a5d55','#fff1d7','#aa573b','#5e6659']]}
]
const concepts = [
  {key:'court', title:'Drive-up court', side:1, gallery:1.65},
  {key:'gallery', title:'Twin stair gallery', side:-1, gallery:1.85, second:true},
  {key:'skycourt', title:'Corner terrace', side:-1, gallery:1.65, terrace:true},
  {key:'sundeck', title:'Sun deck court', side:1, gallery:1.95, terrace:true, second:true}
]
const WT=.2, G_H=3.0, U_BASE=3.1, U_H=2.9, G_Y=.02, U_Y=U_BASE+G_Y

function makeLayout(rnd){
  const blocks=[], holes=[], levels=[], partitions=[], stairs=[], decks=[], guards=[],
    parking=[], marks=[], stains=[], doors=[]
  const round=v => Math.round(v*1000)/1000
  const r = (a,b) => a+rnd()*(b-a)
  function level(name, base){ const l={name,base,rooms:[],doors:[],fixtures:[]}; levels.push(l); return l }
  function block(name,x,z,w,d,base=0,h=base?U_H:G_H){
    const b={name,x:round(x),z:round(z),w:round(w),d:round(d),base,h:round(h)}
    blocks.push(b);return b
  }
  function uOf(b,face,along){
    if(face==='front')return along-b.x
    if(face==='back')return -(along-b.x)
    if(face==='left')return along-b.z
    return b.z-along
  }
  function posOf(b,face,along){
    if(face==='front')return [along,b.z+b.d/2]
    if(face==='back')return [along,b.z-b.d/2]
    if(face==='left')return [b.x-b.w/2,along]
    return [b.x+b.w/2,along]
  }
  function hole(b,face,along,kind,w,h,y=0,extra={}){
    const o={block:b.name,face,u:round(uOf(b,face,along)),kind,w:round(w),h:round(h),y:round(y),...extra}
    holes.push(o);return o
  }
  function win(b,face,along,w,h,y=0,extra={}){ return hole(b,face,along,'window',w,h,y,extra) }
  function extDoor(b,face,along,o={}){
    const {name='Door',w=1.0,h=2.12,hinge=-1,swing=1,main=false}=o
    hole(b,face,along,'door',w,h,0,{hinge,swing,name,style:o.style||'panel',main})
    const [x,z]=posOf(b,face,along)
    const d={name,x:round(x),z:round(z),face,w:round(w),h:round(h),hinge,swing,base:b.base,ext:true,main,t:0}
    doors.push(d);return d
  }
  function partition(p){
    const {base=0,axis,at,from,to,t=.16,openings=[],name='Partition',height,mat='plaster'}=p
    const floorY=round(base+G_Y), topY=round(base+G_Y+(height??(base?U_H-.04:G_H-.04)))
    const lv=levels.find(l=>l.base===base)
    const part={name,base,axis,at:round(at),from:round(Math.min(from,to)),to:round(Math.max(from,to)),
      t,floorY,topY,mat,openings:[]}
    for(const o of openings){
      const {at:oa,w,h=2.06,kind='door',hinge=-1,swing=1,name:dn='Door'}=o
      part.openings.push({at:round(oa),w:round(w),h:round(h),kind,hinge,swing,name:dn})
      const face=axis==='x'?'front':'left'
      const x=axis==='x'?oa:at, z=axis==='x'?at:oa
      if(kind==='door'){
        doors.push({name:dn,x:round(x),z:round(z),face,w:round(w),h:round(h),hinge,swing,base,ext:false,partition:true,t:0})
        if(lv)marks.push({level:lv,mark:{x:round(x),z:round(z),face,w:round(w),h:round(h),open:false,hinge,swing,kind:'door'}})
      }else if(lv){
        marks.push({level:lv,mark:{x:round(x),z:round(z),face,w:round(w),h:round(h),open:true}})
      }
    }
    partitions.push(part)
  }
  function room(lv,name,use,rect,opts={}){
    const entry={name,use,rect:rect.map(round),...opts}
    lv.rooms.push(entry);return entry
  }
  function deck(name,rect,top,o={}){
    const d={name,rect:rect.map(round),top:round(top),thick:o.thick??.14,mat:o.mat||'stone'}
    decks.push(d);return d
  }
  function guard(x1,z1,x2,z2,baseY,height,kind='rail'){
    guards.push({x1:round(x1),z1:round(z1),x2:round(x2),z2:round(z2),baseY:round(baseY),height:round(height),kind})
  }
  function addStair(o){
    const {id,name='Stair',rect,axis,dir,steps,fromY,toY,lowBase,highBase}=o
    const [x0,z0,x1,z1]=rect.map(round)
    const s={id,name,rect:[x0,z0,x1,z1],axis,dir,steps,fromY:round(fromY),toY:round(toY)}
    stairs.push(s)
    const arrow=axis==='z'?[0,dir]:[dir,0]
    const low=levels.find(l=>l.base===lowBase), high=levels.find(l=>l.base===highBase)
    const fx=[x0,z0,x1,z1]
    if(low)low.fixtures.push({kind:'stairs',name:'Up',rect:fx,arrow})
    if(high)high.fixtures.push({kind:'stairs',name:'Down',rect:fx,arrow:[-arrow[0],-arrow[1]]})
    return s
  }
  function wear(b,face,along,y,w,h,tone='streak'){
    stains.push({block:b.name,face,along:round(along),y:round(y),w:round(w),h:round(h),tone})
  }
  return {blocks,holes,levels,partitions,stairs,decks,guards,parking,marks,stains,doors,
    round,r,level,block,win,extDoor,partition,room,deck,guard,addStair,wear}
}

function plan({slot,random,batchRandom}){
  function shuffle(values){
    for(let i=values.length-1;i>0;i--){
      const j=Math.floor(batchRandom()*(i+1))
      ;[values[i],values[j]]=[values[j],values[i]]
    }
    return values
  }
  const era=shuffle(['old','old','new','new'])[slot]
  const {colors,...finish}=shuffle([...finishes])[slot]
  const [wall,roof,trim,accent,shutter]=colors[Math.floor(random()*colors.length)]
  const palette={wall,roof,trim,accent,shutter}
  const c=concepts[slot]
  const L=makeLayout(random)
  // Shuffle whole (width, depth) pairs so both proportions appear in every batch.
  const [bays,returns]=shuffle([[5,3],[6,3],[3,5],[3,6]])[slot]
  const meta=buildCourt(L,c,era,bays,returns)
  const round=L.round
  for(const {level,mark} of L.marks)level.doors.push(mark)
  const floorPlans=L.levels.map(l=>({name:l.name,base:l.base,rooms:l.rooms,doors:l.doors,fixtures:l.fixtures}))
  const minX=Math.min(...L.blocks.map(b=>b.x-b.w/2)), maxX=Math.max(...L.blocks.map(b=>b.x+b.w/2))
  const minZ=Math.min(...L.blocks.map(b=>b.z-b.d/2)), maxZ=Math.max(...L.blocks.map(b=>b.z+b.d/2))
  return {
    title:c.title, w:round(maxX-minX), d:round(maxZ-minZ), x:0, z:0,
    entry:meta.entry, parkX:null, parking:'court', garage:0, fenceStyle:'none',
    plot:meta.plot, blocks:L.blocks, holes:L.holes, details:[], floorPlans,
    palette,
    motels:{
      finish, concept:c.key, title:c.title, era, storeys:meta.storeys, wallT:WT,
      levels:L.levels.map(l=>({name:l.name,base:l.base})),
      stairs:L.stairs, decks:L.decks, guards:L.guards, partitions:L.partitions,
      doors:L.doors, stains:L.stains, sign:meta.sign, parking:L.parking,
      signTop:meta.signTop, roofs:meta.roofs, blocks:L.blocks,
      mainDoor:meta.mainDoor, entry:meta.entry, plot:meta.plot,
      footprint:[round(minX),round(minZ),round(maxX),round(maxZ)],
      supports:meta.supports||[]
    }
  }
}

function buildCourt(L,c,era,bays,returns){
  const {r,round,level,block,win,extDoor,partition,room,deck,guard,addStair,wear}=L
  const ground=level('Ground floor',0), upper=level('Upper floor',U_BASE)
  const pitch=round(r(3.65,4.05)), depth=round(r(5.45,5.95))
  const {side, gallery:g}=c
  const end=g+bays*pitch+WT/2, tip=WT+returns*pitch+WT
  const officeDepth=c.terrace?5.3:4.55, officeFront=tip+WT+officeDepth
  // Local origin is the inside elbow. Mirror across the plot for right-hand offices.
  const X=u=>round(side*(u+(depth-end)/2)), Z=v=>round(v+(depth-officeFront)/2)
  const rect=(a,b,d,f)=>[Math.min(X(a),X(d)),Z(b),Math.max(X(a),X(d)),Z(f)]
  function shell(name,box,base=0){
    const [l,b,h,f]=box
    return block(name,(l+h)/2,(b+f)/2,h-l,f-b,base)
  }
  const inner=side===1?'right':'left', outer=side===1?'left':'right'
  const supports=[], roofs=[]
  function post(x,z){
    supports.push({x:X(x),z:Z(z),w:.16,d:.16,base:0,top:round(U_Y-.14)})
  }
  function gallery(name,box){
    deck(name,box,U_Y)
    room(upper,name,'outdoor',box)
  }
  function rail(x,z,u,v){guard(X(x),Z(z),X(u),Z(v),U_Y,.96)}

  // Measure t along a row and s out from its facade. The same bathroom,
  // party wall and opening layout works on both perpendicular wings.
  function row(lv,wing,turn,count,start){
    const face=turn?inner:'front', back=turn?outer:'back'
    const along=turn?Z:X, normal=s=>turn?X(s):Z(s)
    const bounds=(t0,s0,t1,s1)=>turn?rect(s0,t0,s1,t1):rect(t0,s0,t1,s1)
    function divider(t,s0,s1,name){
      partition({base:lv.base,axis:turn?'x':'z',at:along(t),from:normal(s0),to:normal(s1),name})
    }
    const rear=-depth+WT/2, front=-WT/2
    for(let i=0;i<count;i++){
      const t=start+i*pitch, mid=t+pitch/2
      const n=(lv.base?201:101)+(turn?bays:0)+i
      const bathFirst=i%2===0, bt=bathFirst?t:t+pitch-1.8
      const cross=rear+1.9, label=turn?[normal(cross/2),along(mid)]:[along(mid),normal(cross/2)]
      if(i||!turn)divider(t,rear,front,'Guest room party wall')
      room(lv,'Guest room '+n,'private',bounds(t,rear,t+pitch,front),{label})
      room(lv,'Bath '+n,'service',bounds(bt,rear,bt+1.8,cross))
      divider(bathFirst?bt+1.8:bt,rear,cross,'Bathroom wall')
      partition({base:lv.base,axis:turn?'z':'x',at:normal(cross),from:along(bt),to:along(bt+1.8),
        t:.14,name:'Bathroom wall',openings:[{at:along(bt+.9),w:.82,h:2.12,
          name:'Bath '+n+' door',swing:turn?-side:1}]})
      const dir=bathFirst?1:-1
      extDoor(wing,face,along(mid-1.02*dir),{name:'Guest room '+n+' door',w:1})
      win(wing,face,along(mid+.63*dir),1.72,1.32,.8,{room:'guest'})
      win(wing,back,along(bt+.9),.74,.72,1.58,{room:'bathroom'})
      win(wing,back,along(mid+.9*dir),1.04,1.06,1.06)
      if(era==='old'&&r(0,1)<.32)wear(wing,back,along(bt+.9),.94,.16,.95)
    }
  }
  for(const lv of [ground,upper]){
    const suffix=lv.base?' upper':' ground'
    const long=shell('Court'+suffix,rect(-depth,-depth,end,0),lv.base)
    const wing=shell('Return'+suffix,rect(-depth,WT,0,tip),lv.base)
    row(lv,long,false,bays,g)
    row(lv,wing,true,returns,WT+WT/2)
    const service=lv.base?'Linen store':'Laundry'
    room(lv,service,'service',rect(-depth+.1,-depth+.1,g,-.1))
    extDoor(long,'front',X(g/2),{name:service+' door'})
    win(long,'back',X(-depth/2),2.2,1.12,1)
    win(long,outer,Z(-depth/2),1.55,1.12,1)
    win(long,inner,Z(-1.8),1.5,1.12,1)
    if(lv.base){
      // Split the canopy at the elbow so there is only one roof plane per point.
      roofs.push({block:long.name,kind:'canopy',rect:rect(-depth-.35,-depth-.35,end+.38,g+.25)})
      roofs.push({block:wing.name,kind:'canopy',rect:rect(-depth-.35,g+.25,g+.25,tip+.25)})
      win(wing,'front',X(-depth/2),1.5,1.12,1)
    }
  }

  const officeWidth=depth+(c.terrace?g:.55), officeRight=officeWidth-depth
  const officeBox=rect(-depth,tip+WT,officeRight,officeFront)
  const office=shell('Office',officeBox)
  const center=officeRight-officeWidth/2
  room(ground,'Office','work',officeBox)
  const mainDoor=extDoor(office,'front',X(center),{name:'Office entrance',w:1.06,main:true})
  for(const dir of [-1,1])win(office,'front',X(center+dir*officeWidth*.28),officeWidth*.29,1.77,.43)
  for(const face of [inner,outer])win(office,face,Z(officeFront-officeDepth/2),2.45,1.62,.58)
  if(c.terrace){
    gallery('Office terrace',rect(-depth,tip,g,officeFront))
    rail(-depth,tip,-depth,officeFront)
    rail(-depth,officeFront,g,officeFront)
    rail(g,officeFront,g,tip)
  }else{
    roofs.push({block:office.name,kind:'flat',parapet:.28})
    rail(0,tip,g,tip)
  }
  gallery('Court gallery',rect(0,0,end,g))
  gallery('Side gallery',rect(0,g,g,tip))
  post(g-.12,g-.12)
  for(let i=1;i<=bays;i++)post(g+i*pitch-.04,g-.12)
  for(let i=1;i<=returns;i++)post(g-.12,WT+.1+i*pitch-.06)
  rail(end,0,end,g)

  // A flight runs parallel to the rail, turning through a clear square landing.
  function flight(turn,length){
    const landing=length-1.55, edge=g+1.4
    const area=(a,b,d,f)=>turn?rect(b,a,f,d):rect(a,b,d,f)
    const guardAt=(a,b,d,f)=>turn?rail(b,a,f,d):rail(a,b,d,f)
    gallery('Landing',area(landing,g,length,edge))
    guardAt(g,g,landing,g)
    guardAt(landing,edge,length,edge)
    guardAt(length,g,length,edge)
    if(turn)post(edge-.12,length-.12)
    else post(length-.12,edge-.12)
    addStair({id:turn?'side':'gallery',name:turn?'Side stair':'Court stair',
      rect:area(landing-4.6,g,landing,edge),axis:turn?'z':'x',dir:turn?1:side,
      steps:18,fromY:0,toY:U_Y,lowBase:0,highBase:U_BASE})
  }
  // A single stair follows the long wing. Twin-stair designs serve both ends.
  const deep=returns>bays
  const courtStair=!deep||c.second, sideStair=deep||c.second
  if(courtStair)flight(false,end)
  else rail(g,g,end,g)
  if(sideStair)flight(true,tip)
  else rail(g,g,g,tip)

  // Leave both stair approaches and the central drive aisle unobstructed.
  function stalls(turn,start,stop){
    const count=Math.floor((stop-start)/2.7)
    for(let i=0;i<count;i++){
      const a=start+2.7*i, next=start+2.7*(i+1), b=turn?end-4.55:g+1.2
      const box=turn?rect(b,a,b+4.75,next):rect(a,b,next,b+4.75)
      const number=L.parking.length+1
      L.parking.push({rect:box,number,side:turn?-side:0})
      room(ground,'Parking '+number,'outdoor',box)
    }
  }
  // The short wing cannot fit opposing rows plus a drive aisle. Use the
  // open plot edge and leave a clear approach at the foot of each stair.
  if(!deep||!courtStair)stalls(false,g+(sideStair?2.45:1.15),end-(courtStair?7.5:.85))
  stalls(true,g+(courtStair?4.6:7),officeFront-1.2)
  const plot=[round(end+depth+3.2),round(officeFront+depth+5)]
  const sign={style:'blade',x:X(g+1.95),z:Z(officeFront+.85),boardW:1.22,boardH:4.15,boardY:3.8}
  return {plot,supports,roofs,sign,signTop:6,mainDoor,entry:mainDoor.x,storeys:2}
}

registerHouseType({
  number:10, slug:'roadside-motels', name:'Road side motels', count:4, plan
})
})()
