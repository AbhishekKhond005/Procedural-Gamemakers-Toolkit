// All door parts move with a single hinge or track, in local sill coordinates.
export function doorPanel(style,w,h,part,glazing){
 if(style==='glass'||style==='craftsman'){
   const glass=style==='glass',rim=glass?.085:.115
   const bottom=glass?.2:h*.64,top=h-rim
   for(const x of [rim/2,w-rim/2])part('Door stile','accent',x,h/2,0,rim-.006,h,.09)
   part('Door head','accent',w/2,h-rim/2,0,w-2*rim+.006,rim,.09)
   part('Door base','accent',w/2,bottom/2,0,w-2*rim+.006,bottom,.09)
   part('Door glazing',glazing,w/2,(bottom+top)/2,0,w-2*rim+.006,top-bottom,.032)
   if(glass){
     part('Kick plate','iron',w/2,.1,.05,w-.02,.14,.015)
     part('Pull','iron',w-rim/2,h*.5,.086,.032,h*.38,.035)
     for(const y of [.33,.67])part('Pull mount','iron',w-rim/2,h*y,.058,.032,.036,.06)
     return
   }
   for(const i of [1,2]){
     part('Door muntin','accent',rim+(w-2*rim)*i/3,(bottom+top)/2,0,.035,top-bottom,.068)
     part('Recessed panel','accent',w*i/3,bottom*.47,.05,w*.25,bottom*.74,.035)
   }
   part('Door shelf','accent',w/2,bottom-.045,.069,w-.09,.073,.1)
 }else{
   part('Door leaf','accent',w/2,h/2,0,w-.012,h,.09)
   if(style==='plank'){
     for(let i=1;i<6;i++)part('Board joint','edge',w*i/6,h/2,.046,.012,h-.03,.008)
     for(const y of [.19,.81])part('Strap hinge','iron',w*.21,h*y,.06,w*.42,.064,.025)
   }else if(style==='flush'){
     for(const y of [.25,.5,.75])part('Door reveal','iron',w/2,h*y,.047,w-.04,.012,.01)
   }else{
     part('Upper pane','glass',w/2,1.61,.052,w-.31,.58,.03)
     part('Crossbar','trim',w/2,1.61,.078,w-.31,.045,.03)
     for(const i of [.28,.72])part('Raised panel','accent',w*i,.62,.06,w*.32,.87,.045)
   }
 }
 part('Brass handle','gold',w-.14,1.03,.115,.085,.095,.13)
}

export function windowBars(style,w,h,part){
 if(style==='picture')return
 if(style==='grid'){
   for(const y of [1/3,2/3])part('Sash','trim',0,h*y,.055,w,.042,.055)
   const cols=Math.max(2,Math.round(w/.65))
   for(let i=1;i<cols;i++)part('Mullion','trim',w*(i/cols-.5),h/2,.05,.042,h,.06)
 }else if(style==='casement'){
   part('Mullion','trim',0,h/2,.05,.086,h,.06)
   part('Casement latch','iron',.025,h*.45,.093,.024,.14,.035)
 }else if(style==='transom'){
   part('Transom','trim',0,h*.77,.055,w,.073,.06)
 }else{
   part('Sash','trim',0,h*.57,.055,w,.06,.06)
   if(style!=='bathroom')for(const i of w>2?[-1,1]:[0])part('Mullion','trim',w*i/4,h/2,.05,.055,h,.06)
 }
}
