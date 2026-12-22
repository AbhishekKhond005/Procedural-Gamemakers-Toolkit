# 22. Pedestrians and traffic

**Goal** — Make a small district navigable by autonomous agents.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [14. Road lanes and connected routes](14-routes.md), [16. Zones street profiles and decoration](16-zones.md), [19. World state and save games](19-state.md), [21. Character animation and vehicle transitions](21-animation.md)

## Inspect first

- `shared/core/routes.js`
- `gable/src/floor-plan.js`
- `world-maker/src/interactions.js`
- `vehicle_system/src/car.js`

## Implement in order

1. Start with one capsule walking between two reachable anchors. Connect room portals and floor links to sidewalks and crossings. Run A* by travel time, reject insufficient clearance and locked portals. Show route, destination and failure in F3. Replan on blocked edge with cooldown.

2. Add idle, walk, wait, use seat, enter shop and return states. Reserve seats and doors. Add schedules, collision avoidance and simple reactions to obstruction or loud events. Bind animation only after path tests pass.

3. Start one car on lane edges. Follow lookahead targets, obey stop lines, signals, parking and pedestrian occupancy. Reserve junction conflicts before entry. Brake for obstacles. Reroute stalled agents without teleporting within view.

4. Sample density brushes. Start with 8 pedestrians and 3 vehicles, cap nearby simulation by budget. Update distant agents abstractly on graph edges. Persist route, time and destination across cell changes.

## Acceptance test

Create `tools/tests/agents.mjs` and automate the following scenario. Record visual checks separately where necessary.

Run a fixed-seed five-minute crossing and shop test. Count collisions, stuck agents, unreachable trips, peak bodies and frame time. Confirm no spawn inside camera view or duplicate after streaming.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/agents.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [23. Gameplay prototype and weapon integration](23-gameplay.md)
