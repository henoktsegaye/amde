import { movedPocockLesson, pocockPath } from './agentSkills'
import { z } from 'zod'

const noteSchema = z.object({
  id: z.string(),
  lessonHref: z.string(),
  text: z.string(),
  createdAt: z.number(),
})
export type PathNote = z.infer<typeof noteSchema>

export function pathNotesPrefix(userId: string, pathId: string) {
  return `amde.notes.v1:${userId}:${pathId}:`
}

// Each note has its own key so saving one never overwrites another tab's additions.
export function readPathNotes(prefix: string): PathNote[] {
  const notes: PathNote[] = []
  for (const key of Object.keys(localStorage)) {
    if (!key.startsWith(prefix)) continue
    const raw = localStorage.getItem(key)
    if (raw === null) continue
    const note = noteSchema.parse(JSON.parse(raw))
    notes.push(note)
  }
  return notes.sort((a, b) => b.createdAt - a.createdAt)
}

export function migratePocockNotes(userId: string) {
  const previous = pathNotesPrefix(userId, 'web-dev')
  const current = pathNotesPrefix(userId, pocockPath.id)
  for (const note of readPathNotes(previous)) {
    const lessonHref = movedPocockLesson(note.lessonHref)
    if (!lessonHref) continue
    if (localStorage.getItem(current + note.id) === null) {
      localStorage.setItem(current + note.id, JSON.stringify({ ...note, lessonHref }))
    }
    localStorage.removeItem(previous + note.id)
  }
}
