# 7. Gameplay anchors and interactions

**Goal** — Make future characters, vehicles and missions use the same object interface.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [4. Direct 3D editing and history](04-editing.md), [6. Collision independent of artwork](06-collision.md)

## Inspect first

- `shared/door-controls.js`
- `world-maker/src/walk.js`
- `gable/src/floor-plan.js`
- `gable/src/garage.js`
- `asset-maker/src/metro`
- `asset-workbench/src/app.js`

## Implement in order

1. Define anchor {id,kind,position,yaw,clearance,tags} and action {id,verb,anchorId,rangeM,requires}. Generate doors, room portals, service counters, seats, parking poses, lamp emitters, platform boarding points and compatible wall/roof sockets from source plans.

2. Add Workbench anchor placement with local-axis gizmo, numeric metres and clearance preview. Transform through parent matrices once. Validate unique IDs, finite coordinates, compatible sockets and reachable approach space. Show blocked anchors in F3.

3. Create world-maker/src/interactions.js with register, query, canUse, execute and reset. Rank by visible aim hit then distance then ID. Use 2 m default reach, line-of-sight and contextual prompt. Keep existing door pivot animation, original-opening targeting and orbit clicks.

4. Route E through a single dispatcher. Register door, gate and light toggle first. Add a two-seat bench test fixture with occupancy and release. Hide verbs without handlers. Emit typed state events for later pickups, shops, vehicles and safes.

## Acceptance test

Create `tools/tests/interactions.mjs` and automate the following scenario. Record visual checks separately where necessary.

Rotate a unit with two seats. Confirm distinct occupancy, blocked use through a wall, correct prompt, moving-door close and deterministic reset after Play.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/interactions.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [8. Nested prefabs and controlled updates](08-prefabs.md)
