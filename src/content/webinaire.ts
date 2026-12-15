/**
 * Every visitor-facing string of the four `/webinaire` pages (plan webinaire-bureaux-etudes-2026-11-01,
 * unit U3, stories US-86, US-88, US-90), the session facts and the form options. ONE file on purpose:
 * the hub's two text gates (`scripts/anti_slop.py --audience client,site` and the red-line guard
 * `check-redlines.py`, class client) read it as the single client-visible source of these pages.
 *
 * Red lines kept here (brief 2026-10-31, Q1-Q13): no funding word, no state label, no promised
 * figure, no scarcity or countdown, the client of October is never named (the anonymised line keeps
 * its base « 7 réponses sur 23 participants »), nothing borrowed from a competitor's titles or pages.
 */

import { site } from '@/lib/site'

/** The session the form registers for. `slug` is the one `api/webinaire.ts` writes. */
export const SESSION = {
  slug: '2026-12-03',
  title: "Bureaux d'études\u00a0: votre équipe utilise déjà l'IA. Avec quelles règles\u00a0?",
  date: 'Jeudi 3 décembre 2026',
  hours: 'de 12 h à 13 h',
  place: 'En visio, sur Google Meet',
} as const

/**
 * Booking link of the 30-minute call: the DEDICATED Calendly event type of the webinar (amendment
 * A1), NEVER `site.bookingUrl` (the CRM event type opens CRM-worded mail sequences). Its single owner
 * is unit U8, which writes it in the post-VP2 commit (hub `webinaire/config.json` holds the value).
 * While it is null, no page shows a booking button.
 */
export const BOOKING_URL: string | null = null

export const PATHS = {
  page: '/webinaire',
  merci: '/webinaire/merci',
  apresReservation: '/webinaire/apres-reservation',
  questionnaire: '/webinaire/questionnaire',
  kit: '/webinaire/kit',
} as const

export const CONTACT_EMAIL = 'brice@sablia.io'

// ── /webinaire ────────────────────────────────────────────────────────────────

/**
 * The description names no day (t-20261205-07): LinkedIn cards and search snippets keep it long after
 * a session, so it holds before, during and after any session and never moves with the date.
 */
export const PAGE_META = {
  title:
    "Bureaux d'études\u00a0: votre équipe utilise déjà l'IA. Avec quelles règles\u00a0? · Webinaire Sablia",
  description:
    "Webinaire gratuit d'une heure en visio pour les bureaux d'études\u00a0: l'IA à l'œuvre sur des documents fictifs, et les règles à poser dans votre équipe. Animé par Brice Gachadoat.",
} as const

export const HERO = {
  eyebrow: 'Webinaire gratuit · en ligne',
  lede: "Une heure en visio pour voir l'IA travailler sur des documents fictifs de bureau d'études, et repartir avec les règles à poser dans votre équipe.",
  facts: [
    {
      key: 'quand',
      label: 'Quand',
      value: 'Jeudi 3 décembre, de 12 h à 13 h',
      pastValue: 'Date à venir',
    },
    { key: 'ou', label: 'Où', value: 'En visio, sur Google Meet', pastValue: 'En visio' },
    { key: 'prix', label: 'Prix', value: 'Gratuit', pastValue: 'Gratuit' },
  ],
  cta: "Je m'inscris",
  byline: 'Animé par',
} as const

/** Figures of the branch study, quoted from the press release of 21/02/2025 (read 2026-11-01). */
export const CONSTAT = {
  eyebrow: 'Étude de la branche, février 2025',
  title: "Dans votre branche, l'IA arrive sans cadre.",
  stats: [
    {
      key: 'seuls',
      figure: '86 %',
      label: "des utilisateurs de l'IA générative se sont formés seuls",
    },
    {
      key: 'cadre',
      figure: '57 %',
      label:
        "des répondants estiment qu'aucun cadre n'a été défini par leur entreprise pour son usage",
    },
  ],
  source:
    "Source\u00a0: étude de la branche Betic (bureaux d'études, ingénierie, conseil, numérique), publiée par la Fédération Cinov en février 2025\u00a0; 628 salariés et 477 dirigeants interrogés.",
  sourceLink: 'Lire le communiqué',
  sourceHref:
    'https://pressclub.fr/wp-content/uploads/2025/02/CP_20250221_Etude-IAG_Federation-Cinov.pdf',
} as const

