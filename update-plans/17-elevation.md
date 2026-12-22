# 17. Elevation terrain and water

**Goal** — Support slopes and bridges while preserving flat maps.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [10. World cells and incremental rebuilds](10-cells.md), [13. Fixed-step physics and controller](13-physics.md), [14. Road lanes and connected routes](14-routes.md), [16. Zones street profiles and decoration](16-zones.md)

## Inspect first

- `world-maker/src/terrain.js`
- `world-maker/src/prop-ground.js`
- `map-maker/src/tools/land.js`
- `map-maker/src/tools/road.js`

## Implement in order

1. Add revision.editor.terrain with sparse 2 m grid in physical metres, zero default. Implement bilinear heightAt and normalAt shared by mesh, placement and physics. Add raise, lower, smooth and flatten strokes with preview and one undo per stroke. Share samples across cell borders.

2. Add road height knots and ground, bridge or tunnel segments. Interpolate along arc length. Warn above 10% road grade. Blend ground roads into terrain, leave underpasses open, cut tunnel portals and generate decks, retaining walls and collision from the same profiles. Keep planar intersections only at matching heights.

3. Level building pads to entrance height, extend foundations downhill, preserve authored offsets. Add water polygons with level and shoreline, river strips and non-walkable flags. Recompute affected navigation and cells. Warn before lossy flat v1 export and offer project package.

## Acceptance test

Create `tools/tests/elevation.mjs` and automate the following scenario. Record visual checks separately where necessary.

Compare legacy flat map positions. Drive a slope and bridge, walk beneath, test tunnel roof and shore, check no seam cracks or floating entrances after reload.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/elevation.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [18. Material library weather and rendering](18-materials.md)
