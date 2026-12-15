import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MerciBooking } from '@/components/webinaire/MerciBooking'
import { NextWebinarBanner } from '@/components/webinaire/NextWebinarBanner'
import WebinaireForm from '@/components/webinaire/WebinaireForm'
import {
  APRES,
  CONSTAT,
  FORM,
  INTERVENANT,
  MERCI,
  NEXT_WEBINAR_BANNER,
  PREUVE,
  PROGRAMME,
  SESSION,
  SESSION_PASSEE,
} from '@/content/webinaire'
import { site } from '@/lib/site'
import ApresPage, { metadata as apresMeta } from './apres-reservation/page'
import MerciPage, { metadata as merciMeta } from './merci/page'
import WebinairePage, { metadata } from './page'

/**
 * `/webinaire` and its two after-pages (US-86, US-88). The static HTML carries every promise and the
 * whole form (SSR content rule); the callback box is UNTICKED; the form posts the exact contract of
 * `api/webinaire.ts` and reads its answers: 200 and 204 = registered, 429 = busy, 400 = the field.
 */
vi.mock('@/lib/analytics', () => ({ track: vi.fn() }))

/**
 * The page reads the session clock (`WhenUpcoming`): every block below renders the day BEFORE the
 * session, whatever the real date; the « session passée » block pins its own instant.
 */
const BEFORE_SESSION = new Date('2026-12-02T10:00:00+01:00')
const AT_SESSION_START = new Date('2026-12-03T12:00:00+01:00')
vi.useFakeTimers({ toFake: ['Date'] })
vi.setSystemTime(BEFORE_SESSION)

/** The text a reader sees: inline tags vanish, block tags separate words. */
const text = (html: string) =>
  html
    .replace(/<\/?(?:strong|span|em|a|b)(?:\s[^>]*)?>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, '\u00a0')
    .replace(/[ \t\r\n]+/g, ' ')

/**
 * Funding, state labels, the client of October, a competitor, scarcity, countdown. Each word carries
 * a one-character class (`[P]`) so the plan's literal grep over src/app/webinaire (Phase B) reads the
 * pages, not this test; the match is the same.
 */
const FORBIDDEN =
  /\bC[P]F\b|fin[a]n[cç]|cert[i]fi|qual[i]opi|mad[e]ca|mist[e]r ?ia|dernières? places|places? limitées|compte à rebours|plus que \d+ places|OP[C]O|prise en charge/i

type Spy = ReturnType<typeof vi.fn>

function stubFetch(status: number, body: unknown = null): Spy {
  const spy = vi.fn(
    async (_url: string, _init?: RequestInit) =>
      new Response(body === null ? null : JSON.stringify(body), {
        status,
        headers: { 'content-type': 'application/json' },
      }),
  )
  vi.stubGlobal('fetch', spy)
  return spy
}

const sent = (spy: Spy, call = 0) =>
  JSON.parse(String((spy.mock.calls[call]?.[1] as RequestInit | undefined)?.body)) as Record<
    string,
    unknown
  >

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(FORM.labels.prenom), 'Claire')
  await user.type(screen.getByLabelText(FORM.labels.nom), 'Morel')
  await user.type(screen.getByLabelText(FORM.labels.email), 'claire.morel@exemple.fr')
  await user.type(screen.getByLabelText(FORM.labels.telephone), '06 12 34 56 78')
  await user.type(screen.getByLabelText(FORM.labels.fonction), 'Directrice')
  const taille = screen.getByRole('radiogroup', { name: FORM.labels.taille })
  await user.click(within(taille).getByLabelText('10 à 49'))
  const usage = screen.getByRole('radiogroup', { name: FORM.labels.usage_ia })
  await user.click(within(usage).getByLabelText("À l'essai"))
}

async function openForm() {
  const onRegistered = vi.fn()
  const view = render(<WebinaireForm onRegistered={onRegistered} />)
  await act(async () => {})
  return { onRegistered, view, user: userEvent.setup() }
}

