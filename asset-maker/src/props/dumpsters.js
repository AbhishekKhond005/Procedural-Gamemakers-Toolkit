import {registerType} from '../registry.js'
import {field,grid,workshop} from './kit.js'

// Each leaf pivots around a common cross shaft behind the loading aperture.
// Positive Z faces the street. The rear third is a fixed steel cover.
const pivotY=1.56,pivotZ=-.26,slope=.29
function dumpster(record){
 const {add,box,rod,tube,finish}=workshop(record)
 const paint=(size,at,r=.006,tint)=>box('paint',size,at,r,tint)
 const ribbed=record.body==='Braced'
 paint([2.02,.12,1.34],[0,.116,0])
 for(const s of [-1,1]){
  const z=.651*s,top=s>0?1.29:pivotY
  paint([2,top-.14,.029],[0,(top+.14)/2,z])
  paint([2.01,.049,.02],[0,.157,z+s*.014],.005,0xb5b0a7)
  paint([2.08,.082,.062],[0,top-.041,z])
  paint([2.03,.022,.035],[0,top-.11,z+s*.013],.005,0xb4b8ad)
  // Side panels and sloping upper rails.
  paint([.03,pivotY-.14,.42],[s*.985,(pivotY+.14)/2,-.45])
  for(const offset of [-.014,.014]){
   add('paint',grid(1,1,(u,v)=>[s*.985+offset,.14+v*(pivotY-.14-.27*u),-.25+.908*u,u,v]),
    s*offset>0?0xffffff:0x606b67)
  }
  paint([.06,.079,.96],[1.008*s,-.036,.47]).rotateX(slope).translate(0,pivotY,pivotZ)
  paint([.06,.079,.43],[1.008*s,pivotY-.04,-.454])
  for(const end of [-1,1]){
   paint([.094,.062,.195],[s*.9,.031,end*.53])
   paint([.132,.44,.018],[s*.911,.652,end*.671])
   if(ribbed)paint([.046,top-.19,.04],[end*.61,(top+.12)/2,z+s*.027])
  }
  // Fork pockets are hollow rectangular channels running front to back.
  for(const y of [.508,.795])paint([.168,.032,1.34],[s*1.062,y,0])
  paint([.029,.28,1.33],[s*1.13,.652,0])
  for(const end of [-1,1]){
   paint([.027,.408,.11],[s*1.006,.65,end*.56])
   for(const y of [.47,.84])rod('steel',.014,[s*1.016,y,end*.56],[s*1.03,y,end*.56])
  }
  // Rear and front corner guards, hinge brackets and pins.
  paint([.04,1.12,.055],[s*.986,.714,.63])
  for(const x of [.065,.923]){
   paint([.041,.108,.085],[s*x,1.552,pivotZ])
   rod('steel',.029,[s*x-.047,1.596,pivotZ],[s*x+.047,1.596,pivotZ])
  }
  paint([.023,.092,.108],[s*1.009,1.166,.659])
 }
 paint([2.04,.037,.408],[0,pivotY-.015,-.463])
 rod('steel',.015,[-1.052,1.161,.701],[1.052,1.161,.701],0x878e87)
 rod('steel',.017,[-1.036,1.596,pivotZ],[1.036,1.596,pivotZ])
 for(const s of [-1,1]){
  const raised=record.lids==='Both open'||record.lids===(s>0?'Right open':'Left open')
  const x=s*.513
  function hinge(g){g.rotateX(raised?-1.81:slope).translate(x,1.596,pivotZ)}
  function lid(size,at,r=.009,tint){hinge(box('lid',size,at,r,tint))}
  lid([1.008,.035,.983],[0,0,.477])
  // The pressed underside is visible through the open mouth.
  for(const edge of [-1,1]){
   lid([.031,.033,.964],[.482*edge,-.025,.477])
   lid([1.006,.031,.027],[0,-.025,.476+edge*.477])
  }
  for(const edge of [-1,1]){
   lid([.027,.048,.98],[.487*edge,.009,.477])
   lid([1.006,.046,.027],[0,.007,.476+edge*.477])
  }
  for(let i=-3;i<=3;i++){
   lid([.049,.059,.823],[i*.132,-.035,.465],.008,0xb8bcc0)
   // Pressed ribs taper out before the hinge and handle.
   const g=box('lid',[.065,.057,.85],[i*.132,.032,.464],.012)
   const p=g.attributes.position
   for(let j=0;j<p.count;j++){
    const z=p.getZ(j),y=p.getY(j)
    p.setY(j,y*Math.min(1,Math.max(.25,(z-.025)*15),Math.max(.25,(.91-z)*15)))
    if(y>.04)p.setZ(j,z+(z<.4?.058:-.058))
   }
   hinge(g)
  }
  hinge(tube('steel',.011,[[-.13,.038,.809],[-.13,.088,.818],[-.108,.095,.828],
   [0,.095,.828],[.108,.095,.828],[.13,.088,.818],[.13,.038,.809]],0x7b8184))
 }
 const model=finish()
 // The broad faces get a single sheet of corrosion across their full width.
 for(const mesh of model.root.children){
  if(mesh.material.name!=='paint')continue
  const {uv}=mesh.geometry.attributes
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.43,uv.getY(i)*.67)
 }
 return model
}
registerType({
 id:'dumpster',name:'Steel dumpster',tab:'Dumpsters',seed:403,wear:.46,
 finish:'#19613f',color:'#23252b',colors:['Body','Lids'],
 fields:{lids:field('Lids',['Closed','Left open','Right open','Both open'],'Right open'),body:field('Front',['Flat','Braced'])},
 palette:['19633e 26262b','335f43 212323','125044 20262c','306140 353431','204f62 22262b'],
 examples:[{},{seed:82,lids:'Closed',body:'Braced',wear:.67,finish:'#366949',color:'#302d2a'},
  {seed:873,lids:'Both open',wear:.24,finish:'#165947'}],
 dimensions:r=>[2.292,r.lids==='Closed'?1.63:2.54,1.46],footprint:()=>[2.292,1.36],
 label:r=>r.body+' · '+r.lids.toLowerCase(),build:dumpster
})
