# Gable building generator prompt

**Edit Part A only.** Fill in the first four lines. Add as much or as little of the rest as you like. Copy from **BEGIN PROMPT** through **END PROMPT**, including Part B, into your LLM. Attach reference images if useful. For buildings outside the standard kit, give a coding agent the project or attach the source listed in AUTHORING.md. Installation instructions follow the end marker.

---

## BEGIN PROMPT

## Part A — My building brief · edit here

### Required

- Building type and display name = small glass counter shop with multiple over the top glass counters that will have jewelery in them. one cash counter and other island glass counters that have the actual goods
- New permanent number = 4
- New permanent slug = jewelry-shop-counteres
- What people do here and what makes this building recognizable = people buy here jewelery. cash reception takes money. multiple island glass counters have more jewlery on display. behind the cash counter there is another room which will have a safe with more jewelery. that room has cameras and a pc setup for those cameras. so all in all 2 rooms. main shopping room and one backroom where customers are not allowed. from the street, the walls of the shop have glass so from outside whats inside is visible. but entire wall is not glass, just large portions of that. just like modern jewelery shops. also has a back door.  

### Optional · leave blank for the designer to decide

- Context and references = rich neighbourhood, fancy and modern outside look. glass asthetics. 
- Users and capacity = 1 receptionist + 3,4 to 7,8 customers depending upon the size(dont model these in when generating the 3d model)
- Site constraints in metres = 
- Building envelope = no fences. but the building will have space from all sides on the plot its getting generated on. more space from the behind since there is a back door as well.
- Character = modern + feminine touch since jewelery store. 
- Required rooms by floor = only 2 rooms in ground floor. one main shopping room with glass displays and one back room for employees. 
- Adjacencies and separation = road facing walls have glass elements. rest walls are solid. 
- Movement = normal sliding automatic glass doors. 
- Outside = minimal decoration from the outside. 
- Signature features and interactions = pastle colors 
- Constraints = must be only 1 floor with 2 rooms. shopping room however can have unique shapes like l shape. long shopping room, small shopping room etc. make the building unique with 2 room, 1 floor constraint.
- Batch size = 4
- Distinct concepts to explore = should not feel like a chain of shops. each shop unique looking.
- What stays consistent across seeds = 1 floor. pastel colors. back enterence. no fences. glass walls facing the road. ac exaust thing on top. no roof. ladder instead. 
- What can change across seeds = size of the shop. color. unique features.
- Delivery = 
- Additional context or files provided = 

## End of my edits

---

## Part B — Reusable instructions for the LLM · keep unchanged

Design and implement **one new procedural building type** for the offline browser application Gable. Treat examples and unfilled brackets as guidance. Honor my actual brief. Infer reasonable defaults for optional omissions. Ask for missing identity fields or an unresolved conflict that prevents a usable implementation. Preserve existing types, saved designs, user edits and map compatibility.

### 1. Choose a delivery route before designing

**Single file** works for a rectangular main volume with a projecting front entrance, optional bay, garage, yard and an optional second storey. It supports custom schematic floor plans, facade openings and static box details. Use it when the brief fits. It can represent a shop in a converted cottage, for example.

**Project extension** is for a genuinely different 3D structure or behavior. Examples include a supermarket with several loading bays, an elevated trailer with chassis and steps, a side-by-side duplex with two independent paths and street doors, a tower with a lift core, or a drive-through with vehicle routing. Use the actual project source. A layout drawing alone cannot implement those features.

In Auto, use the simplest route that satisfies all mandatory requirements. If a project extension is needed and the source is unavailable, request the exact missing files before writing code. If I specify Single file and a must-have cannot fit, identify the conflict and give me a concrete choice between a stated approximation and the extension. Never silently substitute a generic house, invent an API or use apartment or station flags to unlock controls.

### 2. Design different ways to use the building

Plan 3 or 4 distinct families, one per slot. Design the flow of people and goods first. Place rooms, entrances and vertical circulation around that flow. Then derive the envelope, facade, roof and outdoor uses. Give each design a short descriptive title.

