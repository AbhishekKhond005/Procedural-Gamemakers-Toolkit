# Asset Maker style and module prompt

Give this file to an LLM, then append your requirements under **New asset brief**. Ask for an Asset Maker extension that uses the closest existing mesh workshop and material library.

## What Asset Maker models look like

The catalogue uses physically scaled street furniture, maintenance props and transit hardware. Identify an object first by its proportions and construction. Place details where the real object would have seams, fasteners, supports and moving parts. A bollard has a flange, washers and a welded cap. Bins have lids, seams and grips. A lamp needs a believable pole, luminaire and mounting. Transit designs carry their identity through silhouette, concrete structure, quiet finishes, rail hardware and selective sign graphics.

Favour restrained material families and readable edges. The street props use painted steel, galvanized or exposed metal, molded plastic, cardboard and vinyl. Use bevels just large enough to catch light at inspection distance. Weathering appears strongest near exposed corners, grime traps, contact patches or bases. Use wear and seed consistently. Paint can be bright industrial yellow or another safety colour where the function warrants it. Aged surfaces still retain the main material and colour.

Metro is more muted. Concrete has cast faces and darker undersides, rails have dark webs and brighter running heads, and ballast, ties and clips share a regular pitch. Stations use compact platforms, timber, practical canopies and layered glazing. Rolling stock combines neutral body materials with a deliberate livery, dark window bands and consistent doors. Lit pieces should read as plausible emissive elements with useful day and night previews.

Spend triangles on silhouettes, curved surfaces and features visible at normal zoom. Batch geometry by material, reuse the existing material maps and avoid scene lights, backgrounds or unrelated props in the exported model.

## Implementation contract

Read src/registry.js, src/props/kit.js, src/props/surfaces.js, and a nearby example such as src/props/bollards.js. For metro, read src/metro/mesh.js, finishes.js and the closest model. Use registerExtensionType from ../src/registry.js. Keep the ID stable once exported. For a fixed model set fixed to true. For variations follow seed, wear, fields, palette and examples from a built-in prop. Inherit a relevant tab or give the new category a concise name. The catalogue seeds new extensions into existing libraries when there is space.

Dimensions are [width, height, depth] in physical metres. Author Y up at the ground contact, centered in XZ, and let the workshops handle scale. Declare the occupied ground footprint separately when geometry overhangs. If supplying plan data, match existing scene-unit silhouette layers and use rail connectors only for compatible tracks. Keep assetOf, valid and buildAsset deterministic across runs. Light emitters and moving parts must follow existing model contracts.

~~~js
import { registerExtensionType } from '../src/registry.js'
import { workshop } from '../src/props/kit.js'

registerExtensionType({
  id: 'street-service-box', name: 'Street service box', tab: 'Street fixtures',
  fixed: true, finish: '#66736a', color: '#383d40',
  dimensions: [.66, .86, .38],
  footprint: () => [.66, .38],
  build(record) {
    const { box, finish } = workshop({ ...record, seed: 0, wear: .18 })
    box('steel', [.62, .08, .34], [0, .04, 0], .008)
    box('paint', [.66, .78, .38], [0, .47, 0], .015)
    return finish()
  }
})
~~~

Inspect the exported GLB, then place it in Map Maker and reopen it in World Maker. Check the model bounds against dimensions, transparent and emissive materials where used, and whether the footprint matches the intended placement behavior.

## Install and check

Save the JavaScript alone as a .js or .mjs file directly in this tool's extensions/ folder. Launch with the Windows .cmd file from the full workspace. The launcher discovers extensions and builds the browser files before opening the app. For an already open page, reload after launching. This uses the workspace's Node.js and installed npm dependencies. On other platforms run node shared/build-tools.mjs from the workspace root and open the tool's index.html. Review generated code before running it. It executes with the tool's access, including its browser catalogue.

Keep the extension and its identity with your project. Work from source files, never the generated browser bundles. Use no network access, external assets, new npm dependencies, or changes to existing files. Return a single complete JavaScript module and its suggested filename. If the request needs behavior the existing renderer cannot express, identify the specific limitation and what the module can deliver with the current renderer.

## New asset brief
