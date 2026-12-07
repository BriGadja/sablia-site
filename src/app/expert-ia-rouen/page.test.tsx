/**
 * /expert-ia-rouen (US-117, plan sablia-visibilite-ia-rouen E1): the page that says who to call for AI
 * in Rouen and Normandy and links Sablia's public listings. Oracle of the story: one h1 holding
 * « Rouen », the tab title, the first-screen sentence (the hero `#top`, as on every page of the site),
 * links to the monthly offer and the training, visible text links to the France Num listing and the
 * Malt profile, and no amount anywhere. The oracle strings are typed here, never read back from the
 * content module; apostrophes are straight, as in every plain visitor string of the site. Every
 * render pins the instant (build stamp and visitor clock), before and from the 03/12 session start.
 */
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Page, { metadata } from './page'

const BEFORE = '2026-11-20T10:00:00+01:00'
const START = '2026-12-03T12:00:00+01:00'

const TITLE = 'Expert IA à Rouen · Sablia'
const FIRST_SCREEN = "Basé à Rouen, j'interviens en Normandie et partout en France"
const FRANCE_NUM = 'https://www.francenum.gouv.fr/activateurs/sablia'
const MALT = 'https://www.malt.fr/profile/bricegachadoat'

/** Build stamp and visitor clock on the same instant (static HTML and first render agree). */
function pin(iso: string) {
  vi.stubEnv('NEXT_PUBLIC_BUILD_AT', iso)
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date(iso))
}

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllEnvs()
})

const decode = (s: string) =>
  s
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
const textOf = (html: string) =>
  html
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[\s  ]+/g, ' ')

function ssr(iso: string): string {
  pin(iso)
  return decode(renderToString(<Page />))
}

/** The markup of `<section id="…">` up to its closing tag. */
function section(html: string, id: string): string {
  const at = html.indexOf(`id="${id}"`)
  expect(at, id).toBeGreaterThan(0)
  return html.slice(at, html.indexOf('</section>', at))
}

/** Every `<a>` of the markup: its href and its visible text. */
function anchors(html: string): { href: string; text: string }[] {
  return [...html.matchAll(/<a\s([^>]*)>([\s\S]*?)<\/a>/g)].map((m) => ({
    href: m[1].match(/\bhref="([^"]*)"/)?.[1] ?? '',
    text: textOf(m[2]).trim(),
  }))
}

describe.each([
  ['before', BEFORE],
  ['from', START],
] as const)('/expert-ia-rouen static HTML %s the 03/12 session start (US-117)', (_, iso) => {
  it('exactly one h1, and it holds « Rouen »', () => {
    const html = ssr(iso)
    const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)].map((m) => textOf(m[0]))
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toContain('Rouen')
  })

  it('the first screen (the hero #top) says where I am based and where I work', () => {
    const top = section(ssr(iso), 'top')
    expect(textOf(top)).toContain(FIRST_SCREEN)
  })

  it('links to the monthly offer and to the training', () => {
    const hrefs = anchors(ssr(iso)).map((a) => a.href)
    expect(hrefs).toContain('/responsable-ia-externalise')
    expect(hrefs).toContain('/formations')
  })

  it('links the France Num listing and the Malt profile in visible text', () => {
    const links = anchors(ssr(iso))
    for (const url of [FRANCE_NUM, MALT]) {
      const hits = links.filter((a) => a.href === url)
      expect(hits.length, url).toBeGreaterThan(0)
      for (const a of hits) expect(a.text.length, `${url} has visible text`).toBeGreaterThan(0)
    }
  })

  it('no amount anywhere: no « € », in text or as an entity', () => {
    const html = ssr(iso)
    expect(html).not.toContain('€')
    expect(html).not.toMatch(/&euro;|&#8364;|&#x20ac;/i)
    expect(textOf(html)).not.toMatch(/\d[\d\s.,]*\s?euros?\b/i)
  })
})

describe('/expert-ia-rouen metadata', () => {
  it('tab title exactly « Expert IA à Rouen · Sablia », own canonical, indexable, a description', () => {
    expect(metadata.title).toEqual({ absolute: TITLE })
    expect(metadata.alternates?.canonical).toBe('/expert-ia-rouen')
    expect(metadata.robots).toEqual({ index: true, follow: true })
    expect(typeof metadata.description).toBe('string')
    expect((metadata.description ?? '').trim().length).toBeGreaterThan(0)
    expect(metadata.description).not.toContain('€')
  })
})
