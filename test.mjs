import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,publish} from './static/model.mjs'
test('a correction preserves the previous snapshot',()=>{
 const edit={...initial,draft:'  New time  '}
 assert.equal(edit.live,initial.live)
 const next=publish(edit)
 assert.equal(next.live,'New time')
 assert.equal(next.revision,2)
 assert.equal(edit.revision,1)
 assert.equal(publish(next),next)
})
test('empty drafts cannot replace a notice',()=>{
 const empty={...initial,draft:'  '}
 assert.equal(publish(empty),empty)
})
import {plan} from './static/audio.mjs'
test('30 minute sample',()=>assert.deepEqual(plan(1800,32768,4096),{audio:22500,capacity:2293,remaining:6172,chunks:1}))
test('45 minute split',()=>assert.equal(plan(2700,32768,4096).chunks,2))
test('exact fit and rounding',()=>{assert.equal(plan(2,25,0).remaining,0);assert.equal(plan(1,13,0).audio,13)})
test('invalid and tiny budgets',()=>{assert.equal(plan(1,20,20),null);assert.equal(plan(1,12,0).chunks,null)})