const submit = () => screen.getByRole('button', { name: FORM.submit })

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('/webinaire: the static HTML (SSR content rule)', () => {
  const html = renderToString(<WebinairePage />)
  const t = text(html)

  it('carries the title, the date, the place, the presenter and one h1', () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(t).toContain(SESSION.title)
    expect(t).toContain('Jeudi 3 décembre, de 12 h à 13 h')
    expect(t).toContain('En visio, sur Google Meet')
    expect(t).toContain('Gratuit')
    expect(t).toContain('Animé par Brice Gachadoat')
    expect(t).toContain(INTERVENANT.line)
  })

  it('opens on the branch figures WITH their source and a link to it', () => {
    expect(t).toContain('86 %')
    expect(t).toContain('57 %')
    for (const stat of CONSTAT.stats) expect(t).toContain(stat.label)
    expect(t).toContain(CONSTAT.source)
    expect(html).toContain(`href="${CONSTAT.sourceHref}"`)
  })

  it('shows the four demonstrations, the fictional-documents note and the anonymised proof with its base', () => {
    for (const demo of PROGRAMME.demos) {
      expect(t).toContain(demo.title)
      expect(t).toContain(demo.line)
    }
    for (const segment of PROGRAMME.segments) expect(t).toContain(segment.label)
    expect(t).toContain(PROGRAMME.note)
    expect(t).toContain(PREUVE.line)
    expect(PREUVE.line).toContain('7 réponses sur 23 participants')
  })

  it('carries the whole form, the UNTICKED callback box and its information line', () => {
    expect(html).toContain('data-form="webinaire"')
    for (const label of Object.values(FORM.labels)) expect(t).toContain(label)
    expect(t).toContain(FORM.rappel.label)
    expect(t).toContain(FORM.rappel.info)
    expect(t).toContain(FORM.privacy.before.trim())
    expect(html).toContain('href="/politique-confidentialite"')
    const box = html.match(/<input[^>]*name="rappel_consent"[^>]*>/)?.[0] ?? ''
    expect(box).toContain('type="checkbox"')
    expect(box).not.toMatch(/\schecked/)
    expect(html).not.toMatch(/opacity:\s*0/)
  })

  it('case newsletter\u00a0: the letter box sits after the callback box, UNTICKED, with its label', () => {
    expect(FORM.newsletter.label).toBe(
      "Recevoir aussi la lettre du mardi (une idée concrète d'IA au travail, un mardi matin sur deux)",
    )
    expect(t).toContain(FORM.newsletter.label)
    const box = html.match(/<input[^>]*name="newsletter"[^>]*>/)?.[0] ?? ''
    expect(box).toContain('type="checkbox"')
    expect(box).toContain('id="webinaire-newsletter"')
    expect(box).not.toMatch(/\schecked/)
    expect(html.indexOf('id="webinaire-rappel"')).toBeLessThan(
      html.indexOf('id="webinaire-newsletter"'),
    )
    // Same markup class as the callback box.
    expect(html).toMatch(/<label[^>]*for="webinaire-newsletter"[^>]*class="wbn-check[ "]/)
  })

  it('says no forbidden word: funding, state label, the client of October, scarcity, countdown', () => {
    expect(t).not.toMatch(FORBIDDEN)
  })

  // Literal date pins (US-86, review of 12/11): the dated strings are written by hand in
  // src/content/webinaire.ts, so a test that re-reads the constants would stay green on a forgotten date.
  it('dates the form title to Thursday 3 December', () => {
    expect(t).toContain("S'inscrire à la session du 3 décembre")
    expect(`${t} ${metadata.description}`).not.toMatch(/19 novembre|19\/11/)
  })

  // t-20261205-07: the description is what a LinkedIn card shows long after the session, and the
  // export is built once; it names no day, so it holds before, during and after any session.
  it('keeps the description free of any date, so a shared card never sells a past session', () => {
    expect(metadata.description).toContain('Webinaire gratuit')
    expect(metadata.description).not.toMatch(
      /lundi|mardi|mercredi|jeudi|vendredi|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|\d{1,2} h/i,
    )
  })

  it('is indexable, with its own canonical', () => {
    expect(metadata.alternates?.canonical).toBe('/webinaire')
    expect(metadata.robots).toEqual({ index: true, follow: true })
  })
})

