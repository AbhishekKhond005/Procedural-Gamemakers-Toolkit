# 1. Live Plan Scene Play preview

**Goal** — Edit a road and inspect it immediately without saving a file.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — Current repository. Use a working copy of [District 21](../map-maker/examples/District-21-dense.json).

## Inspect first

- `map-maker/src/main.js`
- `map-maker/index.html`
- `world-maker/src/app.js`
- `world-maker/src/walk.js`

## Implement in order

1. Add a Scene button opening the adjacent World Maker in a named window on click. Create shared/preview.js. Pair the exact opener and child using a fresh session UUID in the URL fragment and a transferred MessageChannel. Verify source, session and matching origin for HTTP. Allow opaque file origins only for the expected window and token. Expose no filesystem commands.

2. Keep Map Maker authoritative. On ready and after setDoc including history, send {session,revision,map:serialize(doc,geo)} with monotonic revisions. Coalesce changes for 150 ms. Exclude pointer previews, incomplete strokes and Play state. Send the latest snapshot on reconnect.

3. Extract load’s build and swap path as loadSnapshot(text,revision). Reuse generate, parse, expandUnits and request cancellation. Keep the last good scene on error, dispose discarded roots and acknowledge only displayed revisions. Preserve camera, target and lighting after first frame. Show building, current or failed revision with retry.

4. Play starts walk at a picked safe point or ground below camera. Queue only newest edit during Play. Escape resets temporary state, restores camera and applies queued revision. Preserve standalone Open map and export.

## Acceptance test

Create `tools/tests/preview.mjs` and automate the following scenario. Record visual checks separately where necessary.

Open Garden District, move a house, undo, redo, enter Play, change a road, exit and reconnect. Assert revision order, camera continuity, rejection of stale/malformed messages and no download.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/preview.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [2. Project files autosave and recovery](02-projects.md)
