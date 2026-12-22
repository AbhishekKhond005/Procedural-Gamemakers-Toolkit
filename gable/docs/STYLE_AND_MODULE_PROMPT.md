# Gable style and module prompt

Give this file to an LLM. If it has the workspace, it can inspect the closest built-in type. Append your brief under **New building brief**. For the plan schema and a worked non-residential building, read TEMPLATE_PROMPT.md and template/cake-shops.js. Use this file's drop-in installation steps.

## What Gable buildings look like

The buildings read as small, practically laid out places at eye level. Start with a dominant mass, then use a subordinate entry, service wing, garage or upper floor to establish asymmetry. Massing, roof orientation and setback should vary coherently across designs. Place windows to serve actual rooms. Use real door and sill heights, consistent reveals, aligned heads where appropriate, credible eaves and connections between roofs. Let doors, stairs, parking, fences and garden elements establish scale.

Suburban designs combine restrained warm plaster, softened sage and blue-gray walls, warm cream trim and darker roofs. Accent colour concentrates on doors, shutters or a porch. Gables, hips, low modern roofs and attached bays have different silhouettes. Develop character with one or two details such as a porch, transom, picture window, shutters or a small round window. The secondary elevations should make sense with the rear door, service area and privacy glazing.

Apartments are compact walk-ups with stacked opening rhythms, a legible shared stair, deeper balconies and visible roof drainage. Vary screens, balcony depth and roof terraces at the scale of a real unit. Petrol stations use legible canopy profiles, limited brand colours, practical pump islands, marked routes and a compact shop. Construction sites tell a story through excavation, exposed structure, weathered containers and the placement of equipment along a clear service lane. Apply the same logic to a new civic or commercial building. Its program should shape the site, massing and fa?ade.

Treat the plot as part of the asset. Draw a plausible route from the street to the front door, keep service and public access coherent, and reserve clear space for doors, gates and vehicles. Pavers, gravel, low bushes and threshold details should reinforce those routes. Put strong colours on signage and small features. Check the ground floor, rear, overhead silhouette and night preview.

## Implementation contract

Use globalThis.registerHouseType with a unique slug and permanent integer number. Inspect src/registry.js and existing types before choosing both. Use count 3 or 4. Follow the plan and optional finish hooks in the closest type. The standard renderer consumes massing, openings, yard and palette data. Read src/core.js, src/model.js and src/rules.js before choosing fields or dimension ranges. Use the provided random, pick and batchRandom inputs to reproduce designs. Return serializable data and leave collision checks and exports to the shared engine.

For interior diagrams, copy the plan.floorPlans structure from template/cake-shops.js and check src/floor-plan.js. Give each floor meaningful room sizes and connections. Diagrams are schematic. 3D uses the existing renderer and its supported geometry fields. For a police station, public reception, staff entry and secure parking can guide massing and circulation even when the floor-plan detail is schematic. Use apartments or other special plan shapes only if the renderer already supports that structure.

Keep Y up, +Z street-facing and the plot centered. Gable dimensions are scene units at 0.9 per physical metre. Keep plot, paths, driveway, gates and overhangs aligned with geometry. Test adjacent openings, vehicle access, doors and floor plans at multiple seeds. Check the failures array and export a map to verify the same design opens in World Maker.

## Working building module reference

This is Gable's existing cake-shop example. It demonstrates one complete, reusable pattern for a civic or commercial building. Choose a different identity for the requested type. The shipped categories use numbers 1, 3, 4, 5 and 6. Numbers 2 and 7 are used by the optional examples. Pick an unused number of 8 or higher after checking installed extensions. Keep the seed and slot logic reproducible.

~~~js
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
~~~

## Install and check

Save the JavaScript alone as a .js or .mjs file directly in this tool's extensions/ folder. Launch with the Windows .cmd file from the full workspace. The launcher discovers extensions and builds the browser files before opening the app. For an already open page, reload after launching. This uses the workspace's Node.js and installed npm dependencies. On other platforms run node shared/build-tools.mjs from the workspace root and open the tool's index.html. Review generated code before running it. It executes with the tool's access, including its browser catalogue.

Keep the extension and its identity with your project. Work from source files, never the generated browser bundles. Use no network access, external assets, new npm dependencies, or changes to existing files. Return a single complete JavaScript module and its suggested filename. If the request needs behavior the existing renderer cannot express, identify the specific limitation and what the module can deliver with the current renderer.

## New building brief
