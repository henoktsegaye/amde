import { createStore, type StoreApi } from 'zustand/vanilla'
import {
  accountProgressKey, isGuestProgressKey, lessonEventId, loadAccountProgress, loadGuestProgress,
  loadPendingProgress, mergeProgress, pendingPrefix, removePendingProgress, saveAccountProgress,
  saveGuestProgress, savePendingProgress, type ProgressEvent, type QuizDetails,
} from '../data/progressStorage'
import { syncProgress } from './cloudProgress'

export const syncInterval = 60_000
export const uploadDelay = 1_000
export type SyncStatus = 'guest' | 'syncing' | 'synced' | 'queued' | 'pending'
type ProgressState = {
  lastSyncedAt: number
  pendingCount: number
  syncIssue: string | null
  events: ProgressEvent[]
  hasGuestProgress: boolean
  storageUnavailable: boolean
  historyReady: boolean
  status: SyncStatus
}

export class Progress {
  readonly store: StoreApi<ProgressState>
  private readonly userId?: string
  private readonly exchange: typeof syncProgress
  private readonly queue = new Map<string, ProgressEvent>()
  private timer?: number
  private request?: AbortController
  private inFlight?: Promise<void>
  private started = false
  private lastSync = 0
  private retryDelay = 30_000

  constructor(userId?: string, exchange = syncProgress) {
    this.userId = userId
    this.exchange = exchange
    const guest = loadGuestProgress()
    const pending = userId ? loadPendingProgress(userId) : []
    if (userId) {
      try {
        const last = Number(localStorage.getItem(`amde_synced:${userId}`))
        if (last > 0 && last <= Date.now() && localStorage.getItem(accountProgressKey(userId)) !== null) this.lastSync = last
      } catch { /* In-memory progress remains available. */ }
    }
    this.store = createStore((): ProgressState => ({
      events: userId ? mergeProgress(loadAccountProgress(userId), pending) : guest,
      lastSyncedAt: this.lastSync, pendingCount: pending.length, syncIssue: null,
      hasGuestProgress: guest.length > 0, storageUnavailable: false,
      historyReady: !userId || this.lastSync > 0,
      status: !userId ? 'guest' : !this.lastSync ? 'syncing' : pending.length ? 'queued' : 'synced',
    }))
  }

  start = () => {
    this.started = true
    window.addEventListener('storage', this.onStorage)
    if (this.userId) {
      window.addEventListener('online', this.refresh)
      window.addEventListener('focus', this.onVisible)
      document.addEventListener('visibilitychange', this.onVisible)
      this.refresh()
    }
    return () => {
      window.removeEventListener('storage', this.onStorage)
      this.started = false
      window.removeEventListener('online', this.refresh)
      window.removeEventListener('focus', this.onVisible)
      document.removeEventListener('visibilitychange', this.onVisible)
      window.clearTimeout(this.timer)
      this.request?.abort()
      this.request = undefined
      this.inFlight = undefined
    }
  }

  private refresh = () => { void this.sync() }

  private onVisible = () => {
    if (document.visibilityState === 'visible' || this.store.getState().pendingCount) this.refresh()
  }

  private poll = () => {
    if (document.visibilityState === 'visible' || this.store.getState().pendingCount) this.refresh()
    else this.schedule(syncInterval)
  }

  private schedule(delay: number) {
    window.clearTimeout(this.timer)
    this.timer = window.setTimeout(this.poll, delay)
  }

  private onStorage = ({ key }: StorageEvent) => {
    const id = this.userId
    if (isGuestProgressKey(key)) {
      const guest = loadGuestProgress()
      this.store.setState({ hasGuestProgress: guest.length > 0, ...(!id && { events: guest }) })
    }
    if (!id || (key !== null && key !== accountProgressKey(id) && !key.startsWith(pendingPrefix(id)))) return
    const pending = mergeProgress(loadPendingProgress(id), [...this.queue.values()])
    if (pending.length && !this.store.getState().pendingCount && !this.request) this.schedule(uploadDelay)
    this.store.setState(state => ({ events: mergeProgress(state.events, loadAccountProgress(id), pending),
      pendingCount: pending.length,
      status: state.status === 'synced' && pending.length ? 'queued' : state.status === 'queued' && !pending.length ? 'synced' : state.status,
    }))
  }