// U3d (prod polish, 2026-11-01): the cards follow the session deck's order (webinaire/session/README.md:
// demo 1 compte rendu 11:00, demo 2 fil de mails 18:00, demo 3 CCTP 26:00, demo 4 sources 39:00), and
// the form's data line names the privacy policy once, as the link that ends the sentence.
// t-20261115-17: the source link of #constat sits on the night band; the global ring (#835A0C) is
// 2.81:1 there, the signal gold is the dark-band override.
describe('/webinaire: focus ring on the night band', () => {
  it('draws the #constat focus ring in signal gold', () => {
    const base = readFileSync(join(__dirname, '../base.css'), 'utf8')
    const override = /([^{}]*)\{\s*outline-color:\s*#D9A441 !important;\s*\}/.exec(base)
    expect(override?.[1]).toContain('#constat :focus-visible')
  })
})

describe('/webinaire: demo order and data line (U3d)', () => {
  const html = renderToString(<WebinairePage />)
  const t = text(html)

  it('lists the four demonstrations in the order of the session deck', () => {
    expect(PROGRAMME.demos.map((d) => d.key)).toEqual(['d1', 'd2', 'd3', 'd4'])
    const expected = [/compte rendu de réunion/i, /fil de mails/i, /CCTP/, /sources/i]
    expected.forEach((pattern, i) => {
      expect(PROGRAMME.demos[i]?.title).toMatch(pattern)
    })
    const positions = PROGRAMME.demos.map((demo) => t.indexOf(demo.title))
    expect(positions.every((p) => p >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('names the privacy policy once, as the link that ends the data sentence', () => {
    const line = html.match(/<p class="wbn-privacy">([\s\S]*?)<\/p>/)?.[1] ?? ''
    expect(line).not.toBe('')
    expect(line.match(/politique de confidentialit/gi)).toHaveLength(1)
    const link = line.match(/<a[^>]*href="\/politique-confidentialite"[^>]*>([^<]*)<\/a>/)
    expect(link?.[1]).toBe('politique de confidentialité')
    expect(text(line).trim()).toBe(
      "Vos coordonnées servent à l'invitation et aux rappels de cette session. Le détail est dans la politique de confidentialité.",
    )
  })
})

// U3b: the bio follows the validated founder line (hub memory/identity/CAREER.md, site proof.ts
// FOUNDER_LINE): six years in the LVMH group DSI, five as Product Owner, then two years Consultant
// senior BI. The school is not named on this page (a partner's name needs Brice).
describe("/webinaire: the presenter's bio", () => {
  it('states the validated career, never « sept ans », never the school', () => {
    const line = INTERVENANT.line
    expect(line).toMatch(/six ans au sein de la DSI du groupe LVMH, dont cinq comme Product Owner/i)
    expect(line).toMatch(/deux ans comme Consultant senior BI/)
    expect(line).not.toMatch(/sept ans|no[eé]sia/i)
    const t = text(renderToString(<WebinairePage />))
    expect(t).toContain(line)
    expect(t).not.toMatch(/no[eé]sia/i)
  })
})

describe('/webinaire: the form posts the contract of api/webinaire.ts', () => {
  it('sends exactly the contract fields, the box unticked by default', async () => {
    const spy = stubFetch(200, { state: 'registered' })
    const { user, onRegistered } = await openForm()
    expect((screen.getByLabelText(FORM.rappel.label) as HTMLInputElement).checked).toBe(false)
    await fillValid(user)
    await user.click(submit())

    expect(spy).toHaveBeenCalledTimes(1)
    expect(spy.mock.calls[0]?.[0]).toBe('/api/webinaire')
    const init = spy.mock.calls[0]?.[1] as RequestInit
    expect(init.method).toBe('POST')
    expect(init.headers).toEqual({ 'content-type': 'application/json' })
    const body = sent(spy)
    expect(Object.keys(body).sort()).toEqual(
      [
        'elapsedMs',
        'email',
        'fonction',
        'newsletter',
        'nom',
        'pourquoi',
        'prenom',
        'rappel_consent',
        'taille',
        'telephone',
        'usage_ia',
        'website',
      ].sort(),
    )
    expect(body).toMatchObject({
      prenom: 'Claire',
      nom: 'Morel',
      email: 'claire.morel@exemple.fr',
      telephone: '06 12 34 56 78',
      fonction: 'Directrice',
      taille: '10-49',
      usage_ia: 'essai',
      pourquoi: '',
      rappel_consent: false,
      newsletter: false,
      website: '',
    })
    expect(typeof body.elapsedMs).toBe('number')
    expect(onRegistered).toHaveBeenCalledTimes(1)
  })

  it('sends rappel_consent true only when the box is ticked, and the optional question', async () => {
    const spy = stubFetch(200, { state: 'registered' })
    const { user } = await openForm()
    await fillValid(user)
    await user.type(screen.getByLabelText(FORM.labels.pourquoi), 'Poser des règles')
    await user.click(screen.getByLabelText(FORM.rappel.label))
    await user.click(submit())
    expect(sent(spy)).toMatchObject({ rappel_consent: true, pourquoi: 'Poser des règles' })
  })

  it('case newsletter\u00a0: unticked by default, sends newsletter true only when ticked, independent of the callback box', async () => {
    const spy = stubFetch(200, { state: 'registered' })
    const { user } = await openForm()
    const box = screen.getByLabelText(FORM.newsletter.label) as HTMLInputElement
    expect(box.checked).toBe(false)
    await fillValid(user)
    await user.click(box)
    await user.click(submit())
    expect(sent(spy)).toMatchObject({ newsletter: true, rappel_consent: false })
  })

  it('treats 204 (honeypot or too fast) as registered, like 200', async () => {
    stubFetch(204)
    const { user, onRegistered } = await openForm()
    await fillValid(user)
    await user.click(submit())
    expect(onRegistered).toHaveBeenCalledTimes(1)
  })

  it('locks the button while sending: one click, one request', async () => {
    let release: (r: Response) => void = () => {}
    const spy = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          release = resolve
        }),
    )
    vi.stubGlobal('fetch', spy)
    const { user, onRegistered } = await openForm()
    await fillValid(user)
    await user.click(submit())
    const busy = screen.getByRole('button', { name: FORM.sending })
    expect(busy).toHaveProperty('disabled', true)
    await user.click(busy)
    expect(spy).toHaveBeenCalledTimes(1)
    await act(async () => release(new Response(null, { status: 204 })))
    expect(onRegistered).toHaveBeenCalledTimes(1)
  })

  it('429: says « réessayez demain », stays on the page, button usable again', async () => {
    stubFetch(429, { error: "Trop d'inscriptions aujourd'hui", code: 'busy' })
    const { user, onRegistered } = await openForm()
    await fillValid(user)
    await user.click(submit())
    expect((await screen.findByRole('alert')).textContent).toBe(FORM.busy)
    expect(onRegistered).not.toHaveBeenCalled()
    expect(submit()).toHaveProperty('disabled', false)
  })

  it('400 on the phone: the message sits under the phone field, which is marked invalid', async () => {
    stubFetch(400, {
      error: 'Numéro de téléphone invalide (exemple\u00a0: 06 12 34 56 78)',
      code: 'invalid_payload',
    })
    const { user, onRegistered } = await openForm()
    await fillValid(user)
    await user.click(submit())
    const phone = screen.getByLabelText(FORM.labels.telephone)
    const message = await screen.findByText(FORM.phoneError.replaceAll('\u00a0', ' '))
    expect(phone.getAttribute('aria-invalid')).toBe('true')
    expect(phone.getAttribute('aria-describedby')).toContain(message.id)
    expect(onRegistered).not.toHaveBeenCalled()
  })

  it('400 on another field: names the field with its visible label', async () => {
    stubFetch(400, {
      error: 'Formulaire incomplet ou invalide (champ : taille)',
      code: 'invalid_payload',
    })
    const { user } = await openForm()
    await fillValid(user)
    await user.click(submit())
    expect((await screen.findByRole('alert')).textContent).toBe(
      FORM.fieldError.replace('{champ}', FORM.labels.taille),
    )
    expect(
      screen.getByRole('radiogroup', { name: FORM.labels.taille }).getAttribute('aria-invalid'),
    ).toBe('true')
  })

  it('a failure (500 or network) points to Brice and keeps the answers', async () => {
    stubFetch(500, { error: 'Service indisponible', code: 'internal' })
    const { user, onRegistered, view } = await openForm()
    await fillValid(user)
    await user.click(submit())
    expect((await screen.findByRole('alert')).textContent).toBe(FORM.error)
    expect((screen.getByLabelText(FORM.labels.prenom) as HTMLInputElement).value).toBe('Claire')
    view.unmount()

    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new TypeError('offline')
      }),
    )
    const second = await openForm()
    await fillValid(second.user)
    await second.user.click(submit())
    expect((await screen.findByRole('alert')).textContent).toContain('brice@sablia.io')
    expect(onRegistered).not.toHaveBeenCalled()
    expect(second.onRegistered).not.toHaveBeenCalled()
  })
})

