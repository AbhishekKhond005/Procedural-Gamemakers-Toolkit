import {parts} from './parts.js'
import {rng} from '../core.js'

// Local +Z is the double-door end. The mounting origin is the centre of
// the underside, so stacked units bear on the same four corner castings.
export const containerHeight=2.331
const halfWidth=1.0971

export function shippingContainer(ctx,spec){
 const {x,y,z,length,paint,serial}=spec
 const root=parts(ctx).group('Freight container '+serial,x,y,z,spec.yaw||0)
 const {box,rod,face,group}=parts(ctx,root)
 const w=halfWidth,l=length/2,h=containerHeight,r=rng(serial)
 // Trapezoidal folds made from a single continuous sheet. The middle of
 // each corrugation is recessed, including on the inside of the box.
 function folded(name,span,count,at){
   const pitch=span/count
   for(let i=0;i<count;i++){
     const start=-span/2+i*pitch
     const profile=[[0,0],[.36,0],[.5,.039],[.86,.039],[1,0]]
     for(let j=1;j<profile.length;j++){
       const [a,da]=profile[j-1],[b,db]=profile[j]
       const u=start+a*pitch,v=start+b*pitch
       const panel=face(name,paint,[at(u,da,0),at(v,db,0),at(v,db,1),at(u,da,1)])
       const shade=[1,1.12,.74,.65,.96][j]*(.95+.08*r())
       panel.userData.tint=[shade,shade,shade]
     }
   }
 }
 for(const s of [-1,1]){
   folded('Fluted side wall',length-.22,Math.round((length-.22)/.246),
    (u,d,t)=>[s*(w-.03-d),.115+(h-.21)*t,u])
   for(const top of [false,true]){
     box('Side rail',paint,s*(w-.05),top?h-.055:.076,0,.1,top?.094:.146,length-.23)
     box('End header',paint,0,top?h-.054:.075,s*(l-.043),2*w-.18,top?.098:.134,.086)
   }
   for(const end of [-1,1]){
     const X=s*(w-.061),Z=end*(l-.068)
     box('Corner post',paint,X,h/2,Z,.12,h-.15,.13)
     for(const Y of [.063,h-.063]){
       box('Corner casting',paint,X,Y,Z,.13,.126,.147)
       box('Twistlock socket','seal',X,Y,Z+end*.075,.064,.065,.004)
       box('Lifting slot','seal',X+s*.066,Y,Z,.004,.056,.076)
       box('Stack socket','seal',X,Y+(Y>.2?.064:-.064),Z,.058,.003,.091)
       box('Casting wear','oxide',X+s*.065,Y-.049,Z,.006,.013,.094)
     }
     box('Breather vent',paint,s*(w-.014),h-.26,end*(l-.38),.048,.152,.21)
     for(let i=-1;i<=1;i++)box('Vent slot','steel',s*(w+.011),h-.26+.033*i,end*(l-.38),.006,.011,.15)
   }
   for(const u of [-1,1]){
     box('Fork pocket','seal',s*(w+.001),.084,u*.92,.005,.077,.305)
     box('Pocket sill','zinc',s*(w+.005),.04,u*.92,.007,.014,.32)
   }
   // Recessed lashing loops are visible from inside the open unit.
   for(let Z=-l+.42;Z<l-.2;Z+=1.37){
     const X=s*(w-.086)
     box('Tie-down base','steel',X,.185,Z,.045,.073,.196)
     for(const k of [-1,1])rod('Tie-down eye','zinc',[X,.18,Z+k*.076],[X-s*.05,.233,Z+k*.051],.012,6)
     rod('Tie-down eye','zinc',[X-s*.05,.233,Z-.051],[X-s*.05,.233,Z+.051],.012,6)
   }
   // Abrasion is concentrated on the corner posts, sill and roof channel.
   for(let i=0;i<24;i++){
     const tall=i<9,end=r()<.5?-1:1
     box('Scuffed enamel',r()<.6?'oxide':'zinc',s*(w+.002),tall?.2+r()*(h-.42):i%2?.053:h-.027,
       tall?end*(l-.055):(r()-.5)*(length-.55),.005,tall?.018+r()*.088:.008,tall?.011:.03+r()*.124)
   }
   ctx.mark(root,'hazard',s*(w-.026),.48,l-.54,.18,.159,s*Math.PI/2)
 }
 folded('Rear wall',w*2-.224,9,(u,d,t)=>[u,.114+t*(h-.214),-l+.025+d])
 folded('Pressed roof',length-.2,Math.round(length/.31),(u,d,t)=>[(t-.5)*(2*w-.12),h-.017-d,u])
 box('Container subfloor','iron',0,.116,0,2.043,.048,length-.11)
 for(let i=0;i<10;i++)box('Cargo floor','sole',(i-4.5)*.203,.113,0,.201,.069,length-.11)
 box('Threshold','zinc',0,.138,l-.048,1.97,.025,.136)
 ctx.mark(root,'hazard',.56,.45,-l-.002,.177,.163,Math.PI)

 for(const s of [-1,1]){
   const dir=-s,width=.985,H=h-.27
   const pivot=group('Cargo door '+serial+(s<0?' L':' R'),s*width,.151,l+.014)
   // dir describes the closed leaf for picking. Both leaves swing OUT.
   pivot.userData={cargo:true,w:width,h:H,dir,t:0,open:false,swing:-Math.PI*.61}
   ctx.doors.push(pivot)
   const door=parts(ctx,pivot)
   const panel=(name,k,u,v,d,a,b,c)=>door.box(name,k,dir*u,v,d,a,b,c)
   for(const u of [.014,.969])panel('Rubber weather seal','seal',u,H/2,-.018,.026,H,.077)
   for(const v of [.016,H-.016])panel('Rubber weather seal','seal',.49,v,-.018,.959,.032,.077)
   panel('Leaf skin',paint,.49,H/2,-.01,.942,H-.05,.05)
   for(let j=0;j<4;j++){
     panel('Pressed door field',paint,.49,.28+j*.499,.026,.843,.342,.042)
     panel('Field return',paint,.49,.101+j*.499,.018,.834,.022,.023).rotation.x=-.56
     panel('Inner stiffener',paint,.49,.108+j*.499,-.055,.89,.066,.041)
   }
   for(const u of [.057,.924])panel('Door stile',paint,u,H/2,-.009,.053,H-.06,.113)
   for(const Y of [.155,.697,1.38,1.91]){
     rod('Hinge knuckle','zinc',[s*.998,Y+.09,l+.039],[s*.998,Y+.206,l+.039],.023)
     panel('Hinge strap','steel',.067,Y,.042,.173,.06,.023)
     panel('Hinge bolt','zinc',.139,Y,.061,.019,.019,.017)
   }
   for(const u of [.192,.79]){
     const X=dir*u
     door.rod('Lock rod','zinc',[X,-.025,.086],[X,H+.035,.086],.018,12)
     for(const Y of [.02,.49,1.02,1.53,H-.021]){
       panel('Rod keeper','steel',u,Y,.06,.107,.075,.058)
       panel('Guide collar','zinc',u,Y,.089,.059,.048,.052)
     }
     for(const Y of [.008,H-.004])panel('Locking cam','zinc',u,Y,.079,.111,.058,.059)
     const toward=u<.5?1:-1
     panel('Swing handle','zinc',u+.12*toward,.779,.126,.264,.033,.033)
     panel('Latch bracket','steel',u+.214*toward,.78,.101,.063,.125,.088)
     panel('Handle grip','seal',u+.245*toward,.779,.128,.075,.038,.037)
   }
   if(s>0){
     ctx.mark(pivot,serial,dir*.49,1.804,.051,.51,.139)
     ctx.mark(pivot,'weight',dir*.49,1.278,.051,.453,.226)
     ctx.mark(pivot,'hazard',dir*.49,.289,.051,.197,.175)
   }else{
     panel('Inspection plate','zinc',.488,.21,.054,.295,.17,.01)
     for(let j=0;j<6;j++)panel('Plate engraving','steel',.49,.158+j*.021,.061,.219,.007,.003)
     ctx.mark(pivot,'hazard',dir*.49,1.307,.05,.21,.184)
   }
 }
 return root
}
