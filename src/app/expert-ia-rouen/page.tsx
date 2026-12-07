import {
  RouenEnsemble,
  RouenHero,
  RouenQuestions,
  RouenTrouver,
  RouenZones,
} from '@/components/expert-ia-rouen'
import { FIN, META } from '@/components/expert-ia-rouen/content'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { FinBand } from '@/components/shell/FinBand'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

export const metadata = pageMetadata({
  path: '/expert-ia-rouen',
  title: META.title,
  description: META.description,
})

/**
 * « Expert IA à Rouen » (US-117): who to call for AI in Rouen and Normandy, where Brice works, the
 * three ways to work together (each linking its page), the public listings (France Num, Malt, also
 * `sameAs` of the layout's organisation block), visible questions, and the call on the « Échange de
 * 30 minutes » Calendly. No amount. Structured data: the breadcrumb only.
 */
export default function ExpertIaRouenPage() {
  return (
    <main id="contenu" tabIndex={-1}>
      <BreadcrumbJsonLd items={[{ name: META.crumb, path: '/expert-ia-rouen' }]} />
      <RouenHero />
      <RouenZones />
      <RouenEnsemble />
      <RouenTrouver />
      <RouenQuestions />
      <FinBand title={FIN.title} text={FIN.text} bookingUrl={site.formationBookingUrl} />
    </main>
  )
}
