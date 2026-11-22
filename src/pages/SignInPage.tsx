import { useState, type FormEvent } from 'react'
import { Cloud } from 'lucide-react'
import { supabase } from '../lib/supabase'
import './AccountPage.css'

type Mode = 'sign-in' | 'sign-up'

function callbackError() {
  const params = [new URLSearchParams(window.location.search), new URLSearchParams(window.location.hash.slice(1))]
  return params.map((p) => p.get('error_description')).find(Boolean) ?? null
}

export function SignInPage() {
  const [mode, setMode] = useState<Mode>('sign-in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(callbackError)
  const [notice, setNotice] = useState<string | null>(null)

  if (!supabase) {
    return (
      <div className="account-page">
        <div className="account-content">
          <div className="account-card">
            <h1>Sign-in unavailable</h1>
            <p role="status">Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local, then restart the dev server.</p>
          </div>
        </div>
      </div>
    )
  }
  const client = supabase

  async function submit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    setNotice(null)
    const credentials = { email: email.trim(), password }
    const { data, error } = mode === 'sign-in'
      ? await client.auth.signInWithPassword(credentials)
      : await client.auth.signUp({ ...credentials, options: { emailRedirectTo: `${window.location.origin}/auth/callback` } })
    setBusy(false)
    if (error) return setError(error.message)
    // With email confirmation on, signUp returns a user but no session until the link is clicked.
    if (mode === 'sign-up' && !data.session) {
      setNotice(`Check ${credentials.email} for a confirmation link, then sign in.`)
      setMode('sign-in')
      setPassword('')
    }
  }

  async function google() {
    setBusy(true)
    setError(null)
    const { error } = await client.auth.signInWithOAuth({
      provider: 'google', options: { redirectTo: `${window.location.origin}/auth/callback` },
    })
    if (error) {
      setError('Couldn’t start Google sign-in. Try again.')
      setBusy(false)
    }
  }

  const signingIn = mode === 'sign-in'

  return (
    <div className="account-page">
      <div className="account-content">
        <div className="account-card">
          <span className="account-icon"><Cloud size={25} aria-hidden="true" /></span>
          <h1>{signingIn ? 'Sign in to Amde' : 'Create your account'}</h1>
          <p>Your lessons and quiz progress follow you to any device.</p>

          <form className="account-form" onSubmit={(e) => void submit(e)}>
            <label>
              Email
              <input type="email" name="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label>
              Password
              <input type="password" name="password" autoComplete={signingIn ? 'current-password' : 'new-password'} required minLength={6}
                value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>
            <button className="account-primary" type="submit" disabled={busy}>
              {busy ? 'Please wait…' : signingIn ? 'Sign in' : 'Create account'}
            </button>
          </form>

          {notice && <p role="status">{notice}</p>}
          {error && <p className="account-error" role="alert">{error}</p>}

          <div className="account-divider" aria-hidden="true">or</div>
          <button className="account-secondary bg-gray-50 account-wide" type="button" disabled={
            // temporary disable google loing
            busy || true} onClick={() => void google()}>
            Continue with Google
          </button>

          <p className="account-switch">
            {signingIn ? 'New here?' : 'Already have an account?'}{' '}
            <button type="button" onClick={() => { setMode(signingIn ? 'sign-up' : 'sign-in'); setError(null); setNotice(null) }}>
              {signingIn ? 'Create an account' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
