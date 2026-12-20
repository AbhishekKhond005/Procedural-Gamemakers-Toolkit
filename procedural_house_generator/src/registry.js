globalThis.houseTypes = new Map()
globalThis.registerHouseType = t => {
  if (!/^[a-z][a-z0-9-]*$/.test(t.slug) || !Number.isSafeInteger(t.number) || t.number < 1 ||
      !t.name || typeof t.plan !== 'function' || ![3,4].includes(t.count) ||
      houseTypes.has(t.slug) || [...houseTypes.values()].some(v=>v.number===t.number))
    throw Error('Invalid or duplicate house type: '+t.slug)
  houseTypes.set(t.slug,t)
}
