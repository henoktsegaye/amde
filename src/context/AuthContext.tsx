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

  // INITIAL_SESSION fires only after supabase-js finishes any OAuth code exchange in the URL,
  // so the sign-in screen never flashes during the /auth/callback round trip.
  if (user === undefined) return <p role="status" style={{ padding: 24 }}>Loading Amde…</p>
  if (!user) return <SignInPage />

  return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>
}

export function useAuthUser() {
  return useContext(AuthContext)
}
