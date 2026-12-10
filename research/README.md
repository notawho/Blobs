# Family 38
Run `npm run experiment` at the repository root. Each seed produces a JSON record, including the trace [tick, population, family 38 count] every ten ticks. The original [reference results](results/branches.jsonl) omit traces. Seed 1 ends with family 38 at 34 versus 0. This family was chosen after inspecting the results.

[The standalone experiment](fork.mjs) uses the pinned core directly to preserve the original method. At tick 500 we switch off native growth in both branches, raise the cap to 2,500 and supply 1,000 background plants plus 200 bonus plants over 1,000 ticks. One layout places bonuses in the upper left, the other distributes them across four regions. The first attempt hit the old cap and delivered only 193 bonuses in one branch. The script now asserts delivery counts and checks the uninterrupted one-zone result against a restored replay. Endogenous randomness can diverge. Three seeds do not establish a general effect.

## Initial evaluation · 10 Dec 2026
100 initial organisms, three seeds, 3,000 ticks each, Node 24.22.3. JSON snapshots taken at tick 500 and compared to continuous runs at tick 1,000. Timings are shared-host observations. Workloads differed. The field bytes counts JS string units.

| Source | Recorded results | Observation |
|---|---|---|
| [Primordia](https://github.com/ardakalper/primordia/tree/78fb85e6d12dcb44d766f974e02fc5f885e4a63b) | [Raw](results/Primordia.jsonl) | Only settings differed in native saved data. Adapter restores settings and separately saves display records. |
| [LittleWorld](https://github.com/rishabhguptajs/littleworld/tree/8ed99778907f009e20a72756765ec24480e6696c) | [Patched](results/fixed.jsonl) | Grid head initialization stalled. Filled with -1 before first query. History differed. Caps 300 organisms and 1,000 plants. |
| [LifeSim](https://github.com/wtatari/lifesim/tree/db68653c8d95faac886d11ef1826353df92910af) | [Raw](results/LifeSim.jsonl) | Multiple restored fields diverged, including RNG. Life support off. |

Picked Primordia for the small integration surface and replay behaviour. The comparison harness remains in the separate engine lab bundle. Full memory, endurance and crash tests are outstanding.
