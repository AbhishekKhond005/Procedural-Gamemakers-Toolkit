# 6. Collision independent of artwork

**Goal** — Walk a building correctly even when its visual mesh is hidden.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [3. Shared document and asset contracts](03-contracts.md), [5. Performance dashboard and benchmark suite](05-bench.md)

## Inspect first

- `world-maker/src/walk.js`
- `world-maker/src/follow.js`
- `world-maker/src/walls.js`
- `gable/src/model.js`
- `gable/src/openings.js`
- `asset-maker/src/assets.js`
- `grove/src/tree.js`

## Implement in order

1. Add shared/core/collision.js descriptors for box, capsule, convex ramp and static surface with local transform, layer, owner and part ID. Build descriptions alongside generator plans. Resolve shared walls first. Split walls around openings, add floor slabs, stair ramps and landing surfaces. Attach moving door boxes to their pivots.

2. Use trunk capsules, lamp posts, simple furniture boxes and pavement/kerb surfaces. Exclude leaves, trim and bolts. Keep accurate pick meshes separate. Mark unsupported assets explicitly and retain the current triangle collector only for those assets with a diagnostic count.

3. Index static bounds in 64 m XZ buckets. Query swept character bounds and neighbouring buckets, deduplicate IDs, refresh dynamic doors per tick. Replace walk floor, clearance and camera obstruction queries through a common adapter. Keep existing eye height, step and radius conversions.

4. Draw colliders and walkable surfaces in F3. Include fallback count and highlight blocked door travel. Add a switch for comparing legacy and new movement.

## Acceptance test

Create `tools/tests/collision.mjs` and automate the following scenario. Record visual checks separately where necessary.

Walk stairs, pavement, shop entrance, paired walls, gates and metro platform. Hide visuals, alter decorative geometry and repeat the same route. Assert no fall-through or new obstacles.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/collision.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [7. Gameplay anchors and interactions](07-interactions.md)
