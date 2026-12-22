# 25. Production packaging and expansion gates

**Goal** — Scale content only after a reproducible offline build passes the route.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [24. Playable neighbourhood acceptance route](24-neighbourhood.md)

## Inspect first

- `shared/build-tools.mjs`
- `README.md`
- `map-maker/tests`
- `world-maker/tests`
- `asset-workbench/test.mjs`

## Implement in order

1. Add tools/verify-project.mjs to check missing dependencies, duplicate registry keys, broken paths, collider fallback, unreachable required anchors, material aliases, licence entries and budgets per district. Report owner ID, position, source and repair guidance. Fail on broken required data.

2. Build into a fresh project build directory with pinned versions, local dependencies, assets, map snapshots, compiled cell caches and manifest. Key caches by source revision, generator versions and settings. Rebuild stale cells. Keep source editable and prior successful builds intact.

3. Run all plan tests and the neighbourhood route from a clean browser profile with network disabled. Compare benchmark suite to baseline and document target hardware, regressions and approved exceptions. Verify recovery from previous project revision and previous build.

4. Expand one district at a time. Repeat with seeds 21, 317 and 2481. Add content batches only after visual, footprint, collision, navigation, performance and migration checks. Update root README with project launch, editor shortcuts, Play, export, troubleshooting and rollback.

## Acceptance test

Create `tools/tests/release.mjs` and automate the following scenario. Record visual checks separately where necessary.

Rebuild twice with unchanged inputs, compare deterministic manifest entries, introduce one missing record to confirm clear failure and reopen last good build.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/release.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

[Return to the roadmap](README.md)
