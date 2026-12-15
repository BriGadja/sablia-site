import { LegalPage, LegalSection } from '@/components/legal/LegalPage'
import { pageMetadata } from '@/lib/seo'
import { site } from '@/lib/site'

export const metadata = pageMetadata({
  path: '/politique-confidentialite',
  title: 'Politique de confidentialité · Sablia',
  description:
    'Politique de confidentialité et gestion des données personnelles de Sablia.io. Conformité RGPD.',
})

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage
      folio="Confidentialité · RGPD"
      title="Politique de confidentialité"
      intro="Comment Sablia collecte, utilise et protège vos données personnelles. Conforme au Règlement général sur la protection des données (RGPD) et à la Loi Informatique et Libertés."
      updated="Dernière mise à jour&nbsp;: 01/11/2026."
    >
      <LegalSection title="Données collectées via le formulaire Diagnostic">
        <p>
          Lorsque vous soumettez le formulaire « Démarrer mon diagnostic » sur {site.domain}, nous
          collectons strictement les champs que vous renseignez&nbsp;:
        </p>
        <ul>
          <li>votre nom</li>
          <li>votre adresse email professionnelle</li>
          <li>le nom de votre entreprise</li>
          <li>la description facultative du process qui vous coûte du temps</li>
        </ul>
        <p>
          Aucune donnée n'est collectée silencieusement. Aucun cookie de pistage n'est déposé sans
          votre consentement.
        </p>
      </LegalSection>

      <LegalSection title="Finalités">
        <p>Ces données sont utilisées uniquement pour&nbsp;:</p>
        <ul>
          <li>vous recontacter afin d'organiser l'intake du diagnostic</li>
          <li>préparer le livrable PDF du diagnostic</li>
          <li>émettre la facture correspondante</li>
        </ul>
        <p>Elles ne sont jamais revendues, louées, ni transmises à un tiers marketing.</p>
      </LegalSection>

      <LegalSection title="Base légale">
        <p>
          Le traitement repose sur votre consentement explicite (case à cocher RGPD au bas du
          formulaire) et sur l'exécution des mesures précontractuelles que vous demandez (article
          6-1-b du RGPD).
        </p>
      </LegalSection>

      <LegalSection title="Durée de conservation">
        <p>
          Les données liées à une demande de diagnostic sont conservées 3 ans à compter du dernier
          contact utile, sauf obligation légale supérieure (comptabilité&nbsp;: 10 ans pour les
          factures). Les demandes non converties sont anonymisées au-delà de 18 mois.
        </p>
      </LegalSection>

      <LegalSection title="Newsletter">
        <p>
          Finalité&nbsp;: vous envoyer « L&apos;IA au travail », la lettre du mardi de Brice
          Gachadoat (un sujet du travail de bureau avec l&apos;IA, un mardi sur deux).
        </p>
        <p>
          Base légale&nbsp;: votre consentement, donné en cochant la case prévue sur un formulaire
          du site, en cliquant le lien de confirmation reçu après une inscription sur la page
          Newsletter, ou en cliquant le bouton d&apos;un mail d&apos;invitation.
        </p>
        <p>
          Données&nbsp;: votre prénom, votre adresse email et les dates de votre inscription et de
          votre désinscription. Aucun suivi d&apos;ouverture ni de clic n&apos;est fait sur la
          lettre. Pour limiter les abus, une empreinte de l&apos;adresse IP accompagne une demande
          d&apos;inscription tant qu&apos;elle n&apos;est pas confirmée. Nous gardons aussi le lien
          par lequel vous êtes arrivé (par exemple une ressource ou un post), pour savoir quels
          canaux fonctionnent.
        </p>
        <p>
          Durée&nbsp;: jusqu&apos;à votre désinscription. Une demande d&apos;inscription non
          confirmée est effacée 7 jours après notre dernier envoi (le mail de confirmation ou son
          unique rappel)&nbsp;; si aucun mail n&apos;a pu partir, nous l&apos;envoyons dès que
          possible, et sans envoi la demande est effacée au plus tard 30 jours après.
        </p>
        <p>
          Désinscription&nbsp;: un lien dans chaque lettre. Vos autres droits s&apos;exercent en
          écrivant à <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </LegalSection>

      <LegalSection title="Webinaire">
        <p>
          Données&nbsp;: quand vous vous inscrivez à un webinaire sur la page Webinaire, nous
          enregistrons votre prénom, votre nom, votre adresse email, votre téléphone, votre
          fonction, la taille de votre entreprise, votre usage de l&apos;IA, votre question si vous
          en posez une, et votre réponse à la case de rappel. Pour limiter les abus, une empreinte
          de l&apos;adresse IP accompagne l&apos;inscription. Après la séance, nous notons si vous y
          avez assisté. Si vous réservez ensuite un échange, nous gardons aussi vos réponses au
          questionnaire de préparation.
        </p>
        <p>
          Finalités&nbsp;: vous envoyer l&apos;invitation à la séance et deux rappels par
          mail&nbsp;; vous rappeler une fois au sujet de la formation, seulement si vous avez coché
          la case prévue&nbsp;; vous envoyer la lettre du mardi, si vous cochez la case&nbsp;; vous
          envoyer un questionnaire de préparation, seulement après la réservation d&apos;un échange
          de 30 minutes. Votre inscription figure aussi dans notre fichier de contacts, avec votre
          réponse à la case de rappel&nbsp;: sans la case cochée, personne ne vous appelle.
        </p>
        <p>
          Base légale&nbsp;: votre demande d&apos;inscription (article 6-1-b du RGPD)&nbsp;; pour le
          rappel, votre consentement, donné en cochant la case, que vous pouvez retirer à tout
          moment.
        </p>
        <p>
          Destinataires&nbsp;: l&apos;équipe Sablia et les prestataires de la séance. Google&nbsp;:
          l&apos;invitation passe par Google Agenda et la séance se tient sur Google Meet&nbsp;; la
          liste des invités n&apos;est pas visible des autres participants. Resend envoie les mails
          de rappel et le questionnaire, Supabase stocke les données, Calendly sert à réserver
          l&apos;échange de 30 minutes. Rien n&apos;est revendu ni transmis à un tiers marketing.
        </p>
        <p>
          Durée&nbsp;: 3 ans à compter de votre inscription ou du dernier contact venu de vous (un
          message, une réservation).
        </p>
        <p>
          Vos choix&nbsp;: pour ne plus recevoir les mails de rappel, déclinez l&apos;invitation ou
          répondez à l&apos;un de nos mails. Pour retirer votre accord au rappel téléphonique ou
          faire effacer vos données, répondez à l&apos;un de nos mails ou écrivez à{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </LegalSection>

      <LegalSection title="Prospection commerciale par e-mail">
        <p>
          Responsable&nbsp;: Sablia, représentée par Brice Gachadoat (
          <a href={`mailto:${site.email}`}>{site.email}</a>).
        </p>
        <p>
          Finalité&nbsp;: proposer une formation à l&apos;IA, dans l&apos;entreprise, à des
          professionnels dont l&apos;activité s&apos;y rapporte.
        </p>
        <p>
          Données&nbsp;: l&apos;adresse email professionnelle de l&apos;entreprise, son nom, son
          activité et une phrase tirée de son propre site.
        </p>
        <p>
          Source&nbsp;: l&apos;adresse que l&apos;entreprise publie elle-même sur son site ou sur sa
          fiche Google Maps. Aucune adresse n&apos;est achetée ni reconstituée.
        </p>
        <p>
          Base légale&nbsp;: l&apos;intérêt légitime (article 6-1-f du RGPD). Le message
          s&apos;adresse à un professionnel et porte sur un sujet lié à son métier.
        </p>
        <p>
          Opposition&nbsp;: à tout moment, avec effet immédiat. Répondez « stop » au message ou
          écrivez à <a href={`mailto:${site.email}`}>{site.email}</a>. Aucun autre message ne suit.
        </p>
        <p>
          Durée&nbsp;: 3 ans au plus après le dernier contact. Après une opposition, nous ne gardons
          que la ligne nécessaire pour la respecter.
        </p>
        <p>Vos autres droits sont décrits dans la section « Vos droits ».</p>
      </LegalSection>

      <LegalSection title="Hébergement et sous-traitants">
        <p>Les données transitent et sont stockées via les prestataires suivants&nbsp;:</p>
        <ul>
          <li>
            <strong>Hostinger</strong>&nbsp;: hébergement du site et de la mesure d'audience, sur un
            serveur dédié à Sablia en France&nbsp;; les sauvegardes chiffrées sont déposées sur
            Google Drive
          </li>
          <li>
            <strong>Resend</strong>&nbsp;: envoi des emails de confirmation, des notifications
            internes et de la lettre du mardi (newsletter), ainsi que des rappels et du
            questionnaire des webinaires&nbsp;; Resend héberge ses données aux États-Unis, sous
            clauses contractuelles types
          </li>
          <li>
            <strong>Google</strong>&nbsp;: invitations et séances en visio des webinaires (Google
            Agenda, Google Meet)
          </li>
          <li>
            <strong>YouTube</strong>&nbsp;: lecture des vidéos, chargée uniquement après un clic sur
            la vidéo
          </li>
          <li>
            <strong>n8n (self-hosted)</strong>&nbsp;: orchestration des formulaires (serveur France,
            propriété Sablia)
          </li>
          <li>
            <strong>Supabase</strong>&nbsp;: base de données (région Europe, DPA signé)
          </li>
          <li>
            <strong>Stripe</strong>&nbsp;: traitement des paiements (Irlande / États-Unis, conforme
            PCI-DSS)
          </li>
          <li>
            <strong>Calendly</strong>&nbsp;: prise de rendez-vous (États-Unis, DPA signé)
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Vos droits">
        <p>Conformément au RGPD, vous disposez à tout moment des droits suivants&nbsp;:</p>
        <ul>
          <li>droit d'accès, de rectification, d'effacement de vos données</li>
          <li>droit à la limitation et à la portabilité</li>
          <li>droit d'opposition au traitement</li>
          <li>droit de retirer votre consentement à tout moment</li>
        </ul>
        <p>
          Pour exercer l'un de ces droits, il suffit d'écrire à{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>. Réponse sous 30 jours maximum.
        </p>
        <p>
          Vous avez également le droit d'introduire une réclamation auprès de la CNIL (
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
            cnil.fr
          </a>
          ).
        </p>
      </LegalSection>

      <LegalSection title="Mesure d'audience et enregistrement des écrans">
        <p>
          {site.domain} mesure sa fréquentation avec un outil hébergé sur notre propre serveur
          (Umami), sans cookie, sans identifiant persistant et sans vous suivre d'un site à l'autre.
          Sont comptés&nbsp;: les pages vues, les clics sur les liens et les boutons, la profondeur
          de défilement, les liens sortants. Ces statistiques sont conservées 25 mois au plus.
        </p>
        <p>
          Si vous cliquez sur « Tout accepter » dans le bandeau, nous enregistrons en plus, sans
          vous identifier directement, vos déplacements et vos clics sur nos pages (replay et cartes
          de chaleur) pour repérer ce qui est difficile à utiliser. Les champs de saisie sont
          masqués et les formulaires ne sont jamais enregistrés. Ces enregistrements sont conservés
          180 jours puis supprimés. Sans votre accord, ou si vous cliquez sur « Tout refuser » ou ne
          répondez pas, rien n'est enregistré.
        </p>
        <p>
          Votre choix est mémorisé dans votre navigateur (clé <code>sablia_consent</code>) pour 6
          mois, puis le bandeau vous le redemande. Vous pouvez le modifier à tout moment avec le
          lien « Gérer mes choix » en bas de chaque page&nbsp;; retirer votre accord recharge la
          page.
        </p>
        <p>
          Les vidéos YouTube ne chargent rien chez YouTube tant que vous n'avez pas cliqué dessus.
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          {site.domain} ne dépose aucun cookie à des fins de mesure d'audience ou de publicité.
          Seuls les cookies strictement nécessaires au fonctionnement du site (session Calendly,
          lorsque vous ouvrez la réservation) peuvent être déposés.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
