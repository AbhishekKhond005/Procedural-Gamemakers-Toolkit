# Weathering suburban houses

[Compare 0%, 55% and 100%](../gable/examples/Suburban-weathering.jpg) · [Material assignments](building-materials-by-family.md#suburban) · [Texture library](../textures/README.md)

Open a suburban house in Gable. Drag **Weathering** beside the paint swatches. At 0% the original siding and timber grain remain visible, together with the downloaded nonwood finishes. The default 55% leaves much of the paint intact. At 100% more substrate appears and damp areas spread. The percentage controls appearance, with no implied age in years.

## Where the marks go

[Research on facade details](https://www.sciencedirect.com/science/article/abs/pii/S0950061802001022) relates staining patterns to the routes taken by water carrying dirt. [Outdoor exposure tests](https://jcot.or.jp/download/49-09-3.pdf) document streaking beneath windows. The [USDA Forest Products Laboratory](https://www.fpl.fs.usda.gov/documnts/pdf1992/feist92a.pdf) describes moisture staining at siding ends and edges and the fading of exposed wood. These observations informed the placement of the marks. The colors, distances and strengths are artistic choices for this model scale.

| Part | Treatment |
| --- | --- |
| Siding and gables | Preserve the original board joints, knots and grain. Break up the lower courses with splash stains, darken the skirt and rake and trail runoff below the two ends of each sill. Ignore internal cuts and the join under the peak. |
| Fascia, doors and shutters | Break paint along narrow edges, reveal warm timber and vary the chips across adjacent panels. |
| Timber fences and gates | Fade wood toward gray brown and concentrate dark patches near ground contact. Scale the edge width to the slat or picket. |
| Metal fittings, iron railings and garage doors | Stretch rust vertically, use smaller chips on hardware and dull the affected highlights. Brass carries a muted green patina. |
| Glass, cloth and protected surfaces | Keep a clearer center on windows, add fine vertical streaks and mute the effect on sheltered walls and floors. Worn canvas fades toward buff. |
| Roof and masonry | Use wider olive patches on the roof, pale deposits on brick and damp discoloration on stone. |
| Yard and paving | Darken the ground near the footprint and fence. Break up paving margins, add faint rubber tracks and an irregular spill on the drive. Keep the walkway continuous through its bends. |

## Reuse in another family

1. Start with the base material. Suburban wood uses the original `wall` and `timber` recipes in [finishes.js](../gable/src/finishes.js). Keep all palette controls and the existing roughness and cavity maps.
2. Capture distances to the physical edges before [batching](../gable/src/optimize.js). Give openings explicit spans so generated cuts do not become dirty seams. Instanced pickets and bars use their individual transform sizes. Keep the closed-pose offset for moving pieces so marks travel with the mesh.
3. Assign each material a width, patch size, intensity, exposed color and roughness change in [house-weathering.js](../gable/src/house-weathering.js). Adjust the aspect ratio to suit grain direction, runoff or pooled moisture. Start broad and quiet, then test at street distance.
4. The shader projects procedural decals from one shared 512 × 512 mask. Its four channels hold patches, streaks, fine damage and broad variation. The house seed shifts the pattern independently of generation. Preserve the previous shader hook so local cavities and World Maker lighting continue to work.
5. Store an optional integer from 0 to 100 in the plan. The live control updates one shared uniform per house. Exclude appearance from the catalogue identity and validate imports. Rebuild from the workspace root with `node shared/build-tools.mjs`.

## Checks and limits

Matched views use the existing Lane cottage and its companion houses at their original detail level. The cottage retained 7,968 triangles and 35 draws in the walkable viewer. All 12 sampled houses across seeds 21, 317 and 2481 retained their previous counts. Weathering adds per-vertex edge data and three mask samples per shaded pixel. The slider changes the shader without rebuilding the model.

These decals approximate weather exposure. They do not simulate drainage, local climate or years of service. The ground contact mask uses up to eight ground-floor block rectangles and the plot fence limits. Separate sheds and individual gate openings have their own surface wear but no separate ground contact outline.
