export type Verse = { number: number; text: string }
export type Plan = { start: string; first: number; count: number }
export const modes = ['Focus', 'Short break', 'Long break', 'Relax']
export type DayState = {
  started: string
  plan: Plan | null
  read: Record<string, number[]>
  bookmarks: Record<string, string>
  durations: number[]
  mode: number
  end: number
  remaining: number
  sessions: Record<string, number>
  goal: number
}

export const initial: DayState = {
  started: '', plan: null, read: {}, bookmarks: {}, durations: [25, 5, 15, 30],
  mode: 0, end: 0, remaining: 1500, sessions: {}, goal: 4,
}

export function dayKey(date: Date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(n => String(n).padStart(2, '0')).join('-')
}

export function reading(plan: Plan, date: string) {
  const index = Math.max(0, (Date.parse(date) - Date.parse(plan.start)) / 86400000)
  const chapters = Array.from({ length: plan.count }, (_, i) => (plan.first - 1 + index * plan.count + i) % 150 + 1)
  return { day: index + 1, chapters }
}

export function finishTimer(state: DayState, now: number): DayState {
  if (!state.end || now < state.end) return state
  const key = dayKey(new Date(state.end))
  const sessions = state.mode === 0 ? { ...state.sessions, [key]: (state.sessions[key] ?? 0) + 1 } : state.sessions
  return { ...state, end: 0, remaining: 0, sessions }
}

export function remaining(state: DayState, now: number) {
  if (!state.end) return state.remaining
  // The display tick can precede the start or resume click by up to one second.
  return Math.min(state.remaining, Math.max(0, Math.ceil((state.end - now) / 1000)))
}

export function clock(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':')
}

function flatten(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(flatten).filter(Boolean).join(' ')
  if (value && typeof value === 'object' && !('noteId' in value)) {
    if ('text' in value) return flatten(value.text)
    if ('content' in value) return flatten(value.content)
  }
  return ''
}

export function versesFrom(content: { type: string; number: number; content: unknown }[]): Verse[] {
  return content.filter(v => v.type === 'verse' && Number.isInteger(v.number))
    .map(v => ({ number: v.number, text: flatten(v.content).trim() })).filter(v => v.text)
}

export function timeDigits(date: Date) {
  return [date.getHours(), date.getMinutes(), date.getSeconds()].map(n => String(n).padStart(2, '0'))
}

export function formatPassage(psalm: number, verses: Verse[]) {
  const ordered = [...verses].sort((a, b) => a.number - b.number)
  if (!ordered.length) return ''
  const ranges: { start: number; end: number }[] = []
  for (const { number } of ordered) {
    const last = ranges.at(-1)
    if (last && number === last.end + 1) last.end = number
    else ranges.push({ start: number, end: number })
  }
  const reference = ranges.map(({ start, end }) => start === end ? start : start + '–' + end).join(', ')
  return ordered.map(v => v.number + ' ' + v.text).join('\n') + '\n\n— መዝሙር ' + psalm + ':' + reference
}
