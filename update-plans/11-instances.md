# 11. Instancing and visibility

**Goal** — Reduce repeated draws while retaining picking and independent behaviour.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [10. World cells and incremental rebuilds](10-cells.md)

## Inspect first

- `world-maker/src/app.js`
- `world-maker/src/tree-picking.js`
- `gable/src/optimize.js`
- `world-maker/src/lamp-field.js`

## Implement in order

1. Start with identical Grove trunks and crowns. Within each cell group rigid submeshes by geometry, material, shadow flags and LOD. Bake local child matrices into placement transforms. Create Three InstancedMesh batches with instanceId-to-owner lookup and recomputed bounds.

2. Extend to lamps, bins, bollards, windows, fences and markings where finishes match. Exclude moving leaves of doors, transparent sorted pieces and unique materials. Keep lamp emitters independent. Frustum-cull by conservative cell and batch bounds.

3. Integrate ray hits, editor highlighting, deletion and transform updates through the lookup. Rebuild changed batches only. Dispose buffers after the last reference.

## Acceptance test

Create `tools/tests/instances.mjs` and automate the following scenario. Record visual checks separately where necessary.

Compare dense day/night frames and calls against plan 5. Pick two copies of the same pine, move one and check the other. Require lower repeated-object calls without broken selection or lights.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/instances.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [12. Runtime LOD and asset production](12-levels.md)
