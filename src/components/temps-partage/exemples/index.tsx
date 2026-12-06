import Link from 'next/link'
import { Eyebrow } from '@/components/shell/Eyebrow'
import { EXEMPLES } from '../content'
import { typo } from '../text'
import './exemples.css'

/**
 * `#exemples`: three real cases right under the hero, sector only, a client's own words where one
 * was published, then the counted proof line and the way to the full list. Static: it sits on the
 * second screen, nothing waits for a scroll.
 */
export function Exemples() {
  return (
    <section id="exemples" className="v2-tp-exemples">
      <div className="wrap">
        <div className="tpe-head">
          <Eyebrow>{EXEMPLES.eyebrow}</Eyebrow>
          <h2>{EXEMPLES.title}</h2>
        </div>
        <ul className="tpe-list">
          {EXEMPLES.items.map((ex) => (
            <li key={ex.key} className="tpe-card">
              <span className="tpe-tag">{ex.tag}</span>
              <h3>{typo(ex.who)}</h3>
              <p className="tpe-text">{typo(ex.text)}</p>
              {ex.quote ? (
                <figure className="tpe-quote">
                  <blockquote>«&nbsp;{typo(ex.quote.text)}&nbsp;»</blockquote>
                  <figcaption>{ex.quote.by}</figcaption>
                </figure>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="tpe-proof">
          <span>{typo(EXEMPLES.proof)}</span>
          <Link href={EXEMPLES.more.href} className="tpe-more">
            {EXEMPLES.more.link}
          </Link>
        </p>
      </div>
    </section>
  )
}
