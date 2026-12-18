import { createContext, useContext, useEffect, useState } from 'react'
import { createStore, useStore } from 'zustand'
import { initial, type DayState } from './model'

export function createDayStore(key: string) {
  function load() {
    try {
      return { data: { ...initial, ...JSON.parse(localStorage.getItem(key) ?? '{}') } as DayState, failed: false }
    } catch { return { data: initial, failed: true } }
  }
  const store = createStore(() => ({
    ...load(),
    update(patch: Partial<DayState>) {
      const data: DayState = { ...store.getState().data, ...patch }
      let failed = false
      try { localStorage.setItem(key, JSON.stringify(data)) } catch { failed = true }
      store.setState({ data, failed })
    },
    refresh() { store.setState(load()) },
  }))
  return store
}

export const Context = createContext<ReturnType<typeof createDayStore> | null>(null)
export function useDay() {
  return useStore(useContext(Context)!)
}

export function useNow() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}
