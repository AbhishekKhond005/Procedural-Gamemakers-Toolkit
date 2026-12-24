import {draft} from './core.js'
const area=p=>p.blocks.reduce((a,b)=>a+b.w*b.d,0)
const garageGround=p=>p.holes.every(o=>o.kind!=='garage'||o.y===0)
const accessible=p=>p.holes.some(o=>o.face==='front'&&o.kind==='door'&&o.y<=.16)&&
 p.entryDepth+p.d/2+1.3-(p.setback||0)<p.plot[1]/2&&(p.parkX===null||Math.abs(p.parkX-p.x-p.entry)>2.5)
const frontClearance=p=>!p.frontYard||(p.parkX===null&&Math.abs(p.frontYard.shedX-p.x-p.entry)>4&&
 p.d/2+p.setback+1.2<p.plot[1]/2&&p.frontYard.shedZ-1.75>p.d/2-p.setback+1.4)
const openingFit=p=>p.holes.every((o,i)=>{
 const b=p.blocks.find(b=>b.name===o.block)
 const span=['left','right'].includes(o.face)?b.d:b.w
 return o.y>=0&&o.y+o.h<=b.h&&Math.abs(o.u)+o.w/2+.12<=span/2&&
   !p.holes.slice(i+1).some(v=>v.block===o.block&&v.face===o.face&&
     Math.abs(v.u-o.u)<(v.w+o.w)/2+.25&&v.y<o.y+o.h&&o.y<v.y+v.h)
})
const supported=p=>p.details.every(v=>v.size.every(n=>n>0)&&v.center[1]>=v.size[1]/2&&
 (v.center[1]===v.size[1]/2||p.blocks.some(b=>Math.abs(v.center[0]-b.x)<=(b.w+v.size[0])/2&&
 Math.abs(v.center[2]-b.z)<=(b.d+v.size[2])/2&&v.center[1]-v.size[1]/2<=b.h)))&&
 p.blocks.every(b=>b.w>0&&b.d>0&&b.h>0&&
 Math.abs(b.x-p.x)<=(p.w+b.w)/2+.001&&Math.abs(b.z)<=(p.d+b.d)/2+.001)&&
 p.intervals.every(([a,b],i)=>a>=-p.w/2&&b<=p.w/2&&(!i||p.intervals[i-1][1]+.3<a))
const roofCoverage=p=>(!p.hip||p.hip>0&&p.hip<p.w/2&&p.hip*p.pitch<p.d/2)&&p.blocks.every(b=>b.pitch>0&&
 (b.axis==='x'||b.name==='Garage'||b.w*b.pitch<=p.d*p.pitch))&&
 p.dormers.every((v,i)=>Math.abs(v)+1.4<p.w/2&&p.d*.34*p.pitch>1.18+1.18*.61&&
   p.dormers.slice(i+1).every(u=>Math.abs(v-u)>2.8))
const proportions=p=>p.holes.every(o=>o.kind==='window'?o.w>=.7&&o.h>=.8&&o.w<=3.4:
 o.kind==='garage'?o.w>=2.55&&o.h>=2.05&&o.h<=3:o.h>=1.95&&o.h<=2.3&&o.w>=.8&&o.w<=1.3)
const glazing=p=>{
 const ratio=p.holes.reduce((a,o)=>a+(o.kind==='window'?o.w*o.h:0),0)/(2*(p.w+p.d+p.entryDepth+p.garage)*3.1)
  return ratio>=(p.rearWing?.065:.08)&&ratio<.48
}
const roofPitch=p=>p.blocks.every(b=>b.pitch>=.24&&b.pitch<=1.3)
const offset=p=>Math.abs(p.entry)/p.w>=.16
const hierarchy=p=>p.blocks.some(b=>b.w*b.d>40)&&p.blocks.some(b=>b.w*b.d>=3&&b.w*b.d<30)&&
 p.holes.some(o=>o.w*o.h<3)
const sizeSpread=(p,fresh,measure=area)=>fresh.every(h=>Math.abs(measure(h.plan)-measure(p))/measure(h.plan)>.12)
export const checks={asymmetry:[offset],practical:[garageGround,accessible,openingFit,supported,roofCoverage,frontClearance],
 mix:[hierarchy,sizeSpread],scale:[proportions,glazing,roofPitch]}
