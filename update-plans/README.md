# City toolkit implementation roadmap

**Resume a session** — Read [current progress](PROGRESS.md) and [recorded decisions](DECISIONS.md) first. Use the next unchecked task in the active plan. Update progress after each tested milestone, including when a test fails.

Start with [01](01-preview.md). Numbers indicate implementation priority. Each linked file is a task brief for an AI working at the repository root. These are proposed changes. The new APIs, directories, tests and controls still need implementation.

**Target workflow** — Draw roads → assign neighbourhoods → generate buildings → decorate streets → protect manual edits → press Play → drive → return to editing with history intact.

| Priority and plan | Result |
|---|---|
| [1. Live Plan Scene Play preview](01-preview.md) | Edit a road and inspect it immediately without saving a file. |
| [2. Project files autosave and recovery](02-projects.md) | Reopen all tools with the same saved project after a browser restart. |
| [3. Shared document and asset contracts](03-contracts.md) | Keep editor, generators and runtime compatible as new metadata arrives. |
| [4. Direct 3D editing and history](04-editing.md) | Make Plan and Scene edits share one selection and undo stack. |
| [5. Performance dashboard and benchmark suite](05-bench.md) | Measure authoring latency and runtime cost before optimization. |
| [6. Collision independent of artwork](06-collision.md) | Walk a building correctly even when its visual mesh is hidden. |
| [7. Gameplay anchors and interactions](07-interactions.md) | Make future characters, vehicles and missions use the same object interface. |
| [8. Nested prefabs and controlled updates](08-prefabs.md) | Compose reusable streets in Workbench and safely update placed copies. |
| [9. Regional regeneration and locks](09-regions.md) | Regenerate one block without disturbing hand edits. |
| [10. World cells and incremental rebuilds](10-cells.md) | Keep nearby scenery responsive as maps grow. |
| [11. Instancing and visibility](11-instances.md) | Reduce repeated draws while retaining picking and independent behaviour. |
| [12. Runtime LOD and asset production](12-levels.md) | Add landmarks and fine detail without shifting gameplay geometry. |
| [13. Fixed-step physics and controller](13-physics.md) | Use one simulation clock for the player, moving objects and vehicles. |
| [14. Road lanes and connected routes](14-routes.md) | Derive traffic, pedestrian and parking data from editable roads. |
| [15. First drivable vehicle](15-car.md) | Enter one car, navigate the district and return to walking. |
| [16. Zones street profiles and decoration](16-zones.md) | Draw roads, assign neighbourhood types and furnish streets in one preview. |
| [17. Elevation terrain and water](17-elevation.md) | Support slopes and bridges while preserving flat maps. |
| [18. Material library weather and rendering](18-materials.md) | Make surface appearance, grip, impacts and lighting consistent. |
| [19. World state and save games](19-state.md) | Keep designed worlds intact while gameplay changes persist on request. |
| [20. Spatial audio](20-audio.md) | Hear movement, vehicles and surroundings with sensible distance falloff. |
| [21. Character animation and vehicle transitions](21-animation.md) | Make the existing player visibly perform core interactions. |
| [22. Pedestrians and traffic](22-agents.md) | Make a small district navigable by autonomous agents. |
| [23. Gameplay prototype and weapon integration](23-gameplay.md) | Test camera, interaction and mission requirements in a contained sandbox. |
| [24. Playable neighbourhood acceptance route](24-neighbourhood.md) | Prove the entire workflow on one roughly 300 × 300 m district. |
| [25. Production packaging and expansion gates](25-release.md) | Scale content only after a reproducible offline build passes the route. |

## Instructions for every implementation agent