For every pair of slots, change at least two functional decisions, including a change to which spaces connect or how people move. Also vary a visible feature such as the massing, entrance sequence, roofline, glazing or relationship to the street. Scaling, mirroring, recoloring, changing labels, adding a prop or moving the same rooms into a new outline do not count as new layouts. Preserve the brief's fixed features.

Use these examples as a measure of specificity. Invent equally specific alternatives for other building types.

| Type | Different plans to explore | Test the design by tracing |
| --- | --- | --- |
| Cake shop | Pickup counter fed by a rear bake room • side tea gallery with separate service door • upstairs decorating classes above a tasting salon • courtyard café with a visible finishing bench | Ingredients to ovens to display, guests to collection, dishes back to washing |
| Super mart | Neighborhood perimeter market • parallel aisles with a cross-aisle • fresh hall around islands • bulk store with a separate collection desk | Delivery to cold store to shelf, shoppers to checkout, carts turning clear of queues |
| Trailer house | End bedroom with central galley • bunk ends sharing a wet core • side lounge opening onto a deck • paired trailers around a sheltered porch | Entry to beds and bathroom, storage and appliance clearances, access around the chassis |
| Urban duplex | Independent side-by-side homes • stacked flats with a protected stair • front and rear homes off a lane • interlocking units with private terraces | Each household from street to its own rooms without crossing another home |

Within each slot, implement multiple seeded arrangements that change a meaningful adjacency, circulation route, usable zone or room allocation as well as smaller visual variation. Keep a recognizable family identity. Do not let every seed collapse to the same successful fallback. Repeated floors may share a layout when the program warrants it. Design the ground floor, typical floors and special levels according to their different uses.

### 3. Preserve the Gable contract

- Use a classic script in `types/<slug>.js`. Call `registerHouseType` exactly once. Number is an unused positive safe integer. Slug matches `^[a-z][a-z0-9-]*$`. Reserve 1 for Suburban, 2 for the example, 3 for Apartments, 4 for Petrol Pumps. Check other installed modules. Never change an issued type's slug or number.
- Use this shape. Replace every illustrative value and implement the functions. Keep helpers inside an IIFE or the methods. No imports, globals, DOM, storage, network, clocks, `Math.random`, eval or external libraries in the type file.
  
~~~js
(() => {
  registerHouseType({
    number: 5, slug: 'cake-shops', name: 'Cake shops', count: 4,
    defaults: {asymmetry:true, practical:true, mix:true, scale:true},
    plan({slot, random, pick, batchRandom, seed, noFence}) {
      // Return the initial design. Store choices needed later on the returned object.
    },
    finish(p, {random, pick}) {
      // Standard kit only. Mutate resolved p.details and set p.floorPlans here.
    },
    viable(p) {
      // Optional, deterministic hard constraints. Return a boolean.
    }
  })
})()
~~~

- `slot` is zero-based. `random()` returns a seeded value in [0,1), `pick(array)` picks one member. Both vary on retries. `batchRandom()` starts with the same sequence for every slot and retry. Use it to shuffle choices in a fixed order, then take the slot's item. Never depend on previous calls. `finish` receives only random and pick. Every resolved plan must survive a JSON round trip with finite numbers, no functions, cycles, undefined values or mutable external state.
- Gable assigns IDs, handles up to 20 attempts, generates previews and stores bookmarks, color edits and resolved plans. `viable` rejects an attempt outright. Rejecting all attempts throws. Enabled rules select the attempt with the fewest failures. Target zero failures with all four switches on. Fix geometry instead of weakening the checks.
- Preserve working 3D orbit, rear view, reset, day/night, color controls, animated doors, applicable garages and gates, floor plans, silhouettes, PNG and polygon export, catalogue backup/restore, Map Maker placement and World Maker rendering. Keep specialized features in their own types unless my brief requires them. Gable renders the interactive asset. Map Maker pins its recipe and silhouette. World Maker rebuilds that snapshot with position, yaw, lighting and shared-wall handling.

