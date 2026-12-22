# City-building pipeline

For consistent AI extensions, use the [city toolkit art skill](.agents/skills/city-toolkit-art/SKILL.md). In a chat without project access, attach that file and the closest example image. Try “Design a corner bakery like Gable’s jewelry shops, LOD1 C2.” LOD0 is close-up and LOD3 is distant. C1 is simple and C3 is elaborate. New work defaults to LOD1 C2.

| Tool | What it does | Where to start |
| --- | --- | --- |
| [Grove](grove/) | Generates trees | [Grove guide](grove/README.md) |
| [Gable](gable/) | Generates buildings and floor plans | [Gable guide](gable/README.md) |
| [Asset Maker](asset-maker/) | Generates street furniture, lamps and metro assets | [Asset Maker guide](asset-maker/README.md) |
| [Map Maker](map-maker/) | Places assets and lays out roads and land | [Map Maker guide](map-maker/README.md) |
| [World Maker](world-maker/) | Opens saved maps in 3D | [World Maker guide](world-maker/README.md) |

Open the tool's **Launch … .cmd** file on Windows. Chrome bookmarks or shortcuts that point to an old folder need the new path.

For a generated neighborhood, open **City** in Map Maker or load [District 21](map-maker/examples/District-21.json) directly in World Maker.

Create assets in Grove, Gable or Asset Maker. Open them from Map Maker's catalogue, then save your map JSON in [map-maker/maps](map-maker/maps/). Launch World Maker to refresh its map list, or use **Open map** to browse for a JSON file. The [Garden District example](map-maker/examples/Garden%20District.json) can be opened from either tool.

## Folder layout

- **docs/** holds authoring guides and LLM prompts. Save new modules in the generator's **extensions/** folder.
- **examples/** holds example maps and previews. **maps/** in Map Maker holds saved maps for World Maker's launcher.
- **src/** and **tests/** hold application code and checks. **shared/** holds the common build and runtime helpers.
- Each launcher and its browser entry point stay at the tool's top level. The existing ZIP and RAR snapshots retain their original contents.

For a source rebuild from the workspace root, run `node shared/build-tools.mjs` with the dependencies in **gable/** and **map-maker/** installed.
