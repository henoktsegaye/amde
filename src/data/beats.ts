export const voices = ['Kick', 'Snare', 'Hat', 'Bass', 'Keys', 'Lead'] as const
export type Voice = typeof voices[number]
export const patterns = {
  Backbeat: [[1, 9], [5, 13], [1, 3, 5, 7, 9, 11, 13, 15]],
  House: [[1, 5, 9, 13], [5, 13], [3, 7, 11, 15]],
  'Half-time': [[1, 7, 12], [9], [1, 3, 5, 7, 9, 11, 13, 15]],
  Syncopation: [[1, 7, 11], [5, 13], [1, 3, 5, 7, 9, 11, 13, 15]],
  Pocket: [[1, 7, 11], [5, 13], [1, 3, 5, 7, 9, 11, 13, 15], [1, 7, 11, 15]],
  Ensemble: [[1, 7, 11], [5, 13], [1, 3, 5, 7, 9, 11, 13, 15], [1, 7, 11, 15], [1, 9], [3, 5, 7, 11]],
}
export type Preset = keyof typeof patterns
export function makeGrid(preset: Preset) {
  const rows: number[][] = patterns[preset]
  return voices.map((_, i) => Array.from({length: 16}, (_, step) => rows[i]?.includes(step + 1) ?? false))
}
