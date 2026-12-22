export const groups={asymmetry:'Asymmetry',practical:'Practical layout',mix:'Big, medium & small',scale:'Realistic proportions'}
export function rng(seed){
  let n=seed>>>0
  return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296}
}
// Coordinated wall, roof, trim, accent and shutter colors
const palettes=[
 ['#ffdb8d','#ad5232','#fff1c9','#be4032','#655049'],
 ['#a9d4bd','#505671','#fff5dc','#e65b55','#315768'],
 ['#ffecd2','#984835','#fff9e8','#227577','#36676c'],
 ['#a7c3d7','#39485e','#fff5df','#e4a132','#394e65'],
 ['#e7ac83','#555366','#fff0d1','#397066','#365857'],
 ['#f4da9b','#925036','#fff3d5','#af3426','#655040']
]
export const slotOffset=slot=>Math.imul(slot,2246822507)
export const starterSeed=21
// Rear wall U points left. Side wall U points toward the street on the left,
// and toward the garden on the right. Keep 2.8 m plus trim clear at the corner.
export function bathroomOpenings(p){
  const holes=p.holes.slice()
  for(const b of p.blocks.filter(b=>b.name==='Main'||b.base)){
    const windows=holes.filter(o=>o.block===b.name&&o.kind==='window')
    const sign=Math.sign(p.yard.door)
    const bath=windows.find(o=>o.room==='bathroom')||
      windows.filter(o=>o.face==='back'&&o.u*sign>0).sort((a,b)=>sign*(b.u-a.u))[0]
    if(!bath)continue
    holes[holes.indexOf(bath)]={...bath,room:'bathroom',w:1.06,h:.8,y:1.43}
    const direction=Math.sign(bath.u),side=direction>0?'left':'right'
    const adjacent=windows.filter(o=>o.face===side)
    for(const o of adjacent){
      const min=3+o.w/2-b.d/2
      if(direction*o.u>=min)continue
      // Move the opening into the next room only if the jamb clears other openings.
      const u=direction*min
      const fits=min+o.w/2+.2<=b.d/2&&holes.every(v=>v===o||v.block!==b.name||
        v.face!==side||Math.abs(v.u-u)>=(o.w+v.w)/2+.4)
      if(fits)holes[holes.indexOf(o)]={...o,u}
      else holes.splice(holes.indexOf(o),1)
    }
  }
  return holes
}
export function draft(type,seed,slot,attempt=0,noFence=false){
  const random=rng(seed+Math.imul(attempt,2654435761)),pick=a=>a[Math.floor(random()*a.length)]
  // Same sequence for all slots and retries, recoverable from one saved house.
  const batchRandom=rng(seed-slotOffset(slot))
  const p=type.plan({random,pick,slot,batchRandom,seed,noFence})
  if(p.apartments||p.station||p.site||p.shop||p.tenements){
    if(noFence)p.fenceStyle='none'
    return p
  }
  const [wall,roof,trim,accent,shutter]=p.colors||palettes[pick(type.palettes||[0,1,2,3,4,5])]
  const {w,d,entry,entryDepth,bay,garage:g,parkingSide:s}=p
  const parkingWidth=g||(p.parking==='none'?0:3.5)
  const extraDepth=p.estateSheds||p.rearWing&&p.yard.shed?19:p.setback?17:15
  const plot=[w+parkingWidth+5,d+(p.roofForm?extraDepth:13)]
  if(type.exits)Object.assign(p,type.exits(p,plot))
  const x=-s*parkingWidth/2, z=d/2
  const blocks=[],holes=[]
  function block(name,x,z,w,d,pitch,axis='x'){
    const b={name,x,z,w,d,pitch,axis,h:3.1}
    blocks.push(b);return b
  }
  function hole(b,face,u,kind='window',width=1.45){
    holes.push({block:b.name,face,u,kind,w:width,h:kind==='window'?1.26:kind==='garage'?2.4:2.12,y:kind==='window'?.91:0})
  }
  const main=block('Main',x,0,w,d,p.pitch)
  const porch=block('Entry',x+entry,z+entryDepth/2,3.35,entryDepth,.82,'z')
  hole(porch,'front',0,'door',1.06)
  const intervals=[[entry-1.675,entry+1.675]]
  if(bay){
    const b=block('Bay',x+bay.x,z+bay.depth/2,bay.w,bay.depth,.57,'z')
    hole(b,'front',0,'window',bay.w*.58)
    intervals.push([bay.x-bay.w/2,bay.x+bay.w/2])
  }
  let start=-w/2
  for(const [a,b] of [...intervals.sort((a,b)=>a[0]-b[0]),[w/2,w/2]]){
    const len=a-start, count=Math.max(1,Math.round(len/4))
    if(len>2)for(let k=0;k<count;k++){
      const u=start+len*(k+.5)/count
      // Keep one larger living room window and smaller neighbouring openings.
      const principal=k===(entry<start?0:count-1)
      const width=p.pictureWindow?(count===1?2.15:principal?2.85:1.8):2.55
      hole(main,'front',u,'window',Math.min(width,len/count-.95))
    }
    start=b
  }
  if(p.backDoor!==false)hole(main,'back',p.yard?.door??.45,'door',.96)
  else hole(main,'back',p.yard?.door??.45,'window',1.05)
  for(const sign of [-1,1]){
    if(p.yard){
      const small=sign===Math.sign(p.yard.door)
      hole(main,'back',sign*w*(small?.355:.27),'window',small?1.24:Math.min(3.1,w*.28))
      if(small)Object.assign(holes.at(-1),{h:.97,y:1.2})
    }else hole(main,'back',sign*w*.31,'window',2.05)
    const face=sign===1?'right':'left'
    if(g&&sign===s)continue
    hole(main,face,-d*.29)
    hole(main,face,d*.29)
    if(sign!==s&&p.sideDoor!==false)hole(main,face,0,'door',.96)
  }
  const parkX=parkingWidth?x+s*(w+parkingWidth)/2:null, parkZ=g?z+p.garageDepth:parkingWidth?z-4.6:null
  if(g){
    const b=block('Garage',parkX,parkZ-(d+p.garageDepth)/2,g,d+p.garageDepth,.43,'z')
    hole(b,'front',0,'garage',g-.8)
    hole(b,s===1?'right':'left',0)
    hole(b,'back',0)
  }
  if(p.rearWing){
    const {w:width,depth}=p.rearWing
    const side=Math.sign(p.yard.door), u=-side*(w/2-width/2-.15)
    const wing=block('Rear wing',x-u,-z-depth/2,width,depth,.39)
    for(let i=holes.length-1;i>=0;i--){
      const o=holes[i]
      if(o.block==='Main'&&o.face==='back'&&Math.abs(o.u-u)<(o.w+width)/2+.2)holes.splice(i,1)
    }
    hole(wing,'back',0,'window',Math.min(2.65,width-.7))
  }
  if(p.upper){
    const full=p.upper==='full', side=Math.sign(entry)
    const upper=block('Upper floor',x+side*(full?0:w*.11),p.upper==='terrace'?-d*.13:d*.04,
      w*(full?.93:.68),d*(full?.87:.59),p.pitch)
    upper.base=3.1;upper.h=2.76
    for(const side of ['front','back','left','right']){
      const span=['front','back'].includes(side)?upper.w:upper.d
      const count=Math.floor(span/2.8)
      for(let i=0;i<count;i++)hole(upper,side,span*((i+.5)/count-.5),'window',1.3)
    }
  }
  const result={...p,x,blocks,holes,intervals,parkX,parkZ,plot,
          palette:{wall,roof,trim,accent,shutter},details:[]}
  if(p.setback){
    // Blocks stay house-local. The shed uses plot coordinates.
    const side=Math.sign(entry),edge=result.plot[1]/2
    const shedX=-side*(result.plot[0]/2-2.15)
    result.frontYard={shedX,shedZ:edge-2.45}
  }
  if(p.estateSheds){
    const [pw,pd]=result.plot
    const sides=[-Math.sign(entry),Math.sign(entry)]
    result.sheds=p.estateSheds.map((style,i)=>{
      const front=i===0&&p.frontEstateShed
      return {style,side:sides[i],x:sides[i]*(pw/2-2.5),z:(front?1:-1)*(pd/2-2.6)}
    })
  }
  if(p.yard)result.holes=bathroomOpenings(result)
  type.finish?.(result,{random,pick})
  if(noFence)result.fenceStyle='none'
  return result
}

