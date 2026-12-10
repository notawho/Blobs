import * as engine from '../../third-party/primordia/sim.js'

type State = ReturnType<typeof engine.createWorld>
type Blob = State['creatures'][number]
const revision = 'primordia-78fb85e6/blobs-1'

export function create(seed: number) {
  const state = engine.createWorld(seed)
  const roots = new Map<number, number>()
  for (const c of state.creatures) roots.set(c.id, c.id)
  return { state, roots }
}
type World = ReturnType<typeof create>

// Remember founders even if a parent dies during the same step as a birth.
export function step({ state, roots }: World) {
  engine.step(state)
  const living = new Set<number>()
  for (const c of state.creatures) {
    living.add(c.id)
    if (roots.has(c.id)) continue
    const founder = roots.get(c.parent)
    if (founder === undefined) throw new Error('Missing parent ' + c.parent)
    roots.set(c.id, founder)
  }
  for (const id of roots.keys()) if (!living.has(id)) roots.delete(id)
}

export function checkpoint({ state, roots }: World) {
  return JSON.stringify({ revision, data: engine.serialize(state), roots: [...roots], records: state.records })
}

export function restore(json: string): World {
  const saved = JSON.parse(json)
  if (saved.revision !== revision) throw new Error('Incompatible world revision')
  const state = engine.deserialize(saved.data)
  // The upstream loader resets startPop and leaves the display records out.
  state.settings = saved.data.settings
  state.records = saved.records
  const roots = new Map<number, number>(saved.roots)
  if (state.creatures.some((c: Blob) => !roots.has(c.id))) throw new Error('Missing family')
  return { state, roots }
}

// Send just the data the renderer needs. Genomes stay in the simulation.
export function frame({ state, roots }: World) {
  return {
    seed: state.seed, tick: state.tick, births: state.births, deaths: state.deaths,
    width: state.settings.width, height: state.settings.height,
    food: state.food.filter((f: {eaten:boolean}) => !f.eaten).map((f: {x:number,y:number}) => [Math.round(f.x), Math.round(f.y)]),
    blobs: state.creatures.map((c: Blob) => ({
      id:c.id, family:roots.get(c.id), gen:c.gen, x:Math.round(c.x), y:Math.round(c.y), r:Math.round(c.r)
    }))
  }
}
