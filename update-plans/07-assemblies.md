# 07. Reusable assemblies and batch export

Build on [06](06-export.md) in Asset Workbench and Map Maker. Follow the [implementation rules](README.md#instructions-for-every-implementation-agent).

1. Compose versioned visual units within units. Support linked, frozen and customized copies. Show affected placements and override conflicts before updating. Reject cycles and missing references. Apply changes as one undoable edit. Preserve legacy map export through validated flattening.
2. Export a selection, assembled unit or district. Offer a combined GLB for inspection or an offline package containing one GLB per unique design and a versioned layout file. Include roads, ground and pavement. Specify stable design, parent and placement IDs, relative paths, content hashes and local transforms in metres.
3. Preview additions, removals and changed designs. Reuse unchanged files when writing to a project folder. Validate references and stage changes before publishing the manifest. Preserve the previous package if a write fails.

## Composition and revision handling

- Inspect asset-workbench/src/unit.js, shared/core/units.js, shared/core/dependencies.js and map-maker/src/commands.js. Store the assembly tree in versioned project data. Keep v1 validation strict. Reuse escaped unit paths and retain a map from expanded children to their owning placements.
- Give every child a persistent key, local transform, source design and pinned revision. Store overrides by child path and field. Compare the last linked revision, current local overrides and proposed changes. Flag removed or incompatible children before applying. Offer keep local, accept source or detach. A frozen copy keeps its original dependency closure.
- Traverse dependencies with cycle detection and an expansion budget. Apply parent transforms once. Validate transformed roads, land, clearances, driveways and nested lots. Flatten on a copy for legacy files and verify it through compose and parse. Report unsupported children with paths. Commit accepted revisions in one history entry.

## Export package and memory limits

1. Resolve selection, unit or district from a pinned revision before expanding anything. Use a manifest with schema version, metre units, axis convention, source revision and export settings. List unique assets by key, normalized content hash, detail and relative file path. For every placement store a stable child path, parent, asset key and local matrix. Document matrix order with a rotated two-level example.
2. Cache by source and resolved geometry. Include shared wall cuts, grounding and finish variants when they alter the result. Export roads and pavement once per owned region. Check seam positions, surface orientation and duplicates on reload.
3. Reuse the budget from 05. Serialize bounded groups, release temporary resources after each write and expose progress and cancel. Prefer a streamed package for large selections. Preflight combined-file memory before allocating it. Offer smaller batches if the offline browser cannot stream.
4. Stage changes under new filenames and publish the manifest last. Compare the previous manifest for reuse, moves and removals. Preserve unrelated files and retain the last good manifest. A revision conflict should abort publication and offer a fresh diff.

## Acceptance

Add `tools/tests/assemblies.mjs`. Place a dressed shop in three rotated blocks. Customize one copy, freeze another and revise the source. Check undo, project reopen and flattened map compatibility. Reconstruct the package in Three.js and compare placement counts, world transforms and bounds with the editor. Confirm a placement-only edit rewrites no model files. Test an interrupted batch.

Also test a cycle, removed customized child, conflicting revision, insufficient budget and cancellation. Measure peak retained buffers and incremental export time on the 4 × 4 fixture. Compare export with 05 instancing enabled and disabled.

Next — [08. District editing and regeneration](08-districts.md)