export const PROGRAMME = {
  eyebrow: 'Au programme',
  title: 'Une heure, quatre démonstrations',
  start: '12 h 00',
  end: '13 h 00',
  replay: 'Rejouer',
  /** Segments of the hour, in order; `weight` = approximate minutes (they add up to 60). */
  segments: [
    { key: 'cadrage', label: 'Cadrage', weight: 10 },
    { key: 'd1', label: 'Démo 1', weight: 8 },
    { key: 'd2', label: 'Démo 2', weight: 8 },
    { key: 'd3', label: 'Démo 3', weight: 8 },
    { key: 'd4', label: 'Démo 4', weight: 10 },
    { key: 'questions', label: 'Questions', weight: 16 },
  ],
  demos: [
    {
      key: 'd1',
      title: 'Le compte rendu de réunion',
      line: 'Des notes prises en vrac deviennent un compte rendu propre, prêt à relire.',
    },
    {
      key: 'd2',
      title: "Le fil de mails d'un client",
      line: 'Un long échange résumé en une page, avec une réponse préparée.',
    },
    {
      key: 'd3',
      title: "L'extrait de CCTP",
      line: "L'IA relit la pièce écrite et signale ce qui manque ou se contredit.",
    },
    {
      key: 'd4',
      title: 'Les sources et la confidentialité',
      line: 'Vérifier chaque référence citée, et savoir ce qui ne sort jamais du bureau.',
    },
  ],
  note: 'Tous les documents sont fictifs, et les démonstrations ne touchent ni aux calculs ni au dimensionnement\u00a0: la décision technique reste à vos ingénieurs.',
} as const

/** The client of October stays anonymous until its written agreement; R05 needs the base right here. */
export const PREUVE = {
  eyebrow: "Séminaire d'octobre 2026",
  figure: '9,1/10',
  line: "de note moyenne, donnée par les équipes d'une société d'ingénierie d'environ 110 personnes (7 réponses sur 23 participants).",
} as const

export const INTERVENANT = {
  eyebrow: 'Qui anime',
  name: 'Brice Gachadoat',
  role: 'Fondateur de Sablia',
  /** From the site's validated founder line (`proof.ts` FOUNDER_LINE, hub memory/identity/CAREER.md). */
  line: "J'ai passé six ans au sein de la DSI du groupe LVMH, dont cinq comme Product Owner, puis deux ans comme Consultant senior BI. Depuis janvier 2025, avec Sablia, j'installe l'IA dans les outils des entreprises.",
  photo: '/photos/accueil-meetup-ecran-720.webp',
  photoAlt: 'Brice Gachadoat anime une formation IA devant un public',
} as const

/**
 * What `/webinaire` says from the session start on, until a next date is set (Brice, 02/12; the page
 * looks ahead since t-20261205-07, LinkedIn visitors land here). It replaces the hero button and the
 * whole `#inscription` section, and the hero facts switch to their `pastValue`. Being told of the date
 * is the Tuesday letter (double opt-in, source tag `webinaire-prochaine`), never a list of its own.
 */
export const SESSION_PASSEE = {
  title: 'Prochaine date bientôt',
  line: 'La date sera annoncée dans la newsletter du mardi. Pour parler de votre équipe sans attendre, réservez un échange de 30\u00a0minutes.',
  newsletter: { label: 'Me prévenir de la date', href: '/newsletter?via=webinaire-prochaine' },
  booking: { label: 'Réserver 30 min' },
} as const

export const INSCRIPTION = {
  eyebrow: 'Gratuit',
  title: "S'inscrire à la session du 3 décembre",
  next: [
    "L'invitation Google Agenda arrive dans les minutes qui suivent, avec le lien Meet.",
    'Un rappel par mail la veille à 18 h, un autre 30 minutes avant le début.',
  ],
} as const

/** Values are the enums of `api/webinaire.ts` (TAILLES, USAGES_IA); labels are what a visitor reads. */
export const TAILLE_OPTIONS = [
  { value: '1', label: '1 personne' },
  { value: '2-9', label: '2 à 9' },
  { value: '10-49', label: '10 à 49' },
  { value: '50-249', label: '50 à 249' },
  { value: '250+', label: '250 et plus' },
] as const

