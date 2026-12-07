import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { SignInPage } from '../pages/SignInPage'

const AuthContext = createContext<User | null | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(supabase ? undefined : null)

  useEffect(() => {
    const subscription = supabase?.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    }).data.subscription
    return () => subscription?.unsubscribe()
  }, [])

  const userId = user?.id
  useEffect(() => {
    const client = supabase
    if (!userId || !client) return
    let active = true
    let refreshing = false
    async function refreshProfile() {
      if (refreshing || document.visibilityState !== 'visible') return
      refreshing = true
      try {
        const { data } = await client!.auth.getUser()
        const fresh = data.user
        if (active && fresh && fresh.id === userId) {
          setUser(current => current?.id === userId && (current?.updated_at ?? '') <= (fresh.updated_at ?? '') ? fresh : current)
        }
      } catch { /* The cached profile remains available while offline. */ }
      finally { refreshing = false }
    }
    void refreshProfile()
    window.addEventListener('focus', refreshProfile)
    document.addEventListener('visibilitychange', refreshProfile)
    return () => {
      active = false
      window.removeEventListener('focus', refreshProfile)
      document.removeEventListener('visibilitychange', refreshProfile)
    }
  }, [userId])

  // INITIAL_SESSION fires only after supabase-js finishes any OAuth code exchange in the URL,
  // so the sign-in screen never flashes during the /auth/callback round trip.
  if (user === undefined) return <p role="status" style={{ padding: 24 }}>Loading Amde…</p>
  if (!user) return <SignInPage />

  return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>
}

export function useAuthUser() {
  return useContext(AuthContext)
}
