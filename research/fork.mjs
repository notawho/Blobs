import * as engine from '../third-party/primordia/sim.js'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const hash = x => createHash('sha256').update(x).digest()
const snapshot = w => JSON.stringify(engine.serialize(w))
function restore(s) {
  const data=JSON.parse(s), world=engine.deserialize(data)
  world.settings={...data.settings}
  return world
}
// Advance a branch. Environmental deliveries are indexed independently of agent RNG.
function advance(world, roots, layout, end) {
  const trace=[]
  let delivered=0
  while(world.tick<end){
    if(layout){
      // Same background plant inputs in each future, irrespective of births or deaths.
      const u=hash(JSON.stringify([world.seed,'background',world.tick]))
      assert.ok(engine.addFood(world,'plant',u.readUInt32LE(0)/2**32*world.settings.width,u.readUInt32LE(4)/2**32*world.settings.height))
    }
    if(layout && world.tick%5===0){
      const b=hash(JSON.stringify([world.seed,'food',world.tick]))
      const region=layout===1?0:b[0]%4
      const x=(region%2?0.75:0.25)*world.settings.width+b[1]-128
      const y=(region>=2?0.75:0.25)*world.settings.height+b[2]-128
      if(engine.addFood(world,'plant',x,y)) delivered++
    }
    engine.step(world)
    for(const c of world.creatures) if(!roots.has(c.id)){
      const founder=c.parent===null?c.id:roots.get(c.parent)
      assert.ok(founder);roots.set(c.id,founder)
    }
    if(layout && world.tick%10===0) {
      const family=world.creatures.filter(c=>roots.get(c.id)===38)
      trace.push([world.tick,world.creatures.length,family.length])
    }
  }
  const families={}
  for(const c of world.creatures) {
    const id=roots.get(c.id); families[id]=(families[id]??0)+1
  }
  return {trace,delivered,population:world.creatures.length,rootsAlive:Object.keys(families).length,families}
}
for(const seed of [1,2,3]){
  const w=engine.createWorld(seed),roots=new Map(w.creatures.map(c=>[c.id,c.id]))
  advance(w,roots,null,500)
  w.settings.foodMax=2500; w.settings.foodRate=0
  const base=snapshot(w)
  function run(world,layout){
    const state=advance(world,new Map(roots),layout,1500)
    return {...state,digest:hash(snapshot(world)).toString('hex')}
  }
  const one=run(w,1), replay=run(restore(base),1), four=run(restore(base),4)
  assert.deepEqual(one,replay)
  assert.equal(one.delivered,200);assert.equal(four.delivered,200)
  console.log(JSON.stringify({seed,baseDigest:hash(base).toString('hex'),replayMatched:true,one,four}))
}
