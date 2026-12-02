import { LegalPage, LegalSection } from '@/components/legal/LegalPage'
import { NDA_LINE, PHOTO_CREDIT } from '@/content/declaration'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

export const metadata = pageMetadata({
  path: '/mentions-legales',
  title: 'Mentions légales · Sablia',
  description:
    'Mentions légales du site Sablia.io. Informations légales, hébergement, propriété intellectuelle.',
})

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      folio="Mentions · légales"
      title="Mentions légales"
      intro="Informations exigées par l'article 6-III de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN)."
      updated="Dernière mise à jour&nbsp;: 01/11/2026."
    >
      <LegalSection title="Éditeur du site">
        <p>Le site {site.domain} est édité par&nbsp;:</p>
        <ul>
          <li>GACHADOAT Brice</li>
          <li>Entrepreneur individuel</li>
          <li>SIREN&nbsp;: 940 901 127</li>
          <li>SIRET&nbsp;: 94090112700016</li>
          <li>Adresse du siège&nbsp;: 60 rue François Ier, 75008 Paris, France</li>
          <li>Date d'immatriculation&nbsp;: 24/02/2025</li>
          <li>Code APE&nbsp;: 6201Z (Programmation informatique)</li>
          <li>
            Activité&nbsp;: conseil, diagnostic, formation, accompagnement et développement
            d'automatisations et d'agents IA
          </li>
          <li>Nom commercial&nbsp;: Sablia</li>
        </ul>
      </LegalSection>

      <LegalSection title="Formation professionnelle">
        <p>{NDA_LINE}</p>
      </LegalSection>

      <LegalSection title="Responsable de la publication">
        <p>
          Brice Gachadoat, joignable par email à l'adresse{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </LegalSection>

      <LegalSection title="Hébergeur du site">
        <ul>
          <li>HOSTINGER INTERNATIONAL LIMITED</li>
          <li>61 Lordou Vironos str., 6023 Larnaca, Chypre</li>
        </ul>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>
          L'ensemble du contenu présent sur {site.domain} (textes, illustrations, logo, composition
          typographique) est la propriété exclusive de GACHADOAT Brice ou de ses partenaires. Toute
          reproduction, représentation ou exploitation sans autorisation écrite préalable est
          strictement interdite.
        </p>
      </LegalSection>

      <LegalSection title="Crédits">
        <p>{PHOTO_CREDIT}.</p>
      </LegalSection>

      <LegalSection title="Liens et marques tierces">
        <p>
          Le site renvoie ponctuellement vers des partenaires (notamment Noésia, via lien affilié)
          ou des outils tiers (Stripe, Calendly, Google Workspace, Supabase, Dipler, n8n). Les
          marques citées restent la propriété de leurs titulaires respectifs.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Pour toute demande relative au contenu, à la propriété intellectuelle ou à une
          rectification des présentes mentions, écrivez à{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
