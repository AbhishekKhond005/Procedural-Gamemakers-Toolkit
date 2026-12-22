# 3. Shared document and asset contracts

**Goal** — Keep editor, generators and runtime compatible as new metadata arrives.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [2. Project files autosave and recovery](02-projects.md)

## Inspect first

- `map-maker/src/files.js`
- `map-maker/src/units.js`
- `map-maker/src/tools/road.js`
- `map-maker/src/tools/place.js`
- `shared/units.js`

## Implement in order

1. Create shared/core/contracts.js with checked JSDoc for MapDocument, Placement, AssetRecord, Transform and ProjectRevision. Preserve v1 portable JSON exactly. Add editor-only data to revision.editor keyed by instanceId or feature id. Keep runtime state separate. Use {schema:1,map,editor,dependencies} for a self-contained project export with pinned records.

2. Extract pure document validation, geometry, deterministic random helpers and serialization into shared/core/ one module at a time. Start with blank and serialize, then parse with injected category validators and road/placement functions. Re-export existing names from old paths. Move DOM download logic nowhere outside the editor. Check for circular imports after each move.

3. Add a registry per generator with validate, buildVisual, describe and version. Store descriptions by assetKey plus generatorVersion and record revision. Include tags, bounds, material IDs, colliders, walk surfaces, anchors, sockets and interaction descriptors. Use local [x,y,z], yaw degrees, stable part IDs and optional arrays defaulting empty. Reject NaN, duplicate IDs and unknown required versions.

4. Implement explicit schema migrations on copies. Preserve instanceId on move, create a fresh one on duplicate and remap metadata. Use parent paths for expanded units with escaped segments and legacy aliases. Pin extension and catalogue versions in a build manifest. Report unavailable dependencies before opening for edits.

## Acceptance test

Create `tools/tests/contracts.mjs` and automate the following scenario. Record visual checks separately where necessary.

Round-trip all three example maps and a Workbench unit. Compare poses, seeds, footprints, IDs and count. Reject broken references and future schemas without changing the open project.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/contracts.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [4. Direct 3D editing and history](04-editing.md)
