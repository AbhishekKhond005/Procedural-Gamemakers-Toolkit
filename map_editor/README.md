# Map Maker

Map Maker is a browser-based plan editor. To see the result in 3D, save your map JSON in **map_editor/maps** and run **Launch World Maker.cmd** in the neighboring **world_maker** folder. You can also use **Open map** in World Maker to browse for a saved file.

## Open the apps

Extract the whole ZIP. Keep **map_editor** and **procedural_house_generator** side by side. Double-click **Launch Map Maker.cmd** in map_editor, or open its index.html directly. Use the Gable link in the Houses panel to open the generator in the same browser profile. Chrome on Windows was used for testing. No server, installation or network connection is required.

To explore a finished layout, click the folder icon and open **Garden District.json**. Choose Fit or press F to frame your land. You can undo loading a file. To save your edits, use Save or Ctrl+S before closing the tab. Each save downloads a new JSON file. There is no cloud storage or automatic save.

## Draw your map

Small and broad roads automatically get a 1 m footpath on each side outside the selected road width. In World Maker the surface is 10 cm above the road. Alleyways have no footpaths. Walkways and driveways that reach the footpath leave openings that move with the building.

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

See EXTENDING.md for development and registration.