  addProgress = (event: ProgressEvent) => {
    const state = this.store.getState()
    const existing = state.events.find(item => item.eventId === event.eventId)
    if (existing && (!('checkpointLessonId' in existing && 'checkpointLessonId' in event)
      || existing.screenId === event.screenId || Date.parse(existing.at) > Date.parse(event.at))) return
    const id = this.userId
    const events = mergeProgress(state.events, id ? [] : loadGuestProgress(), [event])
    const hadPending = state.pendingCount > 0
    if (id) this.queue.set(event.eventId, event)
    let storageUnavailable = state.storageUnavailable
    try {
      if (id) savePendingProgress(id, event)
      else { saveGuestProgress(events); storageUnavailable = false }
    } catch { storageUnavailable = true }
    this.store.setState({ events, storageUnavailable, ...(id && {
      pendingCount: mergeProgress(loadPendingProgress(id), [...this.queue.values()]).length,
      status: state.status === 'synced' ? 'queued' : state.status,
    }) })
    if (id && !hadPending && !this.request && this.started) this.schedule(uploadDelay)
  }

  markLessonRead = (lessonId: string, minutes: number) => {
    const at = new Date().toISOString()
    this.addProgress({ eventId: lessonEventId(lessonId, at), lessonId, minutes, at })
  }

  recordAttempt = (sectionId: string, score: number, correct: number, total: number, details: QuizDetails) => {
    this.addProgress({ eventId: `quiz:${crypto.randomUUID()}`, sectionId, score, correct, total, details, at: new Date().toISOString() })
  }

  saveCheckpoint = (lessonId: string, screenId: string) => {
    this.addProgress({ eventId: `checkpoint:${lessonId}`, checkpointLessonId: lessonId, screenId, at: new Date().toISOString() })
  }

  importGuestProgress = () => {
    if (!this.userId) return
    const guest = loadGuestProgress()
    try {
      for (const event of guest) savePendingProgress(this.userId, event)
      saveGuestProgress([])
      this.store.setState({ events: mergeProgress(this.store.getState().events, guest), hasGuestProgress: false, pendingCount: loadPendingProgress(this.userId).length, status: 'queued' })
      void this.sync()
    } catch { this.store.setState({ storageUnavailable: true }) }
  }

  sync = () => {
    if (this.inFlight) return this.inFlight
    const run = this.exchangeProgress()
    this.inFlight = run
    void run.finally(() => { if (this.inFlight === run) this.inFlight = undefined })
    return run
  }

  private exchangeProgress = async () => {
    const id = this.userId
    if (!id || this.request) return
    window.clearTimeout(this.timer)
    if (navigator.onLine === false) {
      this.store.setState({ status: 'pending', historyReady: true, syncIssue: 'Offline. Sync resumes when this device reconnects.' })
      return
    }
    const request = new AbortController()
    this.request = request
    const snapshot = new Map(this.queue)
    const pending = mergeProgress(loadPendingProgress(id), [...snapshot.values()])
    this.store.setState({ status: 'syncing' })
    try {
      const signal = AbortSignal.any([request.signal, AbortSignal.timeout(45_000)])
      const cloud = await this.exchange(id, pending, signal)
      if (request.signal.aborted) return
      const cached = loadAccountProgress(id)
      const acknowledged = new Map(mergeProgress(pending, cloud).map(event => [event.eventId, event]))
      for (const event of cached) {
        const remote = acknowledged.get(event.eventId)
        if (!remote || ('checkpointLessonId' in event && Date.parse(event.at) > Date.parse(remote.at))) {
          const queued = this.queue.get(event.eventId)
          if (!queued || Date.parse(queued.at) < Date.parse(event.at)) this.queue.set(event.eventId, event)
        }
      }
      const confirmed = mergeProgress(cached, pending, cloud)
      this.lastSync = Date.now()
      let storageUnavailable = false
      try {
        saveAccountProgress(id, confirmed)
        for (const event of pending) removePendingProgress(id, event)
        localStorage.setItem(`amde_synced:${id}`, String(this.lastSync))
      } catch { storageUnavailable = true }
      for (const [key, event] of snapshot) {
        if (this.queue.get(key) === event) this.queue.delete(key)
      }
      const remaining = mergeProgress(loadPendingProgress(id), [...this.queue.values()])
      this.store.setState(state => ({ events: mergeProgress(state.events, confirmed, remaining),
        status: remaining.length ? 'queued' : 'synced', storageUnavailable, historyReady: true,
        pendingCount: remaining.length, lastSyncedAt: this.lastSync, syncIssue: null,
      }))
      this.retryDelay = 30_000
      if (this.started) this.schedule(remaining.length ? uploadDelay : syncInterval)
    } catch (error) {
      if (request.signal.aborted) return
      this.store.setState({ status: 'pending', historyReady: true,
        syncIssue: error instanceof Error ? error.message : 'Could not reach progress sync.',
      })
      if (this.started) this.schedule(this.retryDelay)
      this.retryDelay = Math.min(syncInterval, this.retryDelay * 2)
    } finally {
      if (this.request === request) {
        this.request = undefined
      }
    }
  }
}
