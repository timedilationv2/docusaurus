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