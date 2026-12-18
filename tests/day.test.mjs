import test from 'node:test'
import assert from 'node:assert/strict'
import { formatPassage, timeDigits, finishTimer, initial, reading, remaining, dayKey, versesFrom } from '../src/day/model.ts'

test('reading plan advances by calendar days and wraps at 150', () => {
  const plan = { first: 150, count: 2, start: '2026-12-31' }
  assert.deepEqual(reading(plan, plan.start), { day: 1, chapters: [150,1] })
  assert.deepEqual(reading(plan, '2027-01-01'), { day: 2, chapters: [2,3] })
})
test('focus settles once on its completion date after sleeping overnight', () => {
  const end = new Date(2026, 11, 17, 23, 59).getTime()
  const timer = { ...initial, end }
  assert.equal(remaining(timer,end-1200), 2)
  assert.equal(finishTimer(timer,end-1),timer)
  const result = finishTimer(timer,end+3600000)
  assert.deepEqual(result.sessions, { '2026-12-17': 1 })
  assert.equal(finishTimer(result,end+3600000),result)
  assert.equal(dayKey(new Date(end+3600000)), '2026-12-18')
})
test('rest and breaks do not increase focus totals', () => {
  for (const mode of [1,2,3]) assert.deepEqual(finishTimer({ ...initial, end: 1, mode },2).sessions,{})
})
test('reader excludes notes and headings and keeps nested verse text', () => {
  assert.deepEqual(versesFrom([{type:'heading'}, {type:'verse', number:1,content:['a',{text:'b'},{noteId:4,content:'ignore'},{content:['c']}]}]), [{number:1,text:'a b c'}])
})

test('flip clock rolls all six digits over at local midnight', () => {
  const before = new Date(2026, 11, 17, 23, 59, 59)
  assert.deepEqual(timeDigits(before), ['23','59','59'])
  assert.deepEqual(timeDigits(new Date(before.getTime() + 1000)), ['00','00','00'])
})

test('starting and resuming cannot display an extra second before the next tick', () => {
  const click = 3500
  for (const seconds of [1500, 742]) {
    const running = { ...initial, remaining: seconds, end: click + seconds * 1000 }
    assert.equal(remaining(running, click - 900), seconds)
    assert.equal(remaining(running, click + 1000), seconds - 1)
  }
})

test('passages preserve reading order and identify skipped verses', () => {
  const verses = [5,2,1].map(number => ({number, text: 'verse ' + number}))
  assert.equal(formatPassage(23, verses), '1 verse 1\n2 verse 2\n5 verse 5\n\n— መዝሙር 23:1–2, 5')
  assert.equal(formatPassage(23, verses.slice(0,1)), '5 verse 5\n\n— መዝሙር 23:5')
  assert.equal(formatPassage(23, []), '')
})
