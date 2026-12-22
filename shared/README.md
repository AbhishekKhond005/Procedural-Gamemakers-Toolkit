# Physical scale

One physical metre spans 0.9 scene units. A legacy 10-unit dimension is now 11.111 metres. Areas divide by 0.81. Existing plans, seeds, building meshes, maps and silhouettes retain their coordinates.

Dimension labels and numeric metre inputs convert at the UI boundary. Tree GLB exports convert geometry to physical metres. The robot is 1.62 scene units tall, representing 1.80 metres. Walking eye height, speed and collision dimensions use the same conversion.

JSON plans and silhouettes remain in scene coordinates for compatibility with existing maps and procedural regeneration. New exports declare coordinateUnits as scene and unitsPerMetre as 0.9 alongside the physical unit m. Convert coordinate lengths by dividing by unitsPerMetre. Legacy files without this metadata also use 0.9 in the updated tools. Do not multiply their stored coordinates or regenerate saved buildings.
