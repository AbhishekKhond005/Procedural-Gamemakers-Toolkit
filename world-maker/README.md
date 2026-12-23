# World Maker

For a live preview, choose **Scene** in [Map Maker](../map-maker/README.md#preview-an-edit-in-3d). Map Maker controls the map in that window. **Play** uses the current revision until you press **Esc**, when the latest queued edit replaces it. If a build fails, retry or fix the edit in Map Maker. Reload Scene to reconnect. Open World Maker separately for the file picker, dropped files and cached maps.

Scale uses 0.9 scene units per metre. Existing scenery retains its shape and position while the character is scaled to 1.80 physical metres. Matching dimension labels and exports in Gable, Grove and Map Maker use this same conversion.

Double-click **Launch World Maker.cmd** in Windows to refresh the list from `../map-maker/maps/*.json` and open the 3D viewer. Keep the folders `world-maker` and `map-maker` side by side. The viewer uses WebGL 2 and works offline. It never changes a source map.

**Open map** accepts one or more Map Maker v1 JSON files. You can also drop files onto the viewer. For a new or edited map, open the file or run the launcher again. Opening **index.html** directly uses the last list and map snapshots written to **maps.js**. The launcher copies every JSON file in the maps folder into this local cache, so only put maps there. The included snapshot is prototype1.

## Edit a live map

Open **Scene** from Map Maker, then choose **Edit**. Click a model or search the placement list. Shift-click to build a selection, then drag the coloured handles or enter a pose in metres and degrees. Press **Esc** to cancel a drag. Plan and Scene use one undo history. Close the Edit panel for door interaction. See [editing and recovery in Map Maker](../map-maker/README.md#edit-placements-in-scene) for locks, camera bookmarks, source copies and project saves.

## Explore

World Maker applies a shared outdoor finish to Gable buildings, walls, roads and terrain. Dry and damp areas follow map coordinates, so a rotated or moved building picks up the weather of its new location. Gable supplies the grain, seam shading and base roughness. World Maker supplies the sky reflections, shadow softness, ground contact, color grade and distance haze. These effects do not change the map or catalogue data.

- On maps with jewelry stores, click **Shops** to face the first storefront. Click again to cycle through the stores. **Buildings** or **Full map** restores the wider view.

- During a walk, press **V** to switch between first and third person at the same position. Scroll in third person to set the follow distance from 2.4 to 8 metres. The camera pulls in near obstacles and hides the character when space is tight. The overview tracks your feet in either mode.

- Click **Walk** or press **P**, then click a clear spot on the ground. Use **WASD** to walk and hold **Shift** to run. Move the mouse to look around, or drag if mouse capture is unavailable. **Esc** restores the previous view.
- Aim at a nearby door, garage or gate and press **E** or click. You can also click doors directly in orbit view. Aim through the original opening to close a door that has moved aside. Doors keep their position until the map reloads.
- In **Walk**, click a clear part of a metro platform to start there, or use the stairs at the back. Timber halls and kiosks have independent sliding doors on the platform and rear sides. Both use the same controls as house doors.

- Drag to orbit, right-drag to pan and scroll to zoom.
- Click the overview to move to another location. The compass turns the view north.
- **Buildings** or B frames all placements. **Full map** or F shows the land from above.
- Click the top-right lighting button or press **N** to cycle through **Sunny Day → Evening → Night**. The button shows the active preset. The camera stays in place and the selection carries over when you open another map.
- **Sunny Day** starts with a 50° sun, cool sky fill and haze near the horizon. **Evening** brings the sun down to 15° for long amber shadows and golden distance haze. **Night** lights windows, entrances, petrol stations and reflective road markings under moonlight. Sky reflections, contact shading and bloom follow the selected preset.
- Hover over the building count to see how many neighboring pairs share a wall.

## Map rules

World Maker rebuilds 2.5 m wide footpaths 10 cm above small and broad roads, including on older maps. Broad roads include a raised 2 m central median within their default 16 m width, with two 3.5 m lanes in each direction. Junctions, alley crossings and connected house walkways and driveways stay clear.

The viewer uses Map Maker's validation, land union, road widths, curves, intersections and plot boundaries. Grass covers undeveloped land. Each building uses the saved Gable plan, seed, colors, position and rotation. Changing the live catalogue doesn't change a saved map.

Shared boundaries use the building with the greater total floor area, calculated by adding the widths times depths of its building blocks across floors. Ties favor premium apartment finishes, then iron, concrete, cedar, picket and timber rails in that order, then the instance ID. Opposing plot fences within 35 cm of plot contact and 1.5 degrees of parallel share the overlapping run. The winning fence keeps its own style and openings. On touching building facades, the shared wall is solid and the losing wall is trimmed to the common width and height. Exposed sections remain.

Maps made with whole-plot clearance off allow overlapping yards. The viewer doesn't relocate buildings or redesign roofs, gates, planting or paths that overlap on such maps. Use **Reserve whole plots** in Map Maker for clearance of those features.

## Development

The standalone bundle includes the character from `third_person_controller/character.glb`. Keep that file and the neighboring Grove, Gable and Map Maker sources available when rebuilding. Install the Gable and Map Maker npm dependencies first. Run `npm.cmd run build` here to update world.js. Run `npm.cmd test` to check wall ownership, terrain area, map switching, cameras and doors. Tests use Chrome on Windows by default and support CHROME_PATH.

## Large-map preview

Under **Preview quality**, turn on **Full scene (LOD off)** to reload the map immediately with every placement at full detail. Large maps can take longer to load and render. The memory budget still applies. Turn it off to return to **Auto**, which uses distance-based detail above 250 expanded placements.

**Safe preview** uses footprint masses and simplified crowns for inspection and editing. Safe omits functioning doors, walk mode and detailed lamp effects. Use Full to judge ground contact, lighting or interaction. Press **Apply** after changing the mode dropdown or numeric settings. Settings belong to this viewer and never enter JSON.

The budget is a planning allowance in MiB for the accepted scene plus the candidate. It excludes fixed renderer costs. It cannot guarantee a memory ceiling. Auto can fall back to Safe. A rejected load leaves the last scene available. Lower field resolution or choose Safe to retry. Close Scene to stay in Plan. After an interrupted load or a restored WebGL context, choose Safe preview explicitly.

Auto starts with 15, 50 and 150 metre bands and 10% hysteresis. Apparent size, selection and detail bias affect transitions. The overhead view retains distant masses. Draw distance and shadow range use metres. Field cap limits lamp and contact texture dimensions in pixels. Pixel ratio caps the device ratio. F3 shows current reductions, cell and batch counts, recent frame timings, pending work and estimated GPU bytes. **Download JSON** captures the current report. Browser heap appears only when supplied by the browser. Geometry for picking and walking stays in CPU memory after cold GPU uploads are released.

For comparison use Full with `?noBatch&noCells&noWorker&noDiff`. Remove the query to restore defaults. See [the measurements](../update-plans/05-results.md) for the route and limitations.
