# Asset Workbench

Open **Launch Workbench.cmd** or follow **Workbench** in Asset Maker. Keep the apps in the same workspace and browser profile.

1. Use **Land pen** to mark corners and press Enter to close the plot. **Road pen** uses Map Maker's road styles and widths. Toggle **Freehand** to draw either with one stroke.
2. Drag a part from the left onto the scene, or click a card and then click its destination. The tree list includes three starter trees and saved Grove trees.
3. Drag an object horizontally or hold Shift before starting the drag to change elevation. Hold S during a drag for surface contact within 8 cm. The editor probes the centres of the part's bounding faces. Use the numerical fields for irregular shapes or tight corners.
4. Press R or Shift+R for 15° turns, use **Rotate 90°**, or enter a yaw angle. Right-drag orbits, middle-drag pans and the wheel zooms. Double-click an object in **Scene** to frame it.
5. Name the unit and choose **Save unit**. Open **Map Maker → Assets → Workbench / Saved** and drag its plan onto the map. A unit can supply its own land on an empty map. Select a placed unit and press R to enter its rotation.

To furnish a lot automatically, select a house, apartment building or shop and choose **Dress building lot**. Workbench adds a plot if needed and fits AC units, vents, electrical equipment, pipes, lamps and bins where space allows. Residential gardens also get trees, shrubs and grasses. Move or remove individual parts, or use **Undo** and dress the lot again for another arrangement. To change a generated unit, open **Scene** from Map Maker, select the unit and choose **Replace or edit source → Edit source**.

**Save unit** updates the browser copy. **Save copy** creates another design. Export JSON for a portable backup, then import and save it to add it to a different library. A map embeds the version placed at the time of editing. World Maker combines its roads and land with the surrounding map.

Units use the `workbench/1` generator contract. Map Maker checks the unit's geometry, nested parts and version before opening a map and rejects an unsupported version without replacing the open map. Keep exported unit JSON for recovery, and reopen it with the build that wrote it.

Run `node asset-workbench/test.mjs` from the workspace root after building with `node shared/build-tools.mjs`. Set CHROME_PATH if Chrome is outside the default Windows installation.
