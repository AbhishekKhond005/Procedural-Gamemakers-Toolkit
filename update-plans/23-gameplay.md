# 23. Gameplay prototype and weapon integration

**Goal** — Test camera, interaction and mission requirements in a contained sandbox.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [19. World state and save games](19-state.md), [20. Spatial audio](20-audio.md), [21. Character animation and vehicle transitions](21-animation.md)

## Inspect first

- `safe-heist/README.md`
- `safe-heist/scene.js`
- `world-maker/src/interactions.js`
- `world-maker/src/state.js`
- `world-maker/src/follow.js`

## Implement in order

1. Create a game-mode module consuming action events without changing authoring documents. Add a practice target and abstract aim action first. Cast camera ray then check character-to-target obstruction. Use physics layers and one hit event per input. Keep editor selection and gameplay input mutually exclusive.

2. Add data-driven equipment definitions with model, grip socket, animation, ammunition, cooldown, recoil and effect IDs. Implement equip, aim, use, reload, unequip and interruption. Route feedback through animation, audio, NPC reaction and damage components. Use original placeholder assets until final art.

3. Review Safe Heist as a separate playback experiment. Reuse compatible local assets via an adapter. Bind a safe to a generic timed interaction with progress, cancel and completed state. Build objective triggers from stable IDs, persist checkpoints and unlock the next objective once.

## Acceptance test

Create `tools/tests/gameplay.mjs` and automate the following scenario. Record visual checks separately where necessary.

Check occluded targets, camera switching, reload interruption, empty inventory, duplicate mission events, safe cancellation and save/restore. The neighbourhood route must remain completable without combat.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/gameplay.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [24. Playable neighbourhood acceptance route](24-neighbourhood.md)
