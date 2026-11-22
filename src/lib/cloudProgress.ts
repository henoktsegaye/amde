import { pageDto, pageSize, type ProgressEvent } from '../data/progressDto'
import { supabase } from './supabase'

export async function syncProgress(userId: string, pending: ProgressEvent[], signal: AbortSignal) {
  if (!supabase) throw new Error('Sign-in is unavailable')
  const { data, error } = await supabase.auth.getSession()
  if (error || data.session?.user.id !== userId) throw new Error('Progress session changed')
  const headers = { Authorization: `Bearer ${data.session.access_token}`, 'Content-Type': 'application/json' }
  for (let i = 0; i < pending.length; i += pageSize) {
    const response = await fetch('/api/progress', { method: 'POST', signal, headers,
      body: JSON.stringify({ events: pending.slice(i, i + pageSize) }),
    })
    if (!response.ok) throw new Error('Could not upload progress')
  }
  const events: ProgressEvent[] = []
  for (const kind of ['events', 'checkpoints']) {
    let cursor: string | null = null
    do {
      const query = new URLSearchParams({ kind })
      if (cursor !== null) query.set('after', cursor)
      const response = await fetch(`/api/progress?${query}`, { headers, signal, cache: 'no-store' })
      if (!response.ok) throw new Error('Could not download progress')
      const page = pageDto.parse(await response.json())
      events.push(...page.events)
      cursor = page.next
    } while (cursor !== null)
  }
  return events
}
