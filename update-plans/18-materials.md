# 18. Material library weather and rendering

**Goal** — Make surface appearance, grip, impacts and lighting consistent.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [5. Performance dashboard and benchmark suite](05-bench.md), [12. Runtime LOD and asset production](12-levels.md), [13. Fixed-step physics and controller](13-physics.md), [17. Elevation terrain and water](17-elevation.md)

## Inspect first

- `gable/src/finishes.js`
- `gable/src/surfaces.js`
- `world-maker/src/lighting.js`
- `world-maker/src/sky.js`
- `world-maker/src/atmosphere.js`
- `world-maker/src/lamp-field.js`

## Implement in order

1. Create shared/core/materials.js keyed by concrete, brick, asphalt, painted-metal, wood, glass, rubber, grass, soil and water. Define tint, roughness, texture scale, friction, wet multiplier, step and impact cues and damage class. Map existing finishes through aliases, preserving dry defaults. Cache texture references and dispose on final release.

2. Expose time, rain intensity and wetness in Play. Sample one world-coordinate wetness function for shaders and tyre contacts. Transition existing day/evening/night presets continuously. Keep project preview settings separate from map geometry.

3. Optimize shadow distance and update frequency first. Cap nearby shadow casters by quality preset, use distant light field for the rest. Add environment reflections, rain particles, haze and optional bloom with individual toggles. Compare each cost before enabling. Keep Three.js and offline assets.

## Acceptance test

Create `tools/tests/materials.mjs` and automate the following scenario. Record visual checks separately where necessary.

Compare sunny, evening, night and wet versions of one fixed shop and road. Verify grip changes, dry defaults, no duplicate textures on reload and benchmark deltas per effect.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/materials.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [19. World state and save games](19-state.md)
