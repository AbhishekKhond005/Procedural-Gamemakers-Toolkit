# Map Maker

## Save a local project

From the toolkit root, run the following commands with Node and the toolkit dependencies installed.

```powershell
node shared/build-tools.mjs
node tools/project-server.mjs --project projects/demo
```

Open the printed loopback URL. Keep the terminal running. To resume later, run the server command with the same folder and open the newly printed URL. The port can change. **Project** opens the tool links, project picker and revision history. **Main** is the folder you launched. **New project** and **Save copy** create separate projects inside its `projects/` directory. The picker identifies them by the first eight characters of their project IDs.

- Open an existing map or edit the current one. Committed edits including undo and redo autosave after 750 ms. **Ctrl+S** flushes pending project changes. Wait for **Project · Saved** before closing. **Export JSON** downloads a standalone v1 map with its placed assets. It excludes project history and unused designs. **Project → Export project** downloads a self-contained project bundle: `{schema: 1, map, editor, dependencies}` with editor-only metadata, pinned catalogue records and the build manifest (toolkit, generator and catalogue versions plus extension SHA-256 hashes). Use **Export project** to move a project between builds or keep a portable backup; use **Export JSON** for World Maker, offline launchers and standalone v1 map tools.
- Open the other tools through **Project**. World Maker opens the stored map. **Scene** still previews live edits. Use the generators' normal save controls for the design you want to keep. Map Maker refreshes changed catalogue cards. Check **Project** for dependent map IDs after a catalogue event. Existing placements keep their embedded designs.
- To bring designs from an offline profile, use the original file launchers in that profile to export JSON. In project mode, import Gable and Asset Maker catalogues in their own tools. Review duplicate IDs before confirming a catalogue replacement. Import Grove tree JSON in Map Maker under **Assets**. Import a unit in Workbench and choose **Save unit**. An imported unit receives a new ID.
- Each project has one active map. Opening another JSON in Map Maker commits a replacement. Choose **Save copy** first if you want a separate project. Copies start their own history.

## Edit placements in Scene

Open a map and choose **Scene** in Map Maker. In the paired World Maker window choose **Edit**. Select a placement in either view. Shift-click to add or remove placements. Search the Scene list by asset name, type or ID. **Group** makes a set move together, with the first selected placement as the pivot. **Ungroup** lets you pick its members separately.

- Choose **Move** for XZ, **Yaw** for rotation around Y or **Lift** for trees and non-rail props. Switch **World** to **Local** to follow the pivot’s orientation. Drag a handle to preview the selection bounds. Release to check all footprints together or press **Esc** to cancel. Grid, turn and surface snapping use 0.25 m, 15° and 8 cm respectively. Hold **Alt** during a drag to bypass them. **Apply pose** takes exact world coordinates in metres and yaw in degrees.
- **Lock** protects placements in both views. **Hide** and **Isolate** affect the editing views. Use the searchable list to show a hidden item again, or **Show all** to end isolation. Hidden placements still occupy their footprints and appear during Play. Under **Camera bookmarks**, enter a name and save the view. Reusing a name updates that bookmark.
- **Duplicate** places a copy to the right and checks clearance. If it cannot fit, make space or use Plan's single-placement copy tool to choose a free spot. **Delete**, **Ctrl+D**, **Ctrl+Z** and **Ctrl+Y** operate on the shared selection and history. A drag takes one undo step. Click outside text fields to use shortcuts.
- Under **Replace or edit source**, choose a compatible design already on the map or open **Edit source**. A tree opens in Grove, a building in Gable, a prop in Asset Maker and a unit in Workbench. Picked unit parts select their parent. Edit the individual parts in the Workbench copy. Choose **Send copy to Scene**, check the target selection and choose **Apply to selection**. If you change selection first, choose the edited copy again in the list. Applying preserves placement IDs, transforms and editor metadata. Other placed copies keep their previous design.

Map Maker validates every edit. If a drag fails or the map changes while you are editing, the preview clears. Check the message and retry on the latest revision. Reload Scene to reconnect. Turn off **Edit** for the original viewer controls. **Play** suspends Scene edits until exit. Save the project to retain placements, groups, visibility and bookmarks across reloads. Undo and redo are shared while the Plan stays open. Use project revision history after closing it. Portable map JSON contains the placements without editor preferences.

## Recover a project

**Conflict** means another tab saved first. Keep the tab open. Use **Project → Compare** to see local and server map counts and changed sections. Choose **Save copy** to keep the local version separately, or **Reopen** to load the server version and discard pending edits. If a tab shows **New revision**, reopen before continuing to edit the same data.

For a temporary connection failure, keep the tab open. Failed writes retry after three seconds. You can also choose **Retry**. If the server stops, export pending work before leaving the old tab, restart the server with the same folder, and use the new URL. Import your export if necessary. Unpublished edits exist only in memory.

To recover an older snapshot, open **Project** and choose **Earlier** until the date, ID and placement count match. **Restore as new revision** restores the map and catalogues together and retains the intervening history. Use it from a saved tab. Reopen other editors afterward.

Back up the entire project folder while the server is stopped. `project.json` points to the last published revision. Leave the revision files and versioned collections intact. A hard stop may leave unreferenced files or a `publish.lock` containing the writer process ID. If saving stays blocked, stop all servers for that folder, verify that the writer has exited and move the stale lock out of the folder before restarting. Only one server per project should run at a time.

