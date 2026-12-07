import type { LessonRead, LessonCheckpoint, ProgressEvent, QuizAttempt } from './progressDto'
export type { LessonRead, LessonCheckpoint, ProgressEvent, QuizAttempt, QuizDetails, SavedAnswer } from './progressDto'

const CHECKPOINTS_KEY = 'amde_checkpoints'
const READS_KEY = 'amde_reads'
const ATTEMPTS_KEY = 'amde_attempts'

export function isGuestProgressKey(key: string | null) {
  return key === null || key === CHECKPOINTS_KEY || key === READS_KEY || key === ATTEMPTS_KEY
}

export function toDay(iso: string) { return iso.slice(0, 10) }

export function lessonEventId(lessonId: string, at: string) {
  return `read:${lessonId}:${toDay(at)}`
}

function readArray<T>(key: string): T[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export function loadGuestProgress(): ProgressEvent[] {
  const reads = readArray<LessonRead>(READS_KEY)
    .filter((read) => read && typeof read.lessonId === 'string' && typeof read.at === 'string'
      && Number.isFinite(Date.parse(read.at)) && Number.isInteger(read.minutes) && read.minutes >= 0)
    .map((read) => ({ ...read, eventId: lessonEventId(read.lessonId, read.at) }))
  const attempts = readArray<QuizAttempt & { eventId?: string }>(ATTEMPTS_KEY)
    .filter((attempt) => attempt && typeof attempt.sectionId === 'string' && typeof attempt.at === 'string'
      && Number.isFinite(Date.parse(attempt.at)) && Number.isInteger(attempt.score)
      && attempt.score >= 0 && attempt.score <= 100 && Number.isInteger(attempt.total)
      && attempt.total > 0 && Number.isInteger(attempt.correct) && attempt.correct >= 0 && attempt.correct <= attempt.total)
    .map((attempt) => ({
      ...attempt,
      eventId: typeof attempt.eventId === 'string' && attempt.eventId
        ? attempt.eventId
        : `quiz:${JSON.stringify([attempt.sectionId, attempt.at, attempt.score, attempt.correct, attempt.total])}`,
    }))
  const checkpoints = readArray<LessonCheckpoint>(CHECKPOINTS_KEY)
    .filter((item) => item && typeof item.checkpointLessonId === 'string' && typeof item.screenId === 'string' && Number.isFinite(Date.parse(item.at)))
    .map((item) => ({ ...item, eventId: `checkpoint:${item.checkpointLessonId}` }))
  return mergeProgress(reads, attempts, checkpoints)
}

export function saveGuestProgress(events: ProgressEvent[]) {
  localStorage.setItem(CHECKPOINTS_KEY, JSON.stringify(events.filter((event) => 'checkpointLessonId' in event)))
  localStorage.setItem(READS_KEY, JSON.stringify(events.filter((event) => 'lessonId' in event)))
  localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(events.filter((event) => 'sectionId' in event)))
}

export function mergeProgress(...logs: ProgressEvent[][]) {
  const events = new Map<string, ProgressEvent>()
  for (const log of logs) {
    for (const event of log) {
      const previous = events.get(event.eventId)
      if (previous && 'checkpointLessonId' in event && Date.parse(previous.at) > Date.parse(event.at)) continue
      events.set(event.eventId, event)
    }
  }
  return [...events.values()].sort((left, right) => Date.parse(left.at) - Date.parse(right.at) || left.eventId.localeCompare(right.eventId))
}

export function accountProgressKey(userId: string) { return `amde_progress:${userId}` }

export function loadAccountProgress(userId: string) {
  return readArray<ProgressEvent>(accountProgressKey(userId))
}

export function saveAccountProgress(userId: string, events: ProgressEvent[]) {
  localStorage.setItem(accountProgressKey(userId), JSON.stringify(events))
}

export function pendingPrefix(userId: string) { return `amde_pending:${userId}:` }

export function loadPendingProgress(userId: string): ProgressEvent[] {
  try {
    const prefix = pendingPrefix(userId)
    return Object.keys(localStorage).filter((key) => key.startsWith(prefix)).flatMap((key) => {
      const value = localStorage.getItem(key)
      return value ? [JSON.parse(value) as ProgressEvent] : []
    })
  } catch {
    return []
  }
}

export function savePendingProgress(userId: string, event: ProgressEvent) {
  const key = pendingPrefix(userId) + event.eventId
  if ('checkpointLessonId' in event) {
    const pending = localStorage.getItem(key)
    if (pending && Date.parse(JSON.parse(pending).at) > Date.parse(event.at)) return
  }
  localStorage.setItem(key, JSON.stringify(event))
}

export function removePendingProgress(userId: string, event: ProgressEvent) {
  const key = pendingPrefix(userId) + event.eventId
  const current = localStorage.getItem(key)
  if (!current) return
  const queued: ProgressEvent = JSON.parse(current)
  if (queued.at !== event.at || ('checkpointLessonId' in queued && (!('checkpointLessonId' in event) || queued.screenId !== event.screenId))) return
  localStorage.removeItem(key)
}
