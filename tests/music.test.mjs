import assert from 'node:assert/strict'
import { test } from 'node:test'
import { musicProduction } from '../src/data/musicProduction.ts'
import { makeGrid, patterns } from '../src/data/beats.ts'

test('each music lesson has practice, feedback and a working quiz review target', () => {
  const ids = new Set()
  for (const [i, node] of musicProduction.nodes.entries()) {
    assert.deepEqual(node.prereqs, i ? [musicProduction.nodes[i - 1].id] : [])
    for (const { lessons, quiz } of node.sections) {
      for (const lesson of lessons) {
        assert.ok(!ids.has(lesson.id))
        ids.add(lesson.id)
        assert.ok(lesson.screens.length >= 3)
        for (const screen of lesson.screens) {
          assert.ok(!ids.has(screen.id))
          ids.add(screen.id)
          assert.ok(screen.blocks.some(b => b.type === 'text'))
          assert.ok(screen.blocks.some(b => b.type === 'check'))
        }
        assert.ok(lesson.screens.some(s => s.blocks.some(b => b.type === 'check')))
        assert.ok(quiz.questions.some(q => q.review.lessonId === lesson.id))
      }
      for (const q of quiz.questions) {
        assert.ok(q.options[q.answer])
        const lesson = lessons.find(l => l.id === q.review.lessonId)
        assert.ok(lesson.screens.some(s => s.id === q.review.screenId))
      }
    }
  }
})

test('studio maps one-based hits to editable steps without mutating the preset', () => {
  for (const preset of Object.keys(patterns)) {
    const grid = makeGrid(preset)
    assert.equal(grid.length, 6)
    for (const row of grid) assert.equal(row.length, 16)
    grid[0][0] = false
    assert.equal(makeGrid(preset)[0][0], true)
  }
  assert.deepEqual(makeGrid('House')[0].flatMap((v,i) => v ? [i+1] : []), [1,5,9,13])
  assert.equal(makeGrid('Half-time')[1].indexOf(true), 8)
})
