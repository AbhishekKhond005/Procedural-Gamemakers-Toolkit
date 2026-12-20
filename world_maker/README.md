# World Maker

Double-click **Launch World Maker.cmd** in Windows to refresh the list from `../map_editor/maps/*.json` and open the 3D viewer. Keep the folders `world_maker` and `map_editor` side by side. The viewer uses WebGL 2 and works offline. It never changes a source map.

**Open map** accepts one or more Map Maker v1 JSON files. You can also drop files onto the viewer. For a new or edited map, open the file or run the launcher again. Opening **index.html** directly uses the last list and map snapshots written to **maps.js**. The launcher copies every JSON file in the maps folder into this local cache, so only put maps there. The included snapshot is prototype1.

## Explore

- Drag to orbit, right-drag to pan and scroll to zoom.
- Click the overview to move to another location. The compass turns the view north.
- **Buildings** or B frames all placements. **Full map** or F shows the land from above.
- Click **Night** or press **N** to switch to moonlight with illuminated windows, entrances, petrol stations and reflective road markings. Click **Day** or press **N** again to return to daylight. Switching keeps the camera in place. The selected lighting stays on when you open another map in the same session.
- Hover over the building count to see how many neighboring pairs share a wall.

## Map rules

World Maker rebuilds 1 m wide footpaths 10 cm above small and broad roads, including on older maps. Junctions, alley crossings and connected house walkways and driveways stay clear.

The viewer uses Map Maker's validation, land union, road widths, curves, intersections and plot boundaries. Grass covers undeveloped land. Each building uses the saved Gable plan, seed, colors, position and rotation. Changing the live catalogue doesn't change a saved map.

Shared boundaries use the building with the greater total floor area, calculated by adding the widths times depths of its building blocks across floors. Ties favor premium apartment finishes, then iron, concrete, cedar, picket and timber rails in that order, then the instance ID. Opposing plot fences within 35 cm of plot contact and 1.5 degrees of parallel share the overlapping run. The winning fence keeps its own style and openings. On touching building facades, the shared wall is solid and the losing wall is trimmed to the common width and height. Exposed sections remain.

Maps made with whole-plot clearance off allow overlapping yards. The viewer doesn't relocate buildings or redesign roofs, gates, planting or paths that overlap on such maps. Use **Reserve whole plots** in Map Maker for clearance of those features.

## Development

The standalone browser bundle includes the Gable models, Three.js and the Map Maker geometry modules. Source builds use the neighboring `procedural_house_generator` and `map_editor` folders with their npm dependencies installed. Run `npm.cmd run build` in this folder to update world.js. Run `npm.cmd test` to check wall ownership, terrain area, map switching and empty plots. Tests use Chrome on Windows by default and support CHROME_PATH.
