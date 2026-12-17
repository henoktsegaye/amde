export type Point = { x: number; y: number }
export const buttonSize = 48
const spacing = buttonSize + 10

export function placeButton(wanted: Point, limit: Point, other?: Point): Point {
  const x = Math.max(0, Math.min(wanted.x, limit.x))
  const y = Math.max(0, Math.min(wanted.y, limit.y))
  if (!other || Math.abs(x - other.x) >= spacing || Math.abs(y - other.y) >= spacing) return { x, y }

  const options = [
    { x: other.x - spacing, y }, { x: other.x + spacing, y },
    { x, y: other.y - spacing }, { x, y: other.y + spacing },
  ].filter(p => p.x >= 0 && p.x <= limit.x && p.y >= 0 && p.y <= limit.y)
  const distance = (p: Point) => Math.hypot(p.x - x, p.y - y)
  return options.sort((a, b) => distance(a) - distance(b))[0] ?? { x, y }
}
