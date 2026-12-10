import {test} from 'node:test'
import assert from 'node:assert/strict'
import {create, frame, step, checkpoint, restore} from '../packages/simulation/world.ts'

test('same seed starts identically, changing it changes locations', () => {
  assert.deepEqual(frame(create(1)), frame(create(1)))
  assert.notDeepEqual(frame(create(1)).blobs, frame(create(2)).blobs)
})
test('one tick per step and no mutation of the previous public frame', () => {
  const w=create(3), before=frame(w)
  step(w)
  assert.equal(before.tick,0)
  assert.equal(frame(w).tick,1)
  assert.ok(!('genome' in before.blobs[0]))
})
test('births inherit a family, deaths leave the live index, and replay matches', () => {
  const w=create(1)
  let children=0
  for(let i=0;i<500;i++){
    const old=new Map(w.roots)
    step(w)
    for(const c of w.state.creatures) if(!old.has(c.id)){
      assert.equal(w.roots.get(c.id),old.get(c.parent))
      children++
    }
    assert.equal(w.roots.size,w.state.creatures.length)
    assert.equal(100+w.state.births-w.state.deaths,w.roots.size)
  }
  assert.ok(children>0 && w.state.deaths>0)
  const fork=restore(checkpoint(w))
  for(let i=0;i<500;i++){step(w);step(fork)}
  assert.deepEqual(JSON.parse(checkpoint(w)),JSON.parse(checkpoint(fork)))
})
test('unknown snapshot format is rejected',()=>{
  assert.throws(()=>restore('{}'),/revision/)
})
