import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useAuthUser } from '../context/AuthContext'
import { learnerSettings } from '../data/learnerSettings'
import { supabase } from '../lib/supabase'
import './AccountPage.css'

export function SettingsPage() {
  const user = useAuthUser()
  const saved = learnerSettings(user)
  const [draft, setDraft] = useState<Partial<{ name: string; weeklyGoal: string; revealAnswers: boolean }>>({})
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!user || !supabase || busy) return
    const data: Record<string, string | number | boolean> = {}
    if (draft.name !== undefined) {
      if (!draft.name.trim()) { setMessage('Enter a name with at least one visible character.'); return }
      data.atlas_display_name = draft.name.trim()
    }
    if (draft.weeklyGoal !== undefined) data.atlas_weekly_minutes = Number(draft.weeklyGoal)
    if (draft.revealAnswers !== undefined) data.atlas_review_reveal = draft.revealAnswers
    setBusy(true)
    setMessage('')
    try {
      const { error } = await supabase.auth.updateUser({ data })
      if (error) throw error
      setDraft({})
      setMessage('Settings saved to your account.')
    } catch {
      setMessage('Could not save settings. Your edits are still here. Check your connection and try again.')
    } finally { setBusy(false) }
  }
  return <div className="account-page"><div className="account-content">
    <Link className="account-back" to="/">← Learn</Link>
    <section className="account-card"><h1>Settings</h1>
      <p>{user?.email}</p>
      <form className="account-form" onSubmit={save}>
        <label>Display name<input maxLength={64} autoComplete="nickname" value={draft.name ?? saved.name}
          placeholder="What should Atlas call you?" disabled={busy} onChange={e => { setMessage(''); setDraft({ ...draft, name: e.target.value }) }} /></label>
        <label>Weekly study goal (minutes)<input type="number" min={5} max={10080} step={1} required
          value={draft.weeklyGoal ?? saved.weeklyGoal} disabled={busy} onChange={e => { setMessage(''); setDraft({ ...draft, weeklyGoal: e.target.value }) }} /></label>
        <label>Quiz review answers<select disabled={busy} value={(draft.revealAnswers ?? saved.revealAnswers) ? 'show' : 'recall'}
          onChange={e => { setMessage(''); setDraft({ ...draft, revealAnswers: e.target.value === 'show' }) }}>
          <option value="recall">Hide until I reveal the answer</option><option value="show">Show answers and explanations immediately</option>
        </select></label>
        <button className="account-primary" disabled={busy || !Object.keys(draft).length} type="submit">{busy ? 'Saving…' : 'Save settings'}</button>
      </form>
      <span role="status">{message}</span>
      <Link className="account-secondary" to="/account">Account and sync status</Link>
    </section>
  </div></div>
}
