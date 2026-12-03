import Link from 'next/link'
import { Cta } from '@/components/shell/Cta'
import { Eyebrow } from '@/components/shell/Eyebrow'
import { CopyPrompt } from '@/components/webinaire/CopyPrompt'
import { KIT, KIT_BOOKING_URL } from '@/content/webinaire'
import { pageMetadata } from '@/lib/seo'
import '@/components/webinaire/webinaire.css'

export const metadata = pageMetadata({
  path: '/webinaire/kit',
  title: KIT.meta.title,
  description: KIT.meta.description,
  noindex: true,
})

/**
 * `/webinaire/kit`: the landing of the QR code on the closing slide. One door first (the 30-minute
 * call on the webinar's Calendly event, `utm_content=kit`), then the visible skip link to the
 * documents, prompts and rules, all in the static HTML of this page: no form, no gate.
 */
export default function KitPage() {
  return (
    <main id="contenu" className="v2-webinaire">
      <section id="top" className="wbn-after">
        <div className="wrap wbn-after-in">
          <Eyebrow>{KIT.eyebrow}</Eyebrow>
          <h1>{KIT.title}</h1>
          <p className="wbn-lede">{KIT.lede}</p>

          <div className="wbn-kit-actions">
            <Cta url={KIT_BOOKING_URL} size="lg" arrow>
              {KIT.booking}
            </Cta>
            <a className="wbn-skip" href={KIT.skip.href}>
              {KIT.skip.label}
            </a>
          </div>
        </div>
      </section>

      <section id="documents" className="wbn-kit-part">
        <div className="wrap wbn-after-in">
          <h2>{KIT.documents.title}</h2>
          <p className="wbn-kit-note">{KIT.documents.note}</p>
          <div className="wbn-card wbn-file">
            <p className="wbn-file-line">{KIT.documents.all.line}</p>
            <ul className="wbn-file-links">
              {KIT.documents.all.files.map((doc) => (
                <li key={doc.file}>
                  <a className="wbn-file-link" href={doc.file} download>
                    {doc.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ol className="wbn-files">
            {KIT.documents.groups.map((group, index) => (
              <li key={group.key} className="wbn-card wbn-file">
                <h3>
                  <span className="wbn-file-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  {group.title}
                </h3>
                <p className="wbn-file-line">{group.line}</p>
                <ul className="wbn-file-links">
                  {group.files.map((doc) => (
                    <li key={doc.file}>
                      <a className="wbn-file-link" href={doc.file} download>
                        {doc.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="consignes" className="wbn-kit-part">
        <div className="wrap wbn-after-in">
          <h2>{KIT.prompts.title}</h2>
          <p className="wbn-kit-note">{KIT.prompts.line}</p>
          <ol className="wbn-prompts">
            {KIT.prompts.items.map((prompt, index) => (
              <li key={prompt.key} className="wbn-card wbn-prompt">
                <div className="wbn-prompt-head">
                  <h3>
                    <span className="wbn-file-num" aria-hidden="true">
                      {index + 1}
                    </span>
                    {prompt.title}
                  </h3>
                  <CopyPrompt text={prompt.text} label={prompt.title} />
                </div>
                <p className="wbn-prompt-text">{prompt.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="regles" className="wbn-kit-part">
        <div className="wrap wbn-after-in">
          <h2>{KIT.rules.title}</h2>
          <ol className="wbn-rules">
            {KIT.rules.items.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ol>
          <p className="wbn-ownership">{KIT.ownership}</p>

          <div className="wbn-booking">
            <p>{KIT.again}</p>
            <Cta url={KIT_BOOKING_URL} size="lg" arrow>
              {KIT.booking}
            </Cta>
          </div>

          <Link className="wbn-home" href="/">
            {KIT.home}
          </Link>
        </div>
      </section>
    </main>
  )
}
