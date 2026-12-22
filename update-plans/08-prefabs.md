# 8. Nested prefabs and controlled updates

**Goal** — Compose reusable streets in Workbench and safely update placed copies.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [3. Shared document and asset contracts](03-contracts.md), [4. Direct 3D editing and history](04-editing.md)

## Inspect first

- `asset-workbench/src/unit.js`
- `asset-workbench/src/app.js`
- `map-maker/src/files.js`
- `map-maker/src/units.js`
- `map-maker/src/categories.js`

## Implement in order

1. Store project prefab definitions as immutable local documents with child revision references. Track {prefabId,pinnedRevision,mode,overrides} on project instances. Default existing units to frozen. Linked instances offer reviewed updates. Overridden copies apply a whitelist of transform, finish and child visibility changes by stable path.

2. Resolve references depth-first with cycle detection, maximum depth 8 and 10000 expanded placements per root. Compose XZ rotation, translation and elevation once. Keep land/road groups grounded. Recompute silhouettes, bounds and dependencies from leaves. Preserve distinct keys where the same prefab has different overrides.

3. Keep v1 nested-unit rejection. Flatten project trees into a single supported unit per root for preview/export, remapping child IDs, assets, roads and land. Validate via compose and parse. For unsupported children export validated top-level placements with a flattening report.

4. Add Make prefab, Edit definition, Freeze, Unlink, Revert override and Review updates. Show affected maps, changed children and clearance conflicts. Apply accepted revisions atomically per project head, retain previous pins on failure and allow undo.

## Acceptance test

Create `tools/tests/prefabs.mjs` and automate the following scenario. Record visual checks separately where necessary.

Build seating inside a café frontage inside a shopping street. Rotate two copies, customize one, freeze another, revise a bench and compare exports. Reject cycles, deleted overridden children and collisions.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/prefabs.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [9. Regional regeneration and locks](09-regions.md)
