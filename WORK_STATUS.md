# Blobs — Work status

Last updated: 2026-12-09
Stage: Phase 1 — Genesis prototype (provisional engine selection)
Working name: Blobs (Bimbles is another shortlisted option; branding not finalized).

## Completed

- [x] Project concept, vision and product principles consolidated.
- [x] Proposed feature scope, roadmap, engagement loop and architecture documented.
- [x] Preliminary candidate-engine and competitor inventory recorded.
- [x] Project documentation prepared for version control.

## Not started

- [ ] Source-code audit and current licence verification.
- [ ] Install/run candidate engines and benchmark on comparable workloads.
- [ ] Select and pin an upstream engine.
- [x] Establish codebase, deterministic runner and initial private prototype (observer browser execution pending).
- [ ] Creature design and final branding/availability checks.
- [ ] Hosting evaluation and canonical shared-world implementation.
- [ ] Public website, Instagram page, content pipeline and audience tests.

Development branch `genesis-prototype` now contains a runnable prototype. See `genesis/GENESIS.md` and `genesis/pilot.json`. No public deployment or adaptation finding is claimed.

## Decisions recorded

| Decision | Status | Rationale |
|---|---|---|
| Public artificial-life experiment, not a remake | Agreed concept | Real evolving organisms and original visual identity |
| One canonical shared world | Planned | Common history and community participation |
| Instagram documentary → website | Planned | Discovery, attachment and participation loop |
| Reuse licensed foundations | Agreed approach | Avoid reinventing solved components |
| CPU-first, no creature LLM API | Proposed implementation constraint | Low compute and cost |
| JS/TS, Canvas, single server, simple storage | Provisional | Likely lightweight; validate during engine evaluation |
| Primordia / LittleWorld / LifeSim shortlist | Provisional | Documented leads only; no test results |
| Blobs / Bimbles naming | Open | Choose later after design and clearance |
| Advanced memory/learning/communication | V2 | Keep initial prototype and launch tractable |

## Next executable work

1. Inspect the three shortlisted repositories, pin revisions, verify licence and upstream attribution.
2. Run each viable engine and document setup commands, test output and actual mechanics.
3. Execute the benchmark protocol in RESEARCH.md; record measurements, limitations and comparative results.
4. Select a single base with explicit decision rationale. If none qualify, document why before implementing a minimal core.
5. Build only the Phase 1 private prototype and update this file with actual progress.

## Blockers and risks

- No source audit or measured compute/hosting performance yet.
- Upstream licence compatibility and maintainability unverified.
- Open-ended evolution, emergent communication and audience retention are uncertain outcomes.
- Public hosting may incur cost; free continuous operation is not guaranteed.
- A persistent world needs reliable snapshots, bounded interventions and a transparent extinction/restart protocol.

## Working agreement

Keep this file current at the end of every substantive development session. Log dates, completed tasks, exact files/commits, tests and results, decisions, blockers and next steps. Mark work complete only when verified. Keep PROJECT.md and ROADMAP.md aligned with changes, and retain raw research evidence rather than overwriting negative results.

## Session log

### 2026-12-09 — Planning
Consolidated the project specification, staged roadmap, preliminary repository inventory, benchmark plan and current status. All engineering work remains pending. The next milestone is evidence-based engine selection.


### 2026-12-09 — Genesis prototype
- Verified MIT licence files for Primordia, LittleWorld and LifeSim; audited LittleWorld core at `8ed99778907f009e20a72756765ec24480e6696c` and provisionally selected it. Direct git clone is blocked by DNS in the available container; comparable benchmarks of all three remain outstanding.
- Adapted and attributed the upstream engine in `genesis/engine.mjs`. Fixed initial grid state and checkpoint counters, disabled silent reseeding, exposed mutation control, retained terminal lineage records. No novel behavioural result claimed.
- Executed 9 checks in the JS tool runtime, all passed. Seed 42, 600 ticks: 100 founders, 94 alive, 5 descendant births, max generation 1. Exact evidence: `genesis/pilot.json`.
- Added headless CSV/JSON experiment runner and local Canvas observer with organism selection, follow view, speed/pause and checkpoint export. Observer script parsed but browser interaction and Node CLI have not been executed.
- Next: run Node tests and browser smoke test; compare multi-seed evolving/frozen populations; audit energy/action ordering; improve creature identity, then design authoritative persistent server. Main branch remains untouched.
