# 20. Spatial audio

**Goal** — Hear movement, vehicles and surroundings with sensible distance falloff.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [7. Gameplay anchors and interactions](07-interactions.md), [15. First drivable vehicle](15-car.md), [18. Material library weather and rendering](18-materials.md), [19. World state and save games](19-state.md)

## Inspect first

- `world-maker/src/app.js`
- `world-maker/src/walk.js`
- `world-maker/src/follow.js`
- `shared/core/materials.js`

## Implement in order

1. Add world-maker/src/audio.js using Web Audio unlocked by Play gesture. Define local cue manifest with source, licence, gain, loop, near/far metres and priority. Use synthesized test cues when missing. Provide master, ambience, vehicle and effects sliders plus mute.

2. Update listener from active camera in metres. Use distance attenuation and pool up to 32 sources by priority then distance. Trigger footsteps by grounded travel and surface, doors and impacts by events, engine pitch by wheel/engine speed. Add wind, birds, traffic and metro loops by region.

3. Fade on cell unload, stop on Escape and suspend when hidden. Deduplicate overlapping impacts and handle unavailable audio without blocking Play.

## Acceptance test

Create `tools/tests/audio.mjs` and automate the following scenario. Record visual checks separately where necessary.

Walk grass to concrete, approach a moving car, turn camera, mute and exit ten times. Assert voice count returns to zero and no doubled events.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/audio.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [21. Character animation and vehicle transitions](21-animation.md)
