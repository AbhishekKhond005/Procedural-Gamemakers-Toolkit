# 16. Zones street profiles and decoration

**Goal** — Draw roads, assign neighbourhood types and furnish streets in one preview.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [8. Nested prefabs and controlled updates](08-prefabs.md), [9. Regional regeneration and locks](09-regions.md), [14. Road lanes and connected routes](14-routes.md)

## Inspect first

- `map-maker/src/city.js`
- `map-maker/src/city-library.js`
- `map-maker/src/render.js`
- `map-maker/src/main.js`

## Implement in order

1. Add polygon zones with priority then stable ID tie-break. Clip to land and resolve overlapping plots by largest covered area. Provide residential, commercial, industrial, park, forest, construction, parking, farmland and waterfront presets. Filter eligible assets by tags, frontage, height, setbacks and density. Show missing families instead of substituting unrelated assets.

2. Extract reusable road dressing from city generation. Sample left/right edges by arc length. Default residential trees 9 m, lamps 24 m, parking 35%, jitter 20%. Preserve world scale. Reserve junctions, hydrants, door arcs, driveways, crossings, sightlines and continuous pedestrian paths before placing props.

3. Add Decorate pass using paths for benches, service areas for crates/bins, curb sockets for drains and hydrants, roof/wall sockets for equipment and signs. Validate using existing problem plus expanded clearance tests. Explain skipped placements. Road edits regenerate owned slots only.

4. Add 4 m sparse brush grid with radius, strength, falloff, erase and undo for vegetation, height, wealth, maintenance, age, wear, clutter, traffic and population. Sample values deterministically by world position. Connect first seven to generation and finishes, last two to simulation budgets.

## Acceptance test

Create `tools/tests/zones.mjs` and automate the following scenario. Record visual checks separately where necessary.

Reshape one road beside a locked shop. Confirm attached lamps follow, no driveway is blocked, manual props stay fixed and brush undo reproduces the original output.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/zones.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [17. Elevation terrain and water](17-elevation.md)
