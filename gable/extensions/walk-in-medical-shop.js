(() => {
// Gable extension: single-storey walk-in medical shop. Coordinates are Gable
// units, the street is at +Z and every opening uses the block-local hole
// convention shared by the floor plan and the 3D model.
const concepts = [
  {style:'Cross',title:'Cross pavilion',w:8.2,d:6.9,h:3.28,entry:-.19,doorW:1.56,doorH:2.34,
   leftCount:1,rightCount:2,wall:'#d4a59b',accent:'#9e4b46',trim:'#f5eee7',roof:'#74524e',shutter:'#b9847c'},
  {style:'Capsule',title:'Capsule corner',w:6.4,d:9.1,h:3.2,entry:.105,doorW:1.5,doorH:2.34,
   leftCount:1,rightCount:1,wall:'#ddb3ac',accent:'#a04f52',trim:'#f7efea',roof:'#6f5157',shutter:'#c69893'},
  {style:'Vital',title:'Vital arcade',w:9,d:7.9,h:3.4,entry:-.045,doorW:1.64,doorH:2.36,
   leftCount:1,rightCount:2,wall:'#cf9c92',accent:'#97454a',trim:'#f4ebe0',roof:'#6d4c49',shutter:'#b77f77'},
  {style:'Remedy',title:'Remedy house',w:7.4,d:8.7,h:3.3,entry:.16,doorW:1.54,doorH:2.34,
   leftCount:2,rightCount:1,wall:'#d6a39a',accent:'#a35149',trim:'#f3e9dc',roof:'#75524b',shutter:'#bd877d'}
]

function plan({slot, random}){
  const c = concepts[slot]
  const w = c.w + random() * .38, d = c.d + random() * .42, h = c.h + random() * .1
  const sideSpace = .72 + random() * .14
  const frontSpace = 1.86 + random() * .12
  const rearSpace = 1.42 + random() * .1
  const z = (rearSpace - frontSpace) / 2, pd = d + frontSpace + rearSpace
  const front = z + d / 2, back = z - d / 2, left = -w / 2, right = w / 2
  const entry = w * c.entry + (random() - .5) * .14
  const doorW = c.doorW, doorH = c.doorH
  const holes = []
  // Convert a facade coordinate (world X on front/back, world Z on sides)
  // into the hole's block-local u.
  const at = (face, pos) => face === 'front' ? pos : face === 'back' ? -pos :
    face === 'left' ? pos - z : z - pos
  const hole = (face, pos, kind, width, height, y, extra = {}) =>
    holes.push({block:'Shop', face, u:at(face, pos), kind, w:width, h:height, y, ...extra})
  hole('front', entry, 'door', doorW, doorH, 0, {
    style:'glass', clear:true, automatic:true, motion:entry < 0 ? 'slide-right' : 'slide-left'})

  // Large storefront panes are fitted between the side piers and the entrance.
  const pier = .34 + random() * .05, gap = .25, winY = .46, winH = 2.1
  function windows(face, from, to, preferred){
    let count = Math.max(1, preferred)
    while (count > 1 && (to - from - gap * (count - 1)) / count < 1.28) count--
    const width = (to - from - gap * (count - 1)) / count
    if (width < .9) return
    for (let i = 0; i < count; i++)
      hole(face, from + width / 2 + i * (width + gap), 'window', width, winH, winY,
        {style:'picture', clear:true})
  }
  const bayL = entry - doorW / 2 - gap, bayR = entry + doorW / 2 + gap
  windows('front', left + pier, bayL, c.leftCount)
  windows('front', bayR, right - pier, c.rightCount)

  // Interior partitions and rooms follow four different plan topologies.
  const partitions = [], rooms = [], doors = []
  const inner = .16, doorInterior = .96, interiorH = 2.06
  let rearX = 0
  const buying = (rect, polygon, label) => {
    const room = {name:'Buying area', use:'public', rect}
    if (polygon) room.polygon = polygon
    room.label = label || [(rect[0] + rect[2]) / 2, (rect[1] + rect[3]) / 2]
    rooms.push(room)
  }
  const backRoom = rect => rooms.push({name:'Back room', use:'private', rect})
  const partition = (along, atPos, from, to, door) =>
    partitions.push({along, at:atPos, from, to, doors:door ? [door] : []})

  if (c.style === 'Cross') {
    // Full-width back room behind a single cross partition.
    const splitZ = back + 2.48 + random() * .16
    const doorX = entry + 2.55 + random() * .18
    buying([left, splitZ, right, front], null)
    backRoom([left, back, right, splitZ])
    partition('x', splitZ, left, right, {at:doorX, w:doorInterior, h:interiorH})
    doors.push({x:doorX, z:splitZ, face:'front', w:doorInterior, open:false})
    rearX = doorX
  } else if (c.style === 'Capsule') {
    // Rear-right back room; the buying area wraps along a deep left aisle.
    const roomW = 2.88 + random() * .18, roomD = 2.56 + random() * .14
    const splitX = right - roomW, splitZ = back + roomD
    const doorX = splitX + roomW * .43
    buying([left, back, right, front],
      [[left, front], [right, front], [right, splitZ], [splitX, splitZ], [splitX, back], [left, back]],
      [(left + right) / 2 - .6, (splitZ + front) / 2])
    backRoom([splitX, back, right, splitZ])
    partition('z', splitX, back, splitZ, null)
    partition('x', splitZ, splitX, right, {at:doorX, w:doorInterior, h:interiorH})
    doors.push({x:doorX, z:splitZ, face:'front', w:doorInterior, open:false})
    rearX = doorX
    // Tall portrait windows down the aisle.
    const y = .82, sh = 1.82
    for (const zz of [back + 1.3, splitZ + (front - splitZ) * .52])
      hole('left', zz, 'window', 1.12, sh, y, {style:'picture', clear:true})
  } else if (c.style === 'Vital') {
    // Rear-left back room; a service aisle on the right reaches the rear exit.
    const roomW = 3.32 + random() * .2, roomD = 2.5 + random() * .14
    const splitX = left + roomW, splitZ = back + roomD
    const doorX = left + roomW * .5
    buying([left, back, right, front],
      [[splitX, back], [right, back], [right, front], [left, front], [left, splitZ], [splitX, splitZ]],
      [(splitX + right) / 2 + .2, (splitZ + front) / 2])
    backRoom([left, back, splitX, splitZ])
    partition('x', splitZ, left, splitX, {at:doorX, w:.98, h:interiorH})
    partition('z', splitX, back, splitZ, null)
    doors.push({x:doorX, z:splitZ, face:'front', w:.98, open:false})
    rearX = left + roomW * .68
    hole('right', front - 1.55, 'window', 1.2, 1.8, .84, {style:'picture', clear:true})
  } else {
    // Rear-centre back room with shopping aisles wrapping both sides.
    const roomW = 2.74 + random() * .18, roomD = 2.62 + random() * .14
    const bx = -w * .035, splitZ = back + roomD
    const a = bx - roomW / 2, b = bx + roomW / 2
    buying([left, back, right, front],
      [[left, back], [a, back], [a, splitZ], [b, splitZ], [b, back], [right, back], [right, front], [left, front]],
      [(left + right) / 2, (splitZ + front) / 2])
    backRoom([a, back, b, splitZ])
    partition('x', splitZ, a, b, {at:bx, w:doorInterior, h:interiorH})
    partition('z', a, back, splitZ, null)
    partition('z', b, back, splitZ, null)
    doors.push({x:bx, z:splitZ, face:'front', w:doorInterior, open:false})
    rearX = bx
    hole('left', back + 1.32, 'window', 1.08, 1.72, .88, {style:'picture', clear:true})
  }
  hole('back', rearX, 'door', .98, 2.12, 0, {style:'flush'})

  return {
    title:c.title, w, d, x:0, z, entry, parkX:null, parking:'none', garage:0, fenceStyle:'none',
    plot:[w + sideSpace * 2, pd],
    palette:{wall:c.wall, accent:c.accent, trim:c.trim, roof:c.roof, shutter:c.shutter},
    blocks:[{name:'Shop', x:0, z, w, d, h}],
    holes,
    medical:{style:c.style, partitions, sign:c.style, doorW, doorH, rearX,
      signTop:h + ({Cross:.38+.22+2.95,Capsule:.46+.25+4.15,Vital:.32+.42+3,Remedy:.4+.24+3.28}[c.style])},
    floorPlans:[{name:'Ground floor', base:0, rooms, doors, fixtures:[]}]
  }
}

registerHouseType({
  number:9, slug:'walk-in-medical-shop', name:'Walk in medical shop',
  count:4, plan
})
})()
