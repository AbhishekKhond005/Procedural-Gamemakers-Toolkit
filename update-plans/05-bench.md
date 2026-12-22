# 5. Performance dashboard and benchmark suite

**Goal** — Measure authoring latency and runtime cost before optimization.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [1. Live Plan Scene Play preview](01-preview.md)

## Inspect first

- `world-maker/src/app.js`
- `world-maker/src/lighting.js`
- `world-maker/tests/view.mjs`
- `asset-maker/tests/street-performance.mjs`
- `map-maker/examples/District-21-dense.json`

## Implement in order

1. Create world-maker/src/stats.js and an F3 panel. Time parse, expansion, terrain, walls, models, first frame and edit-to-preview acknowledgement. Wrap the whole multi-pass frame. Reset renderer.info once per frame. Show FPS, CPU milliseconds, GPU timer when available, calls, triangles, visible buildings, lights, active cells/bodies and estimated texture bytes. Mark unsupported counters unavailable.

2. Create fixed fixtures for Garden District, dense shopping, tree grove, elevated metro and 25-block city. Pin seed 21, catalogue, camera paths, lighting presets and viewport 1280×720 DPR 1. Save fixture-generation options and hashes. Verify dense input contains 169 houses, 356 trees and 122 props.

3. Add a Playwright runner using existing map-maker dependencies. Warm 5 seconds then record 30 seconds of orbit and walk per case three times. Export median and p95 frame time, peak memory counters, load time, browser, GPU and build. Separate cold load from warmed traversal.

4. Store machine-specific baseline JSON outside generated bundles. Flag over 10% p95 or load regression on comparable hardware and investigate before accepting. Use 16.7 ms as provisional 60 FPS goal. Add debug layers for IDs, bounds and later subsystem overlays.

## Acceptance test

Create `tools/tests/bench.mjs` and automate the following scenario. Record visual checks separately where necessary.

Check counters against a known single mesh, render on demand when idle, compare repeated runs and reload ten times to detect retained resources. Never report missing GPU timing as zero.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/bench.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [6. Collision independent of artwork](06-collision.md)
