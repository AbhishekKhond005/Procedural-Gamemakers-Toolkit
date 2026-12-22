// Copy into types/ under a new filename, then load it from index.html.
registerHouseType({
  number: 2, slug: 'example', name: 'Example', count: 3,
  defaults: {asymmetry:true, practical:true, mix:true, scale:true},
  palettes: [0, 2, 4],
  plan({slot, random, pick}) {
    const w = [9, 12, 15][slot] + random() * .5
    const side = pick([-1, 1])
    return {
      doorStyle:['plank','classic','craftsman'][slot],
      windowStyle:['casement','sash','picture'][slot],
      garageStyle:'panelled',fenceStyle:slot===2?'cedar':'picket',
      title: ['Small', 'Medium', 'Large'][slot],
      w, d: 8 + slot, pitch: [.45, .56, .79][slot], hip: slot === 1 ? 1.8 : 0,
      entry: side * (w/2 - 2), entryDepth: 1.5 + slot * .45,
      bay: slot === 1 ? {x:-side * 3, w:4, depth:2} : null,
      garage: [0, 0, 4][slot], parkingSide: -side, garageDepth: 1,
      dormers: slot === 2 ? [0] : [],
      porch: slot > 0, chimney: false, shutters: slot !== 0, awning: slot === 0
    }
  },
  // Optional. Add a low planter beside the front walkway.
  finish(plan) {
    plan.details.push({name:'Planter',material:'wood',size:[.6,.4,.6],
      center:[plan.x+plan.entry+1.9,.2,plan.d/2+plan.entryDepth+1.5]})
  }
})