### 4. Standard kit reference

Use metres. +Y is up, +X right, +Z toward the street and down on a plan. The plot is centered at the origin. The engine resolves main X as `p.x`, main Z as 0. Front wing offsets are relative to the main center. Use the actual resolved coordinates in `finish`.

- Return `title,w,d,pitch,entry,entryDepth,garage,garageDepth,parkingSide,dormers`. Start around 9–18 m wide, 7–12 m deep. Ground walls are 3.1 m. Choose `roofForm` from `gable, cross, hip, flat, saltbox, shed`. Use a positive pitch, typically .4–.9. Keep `d*pitch >= 2.75` even for a flat profile and at least `bay.w*.57` if present. For the legacy pitched roof omit roofForm and optionally set `hip` to the ridge inset in metres. Use `dormers:[]` unless the roof supports them. Offsets must be over 1.4 m from the ends, over 2.8 m apart and satisfy `d*.34*pitch > 1.90`. Check roof intersections.
- The Entry block is 3.35 m wide. Choose `abs(entry) >= .16*w`, `entryDepth` about 1.3–3.2. Optional `bay:{x,w,depth}` forms another projecting front wing. Keep each wing fully inside the frontage with more than .30 m between them. Optional `upper` is `full`, `offset` or `terrace` with a roofForm. This produces a smaller upper block at base 3.1 m with height 2.76 m. Read its actual bounds. The kit supplies no 3D interior stair.
- `garage` is width, 0 for none, about 3.9 or 6.5 for single or double. `garageDepth` is its extra forward projection, typically 1. Set `parkingSide` to -1 or 1. With no garage explicitly choose `parking:'none'` for lawn or `'pad'` for a drive. Leave the path and driveway clear. Driveway gates slide along residential fences and may stack. Allow swing space for walk gates and hinged doors and overhead clearance for the garage.
- Optional booleans include `sideDoor, backDoor, porch, chimney, shutters, awning, pictureWindow, roundWindow`. An optional `yard:{door:1.4,shed:'studio',patio:'deck',dormer:false}` specifies a rear-wall door offset, shed (null, studio, barn or gable) and patio (deck, pergola, canopy or veranda). Respect the yard's automatic rear bathroom windows, adjacent privacy zone and drainage. See types/suburban.js before using specialized setbacks or estate sheds. Optional `exits(p,plot)` returns overrides such as sideDoor and backDoor before resolution.
- Set `colors` to five coordinated `#rrggbb` values in wall, roof, trim, accent, shutter order or use registration-level `palettes:[0,1,2,3,4,5]`. Preserve readable trim and glazing in both light modes.
- In `finish` use `p.blocks` with name, x, z, w, d, h, optional base, pitch and axis. `p.holes` holds block, face, u, kind, w, h and sill y. Local u increases toward +X on front, −X on back, +Z on left, −Z on right. Respect attached faces and `p.intervals`. Adjust windows within solid walls. Leave .12 m to corners and .25 m between openings. Windows are .7–3.4 m wide and at least .8 m high. Doors are .8–1.3 m wide, 1.95–2.3 m high at ground. Garage openings are at least 2.55 m wide and 2.05–3 m high. Retain a reachable front door. Keep auto-generated doors, blocks, anchors and paths aligned.
- Add supported static details with `p.details.push({name:'Display sill',material:'trim',center:[x,y,z],size:[width,height,depth],rotation:[0,0,0],layer:'house'})`. Rotation is in radians. Use positive dimensions and model coordinates. Materials include wall, roof, trim, accent, shutter, wood, cedar, brick, stone, iron, edge, gold, glass and panel. Use `house` for overhead detail, `footprint` for true ground structures, `paths` or `driveway` for paving. No fake doors or floating props. Render signage lettering or specialized shapes through an extension if required.
- The default size check sums block areas. Leave at least 15% between size bands after variation. Include a block over 40 m², one from 3 to under 30 m², and an opening under 3 m². Keep window area between 8% and 47% of `2*(w+d+entryDepth+garage)*3.1`. Use the extension route for genuinely incompatible proportions, such as a very small trailer.

