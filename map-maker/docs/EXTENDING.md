# Extending Map Maker

The shipped map.js runs directly in a browser. To rebuild after source edits, run npm.cmd ci and npm.cmd run build in map-maker. Run npm.cmd test with the neighboring Gable app available. The browser tests use the Windows Chrome path by default. Set CHROME_PATH for another installation.

## Add a road type

1. Add an entry to roadTypes in src/roads.js with id, name, width in meters, lanes and description. Use a new stable id and a width between 0.5 and 200. Zero lanes hides dividers. Example: {id:'avenue', name:'Avenue', width:11, lanes:3, description:'Three lanes'}.
2. Rebuild. The picker, validation, curve buffering, clipping and plot derivation will use the new entry. Keep old IDs available for existing files.

## Add a house style

Use the neighboring generator's [authoring guide](../../gable/docs/AUTHORING.md). Register the new module in Gable, open or reload Gable and generate designs. Map Maker reads type labels and records from the catalogue feed. No Map Maker rebuild is needed.

## Add a placement category

1. In src/categories.js register a definition using registerCategory, or import your module from src/main.js. Supply a permanent id, a name, shape(asset, wholePlots), draw(ctx, asset, project, options) and subscribe(publish).
2. Have subscribe call publish(groups) whenever the assets change. Each group is {slug, name, items}. Each item is {label, title, image, bookmarked, asset}, where image is a small preview URL. Publish all the groups of this category together. Other categories retain their own groups.
3. Supply asset = {category, assetId, seed, generatorVersion, record, silhouette}. Keep record self-contained, JSON serializable and deterministic. Silhouette needs numeric width and depth, and layers.plot as a MultiPolygon. All geometry is local [x,z] in meters with [0,0] at the placement pivot. Additional polygon layers may be named as needed.
4. Return a MultiPolygon from shape. Close each ring by repeating its first point. The same shape drives snapping and validation. The draw callback gets a projection function from local meters to canvas pixels and flags for selected, invalid and card. Use the paint helper in src/math.js and make invalid placements visibly red.
5. Rebuild and verify dragging, rotation under tilt, snapping, duplicate, delete, undo, and a save/load round trip. Bump the file version and add a loader migration for incompatible changes. The Gable message bridge is an example of a live producer. Restrict incoming messages to the expected window and protocol.
