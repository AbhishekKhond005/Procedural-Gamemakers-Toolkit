# 14. Road lanes and connected routes

**Goal** — Derive traffic, pedestrian and parking data from editable roads.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [3. Shared document and asset contracts](03-contracts.md), [9. Regional regeneration and locks](09-regions.md)

## Inspect first

- `map-maker/src/tools/road.js`
- `map-maker/src/roads.js`
- `map-maker/src/metro.js`
- `gable/src/station-routing.js`
- `world-maker/src/terrain.js`

## Implement in order

1. Create shared/core/routes.js. Sample curve output by arc length at 1 m and intersection endpoints. Split at junctions, preserve road IDs and merge near-coincident endpoints within 5 cm at compatible heights. Store direction, lane count, speed, surface and driving side per profile. Default left-hand traffic, configurable per project.

2. Offset lanes inside carriageway excluding medians. Connect legal incoming and outgoing lanes with tangent curves. Reject swept paths crossing islands. Derive separate sidewalks, crossings, parking poses, driveways, stop lines and platform links. Mark overpasses disconnected. Tie building entrances to nearby walk nodes only when clearance succeeds.

3. Publish nodes and directed edges with stable IDs, length, width, allowed modes and cost. Render F3 arrows and disconnected warnings. Feed markings, signal locations, minimap and navigation from this graph. Rebuild affected junctions on edit.

## Acceptance test

Create `tools/tests/routes.mjs` and automate the following scenario. Record visual checks separately where necessary.

Exercise T, four-way, divided boulevard, dead end, driveway and elevated crossing. Assert paths never jump levels, cross medians or drive against one-way edges.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/routes.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [15. First drivable vehicle](15-car.md)
