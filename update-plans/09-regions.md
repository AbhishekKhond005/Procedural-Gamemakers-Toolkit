# 9. Regional regeneration and locks

**Goal** — Regenerate one block without disturbing hand edits.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [4. Direct 3D editing and history](04-editing.md), [8. Nested prefabs and controlled updates](08-prefabs.md)

## Inspect first

- `map-maker/src/city.js`
- `map-maker/src/city-library.js`
- `map-maker/src/main.js`
- `map-maker/src/render.js`

## Implement in order

1. Extract road, plot, building, vegetation and decoration passes from generateCity. Preserve original whole-city mode. Store district polygons, blocks, plots and street IDs in editor.regions. Assign persistent IDs at creation instead of relying on serialized plot indices. Match edited plots by greatest polygon overlap, ask for review on splits or ties.

2. Record owner, pass, seed, slot and manual overrides per placement. Derive independent random streams from world seed, region ID, pass and slot using a stable 32-bit hash and existing RNG. Sort candidates by stable ID and pin catalogue revisions. Lock manual edits by default.

3. Add selection scope, pass toggles, seed override, lock subtree, detach, clear generated and regenerate. Reserve locked and external footprints. Compute a candidate diff on a copy. Reject road changes that invalidate protected objects. Show additions/removals/conflicts then commit once.

## Acceptance test

Create `tools/tests/regions.mjs` and automate the following scenario. Record visual checks separately where necessary.

Regenerate only trees in one block, add a bin type and repeat. Compare untouched IDs and transforms byte-for-byte. Undo restores all records.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/regions.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [10. World cells and incremental rebuilds](10-cells.md)
