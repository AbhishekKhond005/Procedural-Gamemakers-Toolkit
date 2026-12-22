# 4. Direct 3D editing and history

**Goal** — Make Plan and Scene edits share one selection and undo stack.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [1. Live Plan Scene Play preview](01-preview.md), [3. Shared document and asset contracts](03-contracts.md)

## Inspect first

- `map-maker/src/main.js`
- `map-maker/src/tools/place.js`
- `world-maker/src/app.js`
- `world-maker/src/prop-ground.js`
- `asset-workbench/src/scene.js`

## Implement in order

1. Extract a command dispatcher around check, commit, setDoc and history. Accept {baseRevision,action,ids,payload} via the preview port. Reject stale revisions and locked targets. Store document and editor metadata together in each undo entry. Group changes commit atomically.

2. Attach instance paths to generated roots. Raycast to nearest selectable ancestor. Resolve child hits to the unit until entering prefab edit mode. Add Shift selection, searchable hierarchy, groups, lock, hide, isolate and camera bookmarks. Persist view preferences outside gameplay.

3. Add Three transform controls for XZ translation and yaw in local/world axes. Allow elevation only for supported props and trees. Offer 0.25 m grid, 15 degree turns, surface snap within 8 cm, Alt bypass and numeric input. Disable orbit during drag. Preview ghosts locally, validate actual footprints on release, restore on Escape or conflict.

4. Implement duplicate, delete, replace preserving transform and compatible overrides, and Edit source opening the owning generator with a copy. Swap all asset identity fields together. Offer Apply to selection after validation. Keep keyboard commands inactive in text fields and Play.

## Acceptance test

Create `tools/tests/editing.mjs` and automate the following scenario. Record visual checks separately where necessary.

Move a rotated group across a road, reject invalid drop, duplicate and replace one tree, lock it and undo from Plan. Confirm a drag creates one history item and survives reload.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/editing.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [5. Performance dashboard and benchmark suite](05-bench.md)