1. Read AGENTS.md, this index, the selected plan and its prerequisites. Inspect the current files and nearby tests. Treat a path introduced by a prior plan as a dependency. Follow equivalent renamed symbols if the code has moved. Preserve unrelated working changes. Keep work scoped to one plan plus its tests and docs.
2. Record the starting behaviour and reproduce the relevant acceptance case before changing source. Add the named Node test under tools/tests/ using node:test and strict assertions. Use temporary projects. For interactive cases follow world-maker/tests/view.mjs and reuse Playwright from map-maker via createRequire rooted at map-maker/package.json. Use CHROME_PATH for a non-default installation. Assert application state as well as screenshots.
3. Use ES modules and checked JSDoc at boundaries. Keep existing tool directories and launchers. Extract shared logic incrementally. Do not hand-edit bundles, maps.js, archived snapshots, example maps or original GLBs. Avoid personal browser profiles. Register new source dependencies in shared/build-tools.mjs and the affected standalone build script where needed.
4. Preserve Y up, +Z front, XZ map points and degrees around Y. Use shared/units.js for 0.9 scene units per metre. Keep legacy map coordinates unchanged. Use metres for physics and user input. Document units on every new numeric boundary. Derived plots and pavement are rebuilt from the source document.
5. For scenery use the city-toolkit-art skill before design. Compare a named peer at matching scale, inspect overhead, street, rear, close, day and night views. Check seeds 21, 317, 2481 and repeat 21. Preserve user overrides and meet existing family budgets. Keep new default LOD1 C2 and preserve existing profiles on edits.
6. Make each new runtime subsystem independently switchable during rollout. Keep the prior path until parity tests pass. For data changes test migration on a copy, preserve prior revision and verify reopen. On failure discard the candidate, retain the last good document and report failing IDs. For rollback disable the new path and reopen the retained compatible snapshot. Never downgrade data in place.
7. Rebuild before browser tests. Run the plan commands from the root and any relevant generator tests below. Report files, commands, measured results, screenshots, known limitations and rollback steps. Mark complete only after acceptance passes. Record blocked checks explicitly. Do not advance by silently weakening an assertion.

## Additional regression commands

- Workbench changes require `node asset-workbench/test.mjs`.
- Gable changes require `node gable/tests/geometry.mjs` and the matching family suite such as `node gable/tests/construction.mjs`.
- Asset Maker changes require `node asset-maker/tests/assets.mjs` and `node asset-maker/tests/metro.mjs` for transit.
- Grove changes require `node grove/tests/performance.mjs` and `node grove/tests/browser.mjs`.

## Milestones and priorities

### Testing before dependent features exist

Use a deterministic test double for a later consumer. Keep its integration assertion in the later plan. Run the earlier suite again with the real consumer when it lands.

| Earlier plan | Immediate test | Integration owner |
|---|---|---|
| 01 | Use a copy of District-21-dense.json and a camera bookmark recorded as coordinates in the test. Reset Play by rebuilding the last accepted snapshot. | 04 adds saved bookmarks and 19 replaces the reset with session disposal. |
| 07 | Use an in-memory bench and simulated seat claims. | 21 animates occupancy and 22 adds NPC claims. |
| 10 | Use silhouette extrusions for distant proxies and a scripted camera velocity. Store door progress in a session Map keyed by owner and pivot. | 12 adds LOD meshes, 15 supplies vehicle velocity and 19 persists door state. |
| 14 | Use a test-only height tag on the overpass and draw signal markers without simulation. | 17 supplies road heights and 22 controls traffic phases. |
| 15 | Use a fixed inclined test surface and two friction coefficients on equal test strips. | 17 adds authored slopes and 18 binds actual wetness. |
| 16 | Store all brush channels immediately. Show a heat map for channels without consumers. | 18 consumes wear and 22 consumes population and traffic. |
| 19 | Use a synthetic NPC record for the state round trip. | 22 replaces the synthetic source with an active agent. |
| 20 | Derive steps from distance until animation markers exist. | 21 switches to markers and disables the distance trigger for those clips. |

- Begin the fixture in [24](24-neighbourhood.md) during 01. Walk it after 07, drive it after 15, redress it after 16 and complete the full route after 23. Start a single capsule route probe after 14 and a camera hit probe after 13. These probes use the first steps of 22 and 23 without requiring final animation.
- Use plans 01–09 to reduce editing friction, 10–18 to scale and simulate the world, and 19–25 to finish the playable experience. Keep dedicated generators. Leave full renderer replacement, additional vehicle families and broad content expansion until measurements justify them.
- Suggested early effort split is 30% editor, 25% runtime and profiling, 20% assets, 20% physics and vehicles, 5% gameplay experiments. Tune these estimates after each milestone. Distances, budgets, driving side and vehicle settings in the plans are configurable starting choices.
