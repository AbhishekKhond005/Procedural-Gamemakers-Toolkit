# Map Maker

## Generate a district

Choose **City** in the top toolbar. Set the size, neighborhood mix and metro type. Enter a seed to repeat a layout, or use **Shuffle** for another. **Generate** replaces the current map in one undoable edit. Save a copy of any work you want to keep before closing the editor.

[Open the example JSON](examples/District-21-dense.json) in Map Maker or World Maker. It uses seed 21, 16 blocks, Mixed and Street level. The [earlier version of this district](examples/District-21.json) remains available for comparison. For a generated map, use **Save** and open the downloaded JSON in World Maker. Saving a copy under `map-maker/maps/` also makes it available in World Maker's launcher.

![Mixed district in World Maker](examples/District-21-dense.jpg)

- The 9, 16 and 25 block choices count the main street grid. Alleys and park paths divide some blocks into smaller plots, so the status bar reports more plots.
- A boulevard and an offset commercial center influence the apartment mix and building heights. The chance of a detached house increases toward the edge. Buildings on the diagonal outer street follow the road angle. Narrow two-storey houses fill short frontages and face side streets or access lanes. A park with a winding path breaks up the residential rows.
- Look for pink diamonds on jewelry shops. **Shops** in World Maker cycles through the [storefronts](examples/District-21-storefront.jpg). The main shopping block gets first choice of sites, with smaller groups on other streets. The city targets roughly one construction site per three blocks, with an extra site near a rail approach when space allows.
- The generator targets one petrol station per six blocks, rounded to the nearest whole station. One, two and four pump sites require 135, 205 and 300 metres of separation respectively. Both stations must meet the larger distance, measured center to center. These are editable design choices for a compact game map. When a suitable corner is unavailable, a smaller station can qualify or the stop is omitted. Only stations that return traffic to the front street are eligible.
- Street level follows a U on 9 blocks. On 16 and 25 blocks it closes a loop with two and three named stations respectively. The 4 m line curves at both ends and crosses a divided road between supported spans. The 7.2 m option needs 25 blocks to fit the station, curved approaches, ramp and viaduct.
- Houses reserve their whole plots. Curb lights, hydrants and bins use street edges, while refuse and supplies cluster by alleys. Trees repeat along curbs, fill gaps in the blocks and cluster in the park. Planting leaves the shop windows visible. Every placement passes through the editor's collision rules.
- The generator creates temporary Gable and Grove designs and uses Asset Maker presets. **Include my catalogue designs** also samples compatible designs available in the editor at generation time. Leave it off for repeatable results across browser profiles. Saved maps contain all placed designs.

The rules live in [city.js](src/city.js) and the asset selection in [city-library.js](src/city-library.js). Run `node tests/city.mjs` from this folder to check all four transit choices, rail connections, density, fuel spacing and undo.


Scale uses 0.9 scene units per metre. Existing maps retain their coordinates and placements. Rulers, distances, areas, reference dimensions and road width inputs use the new physical metres. JSON declares the coordinate conversion. See ../shared/README.md.

Map Maker is a browser-based plan editor. To see the result in 3D, save your map JSON in **map-maker/maps** and run **Launch World Maker.cmd** in the neighboring **world-maker** folder. You can also use **Open map** in World Maker to browse for a saved file.

## Open the apps

Extract the whole ZIP. Keep **map-maker** and **gable** side by side. Double-click **Launch Map Maker.cmd** in map-maker, or open its index.html directly. Use the Gable link in the Houses panel to open the generator in the same browser profile. Chrome on Windows was used for testing. No server, installation or network connection is required.

To explore a finished layout, click the folder icon and open [Garden District.json](examples/Garden%20District.json). Choose Fit or press F to frame your land. You can undo loading a file. To save your edits, use Save or Ctrl+S before closing the tab. Each save downloads a new JSON file. There is no cloud storage or automatic save.

## Draw your map

Small and broad roads automatically get a 2.5 m footpath on each side outside the selected road width. Broad roads include a 2 m central median within the default 16 m width, leaving two 3.5 m lanes in each direction. Medians leave crossings clear. In World Maker sidewalks and medians stand 10 cm above the road. Alleyways have no footpaths. Walkways and driveways that reach the footpath leave openings that move with the building.

