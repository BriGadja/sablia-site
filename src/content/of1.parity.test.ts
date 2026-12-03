/**
 * Parity guard: the typed OF-1 module must never drift from the offer's source of truth.
 *
 * The source of truth is a HUB file (`projects/sablia/offre/of-1-compte-rendu-appel.md`), five
 * levels above this repo. Reading it from here is deliberate: the page renders the offer, it does
 * not restate it. A price, a delay, the guarantee, the team size, the CRM list or the
 * included/excluded counts changing there turns this test RED.
 *
 * Outside the VPS working tree (a standalone clone, a future CI), point OF1_PATH at the file.
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { of1 } from './of1'

const HERE = dirname(fileURLToPath(import.meta.url))
const DEFAULT_OF1_PATH = resolve(HERE, '../../../../offre/of-1-compte-rendu-appel.md')
const OF1_PATH = process.env.OF1_PATH ?? DEFAULT_OF1_PATH

if (!existsSync(OF1_PATH)) {
  throw new Error(
    `OF-1 source of truth not found at ${OF1_PATH}. This test is hub-bound by design: ` +
      'set OF1_PATH to the offer file to run it elsewhere. It is never skipped.',
  )
}

const RAW = readFileSync(OF1_PATH, 'utf8')

/** The site sets French typography (a no-break space before : ; ? !); the hub file keeps plain spaces. */
const fr = (text: string): string =>
  text.replace(/(\S) ([:;?!])(?=$|[\s»"'’)\].,]|[:;?!])/g, '$1\u00a0$2')

/** Minimal `key: value` frontmatter reader : no new dependency for ten flat lines. */
function frontmatter(source: string): Record<string, string> {
  const block = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (block === null) throw new Error(`OF-1 at ${OF1_PATH} has no YAML frontmatter`)
  const fields: Record<string, string> = {}
  for (const line of block[1].split(/\r?\n/)) {
    const pair = line.match(/^([a-z_]+):\s*(.*)$/)
    if (pair !== null) fields[pair[1]] = pair[2].trim()
  }
  return fields
}

/** Body of a `## {heading}` section, up to the next `## ` heading. */
function section(source: string, heading: string): string {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  // `$` is line-anchored under the `m` flag needed by `^## `, hence the explicit end-of-input.
  const end = '(?=\\n## |(?![\\s\\S]))'
  const found = source.match(new RegExp(`^## ${escaped}[^\\n]*\\n([\\s\\S]*?)${end}`, 'm'))
  if (found === null) throw new Error(`OF-1 section "## ${heading}" not found at ${OF1_PATH}`)
  return found[1]
}

/** The § Prix paragraph that states the payment schedule, folded to one line. */
function paymentParagraph(): string {
  const found = section(RAW, 'Prix')
    .split(/\r?\n\s*\r?\n/)
    .map((block) =>
      block
        .split(/\r?\n/)
        .map((line) => line.trim())
        .join(' ')
        .replaceAll('**', '')
        .trim(),
    )
    .find((block) => block.includes('% à la commande'))
  if (found === undefined)
    throw new Error(`OF-1 § Prix no longer states a "% à la commande" schedule at ${OF1_PATH}`)
  return found
}

function bulletCount(body: string): number {
  return body.split(/\r?\n/).filter((line) => line.startsWith('- ')).length
}

/** One match group, or a failure naming the anchor that vanished from OF-1. */
function capture(source: string, pattern: RegExp, anchor: string): RegExpMatchArray {
  const found = source.match(pattern)
  if (found === null) throw new Error(`OF-1 anchor "${anchor}" no longer matches at ${OF1_PATH}`)
  return found
}

const FR_NUMBERS: Record<string, number> = { une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5 }

const FM = frontmatter(RAW)

describe('OF-1 parity: frontmatter', () => {
  it('carries the offer id and title of the module', () => {
    expect(FM.id).toBe(of1.id)
    expect(FM.titre).toBe(of1.title)
  })

  it('carries the one-shot price, the monthly price and the free first month', () => {
    expect(Number(FM.prix_one_shot)).toBe(of1.price.oneShotHt)
    expect(Number(FM.prix_mensuel)).toBe(of1.price.monthlyHt)
    expect(FM.premier_mois_offert === 'true').toBe(of1.price.firstMonthFree)
  })

  it('carries the delivery delay and the Sablia work-day ceiling', () => {
    expect(Number(FM.delai_jours)).toBe(of1.delay.days)
    expect(Number(FM.plafond_travail_jours)).toBe(of1.delay.sabliaWorkDaysMax)
  })

  it('carries the Claude monthly call allowance and the brick prices', () => {
    expect(Number(FM.claude_appels_inclus_par_mois)).toBe(of1.price.claudeCallsPerMonth)
    expect(Number(FM.prix_brique)).toBe(of1.price.brickHt)
    expect(Number(FM.prix_brique_plancher)).toBe(of1.price.brickFloorHt)
  })
})

describe('OF-1 parity: body', () => {
  it('states the same payment scheme and the same share due on order', () => {
    expect(FM.schema_paiement).toBe(of1.price.scheme)
    expect(Number(FM.paiement_a_la_commande_pct)).toBe(of1.price.upfrontPct)
    const found = capture(RAW, /\*\*(\d+) % à la commande\.\*\*/, 'N % à la commande')
    expect(Number(found[1])).toBe(of1.price.upfrontPct)
  })

  it('carries the payment terms sentence word for word', () => {
    expect(paymentParagraph()).toBe(of1.price.terms)
  })

  /**
   * A catalogue product is paid in ONE go (decision of 2026-09-08): the § Prix must offer no
   * instalment at all. This assertion is not a zero-count on an empty population — `section()`
   * throws when § Prix disappears, and the assertion above proves the paragraph it reads is the
   * live payment sentence. Re-introducing "acompte", "solde" or a 15-day term turns it RED.
   */
  it('offers no instalment and no payment term on the catalogue path', () => {
    const prix = section(RAW, 'Prix')
    expect(prix).toMatch(/% à la commande/)
    expect(prix).not.toMatch(/acompte|solde|15 jours/i)
  })

  it('states the same included bricks and extra-brick price', () => {
    const found = capture(
      RAW,
      /Jusqu'à (une|deux|trois|quatre|cinq) briques\. Au-delà, (\d+) €\/mois/,
      "Jusqu'à N briques. Au-delà, N €/mois",
    )
    expect(FR_NUMBERS[found[1]]).toBe(of1.price.bricksIncluded)
    expect(Number(found[2])).toBe(of1.price.extraBrickMonthlyHt)
  })

  it('lists the same CRMs, in the same order', () => {
    const found = capture(RAW, /CRM couverts : (.+)\./, 'CRM couverts : ...')
    expect(found[1].split(', ')).toEqual([...of1.crms])
  })

  it('targets the same team size', () => {
    const found = capture(section(RAW, 'Pour qui'), /(\d+) à (\d+) personnes/, 'N à N personnes')
    expect(Number(found[1])).toBe(of1.teamSize.min)
    expect(Number(found[2])).toBe(of1.teamSize.max)
  })

  it('states the same delivery delay in the body', () => {
    const found = capture(RAW, /Livré sous (\d+) jours/, 'Livré sous N jours')
    expect(Number(found[1])).toBe(of1.delay.days)
  })

  it('carries the guarantee sentence word for word', () => {
    const paragraph = section(RAW, 'Garantie')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .join(' ')
    expect(fr(paragraph)).toBe(of1.guarantee)
  })

  it('lists the same number of included items', () => {
    expect(bulletCount(section(RAW, 'Ce qui est inclus'))).toBe(of1.included.length)
  })

  it('lists the same number of excluded items', () => {
    expect(bulletCount(section(RAW, 'Ce qui est EXCLU'))).toBe(of1.excluded.length)
  })
})

/**
 * The assertions above compare NUMBERS and COUNTS. They leave the offer's displayed PROSE
 * unguarded: rewriting the eight EXCLU bullets, or moving the VPS install price from 390 to
 * 490 €, kept the suite green while the page went on serving the old promise (measured
 * 2026-09-07, /validate). What follows closes that gap — the page shows this text, so the
 * page must go red when OF-1 changes it.
 */

/** Bullets of a section, continuation lines folded in, bold markers and spacing normalised. */
function bullets(body: string): string[] {
  const items: string[] = []
  for (const line of body.split(/\r?\n/)) {
    if (line.startsWith('- ')) items.push(line.slice(2))
    // A blank line closes the list: the prose that follows a section's bullets is not a
    // continuation of the last one. Needed to read § Récurrent, which ends in paragraphs.
    else if (line.trim().length === 0) {
      if (items.length > 0) break
    } else if (items.length > 0) items[items.length - 1] += ` ${line.trim()}`
  }
  return items.map((item) => item.replaceAll('**', '').replace(/\s+/g, ' ').trim())
}

describe('OF-1 parity: the prose the page displays', () => {
  it('renders the included items word for word', () => {
    expect(bullets(section(RAW, 'Ce qui est inclus')).map(fr)).toEqual([...of1.included])
  })

  it('renders the excluded items word for word', () => {
    expect(bullets(section(RAW, 'Ce qui est EXCLU')).map(fr)).toEqual([...of1.excluded])
  })

  /**
   * Prices and delays that exist ONLY in OF-1's prose — no frontmatter key carries them, so
   * nothing else can catch their drift. Each row captures the value from OF-1 and demands the
   * module string that shows it on the page still contains that same value.
   */
  const PROSE_ANCHORS: readonly { what: string; pattern: RegExp; shown: () => string }[] = [
    {
      what: 'the n8n Cloud Starter monthly price',
      pattern: /n8n Cloud Starter, (\d+ €\/mois)/,
      shown: () => of1.faq[0].a,
    },
    {
      what: 'the self-hosted VPS install price',
      pattern: /(\d+ € HT) d'installation/,
      shown: () => of1.faq[0].a,
    },
    {
      what: 'the outage recovery delay',
      pattern: /Reprise (sous un jour ouvré)/,
      shown: () => of1.faq[2].a,
    },
    {
      what: 'the cancellation notice',
      pattern: /résiliable par simple mail (avant le \d+ du mois)/,
      shown: () => of1.recurring.terms,
    },
    {
      what: 'the handover duration',
      pattern: /(Trente minutes) de passation/,
      shown: () => of1.recurring.exit,
    },
    {
      what: 'the quote confirmation delay',
      pattern: /le chiffre exact est confirmé \*\*(sous \d+ heures)\*\*/,
      shown: () => of1.faq[4].a,
    },
    {
      what: 'the VoIP systems named in variant A',
      pattern: /\((Ringover, Aircall)/,
      shown: () => of1.variants[0].body,
    },
    {
      what: 'the voice-debrief duration of variant B',
      pattern: /débrief vocal de (\d+ secondes)/,
      shown: () => `${of1.variants[1].title} ${of1.variants[1].body}`,
    },
    {
      what: 'the Claude call allowance as the FAQ states it',
      pattern: /Le récurrent inclut \*\*jusqu'à ([\d ]+) appels Claude par mois\*\*/,
      shown: () => of1.faq[1].a,
    },
    {
      what: 'the simple-brick floor price',
      pattern: /au plancher de\s+\*\*(\d+ € HT)\*\*/,
      shown: () => of1.faq[4].a,
    },
    {
      what: 'the work-day ceiling that defines a brick',
      pattern: /livrable en \*\*(deux jours) de travail Sablia au plus\*\*/,
      shown: () => of1.faq[4].a,
    },
    {
      what: 'the durability claim answering the free-template objection',
      pattern: /tourne encore dans (\d+ mois)/,
      shown: () => of1.objectionN8n.answer.join(' '),
    },
  ]

  for (const anchor of PROSE_ANCHORS) {
    it(`keeps ${anchor.what} identical to OF-1`, () => {
      const value = capture(RAW, anchor.pattern, anchor.what)[1]
      expect(anchor.shown()).toContain(value)
    })
  }
})

/** Paragraphs of a section, continuation lines folded, bold markers and spacing normalised. */
function paragraphs(body: string): string[] {
  return body
    .split(/\r?\n\s*\r?\n/)
    .map((block) =>
      block
        .split(/\r?\n/)
        .map((line) => line.trim())
        .join(' ')
        .replaceAll('**', '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter((block) => block.length > 0)
}

/**
 * The prose above is guarded bullet by bullet and number by number. The paragraphs below were
 * not: a falsification bench run on 2026-09-09 rewrote the promise, the audience sentence, the
 * consent paragraph and the recurring bullets on a COPY of OF-1, and the suite stayed green on
 * all four while the page went on displaying the old words. Same failure shape as 2026-09-07,
 * one layer further out. Each assertion here is word-for-word; where the page legitimately
 * adapts a word, the licence is declared in the assertion itself, so nothing else can drift
 * under it.
 */
describe('OF-1 parity: the paragraphs the page displays', () => {
  it('renders the promise word for word', () => {
    // The hero subtitle spells OF-1's « recap + tâche » out as « recap et tâche ». That is the
    // only licence: any other rewriting of the promise turns this RED.
    expect(fr(paragraphs(section(RAW, 'Promesse'))[0].replace(' + ', ' et '))).toBe(of1.promise)
  })

  it('renders the audience sentence word for word', () => {
    // The audience strip renders the sentence as a heading, so it opens with « Pour ».
    expect(of1.audience.replace(/^Pour l/, 'L')).toBe(paragraphs(section(RAW, 'Pour qui'))[0])
  })

  it('renders the no-recording paragraph word for word', () => {
    const heading = 'Deux variantes, vous choisissez celle qui colle à votre terrain'
    const found = paragraphs(section(RAW, heading)).find((block) =>
      block.startsWith('Dans les deux cas'),
    )
    if (found === undefined)
      throw new Error(`OF-1 no longer carries the « Dans les deux cas » consent paragraph`)
    expect(fr(found)).toBe(of1.noRecording)
  })

  it('renders the recurring coverage bullets word for word', () => {
    // OF-1 sends the reader to another section on one bullet (« (voir « Claude » plus bas) »);
    // the page has no such section, so that cross-reference — and only that shape — is dropped.
    const covers = bullets(section(RAW, 'Récurrent optionnel : supervision et maintenance')).map(
      (item) => item.replace(/\s*\(voir[^)]*\)/, ''),
    )
    expect(covers).toEqual([...of1.recurring.covers])
  })
})
