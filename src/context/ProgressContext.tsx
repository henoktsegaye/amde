import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { passingScore } from '../data/learningFlow'
import { toDay, type LessonRead, type QuizAttempt, type QuizDetails, type LessonCheckpoint } from '../data/progressStorage'
import { Progress, type SyncStatus } from '../lib/Progress'
import { useStore } from 'zustand'
import { useAuthUser } from './AuthContext'

// ─── Derivations ───────────────────────────────────────────────────────────────

function computeStreak(reads: LessonRead[], attempts: QuizAttempt[]): number {
  const days = new Set([
    ...reads.map((r) => toDay(r.at)),
    ...attempts.map((a) => toDay(a.at)),
  ])
  const sorted = [...days].sort().reverse() // newest first
  if (!sorted.length) return 0

  const today = toDay(new Date().toISOString())
  const yesterday = toDay(new Date(Date.now() - 86_400_000).toISOString())
  if (sorted[0] !== today && sorted[0] !== yesterday) return 0

  let streak = 0
  let expected = sorted[0]
  for (const day of sorted) {
    if (day === expected) {
      streak++
      const d = new Date(expected + 'T12:00:00Z')
      d.setUTCDate(d.getUTCDate() - 1)
      expected = d.toISOString().slice(0, 10)
    } else {
      break
    }
  }
  return streak
}

function computeXP(reads: LessonRead[], attempts: QuizAttempt[]): number {
  const uniqueLessons = new Set(reads.map((r) => r.lessonId)).size
  const attemptXP = attempts
    .filter((a) => a.score >= passingScore)
    .reduce((sum, a) => sum + Math.floor(a.score / 2), 0)
  return uniqueLessons * 10 + attemptXP
}

export interface WeekDay { label: string; mins: number; today: boolean }

function computeWeeklyMins(reads: LessonRead[], attempts: QuizAttempt[]): WeekDay[] {
  const labels = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
  const now = new Date()
  const dow = now.getUTCDay() // 0=Sun
  const mondayOffset = dow === 0 ? -6 : 1 - dow

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now)
    d.setUTCDate(d.getUTCDate() + mondayOffset + i)
    const dayStr = d.toISOString().slice(0, 10)
    const readMins = reads.filter((r) => toDay(r.at) === dayStr).reduce((s, r) => s + r.minutes, 0)
    const quizMins = attempts.filter((a) => toDay(a.at) === dayStr).length * 5
    return { label: labels[d.getUTCDay()], mins: readMins + quizMins, today: dayStr === toDay(now.toISOString()) }
  })
}

function bestScoresBySection(attempts: QuizAttempt[]): Map<string, number> {
  const m = new Map<string, number>()
  for (const a of attempts) {
    if ((m.get(a.sectionId) ?? -1) < a.score) m.set(a.sectionId, a.score)
  }
  return m
}

// ─── Context ───────────────────────────────────────────────────────────────────

export interface ProgressValue {
  readLessons: string[]
  completedSections: string[]
  attemptedSections: string[]
  bestScores: ReadonlyMap<string, number>
  recentActivity: LessonRead | QuizAttempt | undefined
  streak: number
  xp: number
  weeklyMins: WeekDay[]
  addProgress: Progress['addProgress']
  markLessonRead: (lessonId: string, minutes: number) => void
  recordAttempt: (sectionId: string, score: number, correct: number, total: number, details: QuizDetails) => void
  checkpoints: ReadonlyMap<string, LessonCheckpoint>
  quizAttempts: QuizAttempt[]
  historyReady: boolean
  saveCheckpoint: (lessonId: string, screenId: string) => void
  pendingCount: number
  lastSyncedAt: number
  syncIssue: string | null
  syncStatus: SyncStatus
  storageUnavailable: boolean
  retrySync: () => Promise<void>
  hasGuestProgress: boolean
  importGuestProgress: () => void
}

const Ctx = createContext<ProgressValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const user = useAuthUser()
  if (user === undefined) return <p role="status" style={{ padding: 24 }}>Loading Amde…</p>
  return <ProgressSession key={user?.id ?? 'guest'} userId={user?.id}>{children}</ProgressSession>
}

function ProgressSession({ children, userId }: { children: ReactNode; userId?: string }) {
  const [progress] = useState(() => new Progress(userId))
  useEffect(() => progress.start(), [progress])
  const { events, status, historyReady, storageUnavailable, hasGuestProgress, pendingCount, lastSyncedAt, syncIssue } = useStore(progress.store)

  const stats = useMemo(() => {
    const reads = events.filter((event) => 'lessonId' in event)
    const attempts = events.filter((event) => 'sectionId' in event)
    const best = bestScoresBySection(attempts)
    return {
      readLessons: [...new Set(reads.map((r) => r.lessonId))],
      completedSections: [...best.entries()].filter(([, s]) => s >= passingScore).map(([id]) => id),
      attemptedSections: [...best.keys()],
      bestScores: best,
      recentActivity: events.filter((event) => 'lessonId' in event || 'sectionId' in event).at(-1),
      checkpoints: new Map(events.filter((event) => 'checkpointLessonId' in event).map((event) => [event.checkpointLessonId, event])),
      quizAttempts: attempts,
      streak: computeStreak(reads, attempts),
      xp: computeXP(reads, attempts),
      weeklyMins: computeWeeklyMins(reads, attempts),
    }
  }, [events])

  const value: ProgressValue = {
    ...stats,
    addProgress: progress.addProgress,
    markLessonRead: progress.markLessonRead,
    recordAttempt: progress.recordAttempt,
    saveCheckpoint: progress.saveCheckpoint,
    historyReady,
    syncStatus: status, pendingCount, lastSyncedAt, syncIssue,
    storageUnavailable,
    retrySync: progress.sync,
    hasGuestProgress,
    importGuestProgress: progress.importGuestProgress,
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useProgress(): ProgressValue {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}
