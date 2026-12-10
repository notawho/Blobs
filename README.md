# Blobs
An artificial ecosystem you can pause, step through and replay. Local prototype 01 starts with 100 neural organisms. Select one to highlight its living family.

### First run
Use [Node.js](https://nodejs.org/) 24 with npm. Tested on 24.22.3. No package installation, API keys or GPU needed.

```sh
git clone https://github.com/notawho/Blobs.git
cd Blobs
npm test
npm run dev
```

Open [the local viewer](http://127.0.0.1:3000). Stop with Ctrl+C. If you already cloned the repository, use `git pull --ff-only` from its directory instead of cloning again.

**[Start lesson 01 · What is a tick?](docs/learn/01-ticks.md)** · [Learning path](docs/learn/README.md) · [Current progress](WORK_STATUS.md)

### Find your way around

| I want to… | Open |
|---|---|
| Change what happens each tick | [Simulation adapter](packages/simulation/world.ts) |
| Change how often time advances | [Local server](apps/server/main.ts) |
| Draw and follow a family | [Canvas viewer](apps/web/index.html) |
| Understand replay guarantees | [Tests](tests/world.test.ts) |
| Reproduce Family 38 | [Experiment notes](research/README.md) |
| Understand the bigger project | [Vision](PROJECT.md) · [Roadmap](ROADMAP.md) · [Research inventory](RESEARCH.md) |

This development server binds to loopback. Tabs share the same world and controls. Reloading the page loses the selection. Restarting the server resets the world. No public hosting, analytics, disk persistence or community votes yet.

The unchanged [Primordia core](third-party/primordia/sim.js) by Arda is included under its [MIT licence](third-party/primordia/LICENSE) at [78fb85e6](https://github.com/ardakalper/primordia/tree/78fb85e6d12dcb44d766f974e02fc5f885e4a63b). It seeds foraging and predator reflexes. We own the integration, tracking, viewer and branching experiment. Keep upstream changes separate from the adapter.
