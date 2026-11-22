import { z } from 'zod'

const id = z.string().min(1)
const integer = z.number().int().nonnegative().max(2147483647)
const base = z.object({ eventId: id.max(512), at: z.string().datetime({ offset: true }) })
const answer = z.object({ questionId: id, selected: integer, correct: z.boolean() })
export const quizDetailsDto = z.object({ quizId: id, version: integer, answers: z.array(answer) })
const read = base.extend({ lessonId: id, minutes: integer }).strict()
const attempt = base.extend({ sectionId: id, score: integer.max(100), correct: integer, total: integer.min(1), details: quizDetailsDto.optional() }).strict()
const checkpoint = base.extend({ checkpointLessonId: id, screenId: id }).strict()

export const progressEventDto = z.union([read, attempt, checkpoint]).refine(event => {
  if ('checkpointLessonId' in event) return event.eventId === `checkpoint:${event.checkpointLessonId}`
  return !event.eventId.startsWith('checkpoint:') && (!('total' in event) || event.correct <= event.total)
})
export const pageSize = 100
export const uploadDto = z.object({ events: z.array(progressEventDto).max(pageSize) }).strict()
export const pageDto = z.object({ events: z.array(progressEventDto), next: z.string().nullable() })
export type ProgressEvent = z.infer<typeof progressEventDto>
export type SavedAnswer = z.infer<typeof answer>
export type QuizDetails = z.infer<typeof quizDetailsDto>
export type LessonRead = Omit<z.infer<typeof read>, 'eventId'>
export type QuizAttempt = Omit<z.infer<typeof attempt>, 'eventId'>
export type LessonCheckpoint = Omit<z.infer<typeof checkpoint>, 'eventId'>
