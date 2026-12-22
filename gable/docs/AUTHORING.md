# Add a building type to Gable

All paths below start in **gable** unless they name a neighboring folder.

## 1. Prepare your prompt

Open [TEMPLATE_PROMPT.md](TEMPLATE_PROMPT.md) and make a copy for your project. Fill in Part A. Send everything from BEGIN PROMPT to END PROMPT to the LLM. Part B contains the reusable code and design requirements. One request creates one type with three or four designs per batch.

Check the scripts listed at the bottom of index.html for existing names and numbers. The shipped types use 1, 3, 4, 5 and 6. The original example reserves 2. The optional cake-shop example uses 7 when installed. Use a fresh number and slug for each new type and keep them stable after creating designs.

**Example of the four required lines**

~~~text
Building type and display name = Cake shops
New permanent number = 7
New permanent slug = cake-shops
What people do here and what makes this building recognizable = Customers collect orders, share tea or take a decorating class. Show an iced cake emblem above the entrance. Give staff a rear entrance and keep the collection queue clear of seated guests.
~~~

## 2. Install a single-file answer

For the current drop-in workflow, save just the JavaScript in extensions/ and use Launch Gable.cmd. See [Style and module prompt](STYLE_AND_MODULE_PROMPT.md). The steps below describe the direct HTML setup for older packages.

First export your catalogue from Gable. Review any generated code before loading it. Type files run in the same page as your saved catalogue.

| What the LLM returns | Where it goes |
| --- | --- |
| JavaScript code block | Create `types/cake-shops.js` using your chosen slug. Paste just the JavaScript, without Markdown fences or filenames. Make sure the file ends in .js rather than .js.txt. |
| HTML script tag | Add it once in `index.html`, between the existing type scripts and gable.js. |
| Seed, design summary and checks | Use the seed in Settings. Keep the remaining text for reference. |

For the example, the last scripts should look like this. The last line already exists.

~~~html
<script src="types/petrol-pumps.js"></script>
<script src="types/cake-shops.js"></script>
<script src="gable.js"></script>
~~~

Use **Launch Gable.cmd** or reload index.html. Select the display name, enter a batch seed in **Settings**, press **Generate**, open a design and click **Floor plan**. Switch floors using the selector below the plan. A drop-in script requires no build. Gable's **Import** button accepts catalogue backups only. Map Maker and World Maker use the saved design via the catalogue and map, so they need no copy of this script.

**Try it without an LLM.** Copy [template/cake-shops.js](../template/cake-shops.js) to `types/cake-shops.js` and add the tag above. This optional module demonstrates pickup, a tea gallery and a two-storey studio with seed-dependent partitions. Install either this example or your own script for that identity. [template/example.js](../template/example.js) is the smaller original example without floor plans.

## 3. Handle a project extension

For structures the one-file kit cannot build, use a coding agent with access to this folder and the neighboring **world-maker** and **map-maker** sources. For a chat-only LLM, attach the relevant source folders, including Gable's index.html, style.css, package.json, src/, types/, template/ and tests/*.mjs. Include the neighboring src/ folders and build files for integration changes. Omit node_modules, minified bundles, personal maps and catalogue backups. If file limits are tight, start with src/registry.js, core.js, rules.js, model.js, floor-plan.js, app.js and the closest matching type and renderer. Let the LLM request other files by name.

If the coding agent applied and tested the changes, review its file list and open the updated app. For a manual answer, back up the source first. Save each **new** file under the exact relative path in the manifest. Apply each **patch** to its named existing file. Add the registration tag only if the patch did not already add it. Never replace an entire existing file with a partial snippet. Leave compiled bundles to the build commands.

From this folder in PowerShell, run the following for Gable source changes. Install dependencies with `npm.cmd ci` first if node_modules is missing. Browser tests use Chrome unless CHROME_PATH is set.

~~~powershell
npm.cmd run build
npm.cmd test
~~~

If shared 3D rendering changed, rebuild World Maker as well. It imports the generator at build time and uses dependencies from Gable and Map Maker. Install missing dependencies in those two folders first. Run the same commands inside map-maker only if its own code changed.

~~~powershell
Push-Location ..\world-maker
npm.cmd run build
npm.cmd test
Pop-Location
~~~

## 4. Check the result

Generate twice with seed 21, then use different seeds. Compare room connections, entrances, stairs and routes as well as appearance. Verify day/night, gates, doors, roof joins, color editing and both silhouette downloads. Inspect the exported catalogue's failures arrays. Bookmark a design and verify that it keeps its floor plans after regeneration. Try a placement in Map Maker and open that saved map in World Maker. Old map placements keep their stored designs.

