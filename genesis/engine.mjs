// Adapted from LittleWorld, Rishabh Gupta, MIT; see THIRD_PARTY_LICENSE.txt and GENESIS.md.
// Little World — simulation engine. Pure JS, no DOM. Deterministic given a seed.
export const N_RAYS = 5, RAY_CH = 3;
export const N_IN = N_RAYS * RAY_CH + 9, N_H = 10, N_OUT = 5;
export const TRAITS = ['size', 'speed', 'vision', 'fov', 'metab', 'reproThr', 'mutRate', 'diet', 'hue'];
export const NT = TRAITS.length;
export const W_OFF = NT, GL = NT + N_IN * N_H + N_H + N_H * N_OUT + N_OUT;
export const IN_NAMES = [];
for (let r = 0; r < N_RAYS; r++) IN_NAMES.push(`ray${r} food`, `ray${r} org`, `ray${r} threat`);
IN_NAMES.push('energy', 'health', 'age', 'speed', 'smell', 'daylight', 'fertility', 'pain', 'bias');
export const OUT_NAMES = ['turn', 'thrust', 'eat', 'bite', 'breed'];
// map normalized gene (0..1) → phenotype
export const TRAIT_MAP = {
  size: v => 0.6 + v * 1.8,          // radius = 4 + size*4
  speed: v => 0.8 + v * 3.2,         // max px/tick
  vision: v => 40 + v * 220,         // px
  fov: v => 0.6 + v * 4.6,           // radians
  metab: v => 0.6 + v * 0.9,         // burn & accel multiplier
  reproThr: v => 0.45 + v * 0.5,     // fraction of max energy
  mutRate: v => 0.005 + v * 0.12,
  diet: v => v,                      // 0 herbivore .. 1 carnivore
  hue: v => v,
};

