# Gable

Open a suburban house, apartment building, jewelry shop, walk-in medical shop or roadside motel and adjust **Weathering** beside the color controls. Each house saves its own value. Older designs start at 55%. [Compare clean, default and heavy wear](examples/Suburban-weathering.jpg) or see the [texture guide](../textures/README.md) for the original wood recipes, downloaded sets and offline rebuild.

[Style and drop-in module prompt](docs/STYLE_AND_MODULE_PROMPT.md) describes the visual style, extension API and launch workflow.

Dimensions now use 0.9 scene units per metre. Existing houses retain their shape and placement. An old 10 m dimension now reads 11.1 m. Room areas use the corresponding squared conversion. See ../shared/README.md for JSON coordinates.

On Windows, double-click **Launch Gable.cmd** to open Gable in your default browser. You can also open **index.html** directly in a desktop browser with WebGL 2 enabled. No server, Blender, account, installation, or internet connection is needed. If you received a ZIP, extract it first. Keep the app in one folder.

## Catalogue

The first launch creates four suburban houses with batch seed 21, including a two-story example. Click a card to inspect a house. Bookmark any houses you want to retain. Generate replaces only the selected type's unbookmarked houses. The trash button asks for confirmation.

Settings contains four per-type rule switches and an optional batch seed. Blank means fresh random seed. To replay a batch, enter its batch seed and use the same module and rule settings. The same shape receives a new catalogue ID. The seed shown beneath a batch is also saved in every house record. A saved record contains a snapshot of the plan, including color edits, so reopening a saved house doesn't reroll it.

Storage belongs to the browser profile and page location. **Export JSON** regularly and before moving the app, clearing site data, or switching browsers. Use one editing tab. Import replaces the current catalogue after confirmation. Install all referenced modules first. Each type keeps an increasing counter and an issuance history even for deleted IDs. Loading an older backup keeps the higher counter. Conflicting histories from independently edited catalogues are rejected. Use one authoritative catalogue per map project. Browser storage is finite. Private windows may discard changes.

## Add a building type

Fill in Part A of [TEMPLATE_PROMPT.md](docs/TEMPLATE_PROMPT.md) and send both prompt sections to your LLM. [AUTHORING.md](docs/AUTHORING.md) shows where to save its output, when to rebuild and how to try the optional cake-shop example. New modules can supply color-coded schematic floor plans with room dimensions, interior connections, equipment and a floor selector. Existing catalogue entries keep their original plans.

## Suburban interiors

Open any new or saved suburban house and choose **Floor plan** to see room names, dimensions and door swings. The 3D house includes walls, working doors and stairs. **Cutaway** reveals the same rooms from above. Two-storey houses have a floor selector in both the plan and cutaway.

**Walk inside** starts a 1.80 m visitor outside the front door. Press **E** at a door or gate to open or close it. Move with **WASD**, hold **Shift** to jog and drag or use the arrow keys to look around. Follow the stair treads and turn on the half landing to reach the other floor. Scroll to adjust camera distance. **V** switches between third person and eye level. **Return to entrance** resets your position and **Esc** exits the walkthrough.

Gable derives these unfurnished interiors from the saved footprint, openings and seed when you open a house. Older houses need no regeneration. The catalogue, placement silhouette and World Maker model remain unchanged.

## Apartments

Choose **Apartments** in the category menu for a starter batch. Each batch has one building of each height from two to five residential floors, with two flats per floor. Each floor repeats the same unit layout. A shared lobby and stair link the flats. Finishes range from simple walk-ups to screened balconies and terraces with gravel beds. A stair enclosure on a terrace is for roof access only.

**Floor plan** shows a suggested ground-floor layout. Each flat has space for a bedroom, hall, kitchen, bathroom and connecting passage. The drawing uses gross dimensions before wall thickness. The 3D models include the shared stair, party walls and exterior openings. Room partitions and furniture remain for future interiors. The rear bathroom windows use frosted glazing and hooded exhausts. Downpipes connect to roof gutters or terrace outlets.

One design in each batch omits parking. The others sample three distinct arrangements from front, side, rear and basement parking. On underground designs, choose **Basement** to hide the upper structure and inspect the ramp, bays and stairs. Choose **Building** to return. Parking is shared and spaces need not equal the number of flats. Some plots have gates and compound walls, while others open directly to the street.

