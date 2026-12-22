// Widths are defaults in meters. Each drawn road retains its own width.
export const roadTypes=[
 {id:'alley',name:'Alleyway',width:3,lanes:0,description:'Walking & two-wheelers'},
 {id:'local',name:'Small road',width:7,lanes:2,description:'2 lanes · two-way'},
 {id:'broad',name:'Broad road',width:16,lanes:4,description:'4 lanes · raised median'}
]

export const medianWidth=road=>road.type==='broad'?Math.min(2,road.width*.125):0
export function laneOffset(road,i,lanes){
 const median=medianWidth(road)
 return road.width*(i/lanes-.5)+(i<lanes/2?-median/4:i>lanes/2?median/4:0)
}
