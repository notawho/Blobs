# Blobs — Genesis prototype (development branch)

A local observer world, not the public canonical world. Working name only.

## Run

Requires Node.js 20+ for headless experiments. No npm install or LLM APIs.

- `node genesis/test.mjs` — deterministic/reproduction/extinction checks.
- `node genesis/experiment.mjs 1000 41,42,43 runs` — paired starting seeds, mutation enabled vs disabled, JSON checkpoints/lineages and CSV time series. Each seed-condition world is one experimental unit. No population-level causal claim from this small pilot.
- `python3 -m http.server 8765` from repository root; open http://localhost:8765/genesis/ for the local observer interface (after the observer file is added).

## Provenance

Engine adapted from [LittleWorld](https://github.com/rishabhguptajs/littleworld/tree/8ed99778907f009e20a72756765ec24480e6696c) (`src/sim.js`, blob eafdd6b94ccdde61ea22ea50019a09aa465626e8), MIT, Rishabh Gupta. Full upstream notice in `THIRD_PARTY_LICENSE.txt`. No upstream artwork reused.

Provisional choice: compact, typed-array, DOM-free JS core with random founder weights, 24→10→5 tanh neural policy and 314 heritable genome values. All three shortlisted repositories have MIT licence files; no comparable three-engine performance benchmark has been completed. Primordia documents seeded ancestor reflexes; LifeSim requires a larger TypeScript build. Neither has been run here.

Changes: initialize empty spatial hashes, constrain PRNG state to uint32, disable automatic reseeding by default, expose a mutation-disabled control, preserve lineage by default, restore sampling state and rebuild grids for deterministic checkpoint recovery, prevent some dead-agent actions and retain death/foraging totals. These are prototype fixes, not a comprehensive numerical or ecological audit. Known limitations: sequential updates and potential ordering effects, engineered food/energy/action rules, bounded population, no lifetime weight learning, no complete historical genome/action log, no shared server. Avoid small world dimensions without spatial-hash validation.

## Verification

The patched source and test functions were executed in the available JavaScript tool runtime; this is not a browser or Node CI run. The 600-tick pilot and exact check results are recorded in `pilot.json`. Runtime measurements are single-environment smoke timings, not comparable hardware benchmarks. No adaptation or cooperation finding is claimed.