The saved plan stores the repeating room rectangles in plan.apartments.units[].rooms as [left, rear, right, front] in plot metres. plan.apartments.bays records parking centres and elevations. For apartments the silhouette parking field uses none, front, side, back or basement. The driveway layer covers the surface approach and any open ramp. The building footprint includes the stairwell. Open plots have empty fence and gate layers.

## Jewelry shops

Select **Jewelry shops** to generate four single-storey storefronts in each batch. Ora has arched windows, Muse has a stepped parapet, Lune has a striped awning and Iris has a projecting entrance. Lune and Iris wrap the showroom around the staff room. Every plan has an unfurnished showroom, a staff room, a rear exit and a paved perimeter. Click the doors in Gable to test them. In World Maker walk mode, the glass entrance opens on approach from either side.

The storefronts use limewashed masonry, travertine plinths, beveled brass trim and view-dependent glass reflections. Compare [all four exteriors](examples/Jewelry-shops-before-after.png) or inspect [Ora's arches and raised lettering](examples/Ora-detail-before-after.png) at batch seed 21.

![Jewelry shop exteriors before and after the finish update at batch seed 21](examples/Jewelry-shops-before-after.png)

The building type uses number 5 and slug `jewelry-shop-counteres`. The optional cake-shop template uses number 7.

## Petrol Pumps

Choose **Petrol Pumps** for three stations per batch. Each batch includes a single pump, a pair and two parallel rows of two. The seed assigns one brand to each capacity. Rush has a red racing stripe canopy, Orbit has chamfered violet fascia and forked columns, and Grove pairs green trim with timber and solar panels. The price boards show illustrative prices.

Each dispenser has a numbered inbound lane and its own waiting space. On a four-pump site the near and far pumps on each island serve opposite sides. Cars can reach either one while the other is occupied. Front-return lanes merge beyond the fuel bays into a separate outbound lane. Drive-through sites have one rear opening per lane and need road access at both ends.

Amber corners mark the queues, white corners mark the fuel bays and dotted lines mark where to yield. A kerbed path with bollards leads from the street to the counter or market. Only four-pump sites have a market, restrooms and customer parking. Some four-pump return loops have individual entry gates and a separate exit gate. The gates start open in the viewer. Click them to open or close them.

Open **Traffic plan**, choose **Test pump 1** or another pump and drag the slider. The green car follows that path and snaps to the queue, pump and yield positions. The other bays and queues stay occupied. Select **All lanes** for the overview. **Hide traffic** removes the scale references from the 3D view. Cars and people are preview models. Clearance tests use 4.8 × 1.9 m cars with a 2.8 m wheelbase and a 15 cm margin around each car. People are about 1.75 m tall.

Try batch seed **21** for a gated Grove station and **6** for an Orbit return loop and a four-lane drive-through. Older catalogue entries retain their original plans. Click **Generate** to see the new layouts.

New stations include the same directed routes in the catalogue under `plan.station.flow` and in **Silhouette → Polygon JSON** under `flow`. See docs/AUTHORING.md for the NPC routing interface. The map supplies connecting roads and the game controls vehicle movement. The silhouette uses pad parking. For kiosks, frontDoor marks the service counter. The footprint includes islands, the sign base and any air stand or raised planting bed. The canopy is in the house layer, leaving the drive lanes underneath open.

## Construction Sites

Choose **Construction Sites** in Gable or open **index.html#construction-sites**. Each batch includes an excavation, a steel frame, a frame with a second foundation under way, and a four-floor site with stacked storage containers. Try batch seed **21**. **No fence** removes the temporary perimeter from the next batch.

Generate a fresh batch to vary the street entrance, tyre tracks and unloading area. Each site gets one to three stacks of timber, pipe or rebar, plus sand, gravel or both. Materials can share either side of the entrance or spread around the yard. The saved plan keeps their positions and the open access lane. Earlier saved sites retain their original layout.

![Four-floor construction site in World Maker](examples/Construction%20Site.png)

Use **Container view** for a close look at the first freight container. Click either door to swing it out, or use **Open cargo doors** to open every container. **Reset view** returns to the whole yard. You can recolor the containers, decking and frame. The tools, stacks and other supplies stay in place.

To explore a saved example immediately, open [Construction Site.json](examples/Construction%20Site.json) with **Open map** in World Maker. For your own designs, select **Assets → Houses / Construction Sites** in Map Maker, place a card and save the map. Each active site reserves its full rectangle so the excavation, temporary storage and access lane stay clear. In World Maker you can walk down the slopes, climb the stairs and use **E** or click to open the doors.

The plan stores the cut, frame and containers in `plan.site`. The silhouette adds `excavation`, `bed` and `stock` layers for the cut outline, level bottom and material stacks. The freight container builder in `src/construction/container.js` uses a base-center origin, a local +Z door end and a yaw in radians. The site generator places 20 ft and 40 ft units using the shared scale of 0.9 scene units per metre.

Run `node tests/construction.mjs` from the Gable folder for layout, walking and door checks. With the adjacent editor and world bundles built, run `node tests/construction-browser.mjs` for the full catalogue-to-map workflow.

## Viewer

Suburban houses, apartments and petrol stations use locally generated textures and modeled trim. Gable leaves foliage out of all three types and uses gravel or empty liners in the existing beds and boxes. New suburban batches use chalkier paint colors. Existing catalogue entries retain their stored swatches, layouts, door and gate settings, and silhouette geometry.

Gable previews materials under neutral light. Grain, cavity shading, roughness and board colors move with the building. World Maker adds outdoor lighting, sky reflections, weather and haze after placement. The Night button in Gable previews illuminated fixtures without changing the stored materials.

For a close look at the siding, shingles and shutter louvers, generate a suburban batch with seed **21**, open the third house (Ridge retreat) and zoom toward the entrance.

Click **Backyard** for the rear view, then **Front** to return. Each new suburban batch samples four size bands from 19 architectural families. Roofs and footprints vary, and garages and sheds can appear across size bands. The largest slot has about a one-in-three chance of a two-story house. These houses get exactly two sheds, either both behind the house or one in front and one behind. Existing bookmarks carry their original design plans, including any rear wing. New suburban designs omit rear wings. Rear flower boxes attach only under an exposed picture window. Gutters and downpipes are visual details. Each residential floor has a high frosted rear window with an exhaust grille marked by room="bathroom" on the window in new plans. On the adjacent side wall, the first 3 m from the rear corner stay clear of normal windows, including on upper floors. Older saved plans get this adjustment in the viewer without rewriting the catalogue. The bathroom walls and fixtures are left for interior planning.

Drag to orbit, right-drag to pan, scroll to zoom. Click a door or gate to open it. Click a leaf or the empty opening to close it. Residential driveway gates slide along the fence. Where space is tight, the panels stack on one side to leave the driveway and walk clear. Night switches to warm window and interior lighting. Click a color chip to recolor the design. Changes save automatically. The triangle and batch counts cover the model, including instances and fencing, before extra shadow passes.

Each type chooses its own doors, windows and fences. Suburban batches use four different entrance styles, including hinged and, where space allows, sliding doors. Click a sliding door or its empty opening to operate it. For an open plot, choose **Settings → No fence** and then **Generate**. The option is remembered separately for each type. It removes perimeter walls, fences and gates while retaining paths and parking. Clear the option to return to the type's defaults. Bookmarks and existing map placements keep their saved appearance.

Silhouette opens the overhead view. Export Polygon JSON and PNG separately. Dark green is floor area, light green shows overhangs, tan is the walk, gray is the driveway. Gold dots mark entrances and blue dots mark street connections.

## Map Maker contract

Keep the catalogue export alongside the placement files. A silhouette is enough for placement, orientation, collision checks, and connection points. To reconstruct 3D geometry later, look up the ID in the catalogue. The silhouette contains no 3D meshes. Bookmark designs referenced by a map or archive their original catalogue.

- Catalogue version 1 stores types keyed by slug. Each contains number, high, issued, rules and houses. Each house contains id, label, type, seed, batchSeed, slot, attempt, rules, bookmarked, failures and plan. The palette is in plan.palette. Treat issued as opaque. A house ID such as suburban-1.4 never changes in this catalogue. Type and variant numbering start at 1. Slots and retry attempts start at 0.
- Each silhouette uses schema gable.silhouette/1 and includes id, type, parking, width, depth and units. The plot center is (0,0,0). Y points up and ground is Y=0. The front faces +Z. Each 2D point is [x,z] in meters. +X goes right, +Z down on the PNG. Rotate and translate all points and anchors together. For a right-handed yaw a around Y, use X = tx + x cos(a) + z sin(a), Z = tz - x sin(a) + z cos(a).
- layers.house is the overhead projection of the closed building including eaves and porch roofs. It excludes plants, plot markings and paving. layers.footprint is the union of actual floor slabs. layers.paths includes porch landings, layers.driveway includes parking pads, and layers.plot is the plot polygon. Use the plot's outer ring for the boundary. These are separate MultiPolygon coordinate arrays. Each is an array of polygons, each polygon is an array of closed rings, and each ring an array of [x,z] pairs. The first ring is exterior. Remaining rings are holes. Projection snaps input vertices to 0.1 mm before union.
- anchors.frontDoor and anchors.pathEdge are [x,z] centers. When parking is garage or pad, anchors.parkingEntrance and anchors.drivewayEdge mark the garage threshold or far end of the parking pad and the street connection. With parking set to none, both parking anchors are omitted and layers.driveway is empty. Both edge anchors, when present, lie on the front plot boundary.
- Detached sheds are separate polygons in house and footprint. Decks are included in house. Stepping stones are additional paths polygons. Gable generates low bushes only and excludes them from building layers. Place trees separately through Grove in Map Maker.
- layers.fence contains the fixed barrier strips with gaps for gates. layers.gates contains closed gate footprints. The fenceStyle field identifies the design. Each item in gates records kind (walk or driveway), center [x,z], width in meters and the number of leaves. Residential driveway gates run on tracks just inside the fence. Walk gates and petrol station gates swing inward and need one leaf width of clearance from each hinge. These layers are independent of the house and its floor footprint.
- The house moves by minus plan.setback along Z relative to its local blocks. Exported polygons and anchors already include that shift. The legacy frontYard.lawn field is ignored. Walkways have angled segments and seeded pebble, paver, flagstone or cobble finishes. Re-export older silhouettes to refresh the street anchor and shed footprint.
- The PNG is transparent outside the artwork, including the lawn. Its frame exactly covers the plot. raster.width and raster.height are rounded to about 48 pixels per meter. Pixel coordinates are (x/width + .5) * raster.width and (z/depth + .5) * raster.height. Edge markers are centered on the image boundary. Use JSON for exact positions.

## Scope and maintenance

The suburban kit builds low-poly, one- and two-story homes on level plots with optional parking. It uses procedural textures and simple interior shells. Upper floors have their own volume, windows and roof. Suburban interiors omit stairs and furnishings. Dormers and the garage connecting door are decorative. Roof joins use intersecting surfaces. Optimization removes known hidden faces, avoids shared internal walls where appropriate, welds vertices within material and UV boundaries, and instances repeated details. It does not perform a full solid Boolean union.

New suburban homes get a back door when the main footprint is at least 90 square metres and the backyard is at least 5 m deep. Smaller homes with that much depth and a rear shed also get a back door. Side doors serve a separate estate shed across the yard from the patio, with at least 2 m of side clearance and a connecting path. Saved homes retain their original openings.

Click a garage door to lift its five sections along curved tracks inside the garage. Click the empty doorway to close it, or click during travel to reverse it.

Rules inspect plans, not building codes or physics. Each enabled test contributes one failure. Up to 20 attempts are tried and the least failures wins. Hard construction choices like ground-level doors still apply if a check is off. Checks include entry offset, roof reach, attachment, opening separation, access, floor area spread and proportions. Inspect failures in the catalogue export.

Suburban plans always check building proportions, garage width, uninterrupted frontage, roof form and space for future partitions. Size comparisons exclude the garage. A failed mandatory check discards that attempt even with all switches off. Existing butterfly plans keep their saved data and render with a gable.

For future interiors, plan.partitionGuides lists possible wall positions for the main and upper floors. Each front or back array contains X offsets in metres from the block centre, increasing from left to right as seen from the street. Each row allows room widths of 2.8 to 6 m and leaves 15 cm beside openings and attached bays. The two rows can meet a future hallway independently. These guides do not establish room depths, circulation or stair placement.

See docs/AUTHORING.md for module installation and TEMPLATE_PROMPT.md for generating modules. The source is in src. Editing a type requires only a reload. To edit the engine install Node and run npm.cmd ci, then npm.cmd run build and npm.cmd test. Tests use Chrome on Windows by default. Set CHROME_PATH to another Chrome executable if needed. The included gable.js is already built.
