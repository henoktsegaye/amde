import assert from 'node:assert/strict'
import { after, beforeEach, test } from 'node:test'
import { createServer } from 'vite'

const vite = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false, watch: null } })
const { Progress, syncInterval, uploadDelay } = await vite.ssrLoadModule('/src/lib/Progress.ts')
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

test('uploads a burst of edits promptly and refreshes an idle foreground device', async t => {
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
  t.mock.timers.tick(uploadDelay - 1)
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
  assert.equal(retry.store.getState().pendingCount, 1)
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

test('two devices converge after focus, an offline restart and concurrent checkpoint writes', async () => {
  const { mergeProgress } = await vite.ssrLoadModule('/src/data/progressStorage.ts')
  let remote = []
  const exchange = async (id, events) => {
    assert.equal(id, 'shared-account')
    remote = mergeProgress(remote, events)
    return remote
  }
  const phoneStorage = localStorage
  const laptopStorage = Object.create(Object.getPrototypeOf(phoneStorage))
  const phone = new Progress('shared-account', exchange)
  const stopPhone = phone.start()
  await phone.sync()
  phone.markLessonRead('repo-lab', 5)
  phone.saveCheckpoint('feature', 'idea')
  await phone.sync()
  stopPhone()

  globalThis.localStorage = laptopStorage
  const laptop = new Progress('shared-account', exchange)
  const stopLaptop = laptop.start()
  await laptop.sync()
  assert(laptop.store.getState().events.some(e => e.lessonId === 'repo-lab'))
  laptop.addProgress({ eventId: 'checkpoint:feature', checkpointLessonId: 'feature',
    screenId: 'production', at: new Date(Date.now() + 1000).toISOString() })
  laptop.recordAttempt('design', 100, 1, 1, { quizId: 'quiz', version: 1, answers: [] })
  await laptop.sync()
  stopLaptop()

  globalThis.localStorage = phoneStorage
  const offline = new Progress('shared-account', async () => { throw new Error('Offline') })
  offline.saveCheckpoint('feature', 'spec')
  await offline.sync()
  assert.equal(offline.store.getState().pendingCount, 1)
  const returning = new Progress('shared-account', exchange)
  const stopReturning = returning.start()
  await returning.sync()
  assert.equal(returning.store.getState().events.find(e => e.checkpointLessonId)?.screenId, 'production')
  assert.equal(returning.store.getState().events.filter(e => e.sectionId === 'design').length, 1)
  assert.equal(returning.store.getState().pendingCount, 0)
  remote.push({ eventId: 'another', lessonId: 'second-device-lesson', minutes: 3, at: new Date().toISOString() })
  window.dispatchEvent(new Event('focus'))
  await settle()
  assert(returning.store.getState().events.some(e => e.eventId === 'another'))
  stopReturning()
  assert.deepEqual(new Progress('other-account').store.getState().events, [])
})

test('signing out during a request discards its late result', async () => {
  const exchange = Promise.withResolvers()
  const first = new Progress('one', () => exchange.promise)
  const stop = first.start()
  const pending = first.sync()
  stop()
  exchange.resolve([{ eventId: 'private', lessonId: 'account-one', at: new Date().toISOString(), minutes: 1 }])
  await pending
  assert.deepEqual(first.store.getState().events, [])
  assert.deepEqual(new Progress('two').store.getState().events, [])
})

test('repairs account history that is present only in an older device cache', async () => {
  const read = { eventId: 'previous', lessonId: 'older-lesson', minutes: 2, at: new Date().toISOString() }
  localStorage.setItem('amde_progress:one', JSON.stringify([read]))
  const uploads = []
  const progress = new Progress('one', async (_, pending) => { uploads.push(pending); return pending })
  await progress.sync()
  assert.equal(progress.store.getState().pendingCount, 1)
  await progress.sync()
  assert.deepEqual(uploads, [[], [read]])
  assert.equal(progress.store.getState().status, 'synced')
})

test('the Data API transport scopes reads and writes and preserves DTOs across a retry', async t => {
  const { createClient } = await import('@supabase/supabase-js')
  const { readDataApi, writeDataApi } = await vite.ssrLoadModule('/server/supabaseProgress.ts')
  const { pageDto } = await vite.ssrLoadModule('/src/data/progressDto.ts')
  const tables = { learning_progress: new Map(), lesson_checkpoints: new Map() }
  const userId = 'user-one'
  const token = 'test-session'
  const client = createClient('http://localhost:55009', 'test-public', {
    global: { headers: { Authorization: 'Bearer ' + token }, fetch: async (input, request) => {
      const url = new URL(input)
      const headers = new Headers(request.headers)
      assert.equal(headers.get('Authorization'), 'Bearer ' + token)
      const table = url.pathname.split('/').at(-1)
      const records = tables[table]
      if (request.method === 'POST') {
        for (const row of JSON.parse(request.body)) {
          assert.equal(row.user_id, userId)
          const key = row.event_id ?? row.lesson_id
          if (row.event_id && records.has(key)) continue
          if (row.updated_at && records.get(key)?.updated_at > row.updated_at) continue
          records.set(key, { lesson_id: null, ...row })
        }
        return new Response(null, { status: 201 })
      }
      assert.equal(url.searchParams.get('user_id'), 'eq.' + userId)
      assert.equal(url.searchParams.get('limit'), '100')
      return Response.json([...records.values()])
    } },
    auth: { persistSession: false, autoRefreshToken: false },
  })
  t.after(() => client.auth.stopAutoRefresh())
  const at = '2026-11-28T12:00:00.000Z'
  const batch = [
    { eventId: 'read:l', lessonId: 'l', minutes: 4, at },
    { eventId: 'quiz:q', sectionId: 's', score: 0, correct: 0, total: 1, at,
      details: { quizId: 'q', version: 1, answers: [{ questionId: 'first', selected: 0, correct: false }] } },
    { eventId: 'checkpoint:l', checkpointLessonId: 'l', screenId: 'two', at },
  ]
  await writeDataApi(client, userId, batch)
  await writeDataApi(client, userId, batch)
  const results = []
  for (const kind of ['events', 'checkpoints']) {
    const page = pageDto.parse(await readDataApi(client, userId, kind, null))
    assert.equal(page.next, null)
    results.push(...page.events)
  }
  assert.deepEqual(results, batch)
})

test('a failed quiz keeps lesson credit and its score across an offline reload', async () => {
  const { getPathProgress, learningPaths } = await vite.ssrLoadModule('/src/data/learningFlow.ts')
  const path = learningPaths.find(item => item.id === 'critical-thinking')
  const section = path.nodes[0].sections.find(item => item.id === 'ct-habits')
  const offline = async () => { throw new Error('offline') }
  const first = new Progress('student', offline)
  first.markLessonRead(section.lessons[0].id, 8)
  first.recordAttempt(section.id, 67, 2, 3, { quizId: section.quiz.id, version: 1, answers: [] })
  await first.sync()
  const { events, pendingCount } = new Progress('student', offline).store.getState()
  assert.equal(pendingCount, 2)
  assert.equal(events.find(event => event.sectionId === section.id).score, 67)
  const progress = { readLessons: events.flatMap(event => event.lessonId ? [event.lessonId] : []),
    completedSections: [], attemptedSections: [section.id] }
  const before = getPathProgress(path, progress)
  assert.equal(before.done, 0)
  assert.equal(before.lessonsRead, 1)
  assert.ok(before.pct > 0)
  const after = getPathProgress(path, { ...progress, completedSections: [section.id] })
  assert.equal(after.done, 1)
  assert.ok(after.pct > before.pct)
})
