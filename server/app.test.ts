// @vitest-environment node
/** Hardening of the production app (plan Decision 1): headers, no crash on a thrown error, quiet logs. */
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { SESSION_STARTS_AT } from '../api/webinaire'
import { createApp } from './app'
import { listen, makeDist } from './test-helpers'

let srv: Awaited<ReturnType<typeof listen>>
beforeAll(async () => {
  const app = createApp({
    distPath: makeDist(),
    releaseFile: '/nonexistent',
    extraRoutes: (a) =>
      a.get('/__boom', () => {
        throw new Error('kaboom')
      }),
  })
  srv = await listen(app)
})
afterAll(() => srv.close())

describe('createApp', () => {
  it('does not advertise Express and sends the security headers Vercel/Caddy agree on', async () => {
    const r = await fetch(`${srv.url}/`)
    expect(r.headers.get('x-powered-by')).toBeNull()
    expect(r.headers.get('strict-transport-security')).toBe('max-age=63072000')
    expect(r.headers.get('x-content-type-options')).toBe('nosniff')
    expect(r.headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin')
  })

  it('answers a thrown route error with a JSON 500 and stays up (the old middleware re-threw)', async () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {})
    const r = await fetch(`${srv.url}/__boom`)
    expect(r.status).toBe(500)
    expect((await r.json()).code).toBe('internal')
    const again = await fetch(`${srv.url}/`)
    expect(again.status).toBe(200)
    err.mockRestore()
  })

  it('POST /api/newsletter reaches the handler (handlers are mounted explicitly, never discovered)', async () => {
    const r = await fetch(`${srv.url}/api/newsletter`, {
      method: 'POST',
      body: '{}',
      headers: { 'content-type': 'application/json' },
    })
    // The handler's own refusal, not the adapter's 404 for an unmounted /api path.
    expect(r.status).toBe(400)
    expect((await r.json()).code).toBe('invalid_payload')
    expect((await fetch(`${srv.url}/api/newsletter`)).status).toBe(405)
  })

  // Registration closes at the session start (410), so the payload check is only reached before it:
  // the clock is pinned there, or the test turns red the day the session begins (03/12/2026).
  it('POST /api/webinaire reaches the handler (mounted explicitly in DEFAULT_API)', async () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date(Date.parse(SESSION_STARTS_AT) - 1000))
    const r = await fetch(`${srv.url}/api/webinaire`, {
      method: 'POST',
      body: '{}',
      headers: { 'content-type': 'application/json' },
    }).finally(() => vi.useRealTimers())
    expect(r.status).toBe(400)
    expect((await r.json()).code).toBe('invalid_payload')
    expect((await fetch(`${srv.url}/api/webinaire`)).status).toBe(405)
  })

  it('/api/webinaire-questionnaire is mounted (404 on a malformed token, 405 on PUT)', async () => {
    const r = await fetch(`${srv.url}/api/webinaire-questionnaire?t=abc`)
    expect(r.status).toBe(404)
    const put = await fetch(`${srv.url}/api/webinaire-questionnaire`, { method: 'PUT' })
    expect(put.status).toBe(405)
  })

  it('never logs an API response body', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    await fetch(`${srv.url}/api/contact`, {
      method: 'POST',
      body: '{}',
      headers: { 'content-type': 'application/json' },
    })
    await new Promise((r) => setTimeout(r, 50))
    const logged = log.mock.calls.map((c) => c.join(' ')).join('\n')
    log.mockRestore()
    expect(logged).not.toContain('invalid_payload')
  })
})
