# Gable suburban texture library

[Browse the original color maps](preview.jpg) · [Compare weathering levels](../gable/examples/Suburban-weathering.jpg) · [Look up mesh assignments](../fedility%20update/building-materials-by-family.md#suburban)

The eight folders preserve all 26 downloaded ZIPs. The loose RoofingTiles013A files are in `roofing/RoofingTiles013A/`. The converter reads 19 sets into the suburban library. Six wood sets remain available for other projects. Road008C contains a painted centerline and is reserved for streets.

## Where each set goes

| Folder | Source sets | Suburban use |
| --- | --- | --- |
| siding | WoodSiding001, 006, 009 | Reserved. Walls and gables use Gable’s original procedural siding with staggered board ends. |
| roofing | RoofingTiles013A, 015A | One choice for pitched roofs. Thirteen rows match the modeled roof courses. |
| wood | PaintedWood009C | Reserved. Doors, fascia, painted frames, shutters, trim and edge boards use the original timber recipe. |
| wood | Planks023B, 037A | Reserved. Cedar, fence rails, decking and wooden floors use the original timber recipe. |
| masonry | Bricks060, 066 | Warm brickwork with pale joints. The larger 066 blocks also supply neutral foundations, garden walls and one paving option. |
| masonry | Ceramic141 | The archive calls the tile Tiles141. Used for light square paving. |
| masonry | PaintedPlaster006 | Existing wall linings, partitions and ceilings. |
| metal | Metal055A, Metal_Rusted055B | Zinc, garage panels and brass details use 055A. Dark iron can also use 055B. Wear stays within the iron palette. |
| concrete | Concrete020, 044C, 044D | Drive and joints share a single concrete choice. |
| concrete | Concrete Floor047A | Concrete047A supplies concrete floors, steps and one path option. |
| ground | Gravel041, Ground108, PavingStones138 | Fine warm yard gravel, soil in window boxes and stone paths. There was no grass set in the downloads. |
| details | Fabric030 | Awnings and stripes have their own weave while following the accent and trim controls. |
| details | Glass001 | A single pane cropped from Facade001 supplies the glazing. Regular panes have a cool gradient and soft edges. Privacy panes use a rougher finish. |
| details | Rubber004, Plastic006 | Rubber covers flat roofs. Plastic gives the boundary marking a fine surface. |

## How the finishes stay consistent

- **Color.** The converter extracts local brightness variation from the source colors. The renderer applies the existing swatches and balances warm brick against pale mortar.
- **Scale.** The renderer sets repeats in scene units, aligns the board and roof patterns to the physical courses and uses the same origin for pieces around an opening. The yard uses fine gravel with less contrast than the paths.
- **Light and wear.** Displacement drives bump shading. Roughness controls the width of highlights. Occlusion darkens recesses, with a height-based fallback where no occlusion image exists. The [weathering pass](../fedility%20update/suburban-weathering.md) adds localized wear across the lot. Set the slider to zero to see the underlying finishes.
- **Variation.** Each material group makes one repeatable choice from the house seed. The four paving options use the original seed index. Reopening the same design preserves the choices. This pass consumes no plan generator random numbers.

## Rebuild after changing sources

The [converter](../gable/tools/suburban-textures.mjs) uses Gable's installed Node dependencies and Chrome. Set `CHROME_PATH` if the browser lives elsewhere. Keep one ZIP per source ID. The internal JPEG names identify the set. When adding a new set, register its output size in the converter and its uses in [suburban-finishes.js](../gable/src/suburban-finishes.js). Check row counts and UV orientation before substituting cladding or roof tiles.

Run these commands from the workspace root.

```powershell
node gable/tools/suburban-textures.mjs --preview
node gable/tools/suburban-textures.mjs
node shared/build-tools.mjs
node "fedility update/audit-building-materials.mjs"
```

The converter writes [suburban-tiles.js](../gable/src/suburban-tiles.js). The browser loads no remote textures. Downloaded tiles are 128 to 512 pixels square. Two compressed bytes per texel hold brightness, roughness, height and cavity information. The renderer unpacks and caches each finish on demand. This adds about 2.65 MB per offline bundle containing the house renderer.

## Verification

The weathering comparison uses seed 21 and matching cameras and lighting. All four slots for seeds 21, 317 and 2481 retained the triangle and draw counts from the [first texture migration](../gable/examples/Suburban-before-after.png). The [geometry tests](../gable/tests/geometry.mjs) check original wood maps, repeatable material choices and four walkway finishes per family.
