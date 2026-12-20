import {Group} from 'three'

// Rear facade coordinates are reversed relative to the front.
export function backyard(p,kit){
 const {box,mesh,leaf}=kit
 const {door,patio,shed}=p.yard
 const sign=Math.sign(door),x=p.x-door,z=-p.d/2
 if(p.backDoor!==false)patioFurniture(kit,x,z,sign,patio)
 const window=p.holes.find(o=>o.block==='Main'&&o.face==='back'&&o.kind==='window'&&o.u*sign<0)
 if(window)windowBox(kit,p.x-window.u,z)

 for(const i of [-1,1])box('Rear corner','trim',p.x+i*(p.w/2-.056),1.55,z,.115,3.1,.12)
 for(let i=0;i<4;i++){
   const plant=mesh('Shrub',leaf,i%2?'lime':'leaf')
   plant.position.set(p.x-sign*(p.w*.355+(i-1.5)*.39),.34,z-.54)
   plant.scale.set(.4,.43+i*.08,.43)
 }
 if(p.frontYard||p.sheds)return
 garden(p,kit,z,sign,shed)
}

function windowBox({box,mesh,leaf},wx,z){
 box('Window box','shutter',wx,.67,z-.22,2.28,.3,.41)
 for(let i=-4;i<=4;i++){
   const plant=mesh('Shrub',leaf,'leaf')
   plant.position.set(wx+i*.24,.88,z-.26);plant.scale.set(.19,.14,.16)
   const bloom=mesh('Bloom',leaf,i%2?'flower':'accent')
   bloom.position.set(wx+i*.24,.98,z-.35);bloom.scale.setScalar(.095)
 }
}

function patioFurniture({box},x,z,sign,patio){
 const pergola=patio==='pergola', veranda=patio==='veranda'
 const width=veranda?5.4:pergola?4.3:3.65,depth=veranda?2.35:1.95
 const center=x+sign*(width/2-1.37)
 // The planks extend to one side of the door, leaving the exit clear.
 for(let i=0;i<10;i++)box('Deck plank',i%3?'wood':'edge',center,.052,z-(i+.5)*depth/10,width,.104,depth/10-.012)
 box('Deck fascia','wood',center,.065,z-depth,width,.13,.09)
 if(pergola||veranda){
   for(const i of [-1,1]){
     const X=center+i*(width/2-.14)
     box('Porch post','trim',X,1.31,z-depth+.12,.15,2.62,.15)
     box('Post base','shutter',X,.32,z-depth+.12,.23,.5,.23)
     box('Knee brace','trim',X-i*.28,2.35,z-depth+.12,.12,.82,.12).rotation.z=i*.78
   }
   box('Porch beam','trim',center,2.57,z-depth+.12,width+.28,.2,.18)
   if(pergola){
     box('Ledger','wood',center,2.59,z-.08,width,.15,.16)
     for(let i=-5;i<=5;i++)box('Pergola rafter','wood',center+i*width/10,2.73,z-depth/2-.12,.11,.16,depth+.3)
   }else{
     box('Veranda roof','roof',center,2.8,z-depth/2-.12,width+.32,.16,depth+.3).rotation.x=-.13
     box('Drip edge','trim',center,2.63,z-depth-.26,width+.4,.13,.11)
   }
 }else if(patio==='canopy'){
   for(let i=-4;i<=4;i++)box('Striped awning',i%2?'trim':'accent',x+i*.23,2.51,z-.61,.23,.1,1.38).rotation.x=-.31
 }
 const seat=x+sign*1.52
 box('Garden bench','shutter',seat,.54,z-1.28,1.34,.12,.52)
 for(const i of [-1,1])box('Bench leg','wood',seat+i*.51,.3,z-1.28,.12,.43,.4)
 for(const y of [.78,1])box('Bench back','shutter',seat,y,z-1.06,1.34,.18,.075)
 for(const i of [-1,1])box('Back support','wood',seat+i*.54,.8,z-1.02,.08,.61,.09)
 box('Porch light','gold',x-sign*.81,1.83,z-.13,.19,.33,.28)
 box('Light cap','edge',x-sign*.81,2.02,z-.13,.29,.08,.34)
}