- Start in Land. Click polygon corners and click the first point, double-click the last point or press Enter to finish. Freehand closes the coastline on release. Outlines may overlap to form one landmass. Disjoint islands are allowed. A single outline cannot cross itself.
- Pan with Space and drag or the middle mouse button. Scroll over the map to zoom. Right-drag horizontally to rotate and vertically to tilt. The compass resets both. The degree button cycles tilt up to 60°. The bottom-left scale measures horizontal ground distance at that part of the screen. The reference inset shows the median-sized plot in the selected catalogue group at the center zoom, always from above. It hides when the plot is too large to fit.
- Choose Roads. Set a type and width in meters. In Points mode click along the route and press Enter. In Freehand mode drag and release to finish. Both modes produce smooth, editable roads. Draw beyond the coastline to split land all the way to the edge. A dead end usually leaves land connected. Overlapping pavement merges at intersections. Changing a type's width before drawing sets the default for this session.
- In Select, click a road or landmass to reveal its handles. Drag a handle to move it or drag the selected shape to translate it. Double-click a selected segment to insert a point. Alt-click a handle to remove it. A selected road's type and width can also be edited in its panel.
- Drag from Houses onto land. The group selector follows Gable's registry. Stars mark bookmarked assets. Select a placed house, then press R for degrees or drag its round handle. Drag near a parallel edge for alignment. Hold Alt to temporarily turn off snapping. Red means the edit cannot be committed. Invalid drops revert. Escape cancels.
- By default, collision checks and snapping use actual building floor polygons, including detached sheds. This allows yard outlines, paths, fences and overhangs to overlap. **Reserve whole plots** uses each whole Gable plot polygon for both snapping and clearance. Enable this before placing houses if the final world should retain all yard features. The option applies to the whole map. It will not switch on if a house already conflicts.
- Use Ctrl+D and click to place a copy. Delete removes the selection. Ctrl+Z and Ctrl+Y undo and redo up to 100 committed changes. While drawing they undo and redo points. Plots are derived, so editing their roads or land changes them. Move or delete affected houses first if a land or road edit would invalidate a placement.

## Apartments

Draw land first, then choose **Houses > Apartments**. Drag a design onto your map. The cards show floor, flat and parking counts. Outlined bays show surface parking and an arrow marks the basement ramp. Choose **Reserve whole plots** to keep roads and other placements clear of parking, footpaths and compounds. The setting applies across the map.

The Gable link opens the selected house type. Apartments start with four designs even if you have only used Suburban. Removing all designs in Gable leaves that group empty until you generate again. Both groups use the same placement controls and map file format. Apartment records keep their unit layouts, height, parking and roof details under the house category.

## Live catalogue

Map Maker loads the neighboring Gable index page in a hidden catalogue view. Gable reads its own browser storage, renders plan polygons and small 3D views, and sends them to Map Maker through window messages. The editor checks the source window. Storage events trigger updates, with a one-second check as a fallback. A fresh profile uses Gable's deterministic starter batch until the first catalogue is saved. Only the generator edits the catalogue. Use the same folder location and browser profile. File storage behavior can differ between browsers. If you change computers or profiles, use Gable's catalogue export/import.

When you place a house, its current recipe and silhouette are pinned in the map. Regenerating, recoloring or removing it in Gable affects the picker, not existing placements. A map can reopen its embedded assets even if Gable isn't available. New placements from the live catalogue require Gable and WebGL 2.

## World Creator file contract

The root format is **map-maker**, version **1**. All geometry uses [x,z] points in meters, at y = 0 with +Y up. At zero camera rotation, +X points right and +Z points down. The front of a house faces +Z at rotation 0. Positive angles are right-handed about +Y. Given a local point [x,z] and yaw a converted from degrees to radians, use X = position[0] + x cos(a) + z sin(a), Z = position[1] - x sin(a) + z cos(a).

- metadata records units, axes, ground, orientation, curve version and rotation convention.
- landmass is a list of editable outlines with id and points, implicitly closed. Their union is the land.
- roads contain id, type, width and ordered control points. The centerline uses the hermite-v1 interpolation in src/tools/road.js. Control points outside the coastline are retained for editing. pavement is the exact clipped, merged road MultiPolygon used by the editor.
- plots are the connected polygons of land minus pavement, each with id, polygon and area in square meters. Plot IDs are local to this particular save. They can change when roads change. The editor recomputes plots and pavement on load.
- A Polygon is an array of closed rings. The first ring is the exterior, the others are holes. A MultiPolygon is an array of Polygons.
- objects contain instanceId (UUID), category, assetId (permanent generator ID), assetKey, position [x,z] at the center of the generator plot, rotation (degrees), generatorVersion and seed. wholePlots records the clearance mode.
- assets is keyed by assetKey and deduplicated across placements. Each entry holds category, assetId, seed, generatorVersion, record and silhouette. For houses use Gable's matching build(record.plan, record.seed) from src/model.js, then transform the result using the instance position and rotation. The resolved plan includes color edits, dimensions, openings and the chosen variant. The version identifies the renderer contract. Keep the matching generator code with archived projects. A changed design under the same permanent ID gets a separate snapshot key. Meshes and image thumbnails are not embedded.

See [EXTENDING.md](docs/EXTENDING.md) for development and registration.