const offsetLobby=p=>Math.abs(p.entry)>.2
const separateDrive=p=>p.parkX===null||Math.abs(p.parkX-p.x-p.entry)>3.8
const apartmentChecks={
 asymmetry:[offsetLobby],
 practical:[openingFit,separateDrive],
 mix:[sizeSpread],
 scale:[proportions,roofPitch]
}
const distinctCapacity=(p,fresh)=>fresh.every(h=>h.plan.station.pumps.length!==p.station.pumps.length)
const offsetShop=p=>Math.abs(p.x+p.entry)>1
const stationChecks={asymmetry:[offsetShop],practical:[openingFit],mix:[distinctCapacity],scale:[proportions]}
const shopChecks={
 asymmetry:[offsetLobby],
 practical:[openingFit,p=>{
   const {rooms,doors}=p.floorPlans[0]
   const [left,back,right,front]=rooms[1].rect
   const rear=p.holes.find(o=>o.face==='back')
   return rooms.length===2&&doors[0].z===front&&right-left>3&&front-back>2&&
    [doors[0].x,-rear.u].every(x=>x>left+.6&&x<right-.6)
 }],
 mix:[(p,fresh)=>fresh.every(h=>h.plan.shop.style!==p.shop.style)],
 scale:[p=>p.holes.every(o=>o.h>=1.95&&o.w>=.75)]
}
const tenementChecks={
 asymmetry:[p=>Math.abs(p.entry)>=p.w/2-2.2],
 practical:[openingFit,p=>p.holes.some(o=>o.block==='Ground'&&o.face==='front'&&o.kind==='door'&&o.y===0&&o.automatic)],
 mix:[(p,fresh)=>fresh.every(h=>h.plan.tenements.kind!==p.tenements.kind)],
 scale:[p=>p.holes.every(o=>o.kind==='window'?o.w>=.75&&o.w<=3.4&&o.h>=.75&&o.h<=2.4:
   o.kind==='garage'?o.w>=2.5&&o.h>=2.05&&o.h<=2.9:o.h>=1.95&&o.h<=2.45&&o.w>=.85&&o.w<=1.45)]
}
const medicalChecks={
 asymmetry:[p=>Math.abs(p.entry)>.2],
 practical:[openingFit,p=>{
   const [{rooms,doors}]=p.floorPlans
   const front=p.holes.find(o=>o.face==='front'&&o.kind==='door')
   const rear=p.holes.find(o=>o.face==='back'&&o.kind==='door')
   return p.blocks.length===1&&rooms.length===2&&doors.length===1&&front&&rear&&
     p.holes.filter(o=>o.kind==='window').length>=2&&
     rooms.every(r=>r.rect[2]-r.rect[0]>2&&r.rect[3]-r.rect[1]>2)
 }],
 mix:[(p,fresh)=>fresh.every(h=>h.plan.medical.style!==p.medical.style)],
 scale:[p=>p.holes.every(o=>o.kind==='window'?o.w>=1&&o.w<=3.4&&o.h>=1.6&&o.h<=2.4:
   o.h>=2.05&&o.h<=2.45&&o.w>=.9&&o.w<=1.7)]
}
const motelLayout=p=>{
  const m=p.motels,ground=p.floorPlans[0]
  const blocksOk=p.blocks.every(b=>b.base===0||b.base===3.1)
  const roomsOk=ground.rooms.filter(r=>r.use!=='outdoor').length>=2&&
    p.floorPlans.every(l=>l.rooms.length>=1)
  const stairsOk=m.stairs.every(s=>{
    const rise=(s.toY-s.fromY)/s.steps
    const [x0,z0,x1,z1]=s.rect
    const run=s.axis==='z'?Math.abs(z1-z0):Math.abs(x1-x0)
    return rise>=.09&&rise<=.21&&(s.steps-1)>=8&&run/(s.steps-1)>=.2
  })
  const deckOk=m.storeys===1||m.decks.length>=1&&m.guards.some(g=>g.kind==='rail')
  const roofDeck=m.levels.length===3?m.decks.some(d=>d.mat==='membrane'&&d.top>5.9):true
  return blocksOk&&roomsOk&&stairsOk&&deckOk&&roofDeck&&m.parking.length>=3&&
    p.plot[0]>=Math.max(...p.blocks.map(b=>Math.abs(b.x)+b.w/2))*2&&
    p.plot[1]>=Math.max(...p.blocks.map(b=>Math.abs(b.z)+b.d/2))*2
}
const motelAsym=p=>Math.abs(p.entry)>.2
const motelScale=p=>p.holes.every(o=>o.kind==='window'?o.w>=.68&&o.w<=3.4&&o.h>=.68&&o.h<=2.4:
  o.h>=1.9&&o.h<=2.45&&o.w>=.84&&o.w<=1.4)
const motelChecks={
  asymmetry:[motelAsym],
  practical:[openingFit,motelLayout],
  mix:[(p,fresh)=>fresh.every(h=>h.plan.motels.concept!==p.motels.concept)],
  scale:[motelScale]
}
const siteChecks={
 asymmetry:[p=>Math.abs(p.site.containers[0].x)>p.plot[0]/4],
 practical:[p=>{
   const {pit,frame,containers}=p.site
   if(pit&&frame&&Math.abs(frame.x-pit.x)<(frame.w+pit.w)/2+.5)return false
   return containers.every(c=>c.yaw?
     Math.abs(c.x)+c.length/2<p.plot[0]/2-.5&&c.z-1.1>frame.z+frame.d/2+.5:
     Math.abs(c.x)+1.1<p.plot[0]/2-.5&&c.z+c.length/2+1.2<3.6)
 }],
 mix:[(p,fresh)=>fresh.every(h=>h.plan.site.stage!==p.site.stage)],
 scale:[p=>!p.site.pit||p.site.pit.drop*1.5<p.site.pit.run*.94]
}
export function generate(t,seed,slot,rules,fresh){
 let best
 for(let i=0;i<20;i++){
   const plan=draft(t,seed,slot,i,rules.noFence), failures=[]
   if(t.viable&&!t.viable(plan))continue
   const tests=plan.motels?motelChecks:plan.tenements?tenementChecks:plan.medical?medicalChecks:plan.shop?shopChecks:plan.site?siteChecks:plan.station?stationChecks:plan.apartments?apartmentChecks:checks
   for(const [k,list] of Object.entries(tests))if(rules[k])for(const test of list)
     if(!test(plan,fresh,t.area))failures.push(test.name)
   if(!best||best.failures.length>failures.length)best={plan,failures,attempt:i}
   if(!failures.length)break
 }
 if(!best)throw Error("No viable layout for "+t.slug+" seed "+seed)
 return best
}
