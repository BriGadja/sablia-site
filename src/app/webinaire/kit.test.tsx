import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { KIT, KIT_BOOKING_URL } from '@/content/webinaire'
import KitPage, { metadata } from './kit/page'

/**
 * `/webinaire/kit` (QR code of the closing slide, Brice 02/12): one door (the 30-minute call, UTM
 * `utm_content=kit`), then a VISIBLE skip link to the documents; everything sits in the static HTML,
 * no form, no gate, no price, no programme.
 */
vi.mock('@/lib/analytics', () => ({ track: vi.fn() }))

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('/webinaire/kit: the static HTML', () => {
  const html = renderToString(<KitPage />)
  const body = text(html)

  it('is noindex with its own canonical', () => {
    expect(JSON.stringify(metadata.robots)).toMatch(/"index":false/)
    expect(String(metadata.alternates?.canonical)).toMatch(/\/webinaire\/kit$/)
  })

  it('has one h1, the booking button first and the skip link to #documents', () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(body).toContain(KIT.title)
    expect(body.indexOf(KIT.booking)).toBeLessThan(body.indexOf(KIT.skip.label))
    expect(html).toContain(`href="#documents"`)
    expect(html).toContain('id="documents"')
  })

  it('carries every file grouped by demo, the four prompts with a copy button each, the four rules and the ownership line', () => {
    const groups = KIT.documents.groups
    expect(groups.map((g) => g.key)).toEqual(['demo-1', 'demo-2', 'demo-3', 'demo-4'])
    for (const g of groups) {
      expect(body).toContain(text(g.title))
      expect(body).toContain(text(g.line))
      for (const f of g.files) expect(html).toContain(`href="${f.file}" download=""`)
    }
    expect(html).not.toMatch(/doc-3-cctp-dpgf-lot-05|doc-4-offres-lot-05/)
    expect(groups[2].files.map((f) => f.file.split('.').pop())).toEqual(['docx', 'pdf', 'xlsx'])
    expect(groups[3].files).toHaveLength(6)
    for (const p of KIT.prompts.items) expect(body).toContain(text(p.text))
    expect(html.match(/class="wbn-copy"/g)).toHaveLength(KIT.prompts.items.length)
    expect(KIT.prompts.items).toHaveLength(6)
    for (const f of KIT.documents.all.files) expect(html).toContain(`href="${f.file}" download=""`)
    for (const r of KIT.rules.items) expect(body).toContain(text(r))
    expect(body).toContain('à qui appartient ce fichier ?')
  })

  it('updates prompts 3 and 4 to the rebuilt demos (slides 8 and 10)', () => {
    const third = KIT.prompts.items.find((p) => p.key === 'ecarts')
    const fourth = KIT.prompts.items.find((p) => p.key === 'offres')
    expect(third?.text).toMatch(
      /Écris une ligne par écart dans l'onglet Questions à la maîtrise d'œuvre\.$/,
    )
    expect(fourth?.text).toMatch(
      /^Voici cinq offres pour le lot 05, dans cinq formats différents\./,
    )
    expect(fourth?.text).toContain('critères du dossier de consultation')
  })

  it('has no form, no email field, no price and no other offer', () => {
    expect(html).not.toMatch(/<form|type="email"|<input/)
    expect(body).not.toMatch(/€|\bprix\b|tarif|programme|\bformations?\b|responsable IA/i)
  })

  it('serves every file as a real file under public/: PDF magic for .pdf, zip magic for .docx and .xlsx', () => {
    for (const g of [...KIT.documents.groups, KIT.documents.all]) {
      for (const f of g.files) {
        const bytes = readFileSync(join(process.cwd(), 'public', f.file))
        const magic = f.file.endsWith('.pdf') ? '%PDF-' : 'PK\u0003\u0004'
        expect([f.file, bytes.subarray(0, magic.length).toString('latin1')]).toEqual([
          f.file,
          magic,
        ])
      }
    }
  })
})

describe('/webinaire/kit: the buttons', () => {
  it('books on the webinar Calendly with the kit UTM', async () => {
    expect(KIT_BOOKING_URL).toBe(
      'https://calendly.com/brice-gachadoat/echange-30-minutes?utm_source=webinaire&utm_medium=qr&utm_campaign=webinaire-2026-12-03&utm_content=kit',
    )
    const open = vi.fn()
    vi.stubGlobal('open', open)
    render(<KitPage />)
    const user = userEvent.setup()
    await user.click(screen.getAllByRole('button', { name: KIT.booking })[0])
    expect(open.mock.calls[0]?.[0]).toBe(KIT_BOOKING_URL)
  })

  it('copies the exact prompt and says « Copié »', async () => {
    const writeText = vi.fn(async () => {})
    render(<KitPage />)
    const user = userEvent.setup()
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    const first = KIT.prompts.items[0]
    await user.click(
      screen.getByRole('button', { name: `${KIT.prompts.copy}\u00a0: ${first.title}` }),
    )
    await act(async () => {})
    expect(writeText).toHaveBeenCalledWith(first.text)
    expect(screen.getByText(KIT.prompts.copied)).toBeTruthy()
  })
})
