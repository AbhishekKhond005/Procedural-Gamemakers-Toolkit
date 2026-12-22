# 21. Character animation and vehicle transitions

**Goal** — Make the existing player visibly perform core interactions.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [7. Gameplay anchors and interactions](07-interactions.md), [15. First drivable vehicle](15-car.md), [20. Spatial audio](20-audio.md)

## Inspect first

- `third_person_controller/character.glb`
- `third_person_controller/third_person_controller.html`
- `world-maker/src/walk.js`
- `world-maker/src/follow.js`

## Implement in order

1. Inspect actual rig, clip names, durations and bind pose using the current GLB loader. Save a clip mapping manifest. Reuse compatible clips and author missing idle, walk, run, turn, step, reach, sit, enter and exit actions on that rig. Preserve the 1.80 m character. Keep original GLB intact.

2. Create animation controller driven by grounded speed, heading and occupancy. Crossfade locomotion over 0.15 s, match stride to velocity and keep capsule authoritative. Align one-shots to door handles and seat anchors. Use markers for latch, seat transfer, footsteps and release.

3. Lock incompatible actions during transitions. Recheck clearance at exit marker. Cancel to last valid pose on interruption. Hide local head in first person, retain body shadow, restore third-person follow offsets.

## Acceptance test

Create `tools/tests/animation.mjs` and automate the following scenario. Record visual checks separately where necessary.

Capture first/third-person walk, sprint, stairs, door, seat, interrupted entry and blocked exit. Verify one footstep per contact and no teleport or duplicate body.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/animation.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [22. Pedestrians and traffic](22-agents.md)