### Type-specific doors, windows and fences

Choose the exterior in the individual type script. Include these fields in the object returned by plan(), varying styles by use, architecture and seed. Store the actual style names. Use the existing shared renderer for these options.

| Plan field | Supported values |
| --- | --- |
| fenceStyle | `none`, `picket`, `rail`, `cedar`, `iron`, `concrete` |
| doorStyle | `classic`, `craftsman`, `flush`, `plank`, `glass` |
| garageStyle | `panelled`, `slatted`, `glass` |
| windowStyle | `sash`, `casement`, `grid`, `picture`, `transom`, `slider` |

For an open shop use `fenceStyle:'none'`. This also removes gates. The No fence setting overrides the type for that batch. Use the `noFence` plan argument for any related site decisions. Keep walkways and parking independent of fencing.

In finish(), set `o.style` on individual entries in p.holes to override their kind's default. Specialized types set these fields when creating holes. Choose the locations, number and sizes of openings in the type file. Remove unwanted windows from p.holes before drawing the plan. Recheck glazing rules. Do not remove required exits. Use `o.shutters` and `o.awning` booleans for individual windows. Keep bathrooms private. A slider window is a fixed depiction. A door with `motion:'slide-left'` or `'slide-right'` moves on click, viewed from outside. Otherwise it swings. Reserve one full door width of unobstructed wall on the sliding side and check adjacent openings. Proximity triggers require separate interaction code.

For example, use this inside finish(p) for a shop with a sliding glass entry, clear display windows and solid rear door. Clear panes show actual modeled objects inside. Schematic fixtures alone remain 2D.

~~~js
for (const o of p.holes) {
  if (o.kind === 'door' && o.block === 'Entry')
    Object.assign(o, {style:'glass', clear:true, motion:'slide-left'})
  if (o.kind === 'door' && o.face === 'back') o.style = 'flush'
  if (o.kind === 'window' && o.face === 'front')
    Object.assign(o, {style:'picture', clear:true, shutters:false})
}
~~~

### 5. Required floor plans

Every new design must open **Floor plan** in Gable. Write `p.floorPlans` as an array of levels ordered from ground up, including any distinct basement when applicable. Each level has a name, numeric base matching its blocks exactly, rooms, interior doors and fixtures. This is an illustrated 2D schematic. Use separate 3D geometry for actual partitions, stairs or furnishings only if requested. Do not claim schematic fixtures are 3D.

Below is a schema fragment showing a 10 × 8 m main block at (0,0). Derive real coordinates from each plan and include the attached volumes and their connections.

~~~js
p.floorPlans = [{
  name:'Ground floor', base:0,
  rooms:[
    {name:'Bake room',use:'work',rect:[-5,-4,5,0]},
    {name:'Collection',use:'public',rect:[-5,0,5,4],label:[0,2.5]}
  ],
  doors:[{x:3,z:0,w:1,face:'front'}],
  fixtures:[{name:'Display',kind:'counter',rect:[-4,.6,1,1.3]}]
}]
~~~

