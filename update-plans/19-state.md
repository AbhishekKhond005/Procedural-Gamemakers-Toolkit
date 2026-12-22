# 19. World state and save games

**Goal** — Keep designed worlds intact while gameplay changes persist on request.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [2. Project files autosave and recovery](02-projects.md), [7. Gameplay anchors and interactions](07-interactions.md), [10. World cells and incremental rebuilds](10-cells.md), [15. First drivable vehicle](15-car.md), [18. Material library weather and rendering](18-materials.md)

## Inspect first

- `world-maker/src/app.js`
- `shared/door-controls.js`
- `world-maker/src/walk.js`
- `tools/project-server.mjs`

## Implement in order

1. Create world-maker/src/state.js with {schema,worldId,baseRevision,clock,weather,player,entities,missions}. Index sparse component changes by stable instance path. Use physical metres for saved simulation poses. Store door progress, switch, damage, vehicle pose, NPC state and inventory. Never serialize live Three or physics handles.

2. Initialize a temporary session on Play. Apply changes before activating reloaded cells. Escape discards session by default. Add explicit Save slot and Continue with atomic revision writes in a separate saves collection plus offline JSON import/export.

3. Validate schema and references before restore. Reject wrong world. On newer design show removed IDs, incompatible components and obstructed poses. Restore valid entries on confirmation, retain original slot, use nearest clear spawn for invalid player pose.

## Acceptance test

Create `tools/tests/state.mjs` and automate the following scenario. Record visual checks separately where necessary.

Open a door, move a car, unload and revisit, save and restart. Compare original map bytes. Test corrupt slots, removed building, fresh Play and Continue.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/state.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [20. Spatial audio](20-audio.md)