Opening a project validates its schema, editor references and required generator, extension and catalogue versions before it becomes editable. If a newer build wrote the project, Map Maker reports `Unavailable dependency: ...`, `Unknown required version ...`, or `Unsupported ...` and leaves the open project and stored head unchanged. Do not edit revision files or downgrade data in place. Reopen the folder with the build that wrote it, or restore the pinned extension/catalogue files listed in the exported project manifest and `shared/build-manifest.json`. The build manifest records generator and catalogue versions and each installed extension's SHA-256 hash; compare them to restore the matching build. A plain v1 map with an unsupported generator version is rejected the same way and the currently open map stays loaded.

Schema migrations run on copies in memory. Loading an older revision or map never rewrites the stored file or revision; publish a new revision or export a new map after reviewing it. To recover an older compatible snapshot, use **Earlier** and **Restore as new revision** in the project dialog. For rollback, keep the project folder intact, export **Export JSON** or **Export project**, and open the files with the compatible build or original offline launchers.

For offline use, export the map and any separate catalogues you need, then open the original file launchers. Their browser storage and **Save** download behavior are unchanged.

## Preview an edit in 3D

Open a map such as [Garden District](examples/Garden%20District.json) or draw land. Click **Scene** to open World Maker alongside Map Maker. Allow the pop-up if prompted. Keep both folders side by side and launch both tools from local files or serve them together on the same origin.

Move a house, finish a road or use **Undo** and **Redo**. Scene updates after a 150 ms pause and keeps your view and lighting. Unfinished strokes and pointer movements stay in Map Maker. **Save** still exports a JSON file. Live preview itself never saves the project.

In Scene, choose **Play** or press **P**, then click open ground or a station platform. Press **Enter** instead to try the ground directly below the camera. Choose another spot if blocked. Use **WASD** to move and drag to look around. You can switch back to Map Maker while playing. **Esc** in Scene restores the camera, clears temporary interactions and applies the newest edit made during Play.

If a revision fails, the header identifies the last displayed revision. Use **Retry** for a transient failure or correct the map in Map Maker and let Scene update. Reload the Scene window to reconnect, or close it and choose **Scene** again. Keep Map Maker open until you have saved any edits you want to keep.

## Generate a district

Choose **City** in the top toolbar. Set the size, neighborhood mix and metro type. Enter a seed to repeat a layout, or use **Shuffle** for another. **Generate** replaces the current map in one undoable edit. Save a copy of any work you want to keep before closing the editor.

### Adaptive blocks

Choose 1–6 columns and 1–6 rows independently. The grid sets the scale. Streets can stop at T junctions or skip a connection to make a longer block. **Mixed** varies with the seed. Choose **Residential** for more homes, **Commercial street** to leave out ordinary houses or **Redevelopment** for more worksites.

The generator routes the metro before placing buildings. **Automatic** rarely adds rail to the smallest maps. **Cross-city line** requests a street-level route between two map edges. Short routes can be straight. Choose **No metro** to leave the land free for buildings. For elevated routes, choose **Classic grid**.

Lots face streets, and drive-through petrol stations need a second road at the rear. Alleys follow gaps between buildings. Narrow homes or shops can face service lanes. The generator fits AC units, electrical panels, pipes and vents to walls, clusters refuse along curbs and lanes, and plants gardens on both sides of fences. Tree crowns can shade the sidewalk while the trunks stay on green ground.

Zoom in to see individual plant and prop markers. Open **Scene**, select a dressed building and choose **Replace or edit source → Edit source** to adjust its parts in [Asset Workbench](../asset-workbench/README.md). For large districts use **Preview quality → Auto** or **Safe**. [See the 4 × 4 block up close](examples/block-mixed-4x4-21.png).

Open any of these maps in Map Maker or World Maker. To regenerate them, leave **Include my catalogue designs** off.

| Map | Neighborhood | Seed | Metro | What to look for |
| --- | --- | --- | --- | --- |
| [4 × 4](examples/mixed-4x4-21.json) | Mixed | 21 | Automatic | 130 lots, 11 alleys, 1,666 trees, all four construction stages and three petrol stations |
| [1 × 1](examples/works-1x1-317.json) | Redevelopment | 317 | No metro | Two worksites without a petrol station |
| [2 × 1](examples/commercial-2x1-2481.json) | Commercial street | 2481 | Automatic | [Shops at night](examples/night-commercial-2x1-2481.png), apartments and a drive-through station |
| [2 × 4](examples/mixed-2x4-21.json) | Mixed | 21 | Cross-city line | A route along the longer axis with three metro stops |

![The 4 × 4 example in World Maker](examples/world-mixed-4x4-21.png)

See the [planning rules and Prototype 4 reference](docs/district-rules.md) and [generator](src/district/index.js). From this folder, run `node tests/district.mjs` for the four examples, `npm run test:district-sizes` to check every grid size or `node tests/district-views.mjs` to preview the saved examples in both editors.

### Classic grid

[Open the example JSON](examples/District-21-dense.json) in Map Maker or World Maker. It uses seed 21, 16 blocks, Mixed and Street level. The [earlier version of this district](examples/District-21.json) remains available for comparison. Choose **Scene** for a live preview or **Save** to open a copy separately. Saving a copy under `map-maker/maps/` also makes it available in World Maker's launcher.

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

## Large maps

Shift-click **Scene** to open a new Safe preview window. If Scene is already open, change **Preview quality** there. Close Scene to continue in Plan alone. **F3** toggles timings for generation, collision checks, drawing, history, serialization, preview transfer and acknowledgement as they occur. Download the report as JSON from the panel.

The editor indexes immutable placement lists in 64 metre cells and preserves exact collision checks. Selection and active strokes stay live over cached terrain. Add `?noCache` to compare uncached terrain drawing. Undo keeps up to 100 changes, with sparse object replacements between full checkpoints. Plain v1 exports and recovery revisions keep their existing format. See [the performance report](../update-plans/05-results.md).
