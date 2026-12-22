# Implementation decisions

Read [the roadmap](README.md) and [current progress](PROGRESS.md) before continuing.

## Existing compatibility requirements

- Preserve Y up, +Z front and 0.9 scene units per physical metre. Use shared/units.js for conversions.
- Preserve existing map snapshots and offline launchers. Test changes on copies.
- Keep generated bundles reproducible from source.

## Decision log

No new implementation decisions have been adopted yet. Treat roadmap settings and numerical targets as proposed defaults until tested.

For each consequential change append a dated heading with the plan number and decision. Record the problem, evidence, chosen approach, affected files, compatibility implications, verification and rollback steps. Link any superseded entry and retain its original rationale.
