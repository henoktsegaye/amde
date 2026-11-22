import { createStore, type StoreApi } from 'zustand/vanilla'
import {
  accountProgressKey, isGuestProgressKey, lessonEventId, loadAccountProgress, loadGuestProgress,
  loadPendingProgress, mergeProgress, pendingPrefix, removePendingProgress, saveAccountProgress,
  saveGuestProgress, savePendingProgress, type ProgressEvent, type QuizDetails,
} from '../data/progressStorage'
import { syncProgress } from './cloudProgress'

export const syncInterval = 2 * 60 * 60 * 1000
export type SyncStatus = 'guest' | 'syncing' | 'synced' | 'queued' | 'pending'
type ProgressState = {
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
  private syncAfterRequest = false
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
      hasGuestProgress: guest.length > 0, storageUnavailable: false,
      historyReady: !userId || this.lastSync > 0,
      status: !userId ? 'guest' : !this.lastSync ? 'syncing' : pending.length ? 'queued' : 'synced',
    }))
  }

  start = () => {
    window.addEventListener('storage', this.onStorage)
    if (this.userId) {
      window.addEventListener('online', this.checkDue)
      document.addEventListener('visibilitychange', this.onVisible)
      this.checkDue()
    }
    return () => {
      window.removeEventListener('storage', this.onStorage)
      window.removeEventListener('online', this.checkDue)
      document.removeEventListener('visibilitychange', this.onVisible)
      window.clearTimeout(this.timer)
      this.request?.abort()
      this.request = undefined
      this.syncAfterRequest = false
    }
  }

  private onVisible = () => { if (document.visibilityState === 'visible') this.checkDue() }

  private checkDue = () => {
    const remaining = this.lastSync + syncInterval - Date.now()
    if (remaining <= 0 || this.store.getState().status === 'pending') void this.sync()
    else this.schedule(remaining)
  }

  private schedule(delay: number) {
    window.clearTimeout(this.timer)
    this.timer = window.setTimeout(this.sync, delay)
  }

  private onStorage = ({ key }: StorageEvent) => {
    const id = this.userId
    if (isGuestProgressKey(key)) {
      const guest = loadGuestProgress()
      this.store.setState({ hasGuestProgress: guest.length > 0, ...(!id && { events: guest }) })
    }
    if (!id || (key !== null && key !== accountProgressKey(id) && !key.startsWith(pendingPrefix(id)))) return
    const pending = mergeProgress(loadPendingProgress(id), [...this.queue.values()])
    this.store.setState(state => ({ events: mergeProgress(state.events, loadAccountProgress(id), pending),
      status: state.status === 'synced' && pending.length ? 'queued' : state.status === 'queued' && !pending.length ? 'synced' : state.status,
    }))
  }

  addProgress = (event: ProgressEvent) => {
    const state = this.store.getState()
    const existing = state.events.find(item => item.eventId === event.eventId)
    if (existing && (!('checkpointLessonId' in existing && 'checkpointLessonId' in event)
      || existing.screenId === event.screenId || existing.at > event.at)) return
    const id = this.userId
    const events = mergeProgress(state.events, id ? [] : loadGuestProgress(), [event])
    if (id) this.queue.set(event.eventId, event)
    let storageUnavailable = state.storageUnavailable
    try {
      if (id) savePendingProgress(id, event)
      else { saveGuestProgress(events); storageUnavailable = false }
    } catch { storageUnavailable = true }
    this.store.setState({ events, storageUnavailable, ...(id && state.status === 'synced' && { status: 'queued' as const }) })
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
      this.store.setState({ events: mergeProgress(this.store.getState().events, guest), hasGuestProgress: false, status: 'queued' })
      if (this.request) this.syncAfterRequest = true
      else void this.sync()
    } catch { this.store.setState({ storageUnavailable: true }) }
  }

  sync = async () => {
    const id = this.userId
    if (!id || this.request) return
    window.clearTimeout(this.timer)
    if (navigator.onLine === false) {
      this.store.setState({ status: 'pending', historyReady: true })
      return
    }
    const request = new AbortController()
    this.request = request
    const snapshot = new Map(this.queue)
    const pending = mergeProgress(loadPendingProgress(id), [...snapshot.values()])
    this.store.setState({ status: 'syncing' })
    try {
      const cloud = await this.exchange(id, pending, request.signal)
      if (request.signal.aborted) return
      const confirmed = mergeProgress(loadAccountProgress(id), pending, cloud)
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
      }))
      this.retryDelay = 30_000
      this.schedule(this.syncAfterRequest ? 0 : syncInterval)
    } catch {
      if (request.signal.aborted) return
      this.store.setState({ status: 'pending', historyReady: true })
      this.schedule(this.retryDelay)
      this.retryDelay = Math.min(syncInterval, this.retryDelay * 2)
    } finally {
      if (this.request === request) {
        this.request = undefined
        this.syncAfterRequest = false
      }
    }
  }
}