describe('/webinaire/merci', () => {
  const html = renderToString(<MerciPage />)
  const t = text(html)

  it('says what happens next: invitation, two reminders, spam, how to leave', () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(t).toContain(MERCI.title)
    for (const step of MERCI.steps) {
      expect(t).toContain(step.when)
      expect(t).toContain(step.what)
    }
    expect(t).toContain(MERCI.spam)
    expect(t).toContain(MERCI.leave)
    expect(t).not.toMatch(FORBIDDEN)
  })

  it('ligne lettre\u00a0: one line toward /newsletter?via=webinaire-merci, shown to every registrant', () => {
    expect(MERCI.lettre.before).toBe(
      "Une idée concrète d'IA au travail, un mardi matin sur deux\u00a0: ",
    )
    expect(MERCI.lettre.link).toBe('recevoir ma newsletter')
    expect(t).toContain(
      "Une idée concrète d'IA au travail, un mardi matin sur deux\u00a0: recevoir ma newsletter",
    )
    const links = html.match(/href="\/newsletter\?via=webinaire-merci"/g) ?? []
    expect(links).toHaveLength(1)
  })

  it('dates the title and the two reminders to the 03/12 session (eve 02/12 18 h, day-of 11 h 30)', () => {
    expect(t).toContain('À jeudi 3 décembre, 12 h')
    expect(t).toContain('Mercredi 2 décembre, 18 h')
    expect(t).toContain('Jeudi 3 décembre, 11 h 30')
    expect(merciMeta.description).toContain('jeudi 3 décembre 2026')
    expect(`${t} ${merciMeta.description}`).not.toMatch(/1[89] novembre|1[89]\/11/)
  })

  it('is noindex with its own canonical', () => {
    expect(merciMeta.alternates?.canonical).toBe('/webinaire/merci')
    expect(merciMeta.robots).toEqual({ index: false, follow: false })
  })

  it('shows no booking button while the dedicated booking URL is not set', () => {
    expect(t).not.toContain(MERCI.booking.cta)
    expect(renderToString(<MerciBooking url={null} />)).toBe('')
  })

  it('once set, the booking button opens THAT url, never the CRM one', async () => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    const url = 'https://calendly.com/exemple/echange-30-minutes'
    render(<MerciBooking url={url} />)
    await userEvent.setup().click(screen.getByRole('button', { name: MERCI.booking.cta }))
    expect(open).toHaveBeenCalledTimes(1)
    expect(open.mock.calls[0]?.[0]).toBe(url)
  })
})

