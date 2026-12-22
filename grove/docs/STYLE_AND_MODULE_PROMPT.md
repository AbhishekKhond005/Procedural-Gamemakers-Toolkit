# Grove style and module prompt

Give this file to an LLM, then append your requirements under **New tree brief**. The response should be a drop-in extension for Grove.

## What Grove trees look like

Grove makes recognizable species at neighborhood scale. The species should read from crown and trunk silhouette before the viewer sees individual leaves. Oak is broad and irregular, maple has a compact tiered crown and lobed foliage, birch has a light upright crown and pale bark, poplar is tall and narrow, willow hangs in curtains, and pine tapers from low whorls to a terminal leader. Use variation within an identifiable habit. A gentle lean, irregular forks and gaps between crown masses are characteristic.

The stem swells into curved root buttresses at soil level, then tapers through a continuous bark surface. Lateral branches taper into finer shoots. Leaves are folded, pointed geometry with differences in pitch, tone and size. Interior leaves are darker and the lit ridges catch light. Broadleaf foliage occupies overlapping clusters near branch tips. Pine geometry follows the whorls and willow foliage follows slender hanging stems. Preserve holes and thin edges in the silhouette from side and overhead views.

Use two related foliage colours with enough separation for shadow and sunlight. Reference oak's blue-green shade and yellow-green highlights, birch's lighter foliage, and pine's cool dark green. Autumn uses warm pigments on deciduous habits. Check shaded and sunny previews and keep colours credible next to Gable's muted walls and roofs. Avoid making the canopy opaque at normal density or exaggerating leaves until they dominate the whole crown.

## Implementation contract

Read src/families.js, src/tree.js and src/asset.js. Register a family with an existing habit. Grove supplies the geometry, independent seeded branch and leaf variation, density and season controls, vertex-colour materials, height normalization, GLB export and the Map Maker silhouette. The habit also sets branch behavior, bark, leaf outline and autumn behavior. Choose it using the requested form first, then tune proportions and summer colours. Custom branch algorithms and per-species bark materials require a renderer change.

A family definition has a unique display name that becomes part of its saved asset ID. Keep it stable. height is the default in scene units, with 0.9 scene units per physical metre. radius, fork and leafLength are fractions of normalized height. leafWidth is relative to leaf length. Use integer RGB values for shade and sun.

~~~js
import { registerFamily } from '../src/families.js'

registerFamily('Field maple', 'Maple', {
  height: 7.2,
  radius: .34,
  fork: .33,
  leafLength: .044,
  leafWidth: .78,
  shade: 0x2c5639,
  sun: 0x9caf52
})
~~~

Compare three seeds, then inspect side and top views. At density zero the trunk and branches should still make sense. Check autumn and summer, the height beside a house, the exported canopy, and a Map Maker placement opened in World Maker.

## Install and check

Save the JavaScript alone as a .js or .mjs file directly in this tool's extensions/ folder. Launch with the Windows .cmd file from the full workspace. The launcher discovers extensions and builds the browser files before opening the app. For an already open page, reload after launching. This uses the workspace's Node.js and installed npm dependencies. On other platforms run node shared/build-tools.mjs from the workspace root and open the tool's index.html. Review generated code before running it. It executes with the tool's access, including its browser catalogue.

Keep the extension and its identity with your project. Work from source files, never the generated browser bundles. Use no network access, external assets, new npm dependencies, or changes to existing files. Return a single complete JavaScript module and its suggested filename. If the request needs behavior the existing renderer cannot express, identify the specific limitation and what the module can deliver with the current renderer.

## New tree brief
