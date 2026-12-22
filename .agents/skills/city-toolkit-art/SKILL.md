---
name: city-toolkit-art
description: Design, extend or review procedural city scenery for Gable, Asset Maker, Grove, Asset Workbench, Map Maker and World Maker. Use for new generators, variants, style matching, level of detail, complexity and scene composition. Skip unrelated UI and maintenance tasks.
---

# City toolkit art direction

Match the feel of a small, walkable model town. At district scale read the roof, crown or outline. At street level see how it is built and used. Up close find convincing joints, material changes and wear. Keep proportions plausible, forms slightly simplified, edges crisp and colours restrained. Leave quiet surfaces around focal details.

## Set the brief

Choose the nearest family below and one concrete peer with similar size and purpose. Inspect its source, a saved example or render, and its tests where available. Identify the silhouette, functional route or support, and signature detail to carry forward. For edits preserve existing character, seed and complexity unless directed otherwise. For new work default to **LOD1 C2**. Explicit user choices override defaults. State the chosen peer and profile briefly, then proceed.

These codes describe an authoring target. They do not imply an existing runtime switch. Deliver the requested profile only unless asked for multiple versions. Do not add settings to saved records or build a selector just to follow this guide.

| Detail | Intended view | What to model |
| --- | --- | --- |
| LOD0 | Close inspection or hero | Start with LOD1. Resolve the focal assembly into parts with thickness, contact, edge highlights and local wear. Model small fixings where visible. Keep broad faces quiet. |
| LOD1 | Standard street view | Match a shipped peer. Give each major assembly a support, a visible joint or reveal and a material boundary. Resolve at least one characteristic working detail. Finish sides, back and top. |
| LOD2 | Background or dense district | Keep profile, depth breaks, openings, primary supports, colour blocks and one identifying cue. Merge fine repeats, reduce curve segments and imply small seams in the material. |
| LOD3 | Distant overview | Preserve envelope, large voids, roof or crown outline and landmark colour breaks. Use grouped masses. Keep a separate accurate placement and interaction representation if needed. |

| Complexity | Scope at any LOD |
| --- | --- |
| C1 simple | One dominant arrangement with all essential functions. A single shop bay, straight bollard or single leader tree. |
| C2 standard | A primary form plus a related secondary arrangement. A porch and side garage, hinged bin with handles, or asymmetric forked crown. Allow purposeful seeded variations. |
| C3 elaborate | Several connected assemblies with distinct roles. A courtyard with service wing and linked access, modular station with stairs and canopy, or multi-stem tree with overlapping crowns. Verify every connection. |

“More detail” moves one step toward LOD0. “Simplify the mesh” moves toward LOD3. “More complex” raises C one step. Clamp at endpoints. Hold the other axis fixed. Variant count, wear, season, foliage density and lot population are independent. For example, **LOD0 C1** can be a single bollard with a rolled cap, base weld, washers and rubbed paint. **LOD2 C3** can be a whole worksite with grouped stock and simplified rails, still showing the gate, haul route, pit and frame.

For multiple LODs generate the layout once. Keep IDs, seed, size, anchors, pivot, footprint, door travel, collision and map silhouette consistent. Isolate detail randomness so omitting bolts cannot move a door or change a tree's main forks. If a single mesh also controls walking or picking, retain the necessary geometry. Never trade functionality for an LOD label.

## Match the materials

Use a dominant muted surface, a lighter or darker structural trim, and a focused accent at an entrance, control, safety edge or sign. Separate adjacent planes by depth and roughness before increasing contrast. Let a sill project, a panel sit back and a cap catch the sun. Glass needs a frame, a visible space behind it and controlled reflections. Keep grain at a consistent physical scale. Collect dirt at bases and seams, chips on handles and corners, fading on exposed faces. Respect the material beneath the paint. Avoid uniform noise, black outlines, mirror-like plaster and baked directional shadows. World Maker adds weather, sky, contact shadows and haze.

## Choose a family

All paths are relative to the project root. Use the examples as visual anchors, adapting the construction logic to the new subject.

**Suburban houses** — See the house beside the oak in `grove/examples/Scale.png`, `gable/types/suburban.js`, and Gable's `gable/src/openings.js` and `gable/src/yard.js`. Start with a compact cottage, long bungalow, bay or courtyard. Change roof orientation, setback and entry together. Keep the garage subordinate. Try cream horizontal siding, dark teal roof, pale fascia and one red door or awning. Continue eaves around corners, land downpipes at the base, align heads, and serve real rooms with windows. Place the path from gate to threshold and leave room for the drive and rear access. At LOD2 retain the porch recess and roof breaks before individual boards.

**Jewelry shops** — Compare `gable/examples/Jewelry-shops.jpg` with `gable/types/jewelry-shop-counteres.js` and `gable/src/jewelry-shop.js`. Preserve that saved slug spelling. A low parapet frames a dark roof. A stone plinth, thin metal mullions and clear panes frame a showroom with a private staff zone behind. Choose a single storefront motif. Ora has blush arches, Muse a mint stepped crown, Lune a striped awning, Iris a tall plum portal. Pair it with restrained raised lettering or a small hallmark. At distance keep the portal and display rhythm. Up close resolve the sill, canopy supports and metal strokes. Keep the door sweep and view through the glass clear.

**Apartments** — Read `gable/types/apartments.js`, `gable/src/apartments.js` and `gable/src/apartment-site.js`. Stack bays by unit around one legible shared entrance. Align the rear dog-leg stair, landings and slab openings. Give balconies usable depth, fascia, brackets and rail returns. The existing depths are 1.09 or 1.47 scene units. Use screens or planter straps selectively. Resolve roof drainage and parking access. At distance combine balusters into a light rail band with visible gaps between floors. Never flatten balconies into painted stripes.