export const USAGE_OPTIONS = [
  { value: 'jamais', label: 'Jamais' },
  { value: 'essai', label: "À l'essai" },
  { value: 'chaque_semaine', label: 'Chaque semaine' },
  { value: 'tous_les_jours', label: 'Tous les jours' },
] as const

export const FORM = {
  labels: {
    prenom: 'Prénom',
    nom: 'Nom',
    email: 'E-mail professionnel',
    telephone: 'Téléphone',
    fonction: 'Fonction',
    taille: "Taille de l'entreprise",
    usage_ia: "Votre usage de l'IA aujourd'hui",
    pourquoi: 'Ce que vous aimeriez y trouver (facultatif)',
  },
  placeholders: {
    telephone: '06 12 34 56 78',
    fonction: 'Ex.\u00a0: gérant, associée, chef de projet',
  },
  /** The callback box: UNTICKED by default (`rappel_consent` false), with its information line. */
  rappel: {
    label: "J'accepte d'être rappelé(e) après la session.",
    info: "Case non cochée, personne ne vous appelle. Cochée, quelqu'un de l'équipe Sablia vous appelle une fois au sujet de la formation. Pour retirer cet accord, écrivez à brice@sablia.io.",
  },
  /** The newsletter box (`newsletter`): UNTICKED by default; ticked = the Tuesday letter, nothing else. */
  newsletter: {
    label:
      "Recevoir aussi la lettre du mardi (une idée concrète d'IA au travail, un mardi matin sur deux)",
  },
  /** One sentence whose last words ARE the link (`/politique-confidentialite`): `before` + link + `after`. */
  privacy: {
    before:
      "Vos coordonnées servent à l'invitation et aux rappels de cette session. Le détail est dans la ",
    link: 'politique de confidentialité',
    after: '.',
  },
  submit: "Je m'inscris",
  sending: 'Inscription en cours…',
  busy: "Trop d'inscriptions depuis cette connexion aujourd'hui. Réessayez demain, ou écrivez à brice@sablia.io.",
  error: "L'inscription n'a pas abouti. Réessayez dans un instant, ou écrivez à brice@sablia.io.",
  /** Same text as `PHONE_ERROR` of `api/webinaire.ts`. */
  phoneError: 'Numéro de téléphone invalide (exemple\u00a0: 06 12 34 56 78)',
  /** `{champ}` = the field's label above. */
  fieldError: 'Vérifiez le champ « {champ} ».',
} as const

// ── /webinaire/merci ──────────────────────────────────────────────────────────

export const MERCI = {
  meta: {
    title: 'Inscription enregistrée · Webinaire Sablia',
    description: 'Votre inscription au webinaire du jeudi 3 décembre 2026 est enregistrée.',
  },
  eyebrow: 'Inscription enregistrée',
  title: 'À jeudi 3 décembre, 12 h',
  lede: "Voici ce qui arrive d'ici là.",
  steps: [
    {
      key: 'invitation',
      when: 'Dans les minutes qui suivent',
      what: "L'invitation Google Agenda, avec le lien Meet.",
    },
    { key: 'veille', when: 'Mercredi 2 décembre, 18 h', what: 'Un rappel par mail.' },
    { key: 'h0', when: 'Jeudi 3 décembre, 11 h 30', what: 'Le dernier rappel, avec le lien.' },
    { key: 'debut', when: '12 h', what: 'La session commence.' },
  ],
  spam: 'Rien reçu dans dix minutes\u00a0? Regardez dans les courriers indésirables, puis écrivez-moi à brice@sablia.io.',
  leave:
    "Un empêchement\u00a0: déclinez l'invitation. Pour ne plus rien recevoir sur cette session, répondez à un rappel ou écrivez-moi.",
  /** One line toward the letter, shown to every registrant: `before` + link (`href`). */
  lettre: {
    before: "Une idée concrète d'IA au travail, un mardi matin sur deux\u00a0: ",
    link: 'recevoir ma newsletter',
    href: '/newsletter?via=webinaire-merci',
  },
  booking: {
    line: 'Vous préférez en parler sans attendre la session\u00a0?',
    cta: 'Réserver un échange de 30 minutes',
  },
  home: "Retour à l'accueil",
} as const

