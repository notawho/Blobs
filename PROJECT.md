# Blobs — Project specification

Version 0.2 | 2026-12-10 | [Local prototype](README.md)
Blobs is a working name; final branding is undecided.

## Vision

Create a digital species capable of evolving independently, and invite the internet to witness and influence its evolution. Inspired by fictional artificial life, this is an original public experiment, not a remake of an existing game.

The experience combines genuine neuroevolution, emotionally engaging creatures and a persistent shared ecosystem. The audience should be able to follow a creature and its descendants, observe surprising events and participate in decisions about the environment.

**North star:** scientifically interesting enough to study, endearing enough to care about, unpredictable enough to revisit.

## Principles

- Genuine evolution: neural policies and heritable traits change through variation and differential reproduction. Never script a supposed discovery.
- Autonomy: creatures act independently; the community modifies environmental conditions, not creature decisions.
- Persistence: one canonical public world's history, including extinctions and interventions, is recoverable and transparent.
- Scientific integrity: distinguish observations, hypotheses, and validated findings. Do not claim consciousness or inevitable emergence of intelligence.
- Reuse first: choose a suitable licensed engine; make substantive contributions to ecology, measurement, identity and shared-world architecture.
- Simplicity: CPU-first, minimal dependencies, no LLM calls for organism cognition, no unnecessary microservices.
- Accessibility: the core experience must be understandable on mobile without an AI or biology background.
- Originality: original creatures, visual identity and presentation; respect upstream licences and attribution.

## Audience and core loop

Curious internet users, virtual-pet and simulation fans, AI enthusiasts and science enthusiasts.
1. Discover a genuine evolutionary event through a short Instagram video.
2. Visit the public world and observe or select a creature.
3. Inspect its traits, nickname/follow it and follow its family.
4. Return to see new events and participate in bounded environmental votes.
5. Share a creature profile or event, bringing new observers into the world.

Adoption means following, not owning or directly controlling an organism. Watching should not require registration. User-facing social features must be moderated.

## Feature scope

| Area | Public MVP | V2 | Later / experimental |
|---|---|---|---|
| Biology | Local senses, small neural policy, food/energy, reproduction, heritable weights and traits, mutation, death, selection | Recurrent memory, lifetime learning, communication channels | Evolvable topology and richer social learning |
| Ecology | 2D bounded world, regenerating food, movement and energy trade-offs | Seasons, niches, hidden or periodic resources, cooperation opportunities | Creature-driven environment modification |
| Experience | Shared world, cute original animated creatures, inspection, nickname/follow, ancestry, live statistics and timeline | Historical replay, notifications, detailed neural visualisation | Lineage communities |
| Community | Bounded environmental vote, shareable creature profile | Hypotheses and community-proposed experiments | Separate research worlds |
| Research/media | Event log, daily statistics, basic footage capture | Automated anomaly detection, comparative experiments, highlight clips | Public datasets and reproducible discovery archive |

MVP denotes planned public launch scope, not current functionality. Implement the private prototype first; cut or defer features that block a reliable launch. Manual content editing is acceptable initially.

## Organism and world model

A creature has a stable ID, birth/death tick, parent ID(s), position, age, energy, genome, neural state and observable phenotype. A small neural network maps local observations to movement and other available actions. Reproduction consumes energy and creates an offspring with mutated inherited traits and weights. Resource regeneration, movement costs and finite space establish selection pressures. Define and document exactly which actions and reflexes are engineered, so evolved decisions are not misrepresented.

Begin with fixed-topology neural networks and simple mutation; compare random initialization to seeded baselines. Add memory/learning/communication only when experiments justify them. Creature appearance should reflect some inherited traits, but must not imply abilities that are not implemented.

A world has a run ID, simulation tick, configuration, RNG state, resources, organisms, history and intervention queue. Population extinction is a real possibility: preserve the record, explain what happened, and explicitly identify any restarted experiment. No silent resets.

## Target architecture (see README for current scope)

- One licensed, CPU-friendly JavaScript/TypeScript engine, selected from the candidates in RESEARCH.md.
- Headless simulation core separated from rendering and I/O; seeded randomness and fixed simulation steps where practical.
- Single authoritative Node-compatible server, with SQLite or a similarly simple durable store; periodic snapshots plus append-only significant events.
- Browser client (Canvas 2D; React/Vite if useful), receiving snapshots/deltas over a simple transport such as WebSocket or polling. Mobile-friendly and read-only by default.
- Stable IDs, lineage queries, bounded intervention validation and a recoverable world clock.
- Separate offline experiment harness; never mutate the canonical world to test a hypothesis without an explicit recorded intervention.
- No expensive GPU dependency, paid AI API, Kubernetes or distributed simulation in MVP. Free local development target; continuous public hosting costs require verification.

## Differentiation

Original contributions should be demonstrable, not merely a reskin:
- Design and test ecological pressures that make useful cognition advantageous.
- Develop an evidence-backed behaviour analysis and replay pipeline with ablations and controls.
- Link hereditary identity, appearance and ancestry to audience attachment.
- Create a shared, authoritative world with transparent history and community experiments.
- Build a documentary pipeline from real simulation events to shareable stories.

These are intended contributions, not claims of global novelty. Compare existing simulators and validate the positioning before public claims.

## Success measures

Technical: reproducible runs, survival/reproduction metrics, measured adaptation versus controls, snapshot recovery, stable performance and consistent world state across viewers.
Product: activation (first creature follow), returning visitors, vote participation, profile shares and qualitative attachment.
Growth: Instagram-to-site click-through and engaged visitors, not follower counts alone.

No guaranteed virality or advanced emergent intelligence. Track real outcomes and adjust scope based on evidence.

## Related documents

- [ROADMAP.md](ROADMAP.md): milestones, acceptance gates and scope.
- [RESEARCH.md](RESEARCH.md): candidates, benchmark and experimental protocol.
- [WORK_STATUS.md](WORK_STATUS.md): current status, decisions and next actions.
