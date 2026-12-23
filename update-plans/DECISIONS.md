# Implementation decisions

Read [the roadmap](README.md) and [current progress](PROGRESS.md) before continuing.

## Existing compatibility requirements

- Preserve Y up, +Z front and 0.9 scene units per physical metre. Use shared/units.js for conversions.
- Preserve existing map snapshots and offline launchers. Test changes on copies.
- Keep generated bundles reproducible from source.

## Decision log

### 2026-12-23 · Limit pending plans to suite improvements

The user chose JS for 3D asset creation only. Keep the completed editing and preview workflows. Create individual models, visual assemblies and district scenery in the suite. Export replaceable art with persistent visual identities and transforms. The proposed exchange format is GLB with a placement file for batches. Retain editable source projects separately.

Game development belongs in Godot and is outside this roadmap. All remaining updates can be implemented and tested in this repository without an external game project.

### 2026-12-23 · Large-map reliability comes first

Keep profiling, spatial indexing, instancing and preview detail management in [05](05-performance.md). These improve local editing and inspection. Keep source models, selection identities and export quality independent of preview simplifications. Follow with individual export, assemblies and district operations.

### 2026-12-23 · 04 · Plan owns selection and edit history

Scene initially received complete maps and could only navigate or play. Keep the existing paired port in `shared/preview.js` and let `map-maker/src/commands.js` produce candidates against the last displayed sequence number. Plan checks the complete placement set before a single history entry. Pure selection changes use the same port without generating a document revision. A metadata-only revision can reuse the rendered world. Groups refer to the first member’s placement ID. Additional selected IDs, isolated IDs and camera bookmarks use project editor data. Snap and axis preferences stay in the browser. A second project tab must reopen or resolve a conflict if the first changes editor metadata alone.

In World Maker, `src/editor.js` resolves expanded paths to placement owners. `src/transform.js` moves temporary bounds around the first member. World coordinates at the UI are metres, internally scene units. Yaw is degrees around +Y. Only trees and non-rail props accept elevation. Play suspends editing and reveals all placements. `shared/source-copy.js` opens a separate paired channel to the owning tool. The generator returns a candidate on request. Only an explicit Apply command can change the map. Unit part edits use a Workbench copy.

Verify with `node tools/tests/editing.mjs` and the suites in the progress log. For rollback close the Edit panel, use Plan undo or restore a saved project revision as a new revision. Standalone v1 files retain the original viewer workflow. In-memory undo history lasts for the Plan window's lifetime.

### 2026-12-23 · 01 · Live Scene ownership and reset

Garden District previously needed a separate file open per tool. Keep the v1 document and standalone launchers unchanged. In `shared/preview.js` pair one named window per editor session, with the opener transferring a channel after verifying the ready message. Only the exact paired window can connect with that fragment UUID. HTTP(S) requires matching origins. Local files use a wildcard target for the handshake only. The port carries revisioned maps and display acknowledgements.

Map Maker publishes accepted `setDoc` state after 150 ms. World Maker uses its existing validation and generation path, keeps the last rendered root until a successful draw and keeps one queued edit during Play. Rebuild from JSON on exit so temporary interactions cannot enter history. Large maps pay for a full rebuild and two roots may briefly coexist. Plan 19 owns replacing this reset with session disposal.

Verify with `node tools/tests/preview.mjs`. To roll back the workflow close Scene, export from Map Maker and use **Open map** in standalone World Maker. No migration is needed.

For each consequential change append a dated heading with the plan number and decision. Record the problem, evidence, chosen approach, affected files, compatibility implications, verification and rollback steps. Link any superseded entry and retain its original rationale.

### 2026-12-23 · 02 · Local project ownership and recovery

A file-mode reload lost Garden District, and browser catalogues depend on origin. `tools/project-server.mjs` now serves a fixed list of toolkit resources on a random loopback port. Only served HTML starts `shared/project-ui.js` and `shared/project-client.js` before loading the ordinary bundle. These modules are served directly, so each standalone build and the shared build still use their normal source entries. File launchers require no server and continue using their existing local storage.

Use one active world per project. `tools/project-store.mjs` and `tools/project-paths.mjs` keep UUIDs on disk. The existing Gable, Grove and Asset Maker catalogues are versioned as whole records to retain generator settings, counters and legacy design IDs. Workbench units have individual UUIDs. Store editor metadata separately and keep v1 map assets embedded. A catalogue event refreshes the affected frame and lists dependent maps without changing placements. A single event stream per project is shared across tabs via Web Locks and BroadcastChannel.

Serialize each publication under an exclusive lock, check If-Match, flush and rename versioned files, then publish project.json last. A failed save can leave unreferenced data. The old head remains readable. Restore creates a child of the current revision. A conflict copy branches from the editor's original snapshot plus pending edits in a separate project. The browser assumes a modern loopback secure context. No cloud service, automatic history pruning or synchronous save on exit.