// ── /webinaire/apres-reservation ──────────────────────────────────────────────

export const APRES = {
  meta: {
    title: 'Votre échange est réservé · Sablia',
    description:
      'Ce qui se passe après la réservation de votre échange de 30 minutes avec Brice Gachadoat.',
  },
  eyebrow: 'Échange réservé',
  title: 'Votre échange de 30 minutes est réservé',
  lede: "Avant l'appel, un mail vous propose dix questions sur votre équipe. Comptez environ cinq minutes.",
  stepsTitle: 'Et ensuite',
  steps: [
    {
      key: 'appel',
      title: "L'appel",
      line: '30 minutes sur votre équipe, ses dossiers et ses outils.',
    },
    {
      key: 'resume',
      title: 'Le résumé écrit',
      line: 'Je vous envoie ce que nous nous sommes dit.',
    },
    {
      key: 'devis',
      title: 'Le devis',
      line: 'Ce que je propose pour votre équipe, avec son prix.',
    },
    {
      key: 'convention',
      title: 'La convention de formation',
      line: 'Le document qui fixe les dates, le lieu et le programme.',
    },
    {
      key: 'paiement',
      title: 'Le paiement',
      line: 'Selon les conditions écrites dans la convention.',
    },
  ],
  move: "Besoin de déplacer l'appel\u00a0? Le lien est dans le mail de confirmation de la réservation.",
  home: "Retour à l'accueil",
} as const

// ── /webinaire/questionnaire ──────────────────────────────────────────────────

export type QuestionKind = 'long' | 'single' | 'multi'

export interface Question {
  /** Key sent to `POST /api/webinaire-questionnaire` (q1..q10, all always sent). */
  readonly key: `q${number}`
  readonly label: string
  readonly kind: QuestionKind
  readonly hint?: string
  readonly options?: readonly string[]
  /** A short free-text box next to the options (its text is appended to the answer). */
  readonly detail?: string
}

export const QUESTIONS: readonly Question[] = [
  {
    key: 'q1',
    label: "Quelles tâches votre équipe confierait-elle volontiers à l'IA\u00a0?",
    kind: 'long',
    hint: "Ex.\u00a0: comptes rendus, relecture de pièces écrites, réponses aux appels d'offres.",
  },
  {
    key: 'q2',
    label: "Quels outils d'IA sont déjà utilisés chez vous\u00a0?",
    kind: 'multi',
    options: [
      'ChatGPT',
      'Microsoft Copilot',
      'Claude',
      'Gemini',
      'Le Chat (Mistral)',
      'Autre',
      'Aucun',
      'Je ne sais pas',
    ],
  },
  {
    key: 'q3',
    label: 'Combien de personnes seraient concernées par la formation\u00a0?',
    kind: 'single',
    options: ['1 à 5', '6 à 12', '13 à 25', 'Plus de 25'],
  },
  {
    key: 'q4',
    label: 'Quelles données sensibles votre équipe manipule-t-elle\u00a0?',
    kind: 'multi',
    options: [
      'Dossiers clients',
      'Données personnelles',
      'Plans et pièces techniques',
      'Données financières',
      'Pièces de marchés publics',
      'Aucune en particulier',
    ],
  },
  {
    key: 'q5',
    label: "Qu'aimeriez-vous ne plus faire à la main\u00a0?",
    kind: 'long',
  },
  {
    key: 'q6',
    label: "Existe-t-il déjà des règles sur l'usage de l'IA chez vous\u00a0?",
    kind: 'single',
    options: ['Oui, écrites', "Oui, à l'oral", 'Pas encore', 'Je ne sais pas'],
  },
  {
    key: 'q7',
    label: 'Qui décide d’une formation dans votre entreprise\u00a0?',
    kind: 'single',
    options: ['Moi', 'Un associé ou la direction', 'Les ressources humaines', 'À plusieurs'],
  },
  {
    key: 'q8',
    label: 'Pour les trois jours de formation, quel format et quelle période\u00a0?',
    kind: 'single',
    options: ["Trois jours d'affilée", 'Trois jours étalés', 'À voir ensemble'],
    detail: 'Période souhaitée (ex.\u00a0: janvier, avant l’été)',
  },
  {
    key: 'q9',
    label: 'Des contraintes sur place\u00a0?',
    kind: 'long',
    hint: 'Salle, ordinateurs, accès à internet, horaires.',
  },
  {
    key: 'q10',
    label: "Une question ou un sujet à aborder pendant l'appel\u00a0?",
    kind: 'long',
  },
]

