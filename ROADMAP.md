# Blobs — Development roadmap

Version 0.2 | 2026-12-10
Milestone-based, not calendar-based. The [first prototype](README.md) runs locally. Longer performance tests are pending. Complete one phase before expanding scope. This project is independent of other AI projects.

## Phase 0 — Engine selection (initial decision made)

- [ ] Inspect Primordia, LittleWorld and LifeSim source, licence, dependencies, installation steps and architecture.
- [x] Run each viable engine locally in a reproducible environment.
- [x] Determine whether headless execution, seeded randomness, state serialization, mutation and ancestry exist.
- [ ] Benchmark comparable population sizes and tick throughput, CPU/RAM, replay/recovery and integration effort.
- [x] Record results and select one foundation with an explicit decision rationale and attribution plan.
- [x] Establish a minimal test harness and a pinned upstream revision.

**Gate:** one licensed, runnable engine selected from measured results, or a documented reason to use a small custom core instead.

## Phase 1 — Genesis / private prototype

- [ ] Implement or adapt food regeneration, energy costs, movement, birth, death, inheritance and mutation.
- [ ] Use small neural policies, local observations and explicit action space; document seeded behaviours.
- [ ] Support stable IDs, parent IDs, run IDs, seeded runs, snapshots and a compact event log.
- [ ] Build a basic visualisation and headless runner.
- [ ] Compare evolving populations with mutation-disabled and random-policy controls across multiple seeds.
- [ ] Test energy accounting, reproduction, state integrity, determinism and extinction handling.

**Gate:** repeatable functioning simulation, evidence of heritable variation and a measured adaptation result against a baseline (or a documented negative result and corrective experiment). No claim of intelligence merely from survival.

## Phase 2 — Creature identity and observer experience

- [ ] Original creature appearance, readable animation, camera controls and mobile layout.
- [ ] Map visible features to inherited traits where useful; keep cosmetic features explicit.
- [ ] Creature inspector: age, energy, traits, lineage, births and death.
- [ ] Simple lineage tree and historical creature record.
- [ ] Try usability with a small group; test whether they recognise and follow a creature without explanation.

**Gate:** observers can identify creatures, understand what happens and follow their lineage; no dependence on scientific jargon.

## Phase 3 — The shared living world

- [ ] Authoritative headless runner with one canonical world.
- [ ] Durable checkpoints, events, ancestry, world configuration and restore tests.
- [ ] Browser transport for live snapshots/deltas; verify two independent viewers agree on tick/state.
- [ ] Follow/nickname mechanism with privacy-safe storage and moderation; anonymous viewing.
- [ ] Shareable creature profiles, population timeline and aggregate statistics.
- [ ] Bounded votes on safe environmental changes; enforce authorization, one-vote rules and rate limits; log the winning intervention and effective tick.
- [ ] Benchmark deployment resource usage; verify hosting limits, restart behavior and operating cost before committing.

**Gate:** recoverable shared world, consistent observers, bounded recorded voting and acceptable measured resource use.

## Phase 4 — Public launch / Instagram

- [ ] Choose original branding and check name availability before committing.
- [ ] Prepare the Instagram account, landing page, link-in-bio and mobile onboarding.
- [ ] Document Generation Zero with actual footage, seeds/config and an explanation of the rules.
- [ ] Capture genuine events and produce daily or regular summaries; avoid fabricated discoveries.
- [ ] Release a first bounded community intervention and publish its outcome.
- [ ] Measure first follows, repeat visits, votes, shares and Instagram referral conversion; get qualitative feedback.
- [ ] Publish appropriate upstream attribution and transparent experiment limitations.

**Gate:** usable public experience, stable operation and measured evidence of voluntary audience engagement. If the public MVP is too large, launch an observation-only pilot first and clearly label unavailable features.

## Phase 5 — Evolution of intelligence / V2

- [ ] Add memory under periodic or hidden-resource pressures.
- [ ] Evaluate lifetime learning as a separate mechanism from inherited weights.
- [ ] Introduce communication channels with no predefined semantics; compare to disabled/shuffled signals.
- [ ] Add richer ecological niches and cooperation opportunities one at a time.
- [ ] Build anomaly/event detection, clip capture and controlled replay analysis.
- [ ] Report positive and negative results with seeds, metrics and controls.

**Gate:** measurable, replicated findings or clearly reported null results. No unsupported labels such as language, culture or consciousness.

## Phase 6 — Later possibilities

Historical replay and notifications, community-designed experiments, independent research worlds, public research datasets, evolvable network topology, richer social learning and environmental modification. Prioritize based on evidence, audience demand and compute budget; not a commitment.

## Scope control and release discipline

- Prototype is not the public MVP. Launch reliability and understandable interaction before advanced cognition.
- Avoid GPU requirements, LLM-driven creatures, multiple engines, distributed systems and monetization work until justified.
- Each phase ends with tests, an updated WORK_STATUS.md and a runnable checkpoint.
- Preserve canonical history; never silently reset populations or manipulate events to manufacture content.
- If a milestone fails, document the cause, reduce scope or change the environment and rerun controlled experiments.
