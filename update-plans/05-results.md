# Update 05 verification

Measured 2026-12-23 on Windows, Chrome 159 headless, ANGLE D3D11, NVIDIA GeForce RTX 3050, 800 x 500 at DPR 1. Plan generation used a 1300 x 900 window. See [recorded runs](05-measurements.json) for each pass, timings in milliseconds and resource counts. These are local measurements. Other regression work overlapped some passes.

## Original viewer and comparison

Before renderer changes the file-input to ready interval was 3790 ms for works 1x1 and 12605 ms for mixed 4x4. The corresponding GL submission totals during those intervals were 1118 and 13279. Those totals span multiple frames. The route harness subsequently added two animation frames to settle each load and counts submissions per frame across all passes.

The same mixed 4x4 seed 21 copy contains 680 expanded placements. The baseline row disables camera prioritization, the worker and batches in the instrumented build. All rows retain the built-in Three frustum test. The cells row also enables the worker. The route cycles through overview, street-height travel, fast orbit and night. Each pass has 36 samples measured from draw to the next animation frame. Street travel uses the camera directly. Walk collision and doors have separate tests.

| Configuration | Generate in Scene ms | File open ms | Overview calls | Final warm median ms | Final warm p95 ms |
|---|---:|---:|---:|---:|---:|
| Full baseline | 11257 | 15810 | 4702 | 45.5 | 136.9 |
| Full with cells | 11714 | 16250 | 4702 | 48.3 | 159.3 |
| Full with batches | 11286 | 16165 | 4364 | 55.4 | 180.0 |
| Auto | 12080 | 14268 | 1210 | 15.9 | 42.7 |

Three additional fresh browser runs of Auto finished at 35.4, 36.5 and 34.7 ms warm p95. **Auto missed the 33 ms goal.** Switching from an overview to street detail brings detailed meshes, shadows and materials back into use. First-use shader compilation and uploads can stall for seconds, especially during night changes. Full batching alone had limited opportunities among unique buildings and added CPU work. Full open time did not improve reliably. In contrast, the isolated 64-hydrant fixture dropped from 72 to 9 calls (87.5%) with 285587 triangles in both cases.

## Staged Safe checks

Each row generated in Plan, opened, completed the route, accepted a prop edit and reopened the edited serialized JSON. The first four viewer inputs are copies of the named examples. The last is a temporary generation. Timings for Plan refer to independent generation using the matching parameters. Each of three browser sessions loaded the five maps in ascending order, with a cold route followed by two warm passes per map.

| Fixture | Expanded | Plan generation ms | Safe file open range ms | Last warm p95 range ms |
|---|---:|---:|---:|---:|
| works-1x1-317 | 55 | 4297 | 517-601 | 5.0-5.5 |
| commercial-2x1-2481 | 123 | 3712 | 139-155 | 6.3-7.3 |
| mixed-2x4-21 | 303 | 4139 | 263-372 | 14.0-14.9 |
| mixed-4x4-21 | 680 | 3915 | 543-658 | 30.4-36.3 |
| mixed-6x6-21 | 1698 | 4390 | 1284-1657 | 97.8-115.8 |

Largest tested routes were 6x6 in Safe and 4x4 in Auto and Full. Full 6x6 and Auto 6x6 were not attempted. Safe supports layout inspection. It omits detailed lamps, moving doors and walking. Overview masses use the existing mixed district as the LOD3 reference, keeping footprints, crown envelopes and a separate roof cap. Detailed designs remain unchanged. Inspected day overviews and works day/night crops. No separate seasonal, rear or close art review of every proxy family was performed.

## Correctness and recovery

- With and without batching, works had identical logical placement and child paths, positions including ground height, rotations, 14 tree ray results and 27 moving parts. Day and night crop mean absolute channel differences were below 0.00007 on a 0-255 scale. The repeat fixture stayed below 0.0017. Screenshots were temporary, including `%TEMP%/works-1x1-317-2-batch.png`.
- Twenty repeated Full edit, inverse edit and forced reload cycles ended with the same 18 geometries and 14 textures observed after warm-up. Tests also exercised real WebGL loss and restoration, interrupted reopen, low budget, invalid data, superseded jobs and the original F3 downloads in both built editors. The cycle harness submits snapshots directly. Real editor undo, project restart and selection have separate suites.
- Slot tests check a unit child path, visibility compaction, four seam crossings and stable unrelated batch identity. Distant leases release after a grace period and return on approach. Selected owners stay pinned. The original meshes remain available to walk and snapping. The GPU estimate assumes RGBA and mip overhead where applicable. Browser heap and candidate allowances are separate estimates.
- A static non-emitter prop transform reuses the current scene. Unit, emitter, rail, building and global edits conservatively rebuild. Auto keeps CPU geometry for interaction. Field baking, terrain, individual model generation and shader compilation can exceed the cooperative 4 ms slice. The worker only handles wall candidates. Memory estimates do not enforce an OS or GPU limit. If an accepted root plus even a Safe candidate exceeds the allowance, the viewer rejects the candidate and keeps the accepted root.

## Reproduce from the project root

Use PowerShell in a fresh shell. The browser harness uses temporary data and an instrumented in-memory build. The recovery harness uses the shipped bundles.

~~~powershell
node shared/build-tools.mjs
node tools/tests/performance.mjs
node tools/tests/performance-recovery.mjs
node tools/tests/performance-fixtures.mjs
$env:MODE='Safe'
$env:ROUTE='3'
$env:CYCLES='1'
node tools/tests/performance-browser.mjs works-1x1-317 commercial-2x1-2481 mixed-2x4-21 mixed-4x4-21 mixed-6x6-21
$env:CYCLES=''
$env:MODE='Full'
foreach ($flags in 'noCells&noBatch&noWorker','noBatch','batch') {
  $env:FLAGS=$flags
  node tools/tests/performance-browser.mjs mixed-4x4-21
}
$env:FLAGS=''
$env:MODE='Auto'
node tools/tests/performance-browser.mjs mixed-4x4-21
$env:ROUTE=''
$env:MODE='Full'
$env:CYCLES='20'
$env:RECOVER='1'
node tools/tests/performance-browser.mjs repeat
$env:CYCLES=''
$env:RECOVER=''
$env:PARITY='1'
foreach ($flags in 'noBatch','') {
  $env:FLAGS=$flags
  node tools/tests/performance-browser.mjs works-1x1-317 repeat
}
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
node tools/tests/preview.mjs
node tools/tests/editing.mjs
node tools/tests/contracts.mjs
node tools/tests/projects.mjs
~~~

For rollback close Scene or choose Full with `?noBatch&noWorker&noDiff&noCells`. Use `?noCache` in Plan to bypass terrain caching. Reopen the retained compatible revision if needed. The portable file format did not change.
