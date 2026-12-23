# 08. District editing and regeneration

Extend [Adaptive blocks](../map-maker/docs/district-rules.md) and Workbench lot dressing after [07](07-assemblies.md). Follow the [implementation rules](README.md#instructions-for-every-implementation-agent).

1. Add region selection, placement locks, seed history and presets for density, frontage, building mix and street dressing. Reuse the existing generator and its separate random streams.
2. Preview the affected blocks with a list of retained, replaced and removed objects. Preserve manual edits, unchanged IDs and connecting roads and rail. Resolve ambiguous replacements explicitly. Apply or undo a reroll as one operation.
3. Flag overlaps, blocked driveways and missing designs with links to the offending placement. Show estimated output size. Export named variants or just changed assets through the batch workflow.

## Region controls and stable edits

1. Inspect map-maker/src/district/index.js, network.js, parcels.js, alleys.js, lot.js and services.js. Keep the existing full-district command. Add selection by block, polygon and street frontage. Persist region boundaries, seed, catalogue revision, generator version, preset and locks in project metadata. Treat manually placed objects as protected by default.
2. Give each region independent controls for building family weights, lot coverage, shop frontage runs, height bands, setbacks, tree density, street furniture and construction stages. Display target and actual coverage using the same denominator. Explain missed targets such as a narrow site or reserved driveway. Offer named presets and a seed history with thumbnails.
3. Derive stable streams for roads, rail, blocks, lots and dressing. A litter change must leave building placement intact. Support dressing only, refill unlocked lots and replan streets as distinct actions. Keep existing street and rail endpoints fixed at the boundary. Reject changes that strand a rail connection or cut a protected lot.
4. Use the spatial index from 05 to collect neighbours in an overlap band. Reserve locked footprints, driveway mouths, gates and station access before packing lots. Recalculate residual alleys and then street services. Verify every petrol entry and exit against a motor road. Keep the small commercial and redevelopment cases valid.

## Preview, scaling and delivery

Run candidates on a working copy in cancellable slices. Show a cheap footprint preview before detailed meshes. Highlight blocked changes by placement ID. Keep unaffected areas visible. Discard stale results if the document changes while generation runs. Preserve surviving identities with source keys and explicit conflict review. Never match an edited building by position alone.

Apply an accepted diff through map-maker/src/commands.js. Invalidate only touched cells and dependent neighbours. Update the changed-file preview from 07. Keep terrain, road and lot meshes aligned across seams. For sloped visual assets retain elevation offsets, foundation contact and bridge clearance. Check legacy flat maps separately.

Use the 05 report to evaluate larger grids beyond 6 × 6 in temporary fixtures. Increase one dimension at a time and measure generation, editor response and peak memory. Show estimated cost and offer a selected-region preview when the full workload exceeds budget. Document tested dimensions and hardware before changing defaults.

## Acceptance

Lock a shop and place a lamp by hand in [the 4 × 4 example](../map-maker/examples/mixed-4x4-21.json). Reroll a neighbouring block. Check preserved transforms, boundaries, seed replay, undo, redo and the exported change list. Compare density with Prototype 4 and inspect alleys, construction stages and petrol entrances.

Extend `map-maker/tests/district.mjs`. Run it and `npm.cmd --prefix map-maker run test:district-sizes` from the repository root. Inspect the four example layouts.

Repeat the 05 camera route before and after a dense reroll. Verify no unrelated geometry rebuilds, no changed files outside the dependency set and no abandoned resources after cancellation. Save, reopen and regenerate the same selection twice. Compare normalized placement records and the package manifest.
