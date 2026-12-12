import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL('../public/simulations/scenarios.js', import.meta.url), 'utf8')
const { scenarios, owner } = runInNewContext(source + '\n;({scenarios, owner})')

function open(topic, rule) {
  const lab = scenarios[topic]
  const state = { rule, now: 0, ...lab.initial(rule) }
  return {
    state,
    send: (i = 0) => lab.send(state, i),
    action: i => lab.action(state, i),
  }
}

test('cache expires exactly at its deadline and hits do not renew it', () => {
  const { send, action, state } = open('caching', 'ttl')
  send()
  action(1)
  action(0)
  assert.match(send().result, /stale/)
  action(1)
  assert.equal(send().dest, 1)
  assert.equal(state.reads, 2)
  assert.ok(state.solved)
  const invalidated = open('caching', 'invalidate')
  invalidated.send()
  invalidated.action(0)
  assert.equal(invalidated.send().dest, 1)
})

test('a paused job keeps its ID until a slot opens, and FIFO order survives retries', () => {
  const { send, action, state } = open('queues', 'pause')
  send(); send(); send()
  assert.ok(send().blocked)
  assert.ok(send().blocked)
  action(0)
  send()
  assert.equal(state.pending.join(), 'J2,J3,J4')
  assert.ok(state.solved)
  const reject = open('queues', 'reject')
  for (let i=0;i<4;i++) reject.send()
  assert.equal(reject.state.failed, 1)
  reject.action(1)
  reject.action(0)
  assert.equal(reject.state.done, 2)
})

test('Maya can read her write while Noah sees a lagging replica', () => {
  const { send, action, state } = open('replication', 'session')
  action(0); action(0); action(1)
  assert.equal(send().dest, 0)
  assert.match(send(1).result, /stale/)
  action(2)
  assert.equal(send().dest, 1)
  assert.ok(state.solved)
})

test('only positions 56–85 move when the new ring node joins', () => {
  for (let k=0;k<100;k++) {
    assert.equal(owner('ring', k, 2) !== owner('ring', k, 3), k>55 && k<=85)
    assert.equal(owner('mod', k, 3), k%3)
  }
  const { send, action, state } = open('hashing', 'ring')
  send(); action(0); send(); action(1); send(); action(0); send()
  assert.ok(state.solved)
})

test('an open circuit skips calls and a failed recovery probe restarts cooldown', () => {
  const { send, action, state } = open('breaker', 'two')
  send(); send()
  assert.ok(send().blocked)
  assert.equal(state.calls, 2)
  action(1)
  assert.equal(send().result, 'Failed')
  action(0)
  assert.ok(send().blocked)
  action(1)
  assert.equal(send().result, 'Success')
  assert.ok(state.solved)
})

test('six orders from one store reveal the difference between shard keys', () => {
  for (const [rule, counts] of Object.entries({shop:'0,6,0', order:'2,2,2', range:'4,2,0'})) {
    const { state, action } = open('sharding', rule)
    action(0); action(1)
    assert.equal(state.counts.join(), counts)
    assert.equal(state.solved, rule==='order')
  }
})
