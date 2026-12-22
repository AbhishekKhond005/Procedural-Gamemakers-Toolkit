// Existing plans and map coordinates stay in scene units, including legacy files.
// One physical metre now spans 0.9 scene units.
export const unitsPerMetre=.9
export const characterScale=1.03
export const characterUnits=value=>value*unitsPerMetre*characterScale
export const metres=value=>value/unitsPerMetre
export const squareMetres=value=>value/(unitsPerMetre*unitsPerMetre)
export const sceneUnits=value=>value*unitsPerMetre
export const dimensions=values=>values.map(v=>metres(v).toFixed(1)).join(' × ')
export const unitMetadata={units:'m',coordinateUnits:'scene',unitsPerMetre}
