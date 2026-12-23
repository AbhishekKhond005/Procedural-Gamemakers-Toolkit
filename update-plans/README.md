# City toolkit roadmap

Read [progress](PROGRESS.md) and [decisions](DECISIONS.md) first. Three updates remain. Verify each entirely in the JS suite.

| Next update | What it enables |
|---|---|
| [06. Consistent GLB export](06-export.md) | Export models with reliable scale, pivots, materials and detail variants. |
| [07. Reusable assemblies and batch export](07-assemblies.md) | Assemble once, revise linked copies and export only changed designs or complete visual layouts. |
| [08. District editing and regeneration](08-districts.md) | Adjust density and scenery, protect manual work and reroll selected blocks. |

## Completed locally

[01. Live preview](01-preview.md) · [02. Project files and recovery](02-projects.md) · [03. Shared contracts](03-contracts.md) · [04. Direct editing and history](04-editing.md) / [05. Large-map performance](05-performance.md) ([results](05-results.md))

## Instructions for every implementation agent

1. Read AGENTS.md and the selected plan. Inspect the current files and nearby tests. Preserve unrelated changes. Record the starting behaviour and use temporary project copies.
2. Test in the suite. Add assertions with node:test and use Playwright for editor workflows. Check the exported files as well as the preview. Update the owning README and progress tracker after verification.
3. In JS use ES modules and checked JSDoc at boundaries. Keep existing tool directories and launchers. Extract shared logic incrementally. Do not hand-edit bundles, maps.js, archived snapshots, example maps or original GLBs. Avoid personal browser profiles. Register new source dependencies in shared/build-tools.mjs and the affected standalone build script where needed.
4. Preserve Y up, +Z front, XZ map points and degrees around Y. Use shared/units.js for 0.9 scene units per metre. Keep legacy map coordinates unchanged. Use metres for physics and user input. Document units on every new numeric boundary. Derived plots and pavement are rebuilt from the source document.
5. For scenery use the city-toolkit-art skill before design. Compare a named peer at matching scale, inspect overhead, street, rear, close, day and night views. Check seeds 21, 317, 2481 and repeat 21. Preserve user overrides and meet existing family budgets. Keep new default LOD1 C2 and preserve existing profiles on edits.
6. For data changes test migration on a copy, preserve prior revision and verify reopen. On failure discard the candidate, retain the last good document and report failing IDs. For rollback disable the new path and reopen the retained compatible snapshot. Never downgrade data in place.
7. For JS run `node shared/build-tools.mjs` before browser tests. Run `npm.cmd --prefix map-maker test` and `npm.cmd --prefix world-maker test` for edits affecting those tools. Run the plan commands from the root and any relevant generator tests below. Report files, commands, measured results, screenshots, known limitations and rollback steps. Mark complete only after acceptance passes. Record blocked checks explicitly. Do not advance by silently weakening an assertion.

## Additional regression commands

- Workbench changes require `node asset-workbench/test.mjs`.
- Gable changes require `node gable/tests/geometry.mjs` and the matching family suite such as `node gable/tests/construction.mjs`.
- Asset Maker changes require `node asset-maker/tests/assets.mjs` and `node asset-maker/tests/metro.mjs` for transit.
- Grove changes require `node grove/tests/performance.mjs` and `node grove/tests/browser.mjs`.
