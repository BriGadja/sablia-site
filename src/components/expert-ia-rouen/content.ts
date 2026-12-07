/**
 * Every visitor string of `/expert-ia-rouen` (US-117, plan sablia-visibilite-ia-rouen E3), verbatim
 * from the copy Brice validated on 2026-12-07 (`textes-valides/vp-e1-page.md` of the run): only the
 * typography differs (no-break space before « : » and « ? », straight apostrophes). No amount, no
 * client named. `doorway.test.ts` forbids any 8-word run shared with `temps-partage/content.ts`.
 */

export const META = {
  title: 'Expert IA à Rouen · Sablia',
  /** The page's name in the breadcrumb data (the tab title without « · Sablia »). */
  crumb: 'Expert IA à Rouen',
  description:
    "Brice Gachadoat, fondateur de Sablia, construit des outils d'IA pour les TPE et PME et forme leurs équipes. Installé à Rouen, il travaille sur place en Normandie et à distance dans toute la France.",
} as const

export const HERO = {
  eyebrow: 'Rouen et Normandie',
  h1: 'Votre expert IA à Rouen',
  /** The first-screen sentence of the story's oracle. */
  lede: "Basé à Rouen, j'interviens en Normandie et partout en France.",
  intro:
    "Je suis Brice Gachadoat, fondateur de Sablia. J'aide les TPE et PME à utiliser l'IA dans leur travail : je construis les outils avec vous, puis je forme votre équipe à s'en servir.",
  cta: 'Réserver 30 min',
} as const

export interface Zone {
  /** Rings of the marker, nearest place first (decorative). */
  rings: 1 | 2 | 3
  /** The opening words of `text`, set in bold. */
  place: string
  text: string
}

export const ZONES = {
  title: "Où j'interviens",
  items: [
    {
      rings: 1,
      place: 'À Rouen et autour',
      text: "À Rouen et autour, je viens dans vos locaux pour le diagnostic et les ateliers avec l'équipe.",
    },
    {
      rings: 2,
      place: "En Seine-Maritime, dans l'Eure et le Calvados",
      text: "En Seine-Maritime, dans l'Eure et le Calvados, je viens sur place quand c'est utile et je travaille à distance le reste du temps.",
    },
    {
      rings: 3,
      place: 'Ailleurs en France',
      text: 'Ailleurs en France, on travaille à distance, avec une journée chez vous quand le projet le demande.',
    },
  ] satisfies readonly Zone[],
} as const

export interface Way {
  key: string
  title: string
  text: string
  link: { label: string; href: string }
}

export const ENSEMBLE = {
  title: 'Comment travailler ensemble',
  items: [
    {
      key: 'mensuel',
      title: 'Responsable IA externalisé',
      text: "Deux jours par mois, je construis un outil pour la tâche qui vous fait perdre du temps, par exemple répondre aux demandes entrantes ou résumer vos appels dans le CRM, et votre équipe apprend à l'utiliser. Ensuite, je le maintiens et je l'adapte quand vos besoins changent.",
      link: { label: "Voir l'offre mensuelle", href: '/responsable-ia-externalise' },
    },
    {
      key: 'formation',
      title: 'Formation',
      text: "Des ateliers pratiques sur l'IA générative pour les dirigeants et leurs équipes, sur place ou à distance, à partir des tâches réelles de chacun.",
      link: { label: 'Voir les formations', href: '/formations' },
    },
    {
      key: 'conference',
      title: 'Conférence',
      text: "Une intervention sur l'IA au travail pour un séminaire, une réunion d'équipe ou un événement de réseau.",
      link: { label: 'Voir les conférences', href: '/conferences' },
    },
  ] satisfies readonly Way[],
} as const

export interface Listing {
  key: string
  /** The link's visible text. */
  label: string
  href: string
  /** What follows the link, its « : » included. */
  rest: string
}

/** Sablia's public listings; the same URLs are `sameAs` of the organisation block. */
export const TROUVER = {
  title: 'Où me trouver',
  items: [
    {
      key: 'francenum',
      label: 'Référencé Activateur France Num',
      href: 'https://www.francenum.gouv.fr/activateurs/sablia',
      rest: " : ma fiche dans l'annuaire des experts du numérique pour les TPE et PME.",
    },
    {
      key: 'malt',
      label: 'Profil Malt',
      href: 'https://www.malt.fr/profile/bricegachadoat',
      rest: ' : mon profil de consultant sur Malt.',
    },
  ] satisfies readonly Listing[],
} as const

export const QUESTIONS = {
  title: 'Questions fréquentes',
  items: [
    {
      q: 'Vous vous déplacez dans toute la Normandie ?',
      a: "Oui, à Rouen, en Seine-Maritime, dans l'Eure et le Calvados. Plus loin, on travaille à distance, avec une journée sur place quand le projet le demande.",
    },
    {
      q: "Je ne sais pas par où commencer avec l'IA. On peut en parler ?",
      a: "Le premier appel ne vous coûte rien. En 30 minutes, vous me dites ce qui vous prend du temps aujourd'hui, et je vous dis ce que l'IA peut y changer, ou pas.",
    },
    {
      q: 'Vous travaillez avec quelles entreprises ?',
      a: "Des TPE et des PME jusqu'à 50 personnes : commerce, restauration, immobilier, formation. J'installe les outils dans vos propres abonnements (messagerie, CRM, Claude, n8n) : vous restez propriétaire de tout.",
    },
  ],
} as const

export const FIN = {
  title: 'Parlons de votre entreprise',
  text: 'Pendant trente minutes en visio, vous me racontez votre semaine de travail et je vous dis par où je commencerais.',
} as const
