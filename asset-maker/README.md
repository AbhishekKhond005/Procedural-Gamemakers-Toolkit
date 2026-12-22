# Asset Maker

[Style and drop-in module prompt](docs/STYLE_AND_MODULE_PROMPT.md) describes the visual style, extension API and launch workflow.

Open **Launch Asset Maker.cmd** or **index.html**. Like Gable, the app has a persistent catalogue, bookmarks, an inspectable 3D viewer, finish controls, day/night previews and JSON import/export. Lighting and Metro Lines keep one entry per design. Other tabs support random batches.

## Metro

Open [Nakayama.json](examples/Nakayama.json) in World Maker to see a local train approaching a timber station beside Gable houses. Open [Viaduct.json](examples/Viaduct.json) for the climb from the station to a street crossing. Both maps can be edited in Map Maker.

![Nakayama station and commuter train](examples/Nakayama.png)

[Station close-up](examples/Metro-station.png) · [Train close-up](examples/Metro-train.png) · [Nakayama at night](examples/Nakayama-night.png)

- **Metro Lines** has eight fixed pieces. The supported 4 m bend turns 45 degrees at the same height as the bridge. Ground straights and bends can cross alleyways and two-lane roads. For a four-lane crossing, snap a 24 m Floating bridge (4 m) between two Supported straight (4 m) pieces. The deck is 4 m high with 2.92 m underneath. These pieces connect at a different height from the 7.2 m viaduct. Ground and elevated straights span 24 m. Each 45° bend follows a 48 m arc. The 192 m ramp eases from ground to a 7.2 m viaduct and levels off at both ends. Rotate it 180° to descend.
- **Metro Trains** generates single 19.6 m cars. Choose a Panorama, Heritage or Commuter cab, three or four door pairs per side, a roof, a livery and a destination. Set any option to **Random** for a mixed batch.
- **Metro Stations** includes a 24 m straight and a side platform. Pick a timber hall, open shelter or ticket kiosk, then choose the canopy, machine and stop. Match the stop and line colour to a train in **Inspect**. **New variation** keeps the choices and changes the seed and palette.

