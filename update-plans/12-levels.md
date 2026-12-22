# 12. Runtime LOD and asset production

**Goal** — Add landmarks and fine detail without shifting gameplay geometry.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [11. Instancing and visibility](11-instances.md)

## Inspect first

- `gable/src/model.js`
- `grove/src/tree.js`
- `asset-maker/src/assets.js`
- `world-maker/src/app.js`
- `.agents/skills/city-toolkit-art/SKILL.md`

## Implement in order

1. Add buildVisual(record,{lod,layout}) to generator adapters. Compute layout once. Separate decoration randomness. Keep LOD1 C2 as the new design default. Start with a shop, tree and lamp. LOD0 resolves focal joints, LOD2 merges repeated parts, LOD3 preserves mass, openings and colour. Reuse nearest available level until built.

2. Switch initially at 15, 50 and 150 physical metres with 10% hysteresis. Measure nearest bounds distance, bias large landmarks toward detail by projected screen height. Cache by record, layout, finish and level. Move instances between batches. Keep anchors, collisions and state independent.

3. Create an asset intake checklist for one large modular structure and one small detail per batch. Require stable registry keys, dimensions, thumbnail, footprint, anchor and cost report. Pilot a larger commercial building using repeatable bays and a small wall utility using sockets. Review before scaling the catalogue.

## Acceptance test

Create `tools/tests/levels.mjs` and automate the following scenario. Record visual checks separately where necessary.

Force all four levels at identical seed and pose. Compare bounds, entrances, window alignment and interaction IDs. Require measured triangle or draw reduction. Record street and distant screenshots.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/levels.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [13. Fixed-step physics and controller](13-physics.md)