export const QUESTIONNAIRE = {
  meta: {
    title: 'Dix questions avant notre échange · Sablia',
    description: "Le questionnaire envoyé avant l'échange de 30 minutes avec Brice Gachadoat.",
  },
  eyebrow: 'Avant notre échange',
  title: 'Dix questions sur votre équipe',
  hello: 'Bonjour {prenom},',
  lede: "Vos réponses me servent à arriver à l'appel en connaissant déjà votre situation. Comptez cinq minutes\u00a0; aucune question n'est obligatoire.",
  loading: 'Ouverture du questionnaire…',
  /** `{n}` answered questions. */
  progress: '{n} sur 10',
  progressLabel: 'Questions répondues',
  submit: 'Envoyer mes réponses',
  sending: 'Envoi en cours…',
  needOne: 'Répondez à au moins une question pour envoyer.',
  unknown:
    "Ce lien n'est pas reconnu. Il a peut-être été copié en partie\u00a0: rouvrez le lien du mail, ou écrivez à brice@sablia.io.",
  already:
    'Vos réponses sont déjà enregistrées. Pour ajouter quelque chose, répondez au mail ou écrivez à brice@sablia.io.',
  /** `{prenom}` may be empty: the comma goes with it. */
  done: "Merci{prenom}. Vos réponses sont enregistrées, on en parle pendant l'appel.",
  error:
    "L'envoi n'a pas abouti. Vos réponses sont toujours là\u00a0: réessayez, ou écrivez à brice@sablia.io.",
  unreachable:
    "Le questionnaire ne s'ouvre pas pour le moment. Réessayez dans un instant, ou écrivez à brice@sablia.io.",
  invalid:
    'Une réponse est trop longue (1 000 caractères au plus). Raccourcissez-la, puis renvoyez.',
} as const

// ── « prochain webinaire » banner (flag OFF until relay R4) ───────────────────

/**
 * The banner of todo t-20261031-33. Shipped OFF: it renders nothing while `enabled` is false, and it
 * is mounted nowhere yet (turning it on = this flag + one mount line, after the merge to main).
 */
export const NEXT_WEBINAR_BANNER = {
  enabled: false as boolean,
  label: 'Prochain webinaire',
  text: "Jeudi 3 décembre à 12 h\u00a0: « Bureaux d'études\u00a0: votre équipe utilise déjà l'IA. Avec quelles règles\u00a0? »",
  cta: "S'inscrire",
  href: '/webinaire',
}

// ── /webinaire/kit ────────────────────────────────────────────────────────────

/**
 * `/webinaire/kit`: where the QR code of the closing slide lands (Brice, 02/12). The same single door
 * as the deck (the 30-minute call, its own `utm_content=kit`), then, visible and honest, the skip
 * link to the documents: no form, no email gate, no price, no programme, no other offer. Prompts 1
 * and 2 are the text of the hub's `session/chat-fin-de-seance.md`, prompts 3 and 4 that of slides 8
 * and 10 (demos rebuilt on 02/12), the four rules slide 13 of the deck. The files are copies of the hub's
 * `session/` documents (demos 3 and 4 in their real formats since 02/12), served from
 * `public/webinaire/kit/`.
 */
export const KIT_BOOKING_URL = `${site.formationBookingUrl}?utm_source=webinaire&utm_medium=qr&utm_campaign=webinaire-2026-12-03&utm_content=kit`

