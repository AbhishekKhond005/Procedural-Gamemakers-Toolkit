# 24. Playable neighbourhood acceptance route

**Goal** — Prove the entire workflow on one roughly 300 × 300 m district.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [16. Zones street profiles and decoration](16-zones.md), [17. Elevation terrain and water](17-elevation.md), [22. Pedestrians and traffic](22-agents.md), [23. Gameplay prototype and weapon integration](23-gameplay.md)

## Inspect first

- `map-maker/examples/District-21-dense.json`
- `map-maker/src/city.js`
- `gable/src/jewelry-shop.js`
- `world-maker/tests/walk.mjs`

## Implement in order

1. Start a fixture copy as soon as plan 1 works. Bookmark a 300 m square around a jewellery shop. Preserve through-roads beyond the boundary. Create any missing residential street, shopping street, apartment, alley, park, parking, petrol station, platform, accessible home and shop using existing generators. Pin seed 21 and dependency versions.

2. After plans 7, 15 and 16 add spawn, parking and shop anchors, decorate streets, lock custom frontage and verify the driving route. Use F3 to fix blocked approaches. After plans 21–23 add pedestrian crossings and safe interaction.

3. Script checkpoints for spawn inside home, open door, enter car, drive, park, walk in, interact, leave by another exit and drive away. Validate the secondary exit explicitly. Capture time, collision failures, frames and day/night views. Save and resume midway.

4. Exit to Scene, move a lamp, regenerate unlocked planting, undo, save, reopen and replay. Compare protected records and confirm no temporary Play state leaked. Record failures by owning plan.

## Acceptance test

Create `tools/tests/neighbourhood.mjs` and automate the following scenario. Record visual checks separately where necessary.

Run from clean project and portable package. Require all checkpoints, no manual file transfer between edits, no blocked exits and stable history.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/neighbourhood.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [25. Production packaging and expansion gates](25-release.md)