**Construction sites** — Match `gable/examples/Construction Site.png`, `gable/types/construction-sites.js` and `gable/src/construction/`. Pick an active stage such as excavation, frame, foundations with frame, or tower with service trench. Show what is being built, where stock arrives and how workers reach it. Separate earth cuts, footings, rust-red posts, timber decks and yellow protection. Group long stock along an edge, stack corrugated containers on supports and preserve empty turning space. Carry barriers to the gate. At close range add plate joints, latch rods or wheel marks along the actual route. Reserve the entire yard in plan.

**Street assets** — Use `asset-maker/examples/Curbside.png` and `asset-maker/src/props/`. Follow the load from ground to working end. Give steel a flange and cap, a bin a rolled lip and grips, a dumpster hinged ribbed lids, a barrel pressed hoops. Let cardboard buckle along folds and glossy vinyl gather into a knot. Keep the knot or lip at LOD2, add dents and fasteners at LOD0. For hydrants and lamps see `asset-maker/src/hydrants.js` and `asset-maker/src/lamps.js`. Connect nozzle to barrel, arm to pole, lens to housing. Check emitter position and light throw at night.

**Transit** — Compare Viaduct.png, Metro-station.png and Metro-train.png in `asset-maker/examples/` with `asset-maker/src/metro/`. Keep cast supports weighty, soffits darker, rail heads bright and webs dark. Repeat sleepers and clips at a steady pitch through bends. Keep glazing, timber and signs subordinate to the canopy and platform edge. Align train doors with the window band and use one deliberate livery. Preserve rail height, connectors and boarding clearance even when clips disappear.

**Vegetation** — See `grove/examples/Root-flare.png`, `grove/examples/Plan.png` and `grove/src/tree.js`. Follow a flared root through a tapering trunk to thinner forks. Preserve sky holes from the side and above. Oak spreads irregularly, maple forms tiers, birch has pale upright stems, poplar is narrow, willow hangs in curtains and pine climbs in whorls to a leader. Fold blades in tip clusters, dark inside and lighter at the ridges. Oak runs from #16523e to #84b948, pine from #133c39 to #598d64. At LOD2 group sprays while keeping gaps. At LOD0 refine fork transitions and leaf folds. For low planting borrow Gable yard scale and keep sightlines open.

**Assemblies and districts** — Use Asset Workbench for reusable groups of parts, roads and land. Check ground contact and rotated bounds. Save a unit, place it in Map Maker and reopen the saved map in World Maker. Compare `map-maker/examples/District-21-dense.jpg` and `map-maker/examples/District-21-storefront.jpg`. Frame entrances with planting, group refuse near service alleys and keep stretches of pavement empty. A busy district can use simple individual designs.

## Implement in the right tool

Use Y up and 0.9 scene units per physical metre via `shared/units.js`. Keep IDs and serializable records stable. Follow existing seed streams and check registry collisions. Prefer a direct .js or .mjs file in the owning generator's extensions/ folder when its hooks suffice. Read that tool's docs/STYLE_AND_MODULE_PROMPT.md for a worked module. Check live source before borrowing IDs or field names.

- Gable uses centered plots facing +Z. Use globalThis.registerHouseType, a unique slug and permanent positive integer, count 3 or 4 and a reproducible plan. Complexity does not change count. Follow `gable/src/registry.js`, `gable/src/model.js` and `gable/src/rules.js`. A floor diagram alone creates no custom 3D. Inspect the renderer for special forms. Project the closed pose for placement.
- Asset Maker uses registerExtensionType from ../src/registry.js. Give width, height, depth in physical metres, grounded and centered in XZ. Let props/kit.js or metro/mesh.js handle scale. Distinguish footprint from overhang. Reuse finishes, batch static geometry by material and preserve moving parts and emitters. Keep preview lights out of exports.
- Grove uses registerFamily from ../src/families.js with a stable name and existing habit. Height is in scene units. Radius, fork and leafLength are relative to height, leafWidth to length. Use lowercase radius, shade and sun keys with integer RGB colours for shade and sun. New branching algorithms or mesh reduction need renderer support.
- Build from source with `node shared/build-tools.mjs` at the root when needed. Gable loads its own extensions. Grove and Asset Maker extensions also feed Workbench, Map Maker and World Maker. Never hand-edit generated bundles.

## Check the result

1. Compare with the peer at matching physical scale, lens, lighting and distance. Check a thumbnail, eye-level three-quarter view, rear and overhead. Inspect the focal joint close up for LOD0. Cover three fixed seeds for procedural designs, for example 21, 317 and 2481, plus relevant slots. Repeat one seed. Variation should affect form without losing family identity.
2. Check floating parts, flicker, blocked approaches, missing backs, repetitive stains and scale drift. Test moving parts, plan versus occupied space, export and reopen where applicable. Inspect trees bare and in leaf, summer and autumn. Check day and night lighting where relevant.
3. Compare triangles and batches with a similarly sized peer at the same complexity. Respect applicable tests even at LOD0. `gable/tests/geometry.mjs` requires fewer than 15,500 triangles and 55 draws excluding fences for the tested houses. `gable/tests/construction.mjs` uses fewer than 100,000 triangles and 85 draws. `asset-maker/tests/metro.mjs` has per-type limits. These are ceilings for those tests. For reduced levels verify an actual cost reduction.
4. Run relevant checks for the changed tool. Report the peer, LOD/C, defining details, checks performed and any unverified views or limits. If a reference or runtime is unavailable, use the visual descriptions above and distinguish intended appearance from observed results.
