import { useEffect, useState, type ReactNode } from 'react'
import { useStore } from 'zustand'
import { Link } from 'react-router-dom'
import { Sunrise, Timer } from 'lucide-react'
import { clock, dayKey, finishTimer, modes, remaining, type DayState } from './model'
import { Context, createDayStore, useDay, useNow } from './useDay'
import './day.css'

export function DayProvider({ userId, children }: { userId: string; children: ReactNode }) {
  const key = 'amde:my-day:1:' + userId
  const [store] = useState(() => createDayStore(key))
  const end = useStore(store, s => s.data.end)
  useEffect(() => {
    function sync(e: StorageEvent) {
      if (e.key === key || e.key === null) store.getState().refresh()
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [key, store])
  useEffect(() => {
    if (!end) return
    function finish() {
      const { data, update } = store.getState()
      const next = finishTimer(data, Date.now())
      if (next !== data) update(next)
    }
    const id = window.setTimeout(finish, Math.max(0, end - Date.now()))
    window.addEventListener('focus', finish)
    return () => { clearTimeout(id); window.removeEventListener('focus', finish) }
  }, [end, store])
  return <Context.Provider value={store}>{children}</Context.Provider>
}

export function DayLink() {
  const { data } = useDay()
  const now = useNow()
  return <Link className="day-link" to="/my-day">
    <Sunrise size={19} aria-hidden="true" />
    {data.started === dayKey(new Date(now)) ? 'My Day' : 'Start day'}
  </Link>
}

export function SessionIndicator() {
  const { data } = useDay()
  return data.end ? <LiveSession data={data} /> : null
}

function LiveSession({ data }: { data: DayState }) {
  const now = useNow()
  const seconds = remaining(data, now)
  const mode = modes[data.mode]
  if (!seconds) return null
  return (
    <Link className="session-indicator" to="/my-day/focus" title="Return to timer"
      aria-label={mode + ' · ' + clock(seconds) + ' remaining. Return to timer'}>
      <Timer size={16} aria-hidden="true" />
      <span>{mode}</span>
      <strong>{clock(seconds)}</strong>
    </Link>
  )
}
