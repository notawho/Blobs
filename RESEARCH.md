# Blobs — Research and engineering evaluation

Version: 0.1 | 2026-12-09
This is a preliminary research inventory from planning discussions, not a source-code audit or empirical benchmark. Repository availability, licences, reported features and upstream revisions must be rechecked directly before copying or integrating code. No engine has been selected.

## Candidate engines (evaluate in this order)

| Repository | Preliminary rationale | Licence / status to verify | Main evaluation question |
|---|---|---|---|
| [Primordia](https://github.com/ardakalper/primordia) | Reported inherited neural networks, ecological trade-offs, replay and persistence; promising modular JS candidate | Reported MIT | Can the core run headlessly, preserve state and use randomized rather than seeded reflexes? |
| [LittleWorld](https://github.com/rishabhguptajs/littleworld) | Reported lightweight JS, neural organisms, genomes, energy and ancestry | Reported MIT | Can it be separated from rendering and persist the complete world efficiently? |
| [LifeSim](https://github.com/wtatari/lifesim) | Reported TypeScript modules, headless mode, seeded randomness, tests and analysis | Reported MIT | Are implementations robust, and can game-specific logic be removed cleanly? |
| [Life Simulation](https://github.com/dominikvytisk/life-simulation) | Reported memory, learning, communication, Web Workers and advanced rendering | Explicit licence not established | Reference only unless reuse rights are confirmed; assess complexity. |
| [Vivere](https://github.com/skelinn/vivere) | Reported Rust headless engine, metrics, snapshots and energy model | Reported MIT | Would native integration add unnecessary complexity? |

## Specific component references

- [CYMONIA](https://github.com/SignalLayerLabs/CYMONIA): shared-world server design, event history; avoid LLM dependency in creature cognition.
- [Clockgrove](https://github.com/clockgrove/clockgrove): persistent worlds and replay patterns.
- [NeuralMind](https://github.com/sitta07/NeuralMind): communication and cooperation experiment concepts.
- [ALIEN](https://github.com/chrxh/alien): genome/physical trade-offs and evolvable neural architecture; GPU-heavy reference, not the default base.
- [Biosim4](https://github.com/davidrmiller/biosim4): genetically encoded neural wiring and lightweight educational neuroevolution.
- [JaxLife](https://github.com/luchris429/JaxLife): research reference for expressive environments and open-ended evolution.
- [Polyworld](https://github.com/polyworld/polyworld): historical reference for computational ecology and neural learning.
- [Avida](https://github.com/devosoft/avida): research reference for digital evolution and controlled experiments.

Prefer one main engine. Reuse additional components only if the benefit outweighs integration and maintenance cost. Verify licences at pinned commits, retain notices and document modifications; publicly visible source is not necessarily licensed for reuse.

## Related products and positioning

- [The Bibites](https://thebibites.com/): evolving creatures, neural networks and lineages.
- [ALIEN](https://www.alien-project.org/): detailed artificial-life physics and multicellular evolution.
- [WISP / Firelit Games](https://firelitgames.com/): potential close comparator for creature attachment, learning and shared worlds; verify actual capabilities and availability.
- [CYMONIA](https://cymonia.pages.dev/): possible comparator for persistent autonomous worlds.

These are leads from prior discussion, not a current market census. Compare onboarding, public versus private worlds, creature following, participation, scientific transparency and storytelling. Do not claim unique features or unmet demand before validation.

## Engine audit protocol

For each candidate record URL, commit SHA, licence, runtime requirements, install instructions, maintenance signals, source modules and test results. Verify that genome mutation actually changes decisions and is not merely cosmetic. Inspect fixed reflexes, action space, RNG, state format, evolution/reproduction mechanics, event hooks and headless compatibility.

Run locally using identical hardware/runtime when possible. Use comparable worlds and tick semantics; note non-equivalent mechanics. Suggested populations: 100, 500, 1,000, subject to stability. Run warm-up then fixed-duration trials across at least 3 seeds; report median and spread of ticks/second, CPU, peak RSS, crashes, save/restore time, snapshot size and population dynamics. Record raw results, configurations and commands. Separate render performance from simulation performance.

### Proposed decision rubric (100 points)

| Criterion | Weight |
|---|---:|
| Licence compatibility and attribution | 15 |
| Genuine evolution and inspectable mechanics | 20 |
| Headless integration, state and deterministic replay | 25 |
| CPU/RAM efficiency and stability | 20 |
| Code readability, tests and extension effort | 15 |
| Rendering/UX integration | 5 |

An unclear or incompatible licence is a hard stop for reuse regardless of score. Scores remain blank until tested. Weighting is provisional; prioritize measured feasibility over repository popularity.

## Scientific test plan

Natural selection does not imply a trend toward general intelligence. A useful experiment needs a defined task, a baseline, replicates and measurable outcomes.

| Question | Manipulation | Control | Measure |
|---|---|---|---|
| Does inherited adaptation improve food finding? | Mutation and selection enabled | Frozen weights / mutation disabled; random policy | Food obtained per energy spent, survival and offspring |
| Does memory help? | Periodic or hidden resource locations, memory enabled | No-memory or shuffled-state network | Resource acquisition and performance on changed locations |
| Does lifetime learning help? | Controlled weight/state update during life | Same architecture, learning disabled | Within-life improvement and generalization |
| Do signals convey useful information? | Signal channel enabled | Disabled or shuffled signal | Receiver response and sender/receiver fitness; compare multiple seeds |
| Does cooperation benefit survival? | Joint-access resource condition | Matched individually accessible environment / interaction ablation | Group and individual fitness, observed coordination |

Define metrics before running; use multiple independent seeds, consistent parameters, confidence intervals when appropriate, and held-out environment tests. Report null results. Distinguish genetic evolution, recurrent memory and genuine learning; recurrent state alone is not weight learning. Signals are not language just because they correlate with an action.

## Event analysis and media

Log births, deaths, population changes, significant heritable traits, resource changes and interventions. Preserve simulation time, run ID, relevant configuration and reproducible evidence. Start with simple statistical thresholds and manual review; add behaviour detection only when needed. An anomalous observation is a hypothesis, not a discovery. Validate claims against controls before presenting them publicly.

## Open questions

- Which candidate is genuinely usable and compatible with our licence goals?
- What is the smallest environment that yields stable but nontrivial selection?
- What tick rate and population can an affordable single host sustain?
- Can the shared world restore exactly after interruption, and how much history must be retained?
- Which user interactions actually create attachment and retention?
- How do we safely bound votes, moderate names and disclose restarts?

## Benchmark results

Not started. Append dated findings with exact revisions, commands, measurements and evidence. Do not replace this status with inferred results from README claims.
