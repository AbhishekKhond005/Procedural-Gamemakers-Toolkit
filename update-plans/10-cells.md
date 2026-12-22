# 10. World cells and incremental rebuilds

**Goal** — Keep nearby scenery responsive as maps grow.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [5. Performance dashboard and benchmark suite](05-bench.md), [6. Collision independent of artwork](06-collision.md), [7. Gameplay anchors and interactions](07-interactions.md), [9. Regional regeneration and locks](09-regions.md)

## Inspect first

- `world-maker/src/app.js`
- `world-maker/src/terrain.js`
- `world-maker/src/walls.js`
- `world-maker/src/lighting.js`

## Implement in order

1. Split generate into global parse/expand, road and wall resolution, lightweight placement index and per-cell construction. Use floor(metres(coordinate)/64) including negatives. Assign one owner by pivot and index all intersected cells by bounds. Keep terrain and shared lighting global initially.

2. Load nearby cells within two rings plus visible distant proxies. Retain one extra ring before eviction. Prioritize camera and two seconds of velocity ahead. Budget 4 ms of construction per frame, yield between assets, cancel stale revisions. Keep collision ready before enabling entry. In overview show all proxies.

3. Diff placement IDs, record revisions and transforms. Invalidate old/new bounds plus adjacent wall owners. Rebuild road-dependent geometry globally until localized output matches. Reference-count shared buffers, detach emitters and interaction registrations on unload. Add 64/128 m comparison and F3 cell overlay.

## Acceptance test

Create `tools/tests/cells.mjs` and automate the following scenario. Record visual checks separately where necessary.

Cross negative coordinates and cell seams repeatedly. Verify no duplicate buildings, missing walls, camera jumps or lost door states. Record both cell sizes on benchmark routes.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/cells.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [11. Instancing and visibility](11-instances.md)
