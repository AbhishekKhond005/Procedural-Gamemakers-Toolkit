# 15. First drivable vehicle

**Goal** — Enter one car, navigate the district and return to walking.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [13. Fixed-step physics and controller](13-physics.md), [14. Road lanes and connected routes](14-routes.md)

## Inspect first

- `vehicle_system/References`
- `world-maker/src/walk.js`
- `world-maker/src/follow.js`
- `world-maker/src/app.js`

## Implement in order

1. Create vehicle_system/src/car.js and a simple original 4.3 × 1.8 m four-wheel test car. Define chassis, wheel centres, seat, left/right exits and lights in metres. Add a project spawn from a parking anchor. Use a 1200 kg compound body with lowered centre of mass.

2. Cast four downward suspension rays excluding chassis. Start at 0.35 m rest length, 0.31 m wheel radius, 32000 N/m spring and 3500 N·s/m damping per wheel. Clamp support force nonnegative. Apply forces at contact points. Limit combined drive, brake and lateral forces by friction times normal force.

3. Map W/S throttle, brake then reverse, A/D speed-sensitive steering, Space handbrake and R safe reset. Animate wheel travel and spin, steer front wheels and add collision-aware chase camera. E reserves seat and disables walking body. On exit sweep both sides for capsule clearance and ground, remain seated if blocked.

4. Use route graph for reset heading and lookahead streaming. Add debug slip, suspension, speed and braking distance. Tune one car before variants.

## Acceptance test

Create `tools/tests/car.mjs` and automate the following scenario. Record visual checks separately where necessary.

Drive a boulevard, alley, kerb, slope and cell boundary. Test blocked exits, rollover reset, wet braking and two consecutive Play sessions.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/car.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [16. Zones street profiles and decoration](16-zones.md)
