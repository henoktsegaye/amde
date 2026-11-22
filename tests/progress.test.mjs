import assert from 'node:assert/strict'
import { after, beforeEach, test } from 'node:test'
import { createServer } from 'vite'

const vite = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false, watch: null } })
const { Progress, syncInterval } = await vite.ssrLoadModule('/src/lib/Progress.ts')
after(() => vite.close())

beforeEach(() => {
  globalThis.window = Object.assign(new EventTarget(), { setTimeout, clearTimeout })
  globalThis.document = Object.assign(new EventTarget(), { visibilityState: 'visible' })
  globalThis.localStorage = Object.create({
    getItem(key) { return this[key] ?? null },
    setItem(key, value) { this[key] = String(value) },
    removeItem(key) { delete this[key] },
  })
})

const settle = () => new Promise(resolve => setImmediate(resolve))

test('updates locally, batches at two hours, and pulls again when there are no writes', async t => {
  const calls = []
  const remote = { eventId: 'remote', lessonId: 'remote', minutes: 1, at: new Date().toISOString() }
  const progress = new Progress('one', async (_, events) => { calls.push(events); return [remote] })
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: Date.now() })
  Object.assign(window, { setTimeout, clearTimeout })
  t.after(progress.start())
  await settle()
  progress.markLessonRead('tokens', 4)
  progress.markLessonRead('tokens', 4)
  progress.saveCheckpoint('tokens', 'screen-2')
  progress.recordAttempt('section', 100, 1, 1, { quizId: 'quiz', version: 1, answers: [] })
  assert.equal(progress.store.getState().events.length, 4)
  assert.equal(progress.store.getState().status, 'queued')
  document.dispatchEvent(new Event('visibilitychange'))
  t.mock.timers.tick(syncInterval - 1)
  assert.equal(calls.length, 1)
  t.mock.timers.tick(1)
  await settle()
  assert.equal(calls[1].length, 3)
  assert.equal(progress.store.getState().status, 'synced')
  t.mock.timers.tick(syncInterval)
  await settle()
  assert.deepEqual(calls[2], [])
})

test('preserves an edit made during upload and recovers it after reopening the account', async t => {
  const batch = Promise.withResolvers()
  const progress = new Progress('one', () => batch.promise)
  progress.saveCheckpoint('topic', 'first')
  const inFlight = progress.sync()
  progress.saveCheckpoint('topic', 'second')
  batch.resolve([])
  await inFlight
  const stop = progress.start()
  stop()
  const retry = new Progress('one', async (_, events) => events)
  t.after(retry.start())
  assert.equal(retry.store.getState().status, 'queued')
  assert.equal(retry.store.getState().events[0].screenId, 'second')
  await retry.sync()
  assert.equal(retry.store.getState().status, 'synced')
  assert.deepEqual(new Progress('two').store.getState().events, [])
})

test('retains imported guest progress across a failed sync, then retries idempotently', async t => {
  const guest = new Progress()
  guest.markLessonRead('topic', 5)
  const calls = []
  const progress = new Progress('one', async (_, events) => {
    calls.push(events)
    if (calls.length === 1) throw new Error('offline')
    return events
  })
  progress.importGuestProgress()
  await settle()
  assert.equal(progress.store.getState().status, 'pending')
  assert.equal(progress.store.getState().events.length, 1)
  assert.deepEqual(new Progress().store.getState().events, [])
  t.after(progress.start())
  await settle()
  assert.equal(progress.store.getState().status, 'synced')
  assert.deepEqual(calls[0], calls[1])
})