function garden(p,kit,z,sign,shed){
 const {box,mesh,leaf,slab}=kit
 if(shed){
   const sx=sign*(p.plot[0]/2-2.2),sz=p.rearWing?-p.plot[1]/2+2.1:z-4.42
   gardenShed(shed,sx,sz,sign,kit)
   for(let i=0;i<3;i++){
     const pad=slab('Garden stone','path',sx-sign*(1.55+i*.65),sz+.13*i,.54,.66,.008)
     pad.userData.projection='paths'
   }
 }else{
   // A small fruit tree in the far corner, clear of the deck.
   const tx=sign*(p.plot[0]/2-2.25),tz=z-4.15
   const trunk=box('Tree trunk','wood',tx,1.01,tz,.26,2.05,.26)
   trunk.userData.landscape=true
   for(const [dx,dy,dz,r] of [[0,2.84,0,1.18],[-.68,2.1,.22,.89],[.66,2.23,-.2,.94],[0,2.04,-.57,.81]]){
     const crown=mesh('Shrub',leaf,dy>2.3?'lime':'leaf')
     crown.position.set(tx+dx,dy,tz+dz);crown.scale.setScalar(r)
     for(let i=0;i<4;i++){
       const a=i*Math.PI/2+dy
       const fruit=mesh('Bloom',leaf,'gold')
       fruit.scale.setScalar(.116)
       fruit.position.set(tx+dx+Math.cos(a)*r*.89,dy-.16,tz+dz+Math.sin(a)*r*.89)
     }
   }
   for(let i=-2;i<=2;i++){
     const clump=mesh('Shrub',leaf,i%2?'leaf':'lime')
     clump.position.set(tx+i*.41,.23,tz+.48-.08*i*i)
     clump.scale.set(.36,.36,.37)
   }
 }
}

export function gardenShed(style,x,z,side,{root,box,face,opening}){
 // Side 0 turns the front shed back toward the house.
 const group=new Group();group.name='Garden shed';root.add(group)
 group.position.set(x,0,z);group.rotation.y=side===0?Math.PI:-side*Math.PI/2
 const studio=style==='studio',barn=style==='barn'
 const a=studio?1.54:barn?1.45:1.24,b=studio?1.02:1.22,h=2.41
 const siding=barn?'accent':studio?'shutter':'wall'
 const part=(name,k,...args)=>box(name,k,...args,group)
 const surface=(name,k,points)=>face(name,k,points,group)
 surface('Floor','floor',[[-a,0,b],[a,0,b],[a,0,-b],[-a,0,-b]])
 part('Shed back',siding,0,h/2,-b,2*a,h,.075)
 for(const i of [-1,1]){
   part('Shed side',siding,i*a,h/2,0,.08,h,2*b)
   for(const j of [-1,1])part('Corner trim','trim',i*a,h/2,j*b,.135,h,.135)
   // Cross-paned side windows are visible from either street or backyard.
   part('Shed casing','trim',i*(a+.052),1.36,0,.08,1.03,1.29)
   part('Garden glass','glass',i*(a+.103),1.36,0,.035,.83,1.1)
   part('Sash','trim',i*(a+.14),1.36,0,.05,.055,1.12)
   part('Mullion','trim',i*(a+.14),1.36,0,.05,.87,.055)
 }
 const u=studio?-.52:0
 for(const [l,r] of [[-a,u-.5],[u+.5,a]])part('Door jamb',siding,(l+r)/2,h/2,b,r-l,h,.08)
 part('Shed header',siding,u,(h+2.12)/2,b,1,h-2.12,.08)
 const frame=new Group();frame.position.z=b;group.add(frame)
 opening({kind:'door',face:'shed',w:1,h:2.12,y:0,u},frame)
 const profile=studio?[[-a,.11],[a,.71]]:barn?[[-a,0],[-a*.62,.8],[0,1.14],[a*.62,.8],[a,0]]:[[-a,0],[0,.81],[a,0]]
 for(let j=1;j<profile.length;j++){
   const [l,low]=profile[j-1],[r,high]=profile[j]
   for(const i of [-1,1]){
     const points=[[l,h,i*b],[r,h,i*b]]
     if(high)points.push([r,h+high,i*b])
     if(low)points.push([l,h+low,i*b])
     surface('Shed gable',siding,points)
   }
   const slope=Math.atan2(high-low,r-l),len=Math.hypot(r-l,high-low)+.18
   part('Shed roof','roof',(l+r)/2,h+(low+high)/2+.025,0,len,.14,2*b+.44).rotation.z=slope
   for(const i of [-1,1])part('Shed fascia','trim',(l+r)/2,h+(low+high)/2+.025,i*(b+.22),len,.17,.06).rotation.z=slope
 }
}