export class RNG {
  constructor(seed) { this.s = (seed >>> 0) || 1; }
  next() { let t = (this.s = (this.s + 0x6D2B79F5) >>> 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  range(a, b) { return a + (b - a) * this.next(); }
  gauss() { const u = this.next() || 1e-9, v = this.next(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283185307 * v); }
  int(n) { return (this.next() * n) | 0; }
}

// Uniform grid spatial hash with intrusive linked lists.
class Grid {
  constructor(cell, W, H, cap) {
    this.cell = cell; this.nx = Math.ceil(W / cell); this.ny = Math.ceil(H / cell);
    this.head = new Int32Array(this.nx * this.ny); this.next = new Int32Array(cap); this.head.fill(-1);
  }
  rebuild(xs, ys, alive, n) {
    this.head.fill(-1);
    for (let i = 0; i < n; i++) {
      if (!alive[i]) continue;
      const c = ((xs[i] / this.cell) | 0) + ((ys[i] / this.cell) | 0) * this.nx;
      this.next[i] = this.head[c]; this.head[c] = i;
    }
  }
  // iterate indices within radius r (wrapped world)
  forEach(x, y, r, fn) {
    const cx = (x / this.cell) | 0, cy = (y / this.cell) | 0, k = Math.ceil(r / this.cell);
    for (let dy = -k; dy <= k; dy++) {
      const yy = ((cy + dy) % this.ny + this.ny) % this.ny;
      for (let dx = -k; dx <= k; dx++) {
        const xx = ((cx + dx) % this.nx + this.nx) % this.nx;
        for (let j = this.head[xx + yy * this.nx]; j !== -1; j = this.next[j]) fn(j);
      }
    }
  }
}

const SYL = ['ka', 'zu', 'mi', 'ro', 'te', 'la', 'vo', 'ni', 'sha', 'qui', 'or', 'en', 'ux', 'ith', 'ael', 'ba', 'gr', 'lo', 'po', 'yn'];
export function nameOf(id) {
  let n = '', v = id * 2654435761 >>> 0; const len = 2 + (v % 2);
  for (let i = 0; i < len; i++) { n += SYL[v % SYL.length]; v = (v / SYL.length) | 0; }
  return n[0].toUpperCase() + n.slice(1) + '-' + id;
}

export class World {
  constructor(opts = {}) {
    this.opts = Object.assign({ seed: 42, W: 3200, H: 3200, maxPop: 2500, maxPlants: 7000, initPop: 250, dayLen: 3000, growth: 1.0, autoReseed: false, mutation: true, retainLineage: true }, opts);
    this.reset();
  }
  reset() {
    const o = this.opts, MAX = o.maxPop, MP = o.maxPlants;
    this.rng = new RNG(o.seed); this.tick = 0; this.nextId = 1;
    this.x = new Float32Array(MAX); this.y = new Float32Array(MAX); this.ang = new Float32Array(MAX); this.vel = new Float32Array(MAX);
    this.energy = new Float32Array(MAX); this.health = new Float32Array(MAX); this.age = new Float32Array(MAX);
    this.pain = new Float32Array(MAX); this.cool = new Float32Array(MAX); this.phase = new Float32Array(MAX);
    this.gen = new Int32Array(MAX); this.id = new Int32Array(MAX); this.parent = new Int32Array(MAX); this.root = new Int32Array(MAX);
    this.kids = new Int32Array(MAX); this.kills = new Int32Array(MAX); this.eaten = new Float32Array(MAX); this.born = new Int32Array(MAX);
    this.alive = new Uint8Array(MAX); this.genome = new Float32Array(MAX * GL); this.tr = new Float32Array(MAX * NT);
    this.inputs = new Float32Array(MAX * N_IN); this.hidden = new Float32Array(MAX * N_H); this.outputs = new Float32Array(MAX * N_OUT);
    this.free = []; for (let i = MAX - 1; i >= 0; i--) this.free.push(i); this.hi = 0; this.pop = 0;
    this.px = new Float32Array(MP); this.py = new Float32Array(MP); this.pe = new Float32Array(MP); this.ptype = new Uint8Array(MP); this.palive = new Uint8Array(MP);
    this.pfree = []; for (let i = MP - 1; i >= 0; i--) this.pfree.push(i); this.phi = 0; this.nplants = 0; this.nmeat = 0;
    this.grid = new Grid(80, o.W, o.H, MAX); this.pgrid = new Grid(80, o.W, o.H, MP);
    this.buildTerrain();
    this.lineage = new Map(); this.hof = []; this.events = []; this.hist = []; this.frame = { births: 0, deaths: 0, starve: 0, killed: 0, aged: 0, lifeSum: 0, lifeN: 0 }; this.lifeBuf = new Float32Array(100); this.lifeI = 0; this.lifeN = 0;
    this.records = { maxGen: 0, oldest: 0, oldestId: 0, mostKids: 0, mostKidsId: 0, kills: 0, killsId: 0, peakPop: 0 };
    for (let i = 0; i < o.initPop; i++) this.spawnRandom();
    for (let i = 0; i < o.maxPlants * 0.35; i++) this.trySpawnPlant(1);
    this.rebuildGrids();
  }
  // ---------- terrain: value-noise fertility map, low values = water ----------
  buildTerrain() {
    const o = this.opts, res = 16; this.tres = res;
    const tw = this.tw = Math.ceil(o.W / res), th = this.th = Math.ceil(o.H / res);
    const f = this.fert = new Float32Array(tw * th);
    const r = new RNG(o.seed ^ 0x9e3779b9);
    const oct = [];
    for (let k = 0; k < 4; k++) { const n = 4 << k, a = new Float32Array(n * n); for (let i = 0; i < a.length; i++) a[i] = r.next(); oct.push({ n, a }); }
    const samp = (o, u, v) => { // bilinear, wrapped
      const n = o.n, x = u * n, y = v * n, x0 = Math.floor(x) % n, y0 = Math.floor(y) % n, x1 = (x0 + 1) % n, y1 = (y0 + 1) % n, fx = x - Math.floor(x), fy = y - Math.floor(y);
      const s = (a, b, t) => a + (b - a) * (t * t * (3 - 2 * t));
      return s(s(o.a[x0 + y0 * n], o.a[x1 + y0 * n], fx), s(o.a[x0 + y1 * n], o.a[x1 + y1 * n], fx), fy);
    };
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) {
      let v = 0, amp = 1, tot = 0;
      for (let k = 0; k < 4; k++) { v += samp(oct[k], x / tw, y / th) * amp; tot += amp; amp *= 0.5; }
      v /= tot; v = (v - 0.5) * 2.2 + 0.5; f[x + y * tw] = Math.max(0, Math.min(1, v));
    }
  }
  fertAt(x, y) { const r = this.tres; return this.fert[(((x / r) | 0) % this.tw) + (((y / r) | 0) % this.th) * this.tw]; }
  isWater(x, y) { return this.fertAt(x, y) < 0.16; }
  daylight() { return 0.5 + 0.5 * Math.sin(this.tick * 6.283185307 / this.opts.dayLen); }
  // ---------- genomes ----------
  randomGenome(g, off) {
    const r = this.rng;
    for (let k = 0; k < NT; k++) g[off + k] = r.next();
    for (let k = NT; k < GL; k++) g[off + k] = r.gauss() * 0.6;
  }
  mutate(off, rate) {
    const g = this.genome, r = this.rng; let n = 0;
    for (let k = 0; k < GL; k++) {
      if (r.next() < rate) {
        n++;
        if (k < NT) g[off + k] = Math.max(0, Math.min(1, g[off + k] + r.gauss() * 0.08));
        else { const big = r.next() < 0.05; g[off + k] = Math.max(-5, Math.min(5, big ? r.gauss() * 1.5 : g[off + k] + r.gauss() * 0.25)); }
      }
    }
    return n;
  }
  cacheTraits(i) { const g = this.genome, o = i * GL, t = i * NT; for (let k = 0; k < NT; k++) this.tr[t + k] = TRAIT_MAP[TRAITS[k]](g[o + k]); }
  T(i, k) { return this.tr[i * NT + k]; } // 0 size 1 speed 2 vision 3 fov 4 metab 5 reproThr 6 mutRate 7 diet 8 hue
  maxEnergy(i) { return 80 + 70 * this.T(i, 0); }
  radius(i) { return 4 + this.T(i, 0) * 4; }
  maxAge(i) { return 2500 + 1800 * this.T(i, 0); }
  alloc() { if (!this.free.length) return -1; const i = this.free.pop(); if (i >= this.hi) this.hi = i + 1; return i; }
  initOrg(i, x, y, parentIdx) {
    const r = this.rng;
    this.x[i] = x; this.y[i] = y; this.ang[i] = r.range(0, 6.283); this.vel[i] = 0; this.age[i] = 0; this.pain[i] = 0; this.cool[i] = 0; this.phase[i] = r.next() * 6.283;
    this.kids[i] = 0; this.kills[i] = 0; this.eaten[i] = 0; this.born[i] = this.tick; this.alive[i] = 1; this.health[i] = 100;
    this.id[i] = this.nextId++; this.pop++;
    this.cacheTraits(i);
    let muts = 0;
    if (parentIdx >= 0) {
      this.parent[i] = this.id[parentIdx]; this.gen[i] = this.gen[parentIdx] + 1; this.root[i] = this.root[parentIdx];
      muts = this.opts.mutation ? this.mutate(i * GL, this.T(parentIdx, 6)) : 0; this.cacheTraits(i);
    } else { this.parent[i] = 0; this.gen[i] = 0; this.root[i] = this.id[i]; }
    this.lineage.set(this.id[i], { id: this.id[i], p: this.parent[i], gen: this.gen[i], born: this.tick, died: 0, kids: [], nk: 0, hue: this.T(i, 8), diet: this.T(i, 7), muts, root: this.root[i] });
    if (parentIdx >= 0) { const pr = this.lineage.get(this.id[parentIdx]); if (pr) { pr.nk++; if (pr.kids.length < 64) pr.kids.push(this.id[i]); } }
    if (this.gen[i] > this.records.maxGen) { this.records.maxGen = this.gen[i]; if (this.gen[i] % 10 === 0) this.event(`Generation ${this.gen[i]} reached (${nameOf(this.id[i])})`); }
    return i;
  }
  spawnRandom(fromHof) {
    const i = this.alloc(); if (i < 0) return -1;
    let x, y, tries = 0; do { x = this.rng.range(0, this.opts.W); y = this.rng.range(0, this.opts.H); } while (this.isWater(x, y) && tries++ < 20);
    if (fromHof && this.hof.length) { const src = this.hof[this.rng.int(this.hof.length)]; this.genome.set(src.g, i * GL); }
    else this.randomGenome(this.genome, i * GL);
    this.initOrg(i, x, y, -1);
    if (fromHof) { this.mutate(i * GL, 0.05); this.cacheTraits(i); }
    this.energy[i] = this.maxEnergy(i) * 0.6;
    return i;
  }
  trySpawnPlant(mult = 1) {
    const r = this.rng, x = r.range(0, this.opts.W), y = r.range(0, this.opts.H), f = this.fertAt(x, y);
    if (f < 0.16 || r.next() > f * f * mult || this.localPlants(x, y) > 5) return;
    this.addPlant(x, y, 0, 3 + r.next() * 4);
  }
  localPlants(x, y) { let n = 0; this.pgrid.forEach(x, y, 28, p => { if (this.palive[p] && !this.ptype[p]) { const dx = this.wrapDx(this.px[p] - x), dy = this.wrapDy(this.py[p] - y); if (dx * dx + dy * dy < 784) n++; } }); return n; }
  addPlant(x, y, type, e) {
    if (!this.pfree.length) return; const i = this.pfree.pop(); if (i >= this.phi) this.phi = i + 1;
    this.px[i] = x; this.py[i] = y; this.pe[i] = e; this.ptype[i] = type; this.palive[i] = 1; if (type) this.nmeat++; else this.nplants++;
  }
  removePlant(i) { this.palive[i] = 0; this.pfree.push(i); if (this.ptype[i]) this.nmeat--; else this.nplants--; }
  event(text) { this.events.push({ tick: this.tick, text }); if (this.events.length > 200) this.events.shift(); }
  rebuildGrids() { this.grid.rebuild(this.x, this.y, this.alive, this.hi); this.pgrid.rebuild(this.px, this.py, this.palive, this.phi); }
  wrapDx(d) { const W = this.opts.W; return d > W / 2 ? d - W : d < -W / 2 ? d + W : d; }
  wrapDy(d) { const H = this.opts.H; return d > H / 2 ? d - H : d < -H / 2 ? d + H : d; }
  // ---------- brain ----------
  think(i) {
    const g = this.genome, go = i * GL + W_OFF, inp = this.inputs, io = i * N_IN, hid = this.hidden, ho = i * N_H, out = this.outputs, oo = i * N_OUT;
    let w = go;
    for (let h = 0; h < N_H; h++) { let s = 0; for (let k = 0; k < N_IN; k++) s += inp[io + k] * g[w++]; hid[ho + h] = Math.tanh(s + g[go + N_IN * N_H + h]); }
    w = go + N_IN * N_H + N_H;
    for (let o = 0; o < N_OUT; o++) { let s = 0; for (let h = 0; h < N_H; h++) s += hid[ho + h] * g[w++]; out[oo + o] = Math.tanh(s + g[go + N_IN * N_H + N_H + N_H * N_OUT + o]); }
  }
  // ---------- main step ----------
  step() {
    const o = this.opts, r = this.rng; this.tick++;
    const day = this.daylight(), F = this.frame;
    // plants
    const spawnN = o.maxPlants * 0.0035 * o.growth * (0.35 + 0.65 * day);
    const fill = this.nplants / o.maxPlants; // logistic-ish crowding
    for (let k = 0; k < spawnN; k++) if (r.next() > fill) this.trySpawnPlant(1);
    for (let p = 0; p < this.phi; p++) {
      if (!this.palive[p]) continue;
      if (this.ptype[p]) { this.pe[p] -= 0.03; if (this.pe[p] <= 0) this.removePlant(p); }
      else { const f = this.fertAt(this.px[p], this.py[p]); if (this.pe[p] < 22) this.pe[p] += 0.02 * (0.3 + day) * f; else if (r.next() < 0.003 * f * (1 - fill)) { const a = r.next() * 6.283, d = 25 + r.next() * 110, nx = (this.px[p] + Math.cos(a) * d + o.W) % o.W, ny = (this.py[p] + Math.sin(a) * d + o.H) % o.H; if (!this.isWater(nx, ny) && this.localPlants(nx, ny) < 4) { this.addPlant(nx, ny, 0, 3); this.pe[p] -= 3; } } }
    }
    this.rebuildGrids();
    const inp = this.inputs, out = this.outputs, X = this.x, Y = this.y, W = o.W, H = o.H;
    const deaths = [], births = [];
    for (let i = 0; i < this.hi; i++) {
      if (!this.alive[i]) continue;
      if (this.health[i] <= 0) { deaths.push(i, this.energy[i] <= 0 ? 0 : 1); continue; }
      const t = i * NT, size = this.tr[t], maxSp = this.tr[t + 1], vr = this.tr[t + 2], fov = this.tr[t + 3], metab = this.tr[t + 4], diet = this.tr[t + 7];
      const rad = 4 + size * 4, io = i * N_IN, xi = X[i], yi = Y[i], ai = this.ang[i], half = fov / 2, vr2 = vr * vr;
      // ---- sense ----
      for (let k = 0; k < N_RAYS * RAY_CH; k++) inp[io + k] = 0;
      let nearO = -1, nearOD = 1e9, nearP = -1, nearPD = 1e9, smell = 0;
      this.grid.forEach(xi, yi, vr, j => {
        if (j === i || !this.alive[j] || this.health[j] <= 0) return;
        const dx = this.wrapDx(X[j] - xi), dy = this.wrapDy(Y[j] - yi), d2 = dx * dx + dy * dy; if (d2 > vr2) return;
        const d = Math.sqrt(d2); if (d < nearOD) { nearOD = d; nearO = j; }
        let rel = Math.atan2(dy, dx) - ai; rel = rel - 6.283185307 * Math.floor((rel + 3.14159265) / 6.283185307);
        if (rel < -half || rel > half) return;
        let b = ((rel + half) / fov * N_RAYS) | 0; if (b >= N_RAYS) b = N_RAYS - 1;
        const sig = 1 - d / vr, k = io + b * RAY_CH;
        if (sig > inp[k + 1]) { inp[k + 1] = sig; const tj = j * NT; inp[k + 2] = Math.min(1, (this.tr[tj] * (0.15 + this.tr[tj + 7])) / (size * 0.7)); }
      });
      const PX = this.px, PY = this.py;
      this.pgrid.forEach(xi, yi, vr, p => {
        if (!this.palive[p]) return;
        const dx = this.wrapDx(PX[p] - xi), dy = this.wrapDy(PY[p] - yi), d2 = dx * dx + dy * dy; if (d2 > vr2) return;
        const d = Math.sqrt(d2); smell += 1 - d / vr; if (d < nearPD) { nearPD = d; nearP = p; }
        let rel = Math.atan2(dy, dx) - ai; rel = rel - 6.283185307 * Math.floor((rel + 3.14159265) / 6.283185307);
        if (rel < -half || rel > half) return;
        let b = ((rel + half) / fov * N_RAYS) | 0; if (b >= N_RAYS) b = N_RAYS - 1;
        const sig = (1 - d / vr) * (this.ptype[p] ? 0.5 + diet * 0.5 : 1 - diet * 0.5), k = io + b * RAY_CH;
        if (sig > inp[k]) inp[k] = sig;
      });
      const maxE = 80 + 70 * size, base = N_RAYS * RAY_CH;
      inp[io + base] = this.energy[i] / maxE; inp[io + base + 1] = this.health[i] / 100; inp[io + base + 2] = this.age[i] / (2500 + 1800 * size);
      inp[io + base + 3] = this.vel[i] / maxSp; inp[io + base + 4] = Math.min(1, smell / 8); inp[io + base + 5] = day;
      inp[io + base + 6] = this.fertAt(xi, yi); inp[io + base + 7] = this.pain[i]; inp[io + base + 8] = 1;
      this.pain[i] *= 0.9;
      // ---- think ----
      this.think(i);
      const oo = i * N_OUT, turn = out[oo], thrust = out[oo + 1], eat = out[oo + 2], bite = out[oo + 3], breed = out[oo + 4];
      // ---- act ----
      const water = this.isWater(xi, yi);
      const target = Math.max(0, thrust) * maxSp * (water ? 0.45 : 1);
      this.vel[i] += (target - this.vel[i]) * 0.12 * metab;
      this.ang[i] += turn * 0.14 / (0.4 + size * 0.5);
      let nx = xi + Math.cos(this.ang[i]) * this.vel[i], ny = yi + Math.sin(this.ang[i]) * this.vel[i];
      X[i] = nx < 0 ? nx + W : nx >= W ? nx - W : nx; Y[i] = ny < 0 ? ny + H : ny >= H ? ny - H : ny;
      let cost = 0.012 * Math.pow(size, 1.5) * metab + 0.0035 * this.vel[i] * this.vel[i] * size + 0.000012 * vr * fov + 0.004;
      if (eat > 0 && nearP >= 0 && nearPD < rad + 7) {
        const p = nearP, eff = this.ptype[p] ? 0.2 + diet * 0.8 : 1 - diet * 0.85;
        const take = Math.min(this.pe[p], 0.6 + size * 0.5); this.pe[p] -= take; if (this.pe[p] <= 0.05) this.removePlant(p);
        this.energy[i] += take * eff; this.eaten[i] += take * eff; cost += 0.01;
      }
      if (bite > 0) {
        cost += 0.02 * size;
        if (nearO >= 0 && nearOD < rad + (4 + this.tr[nearO * NT] * 4) + 3) {
          const j = nearO, dmg = 7 * size * (0.04 + diet * diet);
          this.health[j] -= dmg; this.pain[j] = 1; this.energy[i] += dmg * 0.5 * (0.2 + diet * 0.8);
          this.vel[j] *= 0.5;
          if (this.health[j] <= 0) { this.kills[i]++; this.records.kills < this.kills[i] && (this.records.kills = this.kills[i], this.records.killsId = this.id[i]); if (this.records.kills === 1 && this.kills[i] === 1) this.event(`First kill: ${nameOf(this.id[i])} hunted ${nameOf(this.id[j])}`); }
        }
      }
      this.energy[i] -= cost; this.age[i]++; this.cool[i]--;
      if (this.energy[i] > maxE) this.energy[i] = maxE;
      if (this.energy[i] <= 0) { this.energy[i] = 0; this.health[i] -= 0.6; }
      else if (this.energy[i] > maxE * 0.5 && this.health[i] < 100) this.health[i] += 0.05;
      if (breed > 0 && this.cool[i] <= 0 && this.energy[i] > maxE * this.tr[t + 5] && this.age[i] > 250 + 150 * size && this.pop + births.length < o.maxPop) births.push(i);
      if (this.health[i] <= 0) deaths.push(i, this.energy[i] <= 0 ? 0 : 1);
      else if (this.age[i] > 2500 + 1800 * size) deaths.push(i, 2);
    }
    for (let k = 0; k < deaths.length; k += 2) this.kill(deaths[k], deaths[k + 1]);
    for (const p of births) if (this.alive[p] && this.health[p] > 0) this.reproduce(p);
    // repopulate if near extinction (from hall of fame so evolution isn't lost)
    if (o.autoReseed && this.pop < 12) { for (let k = 0; k < 40; k++) this.spawnRandom(k % 2 === 0); this.event(`Population crash — reseeded 40 organisms from hall of fame`); }
    if (this.pop > this.records.peakPop) { this.records.peakPop = this.pop; if (this.pop % 500 === 0) this.event(`Population milestone: ${this.pop}`); }
    if (this.tick % 20 === 0) this.sample();
    if (!o.retainLineage && this.tick % 5000 === 0) this.pruneLineage();
    this.rebuildGrids();
  }
  reproduce(p) {
    const i = this.alloc(); if (i < 0) return;
    const maxE = this.maxEnergy(p), give = this.energy[p] * 0.4; this.energy[p] -= give + maxE * 0.08; this.cool[p] = 120; this.kids[p]++;
    this.genome.copyWithin(i * GL, p * GL, p * GL + GL);
    const a = this.rng.range(0, 6.283), d = this.radius(p) * 2 + 4;
    let x = this.x[p] + Math.cos(a) * d, y = this.y[p] + Math.sin(a) * d; const W = this.opts.W, H = this.opts.H;
    x = (x + W) % W; y = (y + H) % H;
    this.initOrg(i, x, y, p); this.energy[i] = Math.min(give, this.maxEnergy(i)); this.frame.births++;
    if (this.kids[p] > this.records.mostKids) { this.records.mostKids = this.kids[p]; this.records.mostKidsId = this.id[p]; }
    if (this.kids[p] === 4) this.addHof(p);
  }
  addHof(p) { this.hof.push({ g: this.genome.slice(p * GL, p * GL + GL), id: this.id[p], gen: this.gen[p] }); if (this.hof.length > 60) this.hof.shift(); }
  kill(i, cause) {
    if (!this.alive[i]) return;
    this.alive[i] = 0; this.pop--; this.free.push(i);
    const F = this.frame; F.deaths++; if (cause === 0) F.starve++; else if (cause === 1) F.killed++; else F.aged++; this.lifeBuf[this.lifeI++ % 100] = this.age[i]; if (this.lifeN < 100) this.lifeN++;
    const rec = this.lineage.get(this.id[i]); if (rec) Object.assign(rec, { died: this.tick, deathCause: ['starvation', 'injury', 'age'][cause], age: this.age[i], eaten: this.eaten[i], kills: this.kills[i], offspring: this.kids[i] });
    if (this.age[i] > this.records.oldest) { this.records.oldest = this.age[i]; this.records.oldestId = this.id[i]; }
    this.addPlant(this.x[i], this.y[i], 1, 8 + 14 * this.T(i, 0)); // carcass
  }
  sample() {
    const F = this.frame; let gsum = 0, tsum = new Float64Array(NT), esum = 0, roots = new Map();
    for (let i = 0; i < this.hi; i++) if (this.alive[i]) { gsum += this.gen[i]; esum += this.energy[i] / this.maxEnergy(i); for (let k = 0; k < NT; k++) tsum[k] += this.tr[i * NT + k]; roots.set(this.root[i], (roots.get(this.root[i]) || 0) + 1); }
    const n = this.pop || 1; let dom = 0, domRoot = 0; for (const [k, v] of roots) if (v > dom) { dom = v; domRoot = k; }
    const s = { tick: this.tick, pop: this.pop, plants: this.nplants, meat: this.nmeat, births: F.births, deaths: F.deaths, starve: F.starve, killed: F.killed, aged: F.aged,
      life: this.lifeN ? this.lifeBuf.reduce((a, b) => a + b, 0) / this.lifeN : 0, avgGen: gsum / n, maxGen: this.records.maxGen, energy: esum / n, lineages: roots.size, dom: dom / n, domRoot, traits: Array.from(tsum, v => v / n) };
    this.hist.push(s); if (this.hist.length > 1500) this.hist.shift();
    this.frame = { births: 0, deaths: 0, starve: 0, killed: 0, aged: 0, lifeSum: 0, lifeN: 0 };
  }
  pruneLineage() {
    const livingRoots = new Set(); for (let i = 0; i < this.hi; i++) if (this.alive[i]) livingRoots.add(this.root[i]);
    // drop dead records with no recorded children that died long ago; keep ancestors of living
    const keep = new Set(); for (let i = 0; i < this.hi; i++) if (this.alive[i]) { let id = this.id[i]; while (id && !keep.has(id)) { keep.add(id); const r = this.lineage.get(id); id = r ? r.p : 0; } }
    for (const [id, r] of this.lineage) if (r.died && !keep.has(id) && this.tick - r.died > 20000) this.lineage.delete(id);
  }
  indexOfId(id) { for (let i = 0; i < this.hi; i++) if (this.alive[i] && this.id[i] === id) return i; return -1; }
  nearest(x, y, r) { let best = -1, bd = r * r; for (let i = 0; i < this.hi; i++) if (this.alive[i]) { const dx = this.x[i] - x, dy = this.y[i] - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } } return best; }
  // ---------- save / load ----------
  serialize() {
    const ta = k => Array.from(this[k]);
    const keys = ['x', 'y', 'ang', 'vel', 'energy', 'health', 'age', 'pain', 'cool', 'phase', 'gen', 'id', 'parent', 'root', 'kids', 'kills', 'eaten', 'born', 'alive', 'genome', 'tr', 'px', 'py', 'pe', 'ptype', 'palive'];
    const d = { opts: this.opts, tick: this.tick, nextId: this.nextId, rng: this.rng.s, hi: this.hi, pop: this.pop, phi: this.phi, nplants: this.nplants, nmeat: this.nmeat, free: this.free, pfree: this.pfree, lineage: [...this.lineage.values()], hof: this.hof.map(h => ({ ...h, g: Array.from(h.g) })), events: this.events, hist: this.hist, records: this.records, frame: this.frame, lifeBuf: ta('lifeBuf'), lifeI: this.lifeI, lifeN: this.lifeN };
    for (const k of keys) d[k] = ta(k); return d;
  }
  static load(d) {
    const w = new World(d.opts);
    for (const k in d) { if (w[k] instanceof Float32Array || w[k] instanceof Int32Array || w[k] instanceof Uint8Array) w[k].set(d[k]); }
    Object.assign(w, { tick: d.tick, nextId: d.nextId, hi: d.hi, pop: d.pop, phi: d.phi, nplants: d.nplants, nmeat: d.nmeat, free: d.free, pfree: d.pfree, events: d.events, hist: d.hist, records: d.records, frame: d.frame, lifeI: d.lifeI, lifeN: d.lifeN });
    w.rng.s = d.rng; w.lineage = new Map(d.lineage.map(r => [r.id, r])); w.hof = d.hof.map(h => ({ ...h, g: Float32Array.from(h.g) }));
    w.rebuildGrids(); return w;
  }
}
