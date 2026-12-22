import {parts} from './parts.js'
import {cableDrum,crate} from './supplies.js'

export function structure(ctx,f,r){
 const {x,z,w,d,rise,bays,floors}=f
 const root=parts(ctx).group('Steel frame',x,0,z)
 const {box,beam,rod,face}=parts(ctx,root)
 const left=-w/2,right=w/2,rear=-d/2,front=d/2
 const level=n=>.145+n*rise
 const top=level(floors),bay=w/bays
 const stairX=right-1.42,stairW=1.46,start=2.25,end=-2.25
 const a=stairX-stairW/2,b=stairX+stairW/2
 // Rolled I sections with welded flanges, seated on bolted baseplates.
 function girder(x1,z1,x2,z2,y){
   const across=z1===z2,len=Math.hypot(x2-x1,z2-z1)
   function piece(name,Y,width,height){
     box(name,'roof',(x1+x2)/2,Y,(z1+z2)/2,across?len:width,height,across?width:len)
   }
   piece('Girder web',y,.041,.235)
   for(const s of [-1,1])piece('Beam flange',y+s*.117,.188,.029)
 }
 box('Raft foundation','drive',0,.071,0,w+.52,.142,d+.52)
 for(let i=0;i<=bays;i++)for(const Z of [rear,0,front]){
   const X=left+i*bay,height=top+(i<=1&&Z>=0?2.92:.61+r()*.58)
   box('Column base','steel',X,.17,Z,.478,.059,.478)
   for(const s of [-1,1]){
     for(const e of [-1,1])rod('Anchor nut','zinc',[X+s*.171,.192,Z+e*.163],[X+s*.171,.236,Z+e*.163],.033,6)
     box('Column flange','roof',X,height/2,Z+s*.111,.207,height,.033)
   }
   box('Column web','roof',X,height/2,Z,.037,height,.202)
   for(let n=1;n<=floors;n++){
     const y=level(n)
     box('Splice plate','steel',X,y+.132,Z,.238,.34,.279)
     for(const s of [-1,1])for(const j of [.055,.202])
       box('Splice bolt','zinc',X+s*.065,y+j,Z,.038,.038,.304)
   }
 }
 for(let i=0;i<bays;i++){
   const x1=left+i*bay+.11,x2=x1+bay-.22
   beam('Cross brace','steel',[x1,.34,rear+.029],[x2,level(1)-.28,rear+.029],.073,.059)
   beam('Cross brace','steel',[x2,.34,rear-.029],[x1,level(1)-.28,rear-.029],.073,.059)
 }
 for(const Z of [rear,0]){
   for(const s of [-1,1]){
     const X=left+s*.055
     beam('Braced bay','roof',[X,.3,Z+(s>0?.17:d/2-.17)],[X,level(1)-.26,Z+(s>0?d/2-.17:.17)],.094,.1)
   }
 }
 // One continuous route through the repeated flights. Keep the deck,
 // joists and transverse beams out of the same rectangular stair well.
 for(let n=1;n<=floors;n++){
   const y=level(n),base=level(n-1)
   for(let i=0;i<=bays;i++)girder(left+i*bay,rear,left+i*bay,front,y-.21)
   for(const Z of [rear,front])girder(left,Z,right,Z,y-.21)
   girder(left,0,a,0,y-.21)
   girder(b,0,right,0,y-.21)
   for(const X of [a,b])girder(X,end,X,start,y-.211)
   function deck(l,r,back,near){
     const count=Math.ceil((near-back)/.257),width=(near-back)/count
     // A dark sheet just below the joints gives continuous footing between
     // boards. Keep the stair aperture and unfinished bay completely clear.
     face('Deck lining','sole',[[l,y-.009,near],[r,y-.009,near],[r,y-.009,back],[l,y-.009,back]])
     for(let i=0;i<count;i++){
       const Z=back+(i+.5)*width
       box('Rough timber deck','trim',(l+r)/2,y-.032,Z,r-l,.064,width-.009)
       if(i%3===1)box('Floor joist','wood',(l+r)/2,y-.129,Z,r-l,.139,.096)
     }
   }
   if(n===floors){
     deck(left+bay,right,rear,end)
     for(let i=0;i<=6;i++){
       const X=left+bay*i/6
       box('Exposed joist','wood',X,y-.147,(rear+end)/2,.106,.171,end-rear)
     }
     box('Header','wood',left+bay/2,y-.154,end,bay,.174,.121)
   }else deck(left,right,rear,end)
   deck(left,right,start,front)
   deck(left,a,end,start)
   deck(b,right,end,start)
   for(const Z of [end,start])box('Trimmer joist','wood',stairX,y-.136,Z,stairW,.15,.106)
   const steps=16,run=(start-end)/steps,step=rise/steps
   for(let i=0;i<steps;i++){
     const Y=base+step*(i+1),Z=start-run*(i+.5)
     box('Temporary tread','trim',stairX,Y-.035,Z,stairW-.14,.07,run+.012)
     if(!i||i===steps-1)box('Step marker','yellow',stairX,Y+.002,Z+run*.38,stairW-.15,.006,.055)
   }
   for(const s of [-1,1]){
     const X=stairX+s*(stairW/2-.12)
     beam('Stair stringer','wood',[X,base+.015,start],[X,y-.008,end],.108,.145)
     for(let j=0;j<=4;j++){
       const v=j/4
       box('Handrail post','wood',X,base+rise*v+.48,start-(start-end)*v,.076,1.02,.076)
     }
     for(const H of [.56,.973])beam('Stair rail','trim',[X,base+H,start],[X,y+H,end],.075,.082)
     // Landing guard on the long sides only. The ends stay clear.
     for(const Z of [end,0,start])box('Well post','wood',X,y+.46,Z,.076,.92,.076)
     for(const H of [.48,.91])box('Well guard','trim',X,y+H,0,.072,.081,start-end)
   }
   // Temporary edge protection around the unfinished deck.
   for(const s of [-1,1]){
     for(let j=0;j<5;j++)box('Edge post','safety',s*right,y+.49,rear+j*d/4,.055,.98,.055)
     for(const H of [.51,.95]){
       box('Temporary rail','yellow',s*right,y+H,0,.052,.057,d)
       box('Temporary rail','yellow',0,y+H,s*front,w,.057,.052)
     }
     for(let i=0;i<bays;i++)box('Edge post','safety',left+(i+.5)*bay,y+.49,s*front,.055,.98,.055)
   }
   if(n===floors){
     // One end of the next storey has just been erected.
     for(const X of [left,left+bay]){
       girder(X,0,X,front,y+2.79)
     }
     girder(left,front,left+bay,front,y+2.79)
     cableDrum(ctx,x+left+1.37,y,z+front-1.31,.92)
     crate(ctx,x+left+2.78,y,z+front-1.26,.89,.25)
     for(let j=0;j<7;j++)
       box('Unlaid plank','trim',left+2.41,y+.042+Math.floor(j/3)*.086,-1.32+j%3*.254,3.63,.082,.24)
         .rotation.y=(r()-.5)*.046
   }else if(n%2){
     crate(ctx,x+left+1.13,y,z+2.16,1.06,-.083)
     crate(ctx,x+left+2.48,y,z+2.32,.91,.176)
     cableDrum(ctx,x+left+1.61,y,z-.97)
   }
 }
}