If the type is missing, check the filename, script order and browser console for a duplicate ID or syntax error. If Floor plan is missing, confirm that the generated record has a nonempty `plan.floorPlans` array and that you are using the updated gable.js. Generate a fresh batch after changing a script. Old records retain their original plans. The custom diagrams are schematic. Fixtures and stairs in the diagram do not automatically create 3D objects.

## Choose the exterior in individual type files

Set these defaults in the object returned by `plan()` in the individual module. For example, a shop can return the following fields alongside its dimensions and layout.

~~~js
fenceStyle: 'none',
doorStyle: 'glass',
windowStyle: 'picture',
garageStyle: 'slatted',
~~~

| Field | Options |
| --- | --- |
| fenceStyle | none, rail, picket, cedar, iron, concrete |
| doorStyle | classic, craftsman, glass, flush, plank |
| windowStyle | sash, casement, grid, picture, transom, slider |
| garageStyle | panelled, slatted, glass |

For the standard kit, adjust the generated openings in `finish(p)`. Apartments and stations create their openings directly inside `plan()`. On each hole, `style` overrides the default for its kind. Set `clear:true` for see-through windows or a glazed door. Bathroom windows stay frosted. Individual windows can specify `shutters` and `awning`. A slider window has a central rail and pull. For a moving door set `motion` to `slide-left` or `slide-right` as seen from outside. The default is hinged. Leave a clear interior wall at least a door width long for the moving panel. See template/cake-shops.js for a sliding entrance and a separate solid service door.

The plan arguments include `seed` and `noFence`. Settings → No fence overrides the fence style when generating new records. Use noFence when a site needs different access details on open plots. The saved plan stores the resolved styles so World Maker can render a map without the original type module.

## Implementation notes

The shared engine builds an attached entry, optional second wing, pitched or hipped roof, optional dormers, optional garage, windows and side and back doors. It handles placement, checking, colors, lighting, geometry batching, viewer controls and projection. New types using this kit are drop-in scripts. Apartments use a separate stacked-floor plan in types/apartments.js with geometry in src/apartments.js and src/apartment-site.js. The suburban type uses number 1, the example reserves 2 and apartments use 3. Keep these additions generic. Use src/map.js to associate new ground features with a silhouette layer.

Petrol Pumps uses number 4. Its plot and vehicle routes live in types/petrol-pumps.js. See src/station.js for buildings and pumps, src/forecourt.js for paving and src/station-signs.js for signage. The scale models in src/station-traffic.js and overhead diagram in src/traffic-plan.js are viewer overlays.

Saved houses store their resolved plan. Keep earlier fields compatible when upgrading the engine. Deleting a module hides its type. Keep the module with any catalogue that references it.

## Station routing for NPCs

Use version 2 of `plan.station.flow` or the identical `flow` in the polygon export. Each lane has a one-based pumpId and zero-based indices into routes, entries, exits and places (queue and fuel). Match entry and exit coordinates to gates by position. The matching anchors are drivewayEdge, secondDrivewayEdge, thirdDrivewayEdge and fourthDrivewayEdge, with equivalent exitEdge names. Return lanes share exit 0.

Import `stationRouter`, `routePose` and `routeLength` from src/station-routing.js. Use one router per placed station. Distances are metres along the rear axle path. `routePose(route, distance, flow.axleToCenter)` returns the vehicle centre in plot-local X/Z with heading in radians. Forward is (sin(angle), −cos(angle)). Omit the offset for the rear axle. Apply the same rotation and translation as the plot when placing cars in the world.

1. Call `router.reserve(id)` before turning off the road. It prefers an empty bay, then a free waiting spot. A null result means the station is full. Keep that car off the forecourt. Connect the road to the assigned entry and check the gate is open.
2. Follow `flow.routes[lane.route]` from distance zero to queueAt. Wait until `router.pullForward(id)` returns true. Drive to fuelAt and call `router.atPump(id)` to free the queue.
3. After fuelling, drive to yieldAt if present. Call `router.requestExit(id)` and wait for true before continuing. Shared exits grant passage in request order. Through lanes can depart independently.
4. Call `router.departing(id, distance)` as the vehicle leaves. At clearAt the following car can pull up. Transfer to the road at `routeLength(route)`. Call `router.release(id)` once the tail clears the exit, or when removing an actor. This also releases any shared exit reservation.

The host game supplies steering, speed, gate state and traffic checks outside the plot. The routing helper covers the fuel lanes. The market parking spaces and air stand have no NPC routes.
