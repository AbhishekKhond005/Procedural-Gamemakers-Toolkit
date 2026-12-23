# 05. Large-map performance and recovery

After [04](04-editing.md), make it practical to generate, inspect and edit denser maps on the user's device. Follow the [implementation rules](README.md#instructions-for-every-implementation-agent). Ship each checkpoint with a switch and a comparison test. Measure the limits before increasing map size.

## 1. Establish a repeatable baseline

Inspect `world-maker/src/app.js` at draw, generate, loadSnapshot and dispose. Tree and prop templates are cached but cloned per placement. Buildings use individual layouts. A replacement root is built while the prior root is still live. Trace unit expansion, wall resolution, ground placement, lighting bake and the first successful frame acknowledgement. In Map Maker time generation, collision queries, history, serialization, preview transfer and canvas redraw separately.

- Add an F3 panel and downloadable JSON. Aggregate all render passes per frame. Record calls, triangles, visible objects, active cells, batch fill, geometry and texture counts, pending jobs and cache evictions. Time cold open, first usable frame, edit to acknowledgement, median and p95 frame times and longest main-thread stalls.
- Estimate buffer and texture bytes once per shared resource, including mipmaps, render targets and shadow maps. Label estimates. Report browser heap only when available. Keep GPU and JS figures separate. Log browser, GPU, viewport, pixel ratio, quality, seed and build.
- Use copies of works-1x1-317, commercial-2x1-2481, mixed-2x4-21 and mixed-4x4-21 from map-maker/examples. Add a temporary mixed 6 × 6 seed 21 fixture after preflight. Record a fixed overview, street walk, fast orbit and night route. Repeat three times cold and warm. Report generation and full preview separately.

## 2. Limit peak memory before allocating scenery

1. Preflight the expanded placement count, unique design cost, texture sizes and candidate estimate. Offer **Safe preview** from the file picker and before automatic Scene updates. Start with footprints and simplified masses, then prioritize nearby and selected items. Allow the user to lower the budget or stay in Plan. Never silently discard map content.
2. Split generation and mesh creation into cancellable jobs. Start with a 4 ms main-thread slice per frame. Move pure layout calculations to a worker where supported. Keep a yielding fallback for offline launchers. Preserve seed order. Coalesce pending revisions and check the revision token before work, upload and commit. Bound worker queues and transferred buffers.
3. Retain the last accepted document and reuse unchanged resources. Stage changed cells only. When two versions exceed budget, use lightweight proxies and rebuild from the accepted document on failure. Keep the existing first-frame acknowledgement, selection, camera and retry behaviour. Prevent cancelled work from publishing a stale revision.
4. Give each geometry, texture, material, instance buffer and render target an owner. Track shared references across pending and visible cells. Evict least recently used unpinned resources, release cancelled jobs and dispose only on final release. Bound undo storage using reversible changes and periodic checkpoints. Keep project recovery intact.

## 3. Spatial indexing and incremental updates

- Start with configurable 64 m XZ cells using shared/units.js. Index world bounds, including canopy, moving leaf travel and unit children. Own each item once and reference intersected cells for queries. Handle long roads, rail and diagonal lots without duplicates.
- In map-maker/src/render.js query visible cells before projection. Cache static paths by revision and zoom bucket. Draw selection, handles and active strokes separately. Use the same index for placement broad-phase checks, retaining exact footprint tests. Verify results against a full scan.
- In World Maker build in camera priority order. Use frustum tests and a preload ring with a larger eviction ring. Keep selected and dragged items pinned. Keep walk and camera probes available near the player independently of visual visibility. Limit walk geometry collection to nearby cells, including neighbours across a seam.
- Diff by asset revision, expanded path, transform and resolved layout. Invalidate old and new bounds plus dependent shared walls, grounding, pavement and lighting ranges. Begin with conservative invalidation for global changes. Track rebuild counts and compare with a clean rebuild. A selection change should rebuild zero meshes.

## 4. GPU instancing

Introduce a cell batch manager using Three.js InstancedMesh. Begin with identical bins, lamp housings, hydrants and repeated trees. Add repeated static building components only when resolved wall cuts and finishes match. Count the actual savings for each family.

1. Key batches by cell, geometry, material and texture identity, detail level, shadow flags and render state. Compose parent, child and mesh transforms after grounding. Handle nested instances explicitly. Exclude moving pivots, incompatible foliage, mirrored transforms and order-sensitive transparency until parity is proven. Keep independent emitters and door controls.
2. Store both batch slot → placement ID and child path, and the reverse mapping. Resolve raycast instanceId through that table before editor selection. Update moved slots on removal, mark changed matrix ranges and refresh batch bounds. Never serialize a transient slot as a document ID.
3. Adapt editor.js, transform.js, tree-picking.js and walk.js. Drag a temporary editable copy with the original slot suppressed. On cancel restore that slot. On commit migrate between cells and refresh the owner mapping. Test nested Workbench units, hide, isolate, duplicate, undo and redo. Release redundant cloned hierarchies after batching.

## 5. Preview quality and recovery

Provide **Auto**, **Safe** and **Full** preview modes. Expose draw distance, detail bias, shadow range, texture cap and pixel ratio. Begin with near, medium and far thresholds of 15, 50 and 150 metres, adjusted for projected size and 10% hysteresis. Use silhouette extrusions until [06](06-export.md) supplies cheaper variants. Preserve edited objects at useful detail.

Reduce distant shadows, decorative geometry and resolution under sustained pressure. Restore gradually after a stable interval. Limit lamp-field and contact texture area on wide maps. Show current reductions and estimated cost. Keep all quality settings outside the source document and export path.

On WebGL context loss suspend rendering, retain the accepted revision and offer recovery in Safe mode. Test context restoration where supported. Remember interrupted preview loads so reopening can offer Plan only. Avoid immediately retrying an oversized load.

## Acceptance and regression checks

Add `tools/tests/performance.mjs` and a browser route using world-maker/tests/view.mjs as a reference. Run the shared build and both editor suites. Save the before and after report with device details.

- Compare baseline, cells alone, batching and adaptive detail on the same camera path. Aim for at least 50% fewer calls on a repeated-prop fixture and p95 under 33 ms on the warm 4 × 4 route. Report actual results and explain misses. Measure the dense map separately from the synthetic fixture.
- Repeat 20 edit, undo and reload cycles after warm-up. Check that retained resource counts settle, unloaded cells release ownership and cancelled jobs leave no stale objects. Test forced low budgets and a rejected revision without deliberately exhausting hardware.
- Verify that one edited prop leaves unrelated cells untouched. Compare placement IDs, ground heights, tree picking, doors, shadows and night lighting with batching disabled. Check selection through a unit and across cell boundaries.
- Increase from 1 × 1 to 4 × 4 and then 6 × 6 in Safe mode first. Record whether each generated, opened, completed the camera route, accepted an edit and reopened after save. Stop escalation at the configured budget. Document the largest verified map per mode and any untested cases.

Next — [06. Consistent GLB export](06-export.md)
