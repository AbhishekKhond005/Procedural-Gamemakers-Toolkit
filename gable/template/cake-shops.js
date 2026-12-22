// Optional example. Copy to types/cake-shops.js and register before gable.js.
// Change 5 before first installation if another module already uses it.
registerHouseType({
  number:7,slug:'cake-shops',name:'Cake shops',count:3,
  plan({slot,random,pick}){
    return {
      fenceStyle:'none',doorStyle:'glass',windowStyle:'picture',
      layout:slot,
      title:['Pickup counter','Tea room with a side gallery','Celebration cake studio'][slot],
      w:[9,12.4,15][slot]+random()*.36,d:[7.6,9.4,11.6][slot],pitch:.46,
      roofForm:['shed','hip','flat'][slot],upper:slot===2?'full':null,
      entry:[2.35,-3.6,4.5][slot],entryDepth:2,garage:0,garageDepth:1,
      parking:slot?'pad':'none',parkingSide:slot===1?1:-1,
      dormers:[],shutters:false,awning:slot===0,backDoor:true,sideDoor:false,
      partition:pick([true,false]),
      colors:pick([['#f6d6c1','#6c3947','#fff2d9','#ad375c','#622f48'],
                   ['#ffe1ad','#36585b','#fff6e5','#227065','#315055']])
    }
  },
  finish(p){
    for(const o of p.holes){
      if(o.face==='front')o.clear=true
      if(o.kind==='door'&&o.face==='front')o.motion='slide-left'
      if(o.kind==='door'&&o.face==='back')o.style='flush'
      if(o.kind==='window'&&o.face!=='front')o.style='casement'
    }
    const {x,w,d,layout}=p,l=x-w/2,r=x+w/2,b=-d/2,f=d/2,entry=x+p.entry
    const room=(name,use,rect,label)=>({name,use,rect,...(label?{label}:{})})
    const ground={name:'Ground floor',base:0,
      rooms:[room('Welcome','circulation',[entry-1.675,f,entry+1.675,f+p.entryDepth],[entry,f+.46])],
      doors:[{x:entry,z:f,w:2.4,face:'front',open:true}],fixtures:[]}
    const {rooms,doors,fixtures}=ground
    p.floorPlans=[ground]
    const stairs={kind:'stairs',rect:[l+1.35,.75,l+2.8,4.25]}
    if(layout===0){
      // A continuous rear production bench feeds one short collection line.
      const divider=x+1.4
      rooms.push(room('Bake room','work',[l,b,p.partition?divider:r,0]),
                 room('Pickup','public',[l,0,r,f],[x,2.45]))
      if(p.partition){
        rooms.push(room('Pantry','storage',[divider,b,r,0],[x+3.2,-1.1]))
        doors.push({x:divider,z:-2.25,w:.9,face:'left'})
      }
      doors.push({x:p.partition?x+.57:x+2.6,z:0,w:1,face:'front'})
      fixtures.push({name:'Cake case',kind:'counter',rect:[l+.6,.55,p.partition?x-.85:x+1,.99]},
                    {name:'Ovens',rect:[l+.45,b+.2,x-1.5,b+.93]})
    }else if(layout===1){
      // The guest gallery runs the full depth, beside both staff and public rooms.
      const split=x+1.55
      rooms.push(room('Kitchen','work',[l,b,split,0]),
                 room('Order here','public',[l,0,split,f]),
                 room('Tea room','public',[split,p.partition?0:b,r,f],[split+1.5,p.partition?2.4:0]))
      if(p.partition){
        rooms.push(room('Party room','private',[split,b,r,0],[split+1.5,-2.4]))
        doors.push({x:split+1.7,z:0,w:1,face:'front'})
      }
      doors.push({x:x-.1,z:0,w:1,face:'front'},
                 {x:split,z:2.4,w:2.1,face:'left',open:true},
                 {x:split,z:-2.2,w:1,face:'right'})
      fixtures.push({name:'Display',kind:'counter',rect:[l+.6,.6,x-1.4,1.35]})
      for(const z of [-3.3,-1.9,1.9,3.3])
        fixtures.push({name:'Booth',rect:[r-1.7,z-.49,r-.35,z+.49]})
    }else{
      // One stair position links the public salon and the upstairs workshop.
      rooms.push(room('Tasting salon','public',[l,0,r,f]),
                 room('Production','work',[l,b,r,0]))
      doors.push({x:x+3,z:0,w:1.1,face:'front'})
      fixtures.push(stairs,{name:'Samples',kind:'counter',rect:[x-1.9,.55,x+1.4,1.18]},
                    {name:'Chillers',rect:[r-1.2,b+.5,r-.4,-1]})
      const u=p.blocks.find(v=>v.base),a=u.x-u.w/2,c=u.x+u.w/2
      // Split between the central windows, even when the facade gains a fifth pane.
      const panes=p.holes.filter(o=>o.block===u.name&&o.face==='front')
      const mid=Math.ceil(panes.length/2)
      const split=u.z-u.d/6,store=u.x+(panes[mid-1].u+panes[mid].u)/2
      p.floorPlans.push({name:'Decorating studio',base:u.base,
        rooms:[room('Classroom','public',[a,split,p.partition?store:c,u.z+u.d/2]),
               room('Finishing lab','work',[a,u.z-u.d/2,store,split]),
               room('Supplies','storage',[store,u.z-u.d/2,c,split])],
        doors:[{x:x-1,z:split,w:1,face:'front'},
               {x:store,z:split-1.7,w:1,face:'left'}],
        fixtures:[stairs,{name:'Sugar work',kind:'counter',rect:[x-4,-.6,x-1.8,.18]},
                  {kind:'shelf',rect:[c-1.2,split-3,c-.45,split-.25]},
                  ...[-3.7,store>x+1?-1.15:.35,3.3].map(dx=>({name:'Bench',rect:[x+dx,3.6,x+dx+2,4.4]}))]})
      if(p.partition){
        const studio=p.floorPlans[1]
        studio.rooms.push(room('Consultations','private',[store,split,c,u.z+u.d/2]))
        studio.doors.push({x:store,z:1.4,w:1,face:'left'})
      }
    }
    // Three tiers and a cherry above the door, all attached to the entry facade.
    for(let i=0;i<3;i++){
      p.details.push({name:'Cake emblem',material:i===1?'accent':'trim',
        center:[entry,2.42+i*.16,f+p.entryDepth+.06],size:[1.14-i*.27,.15,.16]})
    }
    p.details.push({name:'Cherry',material:'accent',center:[entry,2.91,f+p.entryDepth+.06],size:[.15,.16,.16]})
  }
})
