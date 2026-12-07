import Link from 'next/link'
import { Cta } from '@/components/shell/Cta'
import { Dune } from '@/components/shell/Dune'
import { Eyebrow } from '@/components/shell/Eyebrow'
import { Emphasis, typo } from '@/components/temps-partage/text'
import { site } from '@/lib/site'
import { ENSEMBLE, HERO, QUESTIONS, TROUVER, ZONES, type Zone } from './content'
import './rouen.css'

/*
 * The sections of /expert-ia-rouen (US-117). Server components only: every text is in the static
 * HTML and nothing moves but the shared dune drift. One stylesheet scope, `.v2-rouen`, carried by
 * each section with a modifier (`is-top`, `is-zones`, …). The page's mark is a radius drawn in gold
 * sand contours: a dot (Rouen) and rings around it, large behind the hero, small before each place.
 */

/** Concentric rings around a dot (decorative): `rings` = how far from Rouen. */
function Rings({ rings, className }: { rings: Zone['rings']; className: string }) {
  const radii = [10, 17, 24].slice(0, rings)
  return (
    <svg className={className} viewBox="0 0 56 56" aria-hidden="true" focusable="false">
      {radii.map((r, i) => (
        <circle
          key={r}
          cx="28"
          cy="28"
          r={r}
          fill="none"
          strokeWidth="1.5"
          strokeDasharray={i === 2 ? '3 4' : undefined}
        />
      ))}
      <circle className="rx-dot" cx="28" cy="28" r="3.5" />
    </svg>
  )
}

/** The hero's large radius, behind the copy on wide screens (decorative). */
function Radius() {
  return (
    <svg className="rx-radius" viewBox="0 0 520 520" aria-hidden="true" focusable="false">
      <circle cx="260" cy="260" r="84" fill="none" strokeWidth="1.5" />
      <circle cx="260" cy="260" r="160" fill="none" strokeWidth="1.5" />
      <circle cx="260" cy="260" r="248" fill="none" strokeWidth="1.5" strokeDasharray="4 7" />
      <circle className="rx-dot" cx="260" cy="260" r="9" />
    </svg>
  )
}

const Arrow = ({ up = false }: { up?: boolean }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={up ? 'M7 17L17 7M9 7h8v8' : 'M5 12h14M13 6l6 6-6 6'} />
  </svg>
)

/** `#top`: who, where (the story's first-screen sentence), and the booking button. */
export function RouenHero() {
  return (
    <section id="top" className="v2-rouen is-top">
      <Radius />
      <div className="wrap rx-hero">
        <Eyebrow>{HERO.eyebrow}</Eyebrow>
        <h1>{typo(HERO.h1)}</h1>
        <p className="rx-lede">{typo(HERO.lede)}</p>
        <p className="rx-intro">{typo(HERO.intro)}</p>
        <div className="rx-cta">
          <Cta size="lg" arrow url={site.formationBookingUrl}>
            {HERO.cta}
          </Cta>
        </div>
      </div>
      <Dune back="#E8CFC8" front="#F2E3DF" edge="bottom" />
    </section>
  )
}

/** `#zones`: Rouen, the Normandy departments, the rest of France, nearest first. */
export function RouenZones() {
  return (
    <section id="zones" className="v2-rouen is-zones" aria-labelledby="zones-h2">
      <div className="wrap">
        <h2 id="zones-h2">{ZONES.title}</h2>
        <ol className="rx-zones">
          {ZONES.items.map((z) => (
            <li key={z.place} className="rx-zone">
              <Rings rings={z.rings} className="rx-rings" />
              <p>
                <Emphasis text={typo(z.text)} terms={[typo(z.place)]} />
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** `#ensemble`: the three ways to work together, each with the link to its page. */
export function RouenEnsemble() {
  return (
    <section id="ensemble" className="v2-rouen is-ensemble" aria-labelledby="ensemble-h2">
      <Dune back="#C68A8E" front="#F4ECDD" />
      <div className="wrap">
        <h2 id="ensemble-h2">{ENSEMBLE.title}</h2>
        <ul className="rx-ways">
          {ENSEMBLE.items.map((w) => (
            <li key={w.key} className="rx-way">
              <h3>{w.title}</h3>
              <p>{typo(w.text)}</p>
              <Link href={w.link.href} className="rx-link">
                {w.link.label}
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** `#trouver`: the France Num listing and the Malt profile, in visible text (also `sameAs`). */
export function RouenTrouver() {
  return (
    <section id="trouver" className="v2-rouen is-trouver" aria-labelledby="trouver-h2">
      <div className="wrap">
        <h2 id="trouver-h2">{TROUVER.title}</h2>
        <ul className="rx-listings">
          {TROUVER.items.map((l) => (
            <li key={l.key}>
              <a href={l.href} target="_blank" rel="noopener" className="rx-out">
                {l.label}
                <Arrow up />
              </a>
              {typo(l.rest)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** `#questions`: every answer in the static HTML, as a visible `<dl>` (no FAQPage data). */
export function RouenQuestions() {
  return (
    <section id="questions" className="v2-rouen is-questions" aria-labelledby="questions-h2">
      <Dune back="#C68A8E" front="#F2E3DF" />
      <div className="wrap rx-faq">
        <h2 id="questions-h2">{QUESTIONS.title}</h2>
        <dl className="rx-qa">
          {QUESTIONS.items.map((x) => (
            <div key={x.q} className="rx-item">
              <dt>{typo(x.q)}</dt>
              <dd>{typo(x.a)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
