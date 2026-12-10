# Blobs — Work status

Last updated 2026-12-10 • Phase 1, local prototype

Start with the [README](README.md). See [research evidence](research/README.md) and [development roadmap](ROADMAP.md).

## Next build
1. Persist versioned checkpoints and family records on disk. Test a clean restart and corrupt checkpoint fallback.
2. Run accelerated lifespan and lineage survival tests. Measure memory growth before hosting.
3. Add intervention scheduling and isolate the simulation in a worker before opening public access.

## Open risks
The viewer is local. State lasts one process. Family roots cover living creatures only. Product clocks, hosting, human study permissions and audience retention remain open.

## Working agreement

Keep this file current at the end of every substantive development session. Log dates, completed tasks, exact files/commits, tests and results, decisions, blockers and next steps. Mark work complete only when verified. Keep PROJECT.md and ROADMAP.md aligned with changes, and retain raw research evidence rather than overwriting negative results.

## Session log

### 2026-12-09 — Planning
Consolidated the project specification, staged roadmap, preliminary repository inventory, benchmark plan and current status. All engineering work remains pending. The next milestone is evidence-based engine selection.


### 2026-12-10 — Local prototype 01
Added the pinned MIT core and notice in third-party/primordia, packages/simulation/world.ts, apps/server/main.ts, apps/web/index.html, tests/world.test.ts, research/fork.mjs and docs/learn. The commit containing this entry is the baseline. Node 24.22.3 passed four tests. Chromium checks at widths 390 and 1280 covered reset, step, family selection, clear and resume. Three experimental seeds matched the recorded branch results after excluding additional trace fields. No live deployment.
