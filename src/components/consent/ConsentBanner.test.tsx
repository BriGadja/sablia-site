import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { initAnalytics, resetAnalyticsForTests } from '@/lib/analytics'
import {
  CONSENT_KEY,
  clearConsent,
  readConsent,
  requestConsentBanner,
  writeConsent,
} from '@/lib/consent'
import { ConsentBanner } from './ConsentBanner'

/**
 * US-66: refusing is as easy as accepting, silence is a refusal, the recorder exists only after
 * « Tout accepter », and the choice can be taken back from the footer.
 */
type TestWindow = Window & {
  happyDOM: { setURL: (url: string) => void }
}
const recorderTags = () => document.head.querySelectorAll('script[data-sablia="recorder"]')
const refuse = () => screen.getByRole('button', { name: 'Tout refuser' })
const accept = () => screen.getByRole('button', { name: 'Tout accepter' })

let reload: ReturnType<typeof vi.fn>

beforeEach(() => {
  ;(window as unknown as TestWindow).happyDOM.setURL('https://sablia.io/')
  window.localStorage.clear()
  clearConsent()
  resetAnalyticsForTests()
  document.head.replaceChildren()
  reload = vi.fn()
  Object.defineProperty(window.location, 'reload', { value: reload, configurable: true })
  initAnalytics()
})
afterEach(() => {
  vi.restoreAllMocks()
})

describe('ConsentBanner: the offer', () => {
  it('appears for a visitor who has not chosen, as a labelled, non-modal region', () => {
    render(<ConsentBanner />)
    const region = screen.getByRole('region', { name: /confidentialité/i })
    expect(region.hasAttribute('data-consent-banner')).toBe(true)
    expect(region.getAttribute('aria-modal')).toBeNull()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(region.textContent).toContain('Aidez-nous à améliorer ce site')
    expect(region.textContent).toContain('sans cookie')
    expect(region.textContent).toContain('jamais enregistrés')
    expect(screen.getByRole('link', { name: 'En savoir plus' }).getAttribute('href')).toBe(
      '/politique-confidentialite',
    )
  })

  it('gives « Tout refuser » and « Tout accepter » the same size, weight and row, refusal first', () => {
    render(<ConsentBanner />)
    const a = refuse()
    const b = accept()
    expect(a.className).toBe(b.className)
    expect(a.parentElement).toBe(b.parentElement)
    expect(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    for (const button of [a, b]) {
      expect(button.getAttribute('type')).toBe('button')
      expect(button.getAttribute('tabindex')).not.toBe('-1')
      expect(button.hasAttribute('autofocus')).toBe(false)
    }
  })

  it('does not animate, cover the booking button, or hide behind a wall', () => {
    render(<ConsentBanner />)
    const region = screen.getByRole('region', { name: /confidentialité/i })
    expect(region.className).toBe('v2-consent')
    const css = readFileSync(join(__dirname, 'consent.css'), 'utf8')
    expect(css).not.toMatch(/animation|transition|@keyframes/)
    expect(css).toMatch(/max-height:\s*12rem/)
    expect(css).not.toMatch(/inset:\s*0\b/)
  })

  it('gives both answers and the « En savoir plus » link a 44 px target', () => {
    const css = readFileSync(join(__dirname, 'consent.css'), 'utf8')
    expect(css).toMatch(/\.v2-consent-answer \{[^}]*height:\s*2\.75rem/)
    expect(css).toMatch(/\.v2-consent-text a \{[^}]*padding-block:\s*0\.9rem/)
  })

  it('stays away from a visitor who already chose', () => {
    writeConsent(false)
    const second = render(<ConsentBanner />)
    expect(second.container.querySelector('[data-consent-banner]')).toBeNull()
  })
})

describe('ConsentBanner: the choice', () => {
  it('« Tout refuser » stores a refusal, closes, and never requests the recorder', () => {
    render(<ConsentBanner />)
    fireEvent.click(refuse())
    expect(readConsent()?.replay).toBe(false)
    expect(screen.queryByRole('region', { name: /confidentialité/i })).toBeNull()
    expect(recorderTags()).toHaveLength(0)
    expect(reload).not.toHaveBeenCalled()
  })

  it('« Tout accepter » stores the consent, closes, and requests the recorder exactly once', () => {
    render(<ConsentBanner />)
    fireEvent.click(accept())
    expect(JSON.parse(window.localStorage.getItem(CONSENT_KEY) as string).replay).toBe(true)
    expect(screen.queryByRole('region', { name: /confidentialité/i })).toBeNull()
    expect(recorderTags()).toHaveLength(1)
    expect(recorderTags()[0].getAttribute('src')).toBe('/m/r.js')
  })

  it('treats Escape as a refusal, stored (no endless re-asking)', () => {
    render(<ConsentBanner />)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(readConsent()?.replay).toBe(false)
    expect(screen.queryByRole('region', { name: /confidentialité/i })).toBeNull()
    expect(recorderTags()).toHaveLength(0)
  })

  it('does nothing at all on silence: no stored choice, no recorder', () => {
    render(<ConsentBanner />)
    expect(readConsent()).toBeNull()
    expect(recorderTags()).toHaveLength(0)
  })
})

describe('ConsentBanner: taking the choice back (footer « Gérer mes choix »)', () => {
  it('reopens on request even after a choice', () => {
    writeConsent(false)
    render(<ConsentBanner />)
    expect(screen.queryByRole('region', { name: /confidentialité/i })).toBeNull()
    act(() => requestConsentBanner())
    expect(screen.getByRole('region', { name: /confidentialité/i })).toBeTruthy()
  })

  it('withdrawing an acceptance reloads the page, because the recorder has no stop', () => {
    render(<ConsentBanner />)
    fireEvent.click(accept())
    expect(recorderTags()).toHaveLength(1)
    act(() => requestConsentBanner())
    fireEvent.click(refuse())
    expect(readConsent()?.replay).toBe(false)
    expect(reload).toHaveBeenCalledTimes(1)
  })
})

/** A phone (under 640 px) for `matchMedia`; any other query does not match. */
const asPhone = () =>
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('max-width: 639'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))

