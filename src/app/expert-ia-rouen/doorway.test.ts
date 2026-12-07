/**
 * Doorway guard for /expert-ia-rouen (US-117, plan sablia-visibilite-ia-rouen E1), after the CRM
 * pages' guard (`src/content/crm/crm.doorway.test.ts`): the Rouen page must not copy the monthly offer
 * page. No run of 8 normalised words is shared between any visitor string of
 * `src/components/expert-ia-rouen/content.ts` and any of `src/components/temps-partage/content.ts`.
 *
 * Both modules are walked generically (every exported value, strings found at any depth in objects
 * and arrays; functions skipped), so the guard does not depend on either module's exact shape. Only
 * repository files are read: CI excludes the hub-bound tests.
 */
import { describe, expect, it } from 'vitest'
import * as rouen from '@/components/expert-ia-rouen/content'
import * as offer from '@/components/temps-partage/content'

const SHINGLE = 8

function normalise(text: string): string {
  return text.replace(/[   ]/g, ' ').replace(/[’‘]/g, "'")
}

/** Every string reachable from `node` (objects, arrays), normalised. */
function leaves(node: unknown, out: string[] = []): string[] {
  if (typeof node === 'string') out.push(normalise(node))
  else if (Array.isArray(node)) for (const item of node) leaves(item, out)
  else if (node !== null && typeof node === 'object')
    for (const v of Object.values(node)) leaves(v, out)
  return out
}

function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}']+/gu, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
}

function shingles(texts: string[], size = SHINGLE): Set<string> {
  const out = new Set<string>()
  for (const text of texts) {
    const w = words(text)
    for (let i = 0; i + size <= w.length; i++) out.add(w.slice(i, i + size).join(' '))
  }
  return out
}

function shared(a: string[], b: string[]): string[] {
  const sb = shingles(b)
  return [...shingles(a)].filter((s) => sb.has(s))
}

const ROUEN = leaves(Object.values(rouen))
const OFFER = leaves(Object.values(offer))

describe('doorway guard: the detector itself', () => {
  it('finds a planted 8-word run, and none in two distinct sentences', () => {
    const run = 'un responsable IA qui construit les outils de votre équipe'
    expect(shared([`Ici, ${run}.`], [`Là-bas, ${run} aussi.`]).length).toBeGreaterThan(0)
    expect(
      shared(
        ['Basé à Rouen, je travaille avec les équipes de Normandie.'],
        ['Chaque mois, un outil de plus entre en service chez vous.'],
      ),
    ).toEqual([])
  })

  it('folds typographic apostrophes and no-break spaces before comparing', () => {
    expect(
      shared(
        ['l’équipe apprend à se servir de ses propres outils chaque jour'],
        ["l'équipe apprend à se servir de ses propres outils chaque jour"],
      ).length,
    ).toBeGreaterThan(0)
  })
})

describe('doorway guard: /expert-ia-rouen vs /responsable-ia-externalise (US-117)', () => {
  it('both content modules carry visitor text long enough to compare', () => {
    expect(shingles(ROUEN).size, 'expert-ia-rouen content').toBeGreaterThan(0)
    expect(shingles(OFFER).size, 'temps-partage content').toBeGreaterThan(0)
  })

  it('no 8-word run is shared between the two pages', () => {
    expect(shared(ROUEN, OFFER)).toEqual([])
  })
})