describe('/webinaire/apres-reservation (après réservation)', () => {
  const html = renderToString(<ApresPage />)
  const t = text(html)

  it('après réservation: the five steps in order, the questionnaire announced, no word on funding', () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(t).toContain(APRES.title)
    expect(t).toContain(APRES.lede)
    const positions = APRES.steps.map((step) => t.indexOf(step.title))
    expect(positions.every((p) => p >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
    expect(APRES.steps.map((s) => s.key)).toEqual([
      'appel',
      'resume',
      'devis',
      'convention',
      'paiement',
    ])
    for (const step of APRES.steps) expect(t).toContain(step.line)
    expect(t).not.toMatch(FORBIDDEN)
  })

  it('après réservation: noindex with its own canonical', () => {
    expect(apresMeta.alternates?.canonical).toBe('/webinaire/apres-reservation')
    expect(apresMeta.robots).toEqual({ index: false, follow: false })
  })
})

describe('« prochain webinaire » banner, shipped OFF', () => {
  it('renders nothing while the flag is off', () => {
    expect(NEXT_WEBINAR_BANNER.enabled).toBe(false)
    expect(renderToString(<NextWebinarBanner />)).toBe('')
  })

  it('once on, it links to /webinaire with its text', () => {
    const html = renderToString(
      <NextWebinarBanner banner={{ ...NEXT_WEBINAR_BANNER, enabled: true }} />,
    )
    expect(text(html)).toContain(NEXT_WEBINAR_BANNER.text)
    expect(html).toContain('href="/webinaire"')
  })
})

describe('/webinaire from the session start (Brice 02/12: no second session yet)', () => {
  afterEach(() => vi.setSystemTime(BEFORE_SESSION))

  it('before the start: the hero button and the form, no « session passée » block', () => {
    const t = text(renderToString(<WebinairePage />))
    expect(t).toContain("Je m'inscris")
    expect(t).not.toContain(SESSION_PASSEE.title)
  })

  it('from the start: the block replaces the hero button and the whole #inscription section', () => {
    vi.setSystemTime(AT_SESSION_START)
    const html = renderToString(<WebinairePage />)
    const t = text(html)
    // t-20261205-07: no date is decided; the page announces the next one and offers to be told.
    expect(t).toContain('Prochaine date bientôt')
    // A figure never ends a line apart from its unit.
    expect(SESSION_PASSEE.line).toContain('30\u00a0minutes')
    expect(t).toContain(SESSION_PASSEE.line)
    expect(t).toContain('Me prévenir de la date')
    expect(t).toContain('Réserver 30 min')
    expect(html).toContain('href="/newsletter?via=webinaire-prochaine"')
    expect(t).toContain('Quand Date à venir')
    expect(t).toContain('Où En visio ')
    expect(t).not.toMatch(/3 décembre|a eu lieu|Google Meet/)
    expect(html).not.toContain('id="inscription"')
    expect(html).not.toContain('href="#inscription"')
    expect(html).not.toMatch(/<form[\s>]/)
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(site.formationBookingUrl).toContain('echange-30-minutes')
    expect(t).not.toMatch(FORBIDDEN)
  })
})
