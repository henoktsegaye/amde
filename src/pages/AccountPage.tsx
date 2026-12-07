import { useState } from 'react'
import { ArrowLeft, Cloud, LogOut } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { useAuthUser } from '../context/AuthContext'
import { useProgress } from '../context/ProgressContext'
import { supabase } from '../lib/supabase'
import './AccountPage.css'

export function AccountPage({ callback = false }: { callback?: boolean }) {
  const user = useAuthUser()
  const { hasGuestProgress, importGuestProgress, retrySync, storageUnavailable, syncStatus, pendingCount, lastSyncedAt, syncIssue } = useProgress()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [callbackError] = useState(() => {
    if (!callback) return false
    return ['error', 'error_code', 'error_description'].some((key) =>
      new URLSearchParams(window.location.search).has(key) || new URLSearchParams(window.location.hash.slice(1)).has(key),
    )
  })

  async function authenticate() {
    if (!supabase) return
    setBusy(true)
    setError(null)
    try {
      if (user && pendingCount && navigator.onLine) await retrySync()
      const result = user
        ? await supabase.auth.signOut({ scope: 'local' })
        : await supabase.auth.signInWithOAuth({
            provider: 'google', options: { redirectTo: `${window.location.origin}/auth/callback` },
          })
      if (result.error) throw result.error
    } catch {
      setError(user ? 'Couldn’t sign out. Try again.' : 'Couldn’t start Google sign-in. Try again.')
      setBusy(false)
    }
  }

  if (callback && user && !callbackError) return <Navigate to="/account" replace />

  return (
    <div className="account-page">
      <div className="account-content">
        <Link className="account-back" to="/"><ArrowLeft size={17} aria-hidden="true" /> Back to Learn</Link>
        <div className="account-card">
          <span className="account-icon"><Cloud size={25} aria-hidden="true" /></span>
          <h1>{user ? 'Your account' : 'Save your progress'}</h1>
          {user ? (
            <>
              <p className="account-email">{user.email}</p>
              <Link className="account-secondary" to="/settings">Learning settings</Link>
              <p className="account-sync" role="status">
                {syncStatus === 'syncing' ? 'Syncing progress…' : syncStatus === 'queued' ? 'Saving your latest progress…' : syncStatus === 'pending' ? syncIssue : 'Progress is synced to your account.'}
              </p>
              <p>{pendingCount > 0 ? `${pendingCount} pending ${pendingCount === 1 ? 'change' : 'changes'} on this device. ` : ''}{lastSyncedAt ? 'Last successful sync: ' + new Date(lastSyncedAt).toLocaleString() : 'Waiting for the first successful sync.'}</p>
              {syncStatus !== 'syncing' && <button className="account-secondary" type="button" onClick={retrySync}>{syncStatus === 'pending' ? 'Retry sync' : 'Sync now'}</button>}
              {hasGuestProgress && (
                <section className="account-import">
                  <h2>Progress on this browser</h2>
                  <p>Add the lessons and quiz attempts saved as a guest to this account.</p>
                  <button className="account-secondary" type="button" onClick={importGuestProgress}>Import guest progress</button>
                </section>
              )}
              <button className="account-secondary" type="button" disabled={busy || (storageUnavailable && syncStatus !== 'synced')} onClick={() => void authenticate()}>
                <LogOut size={16} aria-hidden="true" /> {busy ? 'Signing out…' : 'Sign out'}
              </button>
            </>
          ) : (
            <>
              <p>Sign in to pick up your lessons and quiz progress on any device. You can also keep learning as a guest on this browser.</p>
              {supabase ? (
                <button className="account-primary" type="button" disabled={busy} onClick={() => void authenticate()}>
                  {busy ? 'Opening Google…' : 'Continue with Google'}
                </button>
              ) : <p role="status">Sign-in is currently unavailable. Guest progress is stored on this browser.</p>}
            </>
          )}
          {storageUnavailable && <p className="account-error" role="alert">Browser storage is unavailable. {user ? 'Keep this tab open until sync completes.' : 'Progress in this tab may be lost when you leave.'}</p>}
          {(error || (callback && (!user || callbackError))) && <p className="account-error" role="alert">{error || 'Google sign-in couldn’t be completed. Try again from the account page.'}</p>}
          {callback && callbackError && user && <Link className="account-secondary" to="/account" replace>Back to account</Link>}
        </div>
      </div>
    </div>
  )
}
