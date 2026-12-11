export const practiceNotes = [
  { path: 'Backend', group: 'General', body: 'Retry later' },
  { path: 'Backend', group: 'Delivery', body: 'Set a retry budget' },
  { path: 'Backend', group: 'Databases', body: 'Compare indexes' },
  { path: 'AI', group: 'General', body: 'Retry model requests' },
]

type Exercise = {
  title: string
  instructions: string
  name: string
  starter: string
  hint: string
  tests: { title: string; args: unknown[]; expected: unknown }[]
}

export const exercises = {
  search: {
    title: 'Implement note search',
    instructions: 'Return an array of note bodies from the requested path in their original order. Match any part of the body, ignoring case and spaces around the query. Clearing the query should restore every note in that path.',
    name: 'searchNotes',
    starter: 'function searchNotes(notes, path, query) {\n  return notes.filter(note => note.body.includes(query))\n    .map(note => note.body)\n}',
    hint: 'Filter on both note.path and the normalized text. An empty string is a substring of every body.',
    tests: [
      { title: 'Mixed case and whitespace', args: [practiceNotes, 'Backend', ' RETRY '], expected: ['Retry later', 'Set a retry budget'] },
      { title: 'Other paths excluded', args: [practiceNotes, 'Backend', 'model'], expected: [] },
      { title: 'No matching text', args: [practiceNotes, 'Backend', 'zzz'], expected: [] },
      { title: 'Clear restores original order', args: [practiceNotes, 'Backend', ''], expected: practiceNotes.slice(0, 3).map(note => note.body) },
      { title: 'Switch paths', args: [practiceNotes, 'AI', 'retry'], expected: ['Retry model requests'] },
    ],
  },
  browse: {
    title: 'Implement lesson browsing',
    instructions: 'Return the bodies of notes in the requested path and group, preserving their order. An empty group means all groups in this path. General is a group of its own.',
    name: 'browseNotes',
    starter: 'function browseNotes(notes, path, group) {\n  return notes.filter(note => note.group === group)\n    .map(note => note.body)\n}',
    hint: 'First restrict notes to the active path. Keep a note when the group is empty or its group matches.',
    tests: [
      { title: 'Delivery group', args: [practiceNotes, 'Backend', 'Delivery'], expected: ['Set a retry budget'] },
      { title: 'General stays in this path', args: [practiceNotes, 'Backend', 'General'], expected: ['Retry later'] },
      { title: 'All groups in order', args: [practiceNotes, 'Backend', ''], expected: practiceNotes.slice(0, 3).map(note => note.body) },
      { title: 'Missing group', args: [practiceNotes, 'AI', 'Delivery'], expected: [] },
    ],
  },
  cacheLoad: {
    title: 'Estimate database reads',
    instructions: 'Implement databaseReads(requestsPerSecond, hitPercent). Each cache miss causes one database read. Return the expected reads per second.',
    name: 'databaseReads',
    starter: 'function databaseReads(requestsPerSecond, hitPercent) {\n  return requestsPerSecond\n}',
    hint: 'The percentage of requests reaching the database is 100 minus the hit percentage.',
    tests: [
      { title: 'Warm cache', args: [1000, 95], expected: 50 },
      { title: 'Cold cache', args: [1000, 0], expected: 1000 },
      { title: 'Every request hits', args: [200, 100], expected: 0 },
      { title: 'Partial hit rate', args: [240, 75], expected: 60 },
    ],
  },
} satisfies Record<string, Exercise>

export type ExerciseId = keyof typeof exercises
