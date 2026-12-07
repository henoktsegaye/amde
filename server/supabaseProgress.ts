import type { SupabaseClient } from '@supabase/supabase-js'
import { pageSize, quizDetailsDto, type ProgressEvent } from '../src/data/progressDto.js'

// Used by installations configured with the Supabase Data API and no Prisma connection string.
// The client carries the verified user's token, so the same table policies and triggers apply.
export async function writeDataApi(client: SupabaseClient, userId: string, events: ProgressEvent[]) {
  const rows = events.filter((event): event is Exclude<ProgressEvent, { checkpointLessonId: string }> => !('checkpointLessonId' in event)).map(event => ({
    user_id: userId, event_id: event.eventId, recorded_at: event.at,
    ...('lessonId' in event ? { lesson_id: event.lessonId, minutes: event.minutes }
      : { section_id: event.sectionId, score: event.score, correct: event.correct, total: event.total, quiz_details: event.details ?? null }),
  }))
  if (rows.length) {
    const { error } = await client.from('learning_progress').upsert(rows, {
      onConflict: 'user_id,event_id', ignoreDuplicates: true, defaultToNull: true,
    })
    if (error) throw error
  }
  const checkpoints = new Map<string, Extract<ProgressEvent, { checkpointLessonId: string }>>()
  for (const event of events) {
    if (!('checkpointLessonId' in event)) continue
    const last = checkpoints.get(event.checkpointLessonId)
    if (!last || Date.parse(last.at) <= Date.parse(event.at)) checkpoints.set(event.checkpointLessonId, event)
  }
  if (checkpoints.size) {
    const { error } = await client.from('lesson_checkpoints').upsert([...checkpoints.values()].map(event => ({
      user_id: userId, lesson_id: event.checkpointLessonId, screen_id: event.screenId, updated_at: event.at,
    })), { onConflict: 'user_id,lesson_id' })
    if (error) throw error
  }
}

export async function readDataApi(client: SupabaseClient, userId: string, kind: 'events' | 'checkpoints', after: string | null) {
  const checkpoints = kind === 'checkpoints'
  const column = checkpoints ? 'lesson_id' : 'event_id'
  let query = client.from(checkpoints ? 'lesson_checkpoints' : 'learning_progress')
    .select('*').eq('user_id', userId).order(column).limit(pageSize)
  if (after !== null) query = query.gt(column, after)
  const { data: rows, error } = await query
  if (error) throw error
  const events: ProgressEvent[] = rows.map(row => {
    if (checkpoints) return { eventId: 'checkpoint:' + row.lesson_id, checkpointLessonId: row.lesson_id,
      screenId: row.screen_id, at: new Date(row.updated_at).toISOString() }
    const base = { eventId: row.event_id, at: new Date(row.recorded_at).toISOString() }
    if (row.lesson_id !== null) return { ...base, lessonId: row.lesson_id, minutes: row.minutes }
    const details = quizDetailsDto.safeParse(row.quiz_details)
    return { ...base, sectionId: row.section_id, score: row.score, correct: row.correct, total: row.total,
      ...(details.success && { details: details.data }) }
  })
  return { events, next: rows.length === pageSize ? rows[rows.length - 1][column] : null }
}
