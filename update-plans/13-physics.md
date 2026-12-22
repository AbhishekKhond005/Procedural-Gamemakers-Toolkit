# 13. Fixed-step physics and controller

**Goal** — Use one simulation clock for the player, moving objects and vehicles.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [6. Collision independent of artwork](06-collision.md), [7. Gameplay anchors and interactions](07-interactions.md), [10. World cells and incremental rebuilds](10-cells.md)

## Inspect first

- `world-maker/src/walk.js`
- `world-maker/src/follow.js`
- `world-maker/package.json`
- `shared/build-tools.mjs`
- `shared/units.js`

## Implement in order

1. Add a pinned compatible @dimforge/rapier3d-compat dependency and lockfile to World Maker. Test initialization through both build entry points and offline file launch. Bundle WASM locally. Isolate library imports in world-maker/src/physics/rapier.js. Keep legacy walking selectable if initialization fails.

2. Expose createBody, remove, sweep, raycast, overlaps, step and dispose. Use metres inside physics, Y up, gravity −9.81 m/s². Convert scene translations and dimensions only at boundaries. Use 1/60 s accumulator, maximum five catch-up steps, reset on tab resume and interpolate previous/current poses.

3. Map plan 6 shapes into fixed, kinematic door, dynamic and sensor bodies. Define player, vehicle, scenery, debris and trigger masks. Use capsule sweep with slide, step and ground snap. Handle blocked doors, spawn clearance, trigger enter/exit and unload cleanup. Display contacts, velocities and active bodies.

## Acceptance test

Create `tools/tests/physics.mjs` and automate the following scenario. Record visual checks separately where necessary.

Drop a box, push it, open a gate, climb stairs and replay inputs at 30/60/120 render FPS. Compare final positions within 5 cm. Ensure no doubled listeners after restart.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/physics.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [14. Road lanes and connected routes](14-routes.md)