export const KIT = {
  meta: {
    title: 'Le kit de la séance · Webinaire Sablia',
    description:
      'Les documents fictifs, les consignes et les quatre règles du webinaire du 3 décembre 2026.',
  },
  eyebrow: 'Webinaire du 3 décembre',
  title: 'Le kit de la séance',
  lede: 'Les documents fictifs des quatre démonstrations, les consignes à copier et les quatre règles pour votre équipe.',
  booking: 'Parler de mon projet avec Brice (30 min, gratuit)',
  skip: { label: 'Passer, je veux juste les documents', href: '#documents' },
  documents: {
    title: 'Les documents des quatre démonstrations',
    all: {
      line: 'Tout le kit en un fichier : les documents rangés par démo, et les consignes en PDF avec, pour chaque démo, la situation et ce que vous devez obtenir.',
      files: [
        { label: 'Tout le kit (zip)', file: '/webinaire/kit/kit-webinaire-bureaux-etudes.zip' },
        { label: 'Les consignes (PDF)', file: '/webinaire/kit/consignes-kit-webinaire.pdf' },
      ],
    },
    note: "Documents fictifs, écrits pour la séance\u00a0: la commune, l'opération, les entreprises, les personnes et les montants sont inventés.",
    groups: [
      {
        key: 'demo-1',
        title: 'Démo 1 · La note vocale de chantier',
        line: "La transcription brute d'une note vocale dictée après une réunion de chantier.",
        files: [
          { label: 'Note vocale (PDF)', file: '/webinaire/kit/doc-1-note-vocale-chantier.pdf' },
        ],
      },
      {
        key: 'demo-2',
        title: 'Démo 2 · Le projet du bureau',
        line: "Le dossier de consultation et les quatre fichiers du bureau d'études Calvelle Ingénierie, à réunir dans un projet Claude avec la consigne du projet.",
        files: [
          { label: 'Dossier de consultation (PDF)', file: '/webinaire/kit/doc-2-dce-extrait.pdf' },
          { label: 'Fiche du bureau (PDF)', file: '/webinaire/kit/calvelle-fiche-bureau.pdf' },
          { label: 'Plan de charge (Excel)', file: '/webinaire/kit/calvelle-plan-de-charge.xlsx' },
          {
            label: 'Études en cours (Excel)',
            file: '/webinaire/kit/calvelle-etudes-en-cours.xlsx',
          },
          {
            label: 'Suivi des honoraires (Excel)',
            file: '/webinaire/kit/calvelle-suivi-honoraires.xlsx',
          },
        ],
      },
      {
        key: 'demo-3',
        title: 'Démo 3 · Le CCTP et la DPGF du lot 05',
        line: "Le CCTP en Word et en PDF, la DPGF en Excel telle que la maîtrise d'œuvre la diffuse, à chiffrer.",
        files: [
          { label: 'CCTP (Word)', file: '/webinaire/kit/cctp-lot-05-menuiseries-interieures.docx' },
          { label: 'CCTP (PDF)', file: '/webinaire/kit/cctp-lot-05-menuiseries-interieures.pdf' },
          {
            label: 'DPGF (Excel)',
            file: '/webinaire/kit/dpgf-lot-05-menuiseries-interieures.xlsx',
          },
        ],
      },
      {
        key: 'demo-4',
        title: 'Démo 4 · Les cinq offres du lot 05',
        line: 'Cinq entreprises, cinq façons de répondre\u00a0: deux DPGF remplies, un devis, un courrier, un mail. Les critères sont dans le dossier de consultation de la démo 2.',
        files: [
          {
            label: 'Offre 1, DPGF remplie (Excel)',
            file: '/webinaire/kit/offre-1-dpgf.xlsx',
          },
          { label: 'Offre 2, devis (PDF)', file: '/webinaire/kit/offre-2-devis.pdf' },
          {
            label: 'Offre 3, DPGF remplie (Excel)',
            file: '/webinaire/kit/offre-3-dpgf.xlsx',
          },
          {
            label: 'Offre 4, courrier (Word)',
            file: '/webinaire/kit/offre-4-courrier.docx',
          },
          {
            label: 'Offre 4, courrier (PDF)',
            file: '/webinaire/kit/offre-4-courrier.pdf',
          },
          { label: 'Offre 5, mail imprimé (PDF)', file: '/webinaire/kit/offre-5-mail.pdf' },
        ],
      },
    ],
  },
  prompts: {
    title: 'Les consignes des quatre démos',
    line: 'À copier telles quelles dans votre outil, avec les documents. Pour la démo 2, la consigne du projet va dans les instructions du projet, puis les deux questions dans une conversation.',
    copy: 'Copier',
    copied: 'Copié',
    items: [
      {
        key: 'compte-rendu',
        title: "Compte rendu d'une note vocale",
        text: 'Voici la transcription de ma note vocale après la réunion de chantier. Fais-en un compte rendu par lot, puis un tableau des actions\u00a0: qui, quoi, pour quand. S\'il manque un responsable ou une date, écris "à préciser". N\'ajoute rien qui ne soit pas dans la note.',
      },
      {
        key: 'projet-instructions',
        title: 'Démo 2 · La consigne du projet',
        text: "Tu aides la direction de Calvelle Ingénierie, bureau d'études, à piloter ses missions. Tu t'appuies uniquement sur les fichiers du projet. 1. Chaque information cite sa source : le nom du fichier et l'onglet. Pour le dossier de consultation, la pièce et l'article (exemple : RC, article 1.4). 2. Tu ne fais aucun calcul : ni addition, ni soustraction, ni pourcentage, ni estimation. Les charges, heures, marges et montants se lisent dans les fichiers, tels qu'ils y sont écrits. Si un chiffre utile n'y est pas, tu le dis. 3. Ce qui n'est pas dans les fichiers, y compris un article cité par une pièce mais absent du dossier, s'écrit \"non fourni\", mot pour mot. Tu ne le complètes jamais avec ce que tu sais par ailleurs, et tu dis ce qu'il faudrait demander pour l'avoir. 4. Tu signales les contradictions entre pièces, sans choisir laquelle a raison. 5. Tu ne décides pas à la place du gérant. Tu présentes ce qui tient, ce qui coince, les options possibles et ce qui manque. La décision lui revient. Réponds en français, directement dans la conversation, sans créer de document. Court et lisible sur un écran partagé.",
      },
      {
        key: 'projet-consultation',
        title: 'Démo 2 · La fiche de la consultation',
        text: "Fais la fiche de la consultation de la salle des Tilleuls, pour l'équipe et pour la commune : dates limites, délais, visite, pièces à remettre, critères de jugement, pénalités. Puis liste ce qui cloche dans notre dossier avant que les entreprises le trouvent.",
      },
      {
        key: 'projet-mission',
        title: 'Démo 2 · La mission tient-elle ?',
        text: "Le chantier de Valmorin démarre en janvier : qui on met dessus pour l'analyse des offres (décembre) puis le visa et le suivi de chantier (janvier à mai), est-ce que ça tient avec nos études en cours, la mission reste-t-elle rentable avec les heures prévues, faut-il un renfort ou décaler une étude ?",
      },
      {
        key: 'ecarts',
        title: 'Écarts CCTP et DPGF',
        text: "Voici le CCTP et la DPGF du lot 05. Compare-les\u00a0: ce qui est décrit au CCTP sans poste dans la DPGF, ce qui est dans la DPGF sans description au CCTP, ce qui diffère entre les deux. Pour chaque écart, cite l'article et le poste, et la question à trancher. Aucun avis technique. Écris une ligne par écart dans l'onglet Questions à la maîtrise d'œuvre.",
      },
      {
        key: 'offres',
        title: 'Cinq offres, un avis',
        text: "Voici cinq offres pour le lot 05, dans cinq formats différents. Consolide-les dans un seul tableau poste par poste selon la DPGF, en recopiant les montants tels qu'ils sont écrits. Sors les incohérences, ce qui est prioritaire à clarifier, et donne-moi ton avis sur chaque offre au regard des critères du dossier de consultation.",
      },
    ],
  },
  rules: {
    title: 'Quatre règles pour commencer',
    items: [
      "Relire les noms, les dates et les responsables avant d'envoyer un compte rendu.",
      "Chaque point d'une synthèse cite sa pièce et son article, et on en ouvre quelques-uns.",
      "Un écart entre CCTP et DPGF devient une question pour la maîtrise d'œuvre.",
      "Les montants se vérifient dans l'offre, et une vraie offre ne part jamais dans un outil public.",
    ],
  },
  ownership: 'Avant de coller un vrai document\u00a0: à qui appartient ce fichier\u00a0?',
  again: 'Pour appliquer ces règles à vos propres dossiers\u00a0:',
  home: "Retour à l'accueil",
} as const
