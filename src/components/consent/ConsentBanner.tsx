'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { OPEN_EVENT, readConsent, writeConsent } from '@/lib/consent'
import './consent.css'

/** Phones: the width under which consent.css stacks the banner (its 640 px breakpoint). */
const PHONE = '(max-width: 639.98px)'

/**
 * The consent banner (US-66). One question: may we record, anonymously, clicks and scrolling on
 * these pages (tier 2)? The cookieless audience count (tier 1) does not depend on the answer.
 *
 * Both answers are the same button: same class, same row, refusal first in the DOM (the CNIL
 * asks that refusing be as easy as accepting). Not modal, no wall, no animation. Silence stores
 * nothing and records nothing. Escape counts as a refusal and is stored, so the question is not
 * asked on every page. Closed in the static HTML: it opens in an effect, after hydration.
 *
 * On a phone it opens at the visitor's first scroll or key press, not on load: no banner tall
 * enough to say its purpose fits under the home's four doors (they end 46 px above the bottom of
 * a 390 × 844 screen), and silence records nothing, so waiting costs no consent.
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, reopen)
    let stopWaiting = () => {}
    if (readConsent() === null) {
      if (window.matchMedia?.(PHONE).matches) {
        const show = () => {
          setOpen(true)
          stopWaiting()
        }
        window.addEventListener('scroll', show, { passive: true })
        document.addEventListener('keydown', show)
        stopWaiting = () => {
          window.removeEventListener('scroll', show)
          document.removeEventListener('keydown', show)
        }
      } else {
        setOpen(true)
      }
    }
    return () => {
      window.removeEventListener(OPEN_EVENT, reopen)
      stopWaiting()
    }
  }, [])

  const choose = (replay: boolean) => {
    writeConsent(replay)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        writeConsent(false)
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    // A focused element scrolled into view stops above the banner, never under it (WCAG 2.4.11),
    // and the page ends a banner's height lower, so its last footer links can get out from under it.
    const root = document.documentElement
    const height = `${ref.current?.offsetHeight ?? 0}px`
    root.style.scrollPaddingBottom = height
    document.body.style.paddingBottom = height
    return () => {
      document.removeEventListener('keydown', onKey)
      root.style.scrollPaddingBottom = ''
      document.body.style.paddingBottom = ''
    }
  }, [open])

  if (!open) return null

  return (
    <section
      ref={ref}
      data-consent-banner=""
      aria-label="Choix de confidentialité"
      className="v2-consent"
    >
      <div className="v2-consent-inner">
        <div className="v2-consent-copy">
          <p className="v2-consent-title">Aidez-nous à améliorer ce site</p>
          <p className="v2-consent-text">
            <span className="v2-consent-short">
              Avec votre accord, nous enregistrons, sans vous identifier directement, vos clics et
              vos défilements pour repérer ce qui est difficile à utiliser.
            </span>
            <span className="v2-consent-long">
              Nous mesurons la fréquentation de ce site de façon anonyme, sans cookie et sans vous
              suivre d'un site à l'autre. Avec votre accord, nous enregistrons aussi, sans vous
              identifier directement, vos clics et vos défilements sur nos pages pour repérer ce qui
              est difficile à utiliser. Les champs de saisie et les formulaires ne sont jamais
              enregistrés. Ces données sont hébergées sur notre serveur en France (sauvegardes
              chiffrées) et ne sont jamais revendues.
            </span>{' '}
            <Link href="/politique-confidentialite">En savoir plus</Link>
          </p>
        </div>
        <div className="v2-consent-answers">
          <button type="button" className="v2-consent-answer" onClick={() => choose(false)}>
            Tout refuser
          </button>
          <button type="button" className="v2-consent-answer" onClick={() => choose(true)}>
            Tout accepter
          </button>
        </div>
      </div>
    </section>
  )
}