describe('ConsentBanner: phones and keyboards (t-20261027-24, t-20261111-30, t-20261202-09)', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    document.documentElement.style.scrollPaddingBottom = ''
  })

  it('on a phone, waits for the first scroll so the first screen (the four home doors) stays clear', () => {
    asPhone()
    render(<ConsentBanner />)
    expect(screen.queryByRole('region', { name: /confidentialité/i })).toBeNull()
    act(() => {
      window.dispatchEvent(new Event('scroll'))
    })
    expect(screen.getByRole('region', { name: /confidentialité/i })).toBeTruthy()
  })

  it('on a phone, a keyboard visitor gets it at the first key, before any focus can hide under it', () => {
    asPhone()
    render(<ConsentBanner />)
    act(() => {
      fireEvent.keyDown(document, { key: 'Tab' })
    })
    expect(screen.getByRole('region', { name: /confidentialité/i })).toBeTruthy()
  })

  it('on a phone, « Gérer mes choix » still opens it at once', () => {
    asPhone()
    writeConsent(false)
    render(<ConsentBanner />)
    act(() => requestConsentBanner())
    expect(screen.getByRole('region', { name: /confidentialité/i })).toBeTruthy()
  })

  it('carries no em dash in its visitor text', () => {
    render(<ConsentBanner />)
    const region = screen.getByRole('region', { name: /confidentialité/i })
    expect(region.textContent).not.toContain('—')
  })

  it('keeps the page scrollable past it: focused footer links never end under the banner', () => {
    render(<ConsentBanner />)
    expect(document.documentElement.style.scrollPaddingBottom).not.toBe('')
    // The page also ends below the banner, so its last footer links can scroll out from under it.
    expect(document.body.style.paddingBottom).not.toBe('')
    fireEvent.click(refuse())
    expect(document.documentElement.style.scrollPaddingBottom).toBe('')
    expect(document.body.style.paddingBottom).toBe('')
  })

  it('draws the focus ring in signal gold on its ink ground (the global #835A0C ring is 2.95:1 there)', () => {
    const base = readFileSync(join(__dirname, '../../app/base.css'), 'utf8')
    const override = /([^{}]*)\{\s*outline-color:\s*#D9A441 !important;\s*\}/.exec(base)
    expect(override?.[1]).toContain('.v2-consent :focus-visible')
  })

  it('on a phone, says the purpose in one short sentence, the full text from 640 px', () => {
    render(<ConsentBanner />)
    const region = screen.getByRole('region', { name: /confidentialité/i })
    expect(region.querySelector('.v2-consent-short')?.textContent).toContain(
      'vos clics et vos défilements',
    )
    expect(region.querySelector('.v2-consent-long')?.textContent).toContain('sans cookie')
    const css = readFileSync(join(__dirname, 'consent.css'), 'utf8')
    expect(css).toMatch(/\.v2-consent-long \{[^}]*display:\s*none/)
  })
})