Verify with `node tools/tests/projects.mjs`. For recovery or rollback follow [Map Maker](../map-maker/README.md#recover-a-project). Retain the whole project folder and use explicit JSON exports with the original file launchers.

### 2026-12-23 — 03 — Shared document, generator and dependency contracts

**Problem and evidence.** The editor, generators and runtime each owned copies of map validation, geometry, random helpers and unit expansion. Unknown generator versions and changed record revisions had no shared contract or cache key, and stored project revisions had no preflight for unavailable generators, extensions or catalogues. `shared/build-tools.mjs` pinned neither generator/catalogue versions nor extension hashes. The three example maps are v1 portable JSON: `District-21.json` and `District-21-dense.json` serialize byte-for-byte identically; `Garden District.json` has legacy metadata and lacks derived footpath/median/pavement blocks, so serialization adds those derived sections and scale metadata while placements, assets, IDs, seeds and footprints stay unchanged.

**Chosen approach.** `shared/core/contracts.js` owns checked JSDoc types (`MapDocument`, `Placement`, `AssetRecord`, `Transform`, `ProjectRevision`, `EditorState`, `ProjectExport`, `PinnedDependencies`), structural v1 validation, editor metadata (`version: 1`, `tool`, `selection`, `items` keyed by `instanceId` or feature ID) and self-contained project exports `{schema: 1, map, editor, dependencies}`. Runtime state stays outside revisions. `shared/core/{geometry,random,document,units,migrations,dependencies,descriptions,generators,versions}.js` hold pure helpers; `map-maker/src/{files,math,units}.js`, `gable/src/core.js`, `asset-maker/src/props/kit.js` and `grove/src/tree.js` import or re-export them. DOM download code remains in `map-maker/src/files.js`. No circular imports exist in the shared or tool source graph.

`shared/generator-registry.js` registers Gable (`gable/1.1.0`, supporting `gable/1.0.0` and `gable/1.1.0`), Grove (`1`), Asset Maker (`asset-maker/1`) and Workbench (`workbench/1`) with `validate`, `buildVisual`, `describe` and `version`. Descriptions live in `shared/core/descriptions.js`, cached by `assetKey + generatorVersion + record revision`, with local `[x,y,z]` positions, yaw degrees, stable part IDs, and tags, bounds, materials, colliders, walk surfaces, anchors, sockets and interaction descriptors. Missing optional arrays default to empty; NaN, duplicate part IDs, broken socket/anchor references and unknown required versions are rejected. `map-maker/src/document.js` calls the category version hook before category-specific validation so unknown versions report `Unknown required version ...`.

`shared/core/migrations.js` migrates maps, editor metadata, project exports and stored revisions on clones; future schemas are rejected before mutation. `shared/core/units.js` escapes `%`, `/` and `~` in expanded unit path segments and exposes legacy alias lookup; ordinary UUID paths are unchanged. `shared/build-tools.mjs` now writes `shared/build-manifest.json` with toolkit, generator and catalogue versions and extension SHA-256 hashes. `tools/project-store.mjs` migrates loaded revisions on copies, preflights dependencies and validates editor references; `tools/project-server.mjs` returns specific 400 messages and serves `GET /api/export` with pinned records. Map Maker keeps **Export JSON** as plain v1 portable JSON and adds **Project → Export project** for the self-contained bundle; editor metadata is carried through project autosave, duplicate remapping, delete cleanup and undo/redo.

**Affected files.** New: `shared/core/*.js`, `shared/generator-registry.js`, `shared/build-manifest.json`, `tools/tests/contracts.mjs`. Changed: `shared/build-tools.mjs`, `shared/project-ui.js`, `shared/project-client.js`, `tools/project-{store,server}.mjs`, `map-maker/src/{files,math,units,categories,main}.js`, `gable/src/core.js`, `asset-maker/src/props/kit.js`, `grove/src/tree.js`, generated bundles/index hashes, `map-maker/README.md`, `asset-workbench/README.md`, this log and `update-plans/PROGRESS.md`.

**Compatibility and limitations.** v1 portable JSON key order, metadata, unit scale (0.9 scene units/metre), XZ map points, degrees around +Y, legacy map coordinates and existing parse error strings are preserved. Editor metadata is additive and never enters portable map JSON. Plain v1 maps do not carry project dependencies or editor metadata; use **Export project** when those are required. A project saved by a newer build can be rejected by an older build; do not downgrade it in place.

**Verification.** `node shared/build-tools.mjs`; `node tools/tests/contracts.mjs` (12/12: three example maps, Workbench unit round-trip, generator descriptions/cache, NaN/duplicate/broken references, migrations, editor metadata, escaped unit paths, build manifest, dependency preflight, project revision/export validation, legacy project migration and Map Maker rejection/ID preservation); `node tools/tests/projects.mjs` (5/5); `npm.cmd --prefix map-maker test`; `npm.cmd --prefix world-maker test`; `node gable/tests/geometry.mjs`; `node gable/tests/construction.mjs`; `node asset-maker/tests/assets.mjs` (restore `asset-maker/tests/lamps-map.json`); `node asset-maker/tests/metro.mjs`; `node grove/tests/performance.mjs`; `node grove/tests/browser.mjs`; `node asset-workbench/test.mjs`.

**Rollback.** The plain v1 map path and file launchers are unchanged; **Export JSON** produces the pre-plan format. If the new project preflight or self-contained export causes trouble, reopen the project folder with the previous build and use plain JSON exports; stored revision files are never rewritten by loading or migration. To recover an unavailable dependency, match the manifest versions and extension hashes in the project export against `shared/build-manifest.json`, or reopen the last compatible revision with **Earlier** / **Restore as new revision**. No data is downgraded in place.

## 05. Preview resources and document ownership

Keep source placements, expanded paths and all authoring profiles independent of visual batches. Use 64 metre XZ cells, an exact geometry fallback for interaction, per-owner GPU leases and reversible static prop moves. Rebuild conservatively for edits affecting walls, lighting, units or rail. Preview modes, transient slots and distance masses stay outside portable JSON, project recovery and future export. Safe can decline a candidate to retain a known good revision. See [the test report](05-results.md) for the measured limits, comparisons and rollback.
