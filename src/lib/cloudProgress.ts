import { pageDto, pageSize, type ProgressEvent } from '../data/progressDto'
import { supabase } from './supabase'

function checkResponse(response: Response) {
  if (response.ok) return
  if (response.status === 401) throw new Error('Your sign-in expired. Sign in again with the same account to sync.')
  if (response.status === 400) throw new Error('The server could not accept this progress batch. Your changes are still queued.')
  throw new Error('The progress service is unavailable. Atlas will retry automatically.')
}

export async function syncProgress(userId: string, pending: ProgressEvent[], signal: AbortSignal) {
  if (!supabase) throw new Error('Sign-in is unavailable')
  const { data, error } = await supabase.auth.getSession()
  if (error || data.session?.user.id !== userId) throw new Error('Progress session changed')
  const headers = { Authorization: `Bearer ${data.session.access_token}`, 'Content-Type': 'application/json' }
  for (let i = 0; i < pending.length; i += pageSize) {
    const response = await fetch('/api/progress', { method: 'POST', signal, headers,
      body: JSON.stringify({ events: pending.slice(i, i + pageSize) }),
    })
    checkResponse(response)
  }
  const events: ProgressEvent[] = []
  for (const kind of ['events', 'checkpoints']) {
    let cursor: string | null = null
    do {
      const query = new URLSearchParams({ kind })
      if (cursor !== null) query.set('after', cursor)
      const response = await fetch(`/api/progress?${query}`, { headers, signal, cache: 'no-store' })
      checkResponse(response)
      const page = pageDto.parse(await response.json())
      events.push(...page.events)
      cursor = page.next
    } while (cursor !== null)
  }
  return events
}
