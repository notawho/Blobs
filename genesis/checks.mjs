export function verify(World, GL) {
  const check=(ok,description)=>{if(!ok)throw Error(description);results.push(description)};
  const results=[],opts={seed:42,initPop:64,maxPop:160,maxPlants:1500,autoReseed:false};
  const a=new World(opts),b=new World(opts);
  const state=w=>JSON.stringify(w.serialize());
  for(let i=0;i<47;i++){a.step();b.step()}
  check(state(a)===state(b),'Same seed produces identical state after 47 ticks');
  const c=World.load(JSON.parse(state(a)));
  for(let i=0;i<43;i++){a.step();c.step()}
  check(state(a)===state(c),'JSON checkpoint resumes exact state across sampling boundaries');
  check(a.pop===a.alive.reduce((sum,v)=>sum+v,0),'Population count matches live slots');
  const d=new World({...opts,mutation:false,initPop:1});
  const p=0;d.energy[p]=d.maxEnergy(p);d.tick=1;d.reproduce(p);
  const child=d.indexOfId(2);
  check(child>=0&&d.parent[child]===1&&d.gen[child]===1,'Reproduction records a parent and next generation');
  check(d.genome.slice(p*GL,p*GL+GL).every((v,i)=>v===d.genome[child*GL+i]),'Mutation-disabled offspring inherits genome exactly');
  check(d.energy[p]+d.energy[child]<=d.maxEnergy(p),'Birth does not create stored energy');
  const e=new World({...opts,initPop:1});e.energy[0]=e.maxEnergy(0);e.tick=1;e.reproduce(0);
  const k=e.indexOfId(2);
  check(k>=0&&e.genome.slice(0,GL).some((v,i)=>v!==e.genome[k*GL+i]),'Mutation changes inherited genome for test seed');
  e.kill(k,1);check(e.lineage.get(2).deathCause==='injury','Terminal individual record is retained');
  const empty=new World({...opts,initPop:0});for(let i=0;i<30;i++)empty.step();
  check(empty.pop===0&&empty.lineage.size===0,'Extinction does not silently reseed');
  return results;
}