The small timber halls, deep eaves and covered waiting areas take inspiration from [Tanokuchi Station](https://oi-river-trip.com/en/enjoy/spot/sightseeing_17_tanokuchi/) and [Eiheiji-guchi Station](https://www.mlit.go.jp/tagengo-db/common/001564830.pdf). The designs, signs and textures are generated locally.

### Entering a station

Timber halls and kiosks have two independent pairs of sliding doors. In **Inspect**, click a doorway to operate it or use **Open doors** to preview both entrances. In World Maker, press **P** and click a clear part of the platform, or walk up the rear stairs. Aim at the panels and press **E** or click. Aim through the opening to close them again. The open shelter has no doors.

[Open entrance](examples/Metro-entrance.png) · [Waiting room](examples/Metro-interior.png) · [Ticket counter](examples/Metro-counter.png)

### Joining a route

1. In Map Maker, choose **Assets → Asset Maker / Metro Stations**. Place a station on land.
2. Drag a line piece near the continuation of the track. Match green dots at ground level, purple dots at 4 m and amber dots at 7.2 m. A bright guide shows the connection. Hold **Alt** to bypass snapping.
3. Centre a train on the rails of a station or straight. It snaps to the track direction and sits at rail height in World Maker. Cars are static. Bends and ramps have no parking position.
4. For a street crossing, place the join between elevated spans over the road. The piers must stand on land or a divider. The lower approach of a ramp needs clear land.

![Concrete metro viaduct over the road](examples/Viaduct.png)

Each module runs along local X, with Y up. The station rail centre is at Z = +3.55 m. The running surface sits 0.4 m above the base at grade and 7.6 m on the elevated line. Wheels touch Y = 0 in a standalone train GLB. Map recipes use the shared 0.9 scene units per metre. GLBs use metres.

### Materials and game export

The stations use Gable’s timber, masonry, roofing and glazing at the same scale as the houses. Ballast, paving, brushed steel and cast concrete add rail-specific finishes. GLBs include base colour, normal and packed roughness/metalness maps for textured solid surfaces. Each train or station uses a 512 × 256 atlas for signs and decals. Station lights use the shared baked light field in World Maker.

Meshes are indexed and batched by material. The apps reuse surface textures across variants. The counts below include the track supplied with each station. Moving door frames and glass add eight mesh batches that share the station’s existing materials. Enclosed station GLBs start closed and include **Open Platform doors** and **Open Rear doors** clips. Play a clip in reverse to close that entrance.

| Asset | Triangles | Maximum material batches |
| --- | ---: | ---: |
| Ground straight | 1,316 | 3 |
| Elevated straight | 1,948 | 4 |
| Ground bend | 3,820 | 3 |
| Elevated bend | 6,456 | 4 |
| Full 192 m ramp | 18,128 | 4 |
| Train car | 7,604–8,696 | 6 |
| Station | 8,812–12,215 | 18 |

## Street props

Open [Curbside.json](examples/Curbside.json) in World Maker to see all six generators together. You can also load it into Map Maker and edit the placements.

![The example block in World Maker](examples/Curbside.png)

Choose a category and leave any selector on **Random** for variety. **Generate random** adds 1, 6, 12 or 48 items. **Inspect** lets you edit a saved design. **New variation** creates a copy with a fresh seed and palette, keeping the selected shape options and weathering. The catalogue holds up to 500 assets.

| Category | Type ID | Controls |
| --- | --- | --- |
| Dumpsters | `dumpster` | Flat or braced steel front. Both lids closed, either lid raised or both raised |
| Garbage Bins | `garbage-bin` | Fluted galvanized body, open or lidded, three dent levels |
| Cardboard Boxes | `cardboard-box` | Small, medium or large. Open or closed. Good, torn or squished |
| Garbage Bags | `garbage-bag` | Small, medium or large. Stuffed, slumped or tall with seeded bulges and folds |
| Bollards | `pipe-bollard` | Three gauges and double, wide or plain banding |
| Metal Barrels | `metal-barrel` | Twin, center or triple stripes and three dent levels |

Weathering runs from 0 to 1. Dents deform the metal independently of surface wear. Metal has painted, scraped and oxidized regions. Paper and plastic have zero metalness. GLBs embed color, normal and packed roughness/metalness textures.

In **Map Maker → Assets**, pick the matching **Asset Maker** category and drag a card onto the map. Save the map JSON and open it in **World Maker**. The map stores each recipe and rotation. Later catalogue edits leave existing placements intact. Lid positions, crushed panels and dents are static parts of the saved shape.

For code, use `assetOf('metal-barrel',{seed:42,stripes:'Twin',denting:'Heavy',wear:.72})` or `assetOf('cardboard-box',{size:'Large',flaps:'Open',condition:'Torn'})`. Each definition's `fields` lists its option names, choices and defaults.

## Lighting

In Map Maker choose **Assets → Asset Maker / Lighting**, then drag a card onto a plot. Rotation, snapping, duplicate, delete, undo/redo and map JSON work through the existing placement system. The base is the collision footprint, so an arm may overhang a nearby road. Asset Maker changes update the live catalogue; already placed assets retain their saved recipe.

Open the saved map in World Maker. Lantern posts switch on in Evening and Night. L- and T-arm street lights switch on at Night. World Maker precomputes light coverage when the map loads and shares geometry between repeated posts. The light map approximates spill on nearby surfaces and does not cast individual lamp shadows. Asset Maker uses live lights for single-model previews.

## Fire Hydrants

Open **Fire Hydrants** and choose a shape, paint pattern and batch size (1, 6, 12 or 48). **Generate random** adds separate catalogue entries. Random paint cycles through shuffled groups of Stars, Dots, Split, Patina and Mint. Mixed shapes include standard and industrial barrels. Batches use the remaining spaces up to 500 total catalogue entries.

**Inspect** lets you edit paint and weathering. **New variation** adds a randomized copy of the same shape while preserving the original. Asset JSON and GLB export the current variation. Existing map placements keep their saved recipe.

The five designs stand 1.02 to 1.06 metres tall. Industrial yellow and Foundry blue have 43.6 and 49.4 cm barrels. Map Maker uses the base flange for placement. Each hydrant uses one indexed mesh and one 512 by 1024 procedural colour texture, embedded in GLB exports. Use `assetOf('hydrant-industrial',{seed:42,wear:0.7})` to reproduce a variation.

## Reuse from other tools

Import from `asset-maker/src/assets.js`:
- `types` and `registerType(definition)`: shared registry, grouped by `tab`.
- `assetOf(type, options)` returns a deterministic self-contained JSON record.
- `randomProp(usedIds, type, options)` picks a free seed, palette and any unspecified options. Pass a set of catalogue IDs and add each returned asset ID before the next call.
- `valid(asset)` and `buildAsset(asset)`: validate and regenerate a Three.js model.
- `catalogueGroups(db)`: common catalogue groups.
- `attachLights(model)` from `src/lighting.js`: optional real lights, toggled through `model.setLighting(on)`.

The module has no DOM or storage side effects, so House Generator, Tree Generator and future tools can import the same builder. No changes to those tools are necessary to use this API. Add future categories such as Furniture by registering types with a new `tab`; the app creates tabs automatically. Import registration modules in `assets.js` so every consumer uses the same definitions.

Type definitions provide a stable ID, name, tab, default colours, dimensions and builder. Dimensions can depend on the record. A rectangular `footprint(record)` can replace the square base width. Builders return `{root, emitters, lights, setLighting}`. Built-in models are authored in metres and scaled by the shared 0.9 scene units per metre at the root. JSON maps retain scene coordinates. GLB exports use physical metres.

Catalogue JSON uses `format: asset-maker`, version 1. Individual assets use category `prop` and generatorVersion `asset-maker/1`. Keep old type IDs/builders available when adding designs; existing maps embed the full recipe. The hidden `#map-catalogue` feed publishes `asset-maker.catalogue/1` messages; consumers check the sending window and origin.

## Build and verify

Uses the existing neighbouring Gable dependencies; keep the folders together.

From this folder:
```
npm run build
npm test
```

Or from the workspace root:
```
node asset-maker/tests/build-all.mjs
node asset-maker/tests/assets.mjs
node asset-maker/tests/metro.mjs
node asset-maker/tests/browser.mjs
```

The tests cover model bounds, deterministic records, malformed input rejection, light activation, rotated map round trips, wall isolation, GLB export, persisted bookmarks, live catalogue access, map editing and World Maker loading. The browser test uses installed Chrome (override with CHROME_PATH).
