import type { IncomingMessage, ServerResponse } from 'node:http'
import { createClient } from '@supabase/supabase-js'
import { uploadDto } from '../src/data/progressDto.js'
import { asProgressUser, readPage, writeBatch } from '../server/progressRepository.js'

import { readDataApi, writeDataApi } from '../server/supabaseProgress.js'

type Request = IncomingMessage & { body?: unknown }

async function readBody(request: Request) {
  if (request.body !== undefined) return typeof request.body === 'string' ? JSON.parse(request.body) : request.body
  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of request) {
    const buffer = Buffer.from(chunk)
    size += buffer.length
    if (size > 4_000_000) throw new Error('Batch too large')
    chunks.push(buffer)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

export default async function progress(request: Request, response: ServerResponse) {
  response.setHeader('Cache-Control', 'private, no-store')
  response.setHeader('Content-Type', 'application/json')
  const send = (status: number, data?: unknown) => response.writeHead(status).end(JSON.stringify(data))
  if (request.method !== 'GET' && request.method !== 'POST') {
    response.setHeader('Allow', 'GET, POST')
    return send(405, { error: 'Method not allowed' })
  }
  const token = request.headers.authorization?.match(/^Bearer (\S+)$/i)?.[1]
  if (!token) return send(401, { error: 'Sign in to sync progress' })
  try {
    const auth = createClient(process.env.VITE_SUPABASE_URL!, process.env.VITE_SUPABASE_PUBLISHABLE_KEY!, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    })
    const { data, error } = await auth.auth.getUser(token)
    if (error || !data.user) return send(error && (error.status ?? 500) >= 500 ? 503 : 401, { error: 'Could not verify session' })
    const userId = data.user.id
    if (request.method === 'POST') {
      const batch = uploadDto.safeParse(await readBody(request).catch(() => undefined))
      if (!batch.success) return send(400, { error: 'Invalid progress batch' })
      if (process.env.DATABASE_URL) await asProgressUser(userId, tx => writeBatch(tx, userId, batch.data.events))
      else await writeDataApi(auth, userId, batch.data.events)
      return send(204)
    }
    const query = new URL(request.url ?? '/', 'http://localhost').searchParams
    const kind = query.get('kind')
    if (kind !== 'events' && kind !== 'checkpoints') return send(400, { error: 'Invalid progress collection' })
    const after = query.get('after')
    const page = process.env.DATABASE_URL ? await asProgressUser(userId, tx => readPage(tx, userId, kind, after))
      : await readDataApi(auth, userId, kind, after)
    return send(200, page)
  } catch (error) {
    console.error('Progress sync failed', error instanceof Error ? error.name : 'Unknown error')
    return send(503, { error: 'Progress sync unavailable' })
  }
}