- `rect` is [left X, rear Z, right X, front Z], never center and size. Match the resolved block frame before any front-yard setback. Use `b.x ± b.w/2` and `b.z ± b.d/2`. Group blocks by `b.base || 0`. Cover the usable floor once with positive rectangles. Subdivide irregular rooms and connect them with open spans. Account for the entry, bay, garage, stairs and any intentional voids. Exclude gardens and roof overhangs from indoor area.
- `use` selects public, private, work, service, circulation, outdoor or storage colors. Give rooms concise functional names. Optional `label:[x,z]` moves text within the room. Keep labels, dimensions, furniture and door arcs clear. Each fixture has a rect, optional short name and optional kind. Use `stairs` for stair treads, `shelf` for racks, `counter` for a contrasting worktop, or omit kind for general equipment or furniture.
- `doors` describes internal connections only, centered on a shared edge. Set face to front or back for constant Z, left or right for constant X. A front door swings toward −Z, back toward +Z, left toward +X, right toward −X. Add `open:true` for an open passage. The renderer places exterior openings from `p.holes`. Never draw them twice. Avoid partitions through glazing. Align stairs and landings between floors.
- Trace every occupied room to an appropriate entrance via usable doors or open spans. Verify storage access, guest privacy, queues, work areas, delivery and maintenance routes where relevant. Test with real fixture footprints. Give each plan signature details that explain its use at a glance. These schematic assets are for visualization only.
- Derive partitions from the final opening positions. A small width change can add another window. Check every seed for walls crossing a pane, doorways that miss their shared edge, disconnected rooms or furniture that blocks movement. For a worked example, see template/cake-shops.js if supplied.

### 6. Project extension route

Read the supplied repository first. Preserve the classic registration file and generate complete, serializable data. Use separate modules for features outside the kit. Follow the specialized patterns in `types/apartments.js` and `types/petrol-pumps.js`. Their plan flags bypass the standard resolver and finish. Use your own explicit discriminator and dispatch for a new specialized shape. Keep the shared kit intact for other designs.

Wire resolution and rule checks into `src/core.js` and `src/rules.js` as needed. In `src/model.js` build through the existing geometry, materials, opening, fence, optimization and completion helpers. Keep blocks, holes, plot, palette, parking, details and anchors consistent. Carry the optional world hooks for shared walls and ground. Check framing in `src/view.js`, projection in `src/map.js` and plan selection in `src/app.js`. Reuse the floorPlans format above when possible. Preserve apartment, basement and station traffic controls. For specialized flows, inspect their actual routes and clearance tests.

Keep Map Maker's house category, silhouette layers, units, axes, asset snapshots and Gable feed compatible. Test the neighboring World Maker with the same saved recipe, including lights and shared boundary ownership. A new renderer must work from the stored plan without a live type script. Rebuild every affected bundle from source. Never hand-edit minified bundles.

### 7. Verify and hand off

- Check all slots over multiple seeds, including 0, 21 and 4294967295. Test repeatability, finite JSON, empty failures, valid room rectangles and coverage, opening fit, stairs, usable routes and actual diversity. Compare labeled room connections across variants after ignoring mirrors, colors and scale. Fix duplicate plans and bad seeds. Inspect floor switching, both camera views, day/night, entrances, parking, both exports and restore. Include a map round trip when available. Distinguish checks you ran from checks still needed.
- **Single file output** — Give the exact relative path `types/<slug>.js` and one complete JavaScript code block. Below it give the literal script tag to insert once immediately before `<script src="gable.js"></script>` in index.html. Finish with the display name to select, a test seed, one line per slot explaining its layout, any limitations and test status. Keep instructions outside the code. No placeholders or missing helpers.
- **Project extension output** — If you can edit the workspace, implement, build and test the changes. Otherwise provide a file manifest, full new files and precise patches for existing files, with working directories, build and test commands and verification steps. Include the registration tag exactly once. State which files belong in Gable, Map Maker or World Maker. Explain any unsupported requirements. Never provide a partial sketch as a finished generator.

## END PROMPT

---

## After the LLM replies · keep this part for yourself

**Single file** — Review the code before running it. Paste only the JavaScript inside the code block into `procedural_house_generator/types/<slug>.js`. Put the one HTML tag into `procedural_house_generator/index.html` directly above the gable.js tag. Save, reload Gable, choose the new type, and press **Generate**. Open a card and click **Floor plan**. A selector appears for multiple levels. No build or JSON import is needed.

**Project extension** — Apply each source file or patch at its named path, then rebuild and test the affected apps as described in [AUTHORING.md](AUTHORING.md). Keep a backup before replacing files. Do not paste an entire multi-file reply into types/ or gable.js.
