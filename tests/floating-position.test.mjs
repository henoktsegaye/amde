import test from 'node:test'
import assert from 'node:assert/strict'
import { placeButton, buttonSize } from '../src/lib/floatingPosition.ts'

test('dragging past the screen edge keeps the button inside', () => {
  assert.deepEqual(placeButton({ x: -20, y: 900 }, { x: 248, y: 496 }), { x: 0, y: 496 })
})

test('dropping on the other control keeps a gap at corners and in the center', () => {
  for (const bounds of [{ x: 318, y: 772 }, { x: 408, y: 180 }]) {
    for (const x of [0, bounds.x / 2, bounds.x]) {
      for (const y of [0, bounds.y / 2, bounds.y]) {
        const p = placeButton({ x, y }, bounds, { x, y })
        assert.ok(p.x >= 0 && p.x <= bounds.x && p.y >= 0 && p.y <= bounds.y)
        assert.equal(Math.hypot(p.x - x, p.y - y), buttonSize + 10)
      }
    }
  }
})

test('a smaller viewport moves the button to the nearest free spot', () => {
  assert.deepEqual(placeButton({ x: 200, y: 500 }, { x: 300, y: 160 }, { x: 220, y: 160 }), { x: 162, y: 160 })
})
