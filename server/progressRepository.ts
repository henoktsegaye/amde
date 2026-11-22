import { Prisma, PrismaClient, type LearningProgress } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { pageSize, quizDetailsDto, type ProgressEvent } from '../src/data/progressDto.js'

let db: PrismaClient | undefined

export function asProgressUser<T>(userId: string, run: (tx: Prisma.TransactionClient) => Promise<T>) {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required')
  db ??= new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, max: 1 }) })
  return db.$transaction(async tx => {
    await tx.$executeRaw`SET LOCAL ROLE authenticated`
    await tx.$queryRaw`SELECT set_config('request.jwt.claim.sub', ${userId}, true)`
    return run(tx)
  })
}

function fromRow(row: LearningProgress): ProgressEvent {
  const base = { eventId: row.eventId, at: row.recordedAt.toISOString() }
  if (row.lessonId !== null && row.minutes !== null) return { ...base, lessonId: row.lessonId, minutes: row.minutes }
  if (row.sectionId === null || row.score === null || row.correct === null || row.total === null) throw new Error('Invalid progress row')
  const details = quizDetailsDto.safeParse(row.quizDetails)
  return { ...base, sectionId: row.sectionId, score: row.score, correct: row.correct, total: row.total,
    ...(details.success && { details: details.data }),
  }
}

export async function readPage(tx: Prisma.TransactionClient, userId: string, kind: 'events' | 'checkpoints', after: string | null) {
  const key = after === null ? undefined : { gt: after }
  if (kind === 'events') {
    const rows = await tx.learningProgress.findMany({ where: { userId, eventId: key }, orderBy: { eventId: 'asc' }, take: pageSize })
    return { events: rows.map(fromRow), next: rows.length === pageSize ? rows[rows.length - 1].eventId : null }
  }
  const rows = await tx.lessonCheckpoint.findMany({ where: { userId, lessonId: key }, orderBy: { lessonId: 'asc' }, take: pageSize })
  return { events: rows.map(row => ({ eventId: `checkpoint:${row.lessonId}`, at: row.updatedAt.toISOString(),
    checkpointLessonId: row.lessonId, screenId: row.screenId })), next: rows.length === pageSize ? rows[rows.length - 1].lessonId : null }
}

export async function writeBatch(tx: Prisma.TransactionClient, userId: string, events: ProgressEvent[]) {
  const rows: Prisma.LearningProgressCreateManyInput[] = []
  const checkpoints = new Map<string, Extract<ProgressEvent, { checkpointLessonId: string }>>()
  for (const event of events) {
    if ('checkpointLessonId' in event) {
      const previous = checkpoints.get(event.checkpointLessonId)
      if (!previous || Date.parse(event.at) >= Date.parse(previous.at)) checkpoints.set(event.checkpointLessonId, event)
      continue
    }
    const base = { userId, eventId: event.eventId, recordedAt: new Date(event.at) }
    rows.push('lessonId' in event ? { ...base, lessonId: event.lessonId, minutes: event.minutes }
      : { ...base, sectionId: event.sectionId, score: event.score, correct: event.correct, total: event.total, quizDetails: event.details })
  }
  if (rows.length) await tx.learningProgress.createMany({ data: rows, skipDuplicates: true })
  if (checkpoints.size) {
    const values = Array.from(checkpoints.values(), item => Prisma.sql`(${userId}::uuid, ${item.checkpointLessonId}, ${item.screenId}, ${new Date(item.at)}::timestamptz)`)
    // A stale update skipped by the database trigger legitimately returns zero rows.
    await tx.$executeRaw`INSERT INTO public.lesson_checkpoints (user_id, lesson_id, screen_id, updated_at)
      VALUES ${Prisma.join(values)} ON CONFLICT (user_id, lesson_id) DO UPDATE
      SET screen_id = excluded.screen_id, updated_at = excluded.updated_at`
  }
}
