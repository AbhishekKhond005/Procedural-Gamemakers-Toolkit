// Typical height, crown radius, first fork, leaf length relative to height, width, summer colours.
export const families={
 Oak:[8,.49,.31,.051,.64,0x16523e,0x84b948],
 Maple:[7,.36,.30,.055,.85,0x235c36,0xb5cb43],
 Birch:[10,.24,.32,.035,.57,0x427038,0xcbd957],
 Poplar:[13,.135,.18,.029,.67,0x245537,0x98c655],
 Willow:[8,.40,.29,.068,.23,0x37633b,0xbccc56],
 Pine:[11,.24,.12,.046,.32,0x133c39,0x598d64]
}

const habits = new Map()
export const familyHabit = name => habits.get(name) ?? name

export function registerFamily(name, habit, settings) {
 if (!/^[A-Za-z][A-Za-z0-9 ]{0,39}$/.test(name) || Object.hasOwn(families,name) ||
     !['Oak','Maple','Birch','Poplar','Willow','Pine'].includes(habit))
  throw Error('Invalid or duplicate Grove family: '+name)
 const {height,radius,fork,leafLength,leafWidth,shade,sun}=settings
 const inRange=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max
 if (!inRange(height,2,24)||!inRange(radius,.08,.65)||!inRange(fork,.08,.8)||
     !inRange(leafLength,.02,.1)||!inRange(leafWidth,.1,1)||
     ![shade,sun].every(n=>Number.isInteger(n)&&n>=0&&n<=0xffffff))
  throw Error('Invalid Grove family geometry or colours: '+name)
 families[name]=Object.freeze([height,radius,fork,leafLength,leafWidth,shade,sun])
 habits.set(name,habit)
}

// Compact plants use their own branching and blade geometry.
export const plantGroups={
 'Small trees':['Dogwood','Redbud','Cypress'],
 'Shrubs':['Boxwood','Spirea','Juniper'],
 'Grasses':['Fescue','Sedge','Switchgrass']
}
export const plantGroup=name=>Object.keys(plantGroups).find(k=>plantGroups[k].includes(name))
export const heightRange=name=>({
 'Small trees':[1,6,.1],Shrubs:[.2,3,.05],Grasses:[.1,2,.05]
}[plantGroup(name)]??[2,24,.1])

Object.assign(families,{
 Dogwood:[3.6,.52,.32,.104,.62,0x214f37,0x9dc953],
 Redbud:[3,.44,.18,.106,.85,0x224d3a,0xb9ce57],
 Cypress:[4.2,.14,.08,.103,.33,0x113d38,0x608d58],
 Boxwood:[.85,.62,.06,.158,.69,0x154836,0x85af42],
 Spirea:[1.1,.89,.05,.147,.49,0x30552c,0xbace54],
 Juniper:[.65,1.22,.05,.225,.32,0x153f3e,0x6caa89],
 Fescue:[.35,.81,0,1,.054,0x265351,0x91bba5],
 Sedge:[.55,1.06,0,1,.092,0x285027,0xb6ca53],
 Switchgrass:[1.2,.44,0,1,.062,0x475730,0xd1bc65]
})
