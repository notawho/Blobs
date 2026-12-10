# 01 · What is a tick?
[Learning path](README.md) / 5 minutes / [Open the server](../../apps/server/main.ts)

**Question** If we make the world run twice as fast, will the same family survive to tick 500?

A tick is one application of the simulation rules. The state is everything the simulation needs to keep going, including positions, energy, neural weights and the random generator's current state.

```text
next state = step(current state)
```

This is conceptual. Our actual step function updates the world in place. The server decides when it runs. The browser reads copies of visible fields. Refreshing the page does not advance the simulation.

### Observe
Run `npm run dev` and open [the viewer](http://127.0.0.1:3000). Click Reset seed 1, then +1 tick. Start with 100 organisms. At any tick, check that the living count equals 100 plus births minus deaths. Watch a family by clicking one creature.

### Make your first edit
In [main.ts](../../apps/server/main.ts), find this line.

```ts
setInterval(() => { if (!paused) advance() }, 100)
```

Change only 100 to 50. Save, stop the server with Ctrl+C and run it again. Reset and press Play. The target rate changes from 10 to 20 ticks per second. Timers can run late and the display may skip some ticks.

<details><summary>Prediction and explanation</summary>

With the same seed, engine, runtime and inputs, the state at tick 500 should match. The waiting time changes from roughly 50 to 25 seconds. A wall-clock event could break this property, which is why we want votes recorded at specific ticks. The 100 in this timer means milliseconds. The population also starts at 100 by coincidence.

</details>

### Check and finish
Restore the 100 ms delay. Run `npm test`. The replay test runs 500 steps, copies the state and advances both versions another 500 steps. It compares their saved state without relying on a clock. For a deliberate failure, change the expected tick in the second test to 2, run it, then undo that change.

**Next question** What would happen if the checkpoint forgot the random generator's state?
