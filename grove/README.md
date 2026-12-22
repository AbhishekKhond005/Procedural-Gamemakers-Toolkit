# Grove

[Style and drop-in module prompt](docs/STYLE_AND_MODULE_PROMPT.md) describes the visual style, extension API and launch workflow.

Scale now uses 0.9 scene units per metre. Existing trees keep their shape, so an old 8 m tree now reads 8.9 m. GLB exports use physical metres. JSON preserves scene coordinates and declares the conversion. See ../shared/README.md.

Open **Launch Grove.cmd** or **index.html** in a WebGL 2 desktop browser. Keep the five pipeline folders side by side. Everything works offline.

1. Pick a family and adjust height, crown width, foliage density and leaf size. Generate variation rolls a new seed at the current settings. Set density to zero to inspect the branches. Pine stays evergreen in autumn.
2. Toggle **Gable house** for scale. The grid spacing is one metre. **Top down** shows the 48-direction crown envelope used by Map Maker. The outline approximates the outside of the canopy and fills gaps between branches.
3. Click **Save to Map Maker**. In Map Maker open **Assets → Trees / Saved** and drag the silhouette onto land. Rotate and copy it like a house. Clearance uses the crown even when whole plots are off. Save the map and use **Open map** in World Maker. Tree settings and outlines travel inside the map.
4. For a different browser, a moved folder or blocked browser storage, download **Tree JSON** and use **Import tree JSON** in Map Maker. You can import several files together. These imports last for the session. Save your map to preserve placements.
5. **Export GLB** saves only the tree, in metres with the origin at the trunk base. Import with Blender's glTF importer. Bark and foliage use vertex colours. Preview lights, shadows, ground and the house are excluded.

Saved trees use browser storage for this page. Saving the same family and seed updates its catalogue entry. Existing map placements retain their original settings. Keep JSON backups. Repeated trees share geometry in World Maker. Reduce foliage density for large maps.

For development, install the existing dependencies in gable and map-maker. Run npm run build here, npm run build in map-maker and node build.mjs in world-maker. Run npm test here with Chrome installed or set CHROME_PATH. Rebuild World Maker whenever tree geometry changes. Preserve the version 1 algorithm for existing maps when adding new versions.
