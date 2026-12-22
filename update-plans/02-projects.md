# 2. Project files autosave and recovery

**Goal** — Reopen all tools with the same saved project after a browser restart.

Read the [implementation rules](README.md#instructions-for-every-implementation-agent) before editing.

**Prerequisites** — [1. Live Plan Scene Play preview](01-preview.md)

## Inspect first

- `shared/build-tools.mjs`
- `map-maker/src/main.js`
- `map-maker/src/catalogue.js`
- `gable/src/feed.js`
- `asset-workbench/src/unit.js`
- `grove/src/app.js`
- `asset-maker/src/app.js`

## Implement in order

1. Add tools/project-server.mjs using Node HTTP and fs. Launch with node tools/project-server.mjs --project projects/demo. Bind 127.0.0.1 on a free port, serve only toolkit app files and assets under that origin. Reject foreign Host/Origin, require session token for API writes, allow only UUID keys and fixed collections, reject links escaping the project. Never serve the repository root.

2. Create project.json with schema 1, projectId, activeWorldId, head revision and settings. Store immutable revision JSON under revisions/ with parent, world snapshot, catalogue references and editor data. Store versioned assets, prefabs, materials, districts and gameplay by ID. Keep thumbnails and build/ derived. Write temporary files, flush, rename and publish head last. Retain history with visible restore-as-new-revision.

3. Implement shared/project-client.js with GET /api/head, GET /api/revisions/{id}, PUT /api/head using If-Match and GET /api/events via SSE. Serialize writes, debounce committed changes 750 ms, show saving/saved/error, retry failed writes and offer compare or save copy on 409. Never silently overwrite another tab.

4. Add project picker and Ctrl+S flush. Keep Export JSON explicit. Import file-profile catalogues via existing exports with duplicate review. Route generator saves through adapters, invalidate affected thumbnails and list dependent maps on events. Preserve browser-only storage outside project mode.

## Acceptance test

Create `tools/tests/projects.mjs` and automate the following scenario. Record visual checks separately where necessary.

Use a temporary project. Simulate interrupted write, two competing tabs, restore, restart, missing server and invalid paths. Verify prior head survives, imported designs render, offline file mode still works.

## Verify from the repository root

```powershell
node shared/build-tools.mjs
node tools/tests/projects.mjs
npm.cmd --prefix map-maker test
npm.cmd --prefix world-maker test
```

Apply the [additional regression commands](README.md#additional-regression-commands) for affected generators. Document the user workflow and recovery path in the owning tool’s README.

Next in priority order — [3. Shared document and asset contracts](03-contracts.md)
