# 06. Consistent GLB export

After [05](05-performance.md), make single-model export consistent across Gable, Asset Maker and Grove. Follow the [implementation rules](README.md#instructions-for-every-implementation-agent).

1. Inspect existing GLTFExporter calls in Asset Maker and Grove. Record a shop, lamp and tree baseline. Introduce a shared exporter with per-generator adapters. Start with a Gable shop.
2. Export a copy in its neutral pose. Preserve separated moving meshes, hinge pivots, stable part names, UVs, normals, named material slots and embedded textures. Exclude preview lights, cameras and helpers. Convert to metres once using shared/units.js.
3. Preserve portable colour, roughness, metalness, normal and emissive maps. Report shader substitutions, missing images and invalid geometry against the affected parts before download.
4. Add optional visual detail variants using the same layout and seed. Preserve origins, dimensions and openings. Show thumbnail, bounds, triangle count and file size. Keep current JSON and project workflows intact.

## Shared exporter and model preparation

- Inspect asset-maker/src/app.js and grove/src/app.js for existing GLTFExporter paths. Trace gable/src/model.js, shared/core/contracts.js, shared/generator-registry.js and shared/units.js. Introduce a shared export adapter with inputs for a pinned record, requested detail, material profile and cancellation. Return a GLB and a report per design. Register the adapter with the standalone builds.
- Build from a neutral source copy. Preserve supported authored clips and named subparts. Keep leaves, drawers and gate panels separate from static geometry. Derive names from persistent source keys and report collisions. Test position, yaw and non-centred pivots against a marked asymmetric metre reference. Strip temporary helpers and circular preview metadata before serialization.
- Catalog material slots by family and finish. Validate UVs, texture dimensions, colour spaces, normal direction, alpha cutouts and double-sided leaves. Supply a portable material fallback for custom shaders and show the user which slots changed. Deduplicate textures within the file and dispose temporary canvases and buffers on cancellation.

## Detail variants and quality checks

Compute the layout once. Key geometry by generator version, design revision, layout, finish and detail. Use a separate decoration seed. Start with one shop, lamp and tree. LOD0 adds focal detail, LOD1 keeps the family profile, LOD2 combines static trim and LOD3 preserves the silhouette, openings and major colours. Share these variants with the preview cache in 05. Never export a temporary footprint proxy.

Add an export panel showing bounds in metres, triangle and material counts, texture cost, estimated size and warnings by part. Offer explicit single level and multiple level outputs. Reject non-finite transforms, empty geometry and missing required parts. Keep the prior working export available after failure.

## Acceptance

Add `tools/tests/export.mjs`. Reload the files with Three.js GLTFLoader. Compare an asymmetric one-metre reference, orientation, material slots, bounds and pivots. Rotate the exported door around its hinge. Repeat after a facade edit and across detail levels. Verify stable unchanged parts, reduced triangle counts for cheaper variants and unchanged source records after a failed export.

Compare normalized node and material data across identical exports. Confirm Safe and Full previews yield the same requested export. Repeat the four camera distances after connecting the new detail variants to 05 and record call counts and memory.

Next — [07. Reusable assemblies and batch export](07-assemblies.md)
