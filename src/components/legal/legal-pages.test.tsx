import { describe, expect, it } from 'vitest'
import MentionsLegales from '@/app/mentions-legales/page'
import PolitiqueConfidentialite from '@/app/politique-confidentialite/page'
import { text } from '@/components/legal/helpers.test-util'
import { NDA_LINE, PHOTO_CREDIT } from '@/content/declaration'

/**
 * US-65 / US-66 / lot 0 VPS: the legal pages say what the site now does (own server at Hostinger, audience
 * measurement without cookie, recording only after « Tout accepter », YouTube after a click, encrypted backups).
 */
describe('politique de confidentialité', () => {
  const t = text(<PolitiqueConfidentialite />)

  it('has a section on audience measurement and screen recording, with the retention periods', () => {
    expect(t).toContain("Mesure d'audience et enregistrement des écrans")
    expect(t).toContain('sans cookie')
    expect(t).toContain('25 mois')
    expect(t).toContain('180 jours')
  })

  it('says the recording needs « Tout accepter », never covers forms, and can be withdrawn', () => {
    expect(t).toContain('Tout accepter')
    expect(t).toMatch(/formulaires? ne sont jamais enregistrés/)
    expect(t).toContain('Gérer mes choix')
  })

  it('says YouTube is loaded only after a click', () => {
    expect(t).toMatch(/YouTube[^.]*uniquement après un clic/)
  })

  it('lists the real hosting chain, with encrypted backups', () => {
    for (const w of ['Hostinger', 'Resend', 'Supabase', 'Calendly']) expect(t).toContain(w)
    expect(t).toMatch(/sauvegardes chiffrées/)
    expect(t).not.toContain('Vercel Inc.')
  })

  it('names the choice storage key', () => {
    expect(t).toContain('sablia_consent')
  })

  // US-84: the Tuesday letter is a processing of its own, on consent.
  it('has a Newsletter section: purpose, consent, data, no tracking, retention, unsubscribe, rights', () => {
    expect(t).toContain('Newsletter')
    expect(t).toContain("L'IA au travail")
    expect(t).toMatch(/Base légale : votre consentement/)
    expect(t).toMatch(/case[^.]*formulaire du site/)
    expect(t).toMatch(/lien de confirmation/)
    expect(t).toMatch(/bouton[^.]*invitation/)
    expect(t).toMatch(
      /prénom, votre adresse email[^.]*dates de votre inscription et de votre désinscription/,
    )
    expect(t).toContain("Aucun suivi d'ouverture ni de clic")
    // Rewritten (Q2-A, plan sablia-newsletter-circuit-croissance): it was « effacée sous 7 jours ».
    expect(t).not.toMatch(/effacée sous 7 jours/)
    expect(t).toContain(
      "Une demande d'inscription non confirmée est effacée 7 jours après notre dernier envoi (le mail de confirmation ou son unique rappel) ; si aucun mail n'a pu partir, nous l'envoyons dès que possible, et sans envoi la demande est effacée au plus tard 30 jours après.",
    )
    expect(t).toContain("jusqu'à votre désinscription")
    expect(t).toContain('un lien dans chaque lettre')
    expect(t).toContain('brice@sablia.io')
  })

  it('Newsletter : the source link of a sign-up is kept, and why; the webinar box feeds the letter', () => {
    expect(t).toContain(
      'Nous gardons aussi le lien par lequel vous êtes arrivé (par exemple une ressource ou un post), pour savoir quels canaux fonctionnent.',
    )
    expect(t).toMatch(/Finalités : [^.]*la lettre du mardi, si vous cochez la case/)
  })

  it('has a Prospection section: heading, legitimate interest, « stop » opt-out, contact address', () => {
    expect(t).toContain('Prospection commerciale par e-mail')
    expect(t).toContain('intérêt légitime')
    expect(t).toContain('stop')
    expect(t).toContain('brice@sablia.io')
  })

  it('Newsletter: Resend also sends the Tuesday letter, from the United States under standard contractual clauses', () => {
    expect(t).toContain(
      'envoi des emails de confirmation, des notifications internes et de la lettre du mardi (newsletter)',
    )
    expect(t).toContain(
      'Resend héberge ses données aux États-Unis, sous clauses contractuelles types',
    )
  })

  // Webinar plan U3b: the registration of /webinaire is a processing of its own.
  it('has a Webinaire section: data, purposes, legal basis, recipients, retention, how to withdraw', () => {
    expect(t).toContain('Webinaire')
    expect(t).toMatch(
      /prénom, votre nom, votre adresse email, votre téléphone, votre fonction, la taille de votre entreprise, votre usage de l'IA, votre question si vous en posez une, et votre réponse à la case de rappel/,
    )
    expect(t).toMatch(/empreinte de l'adresse IP accompagne l'inscription/)
    expect(t).toMatch(/si vous y avez assisté/)
    expect(t).toMatch(/questionnaire de préparation, seulement après la réservation d'un échange/)
    expect(t).toMatch(/l'invitation à la séance et deux rappels par mail/)
    expect(t).toMatch(/seulement si vous avez coché la case/)
    expect(t).toMatch(/pour le rappel, votre consentement/)
    for (const w of ['Google Agenda', 'Google Meet', 'Resend', 'Supabase', 'Calendly']) {
      expect(t).toContain(w)
    }
    expect(t).toMatch(/liste des invités n'est pas visible des autres participants/)
    expect(t).toMatch(/3 ans à compter de votre inscription ou du dernier contact venu de vous/)
    expect(t).toMatch(/déclinez l'invitation ou répondez à l'un de nos mails/)
    expect(t).toMatch(/retirer votre accord au rappel[^.]*brice@sablia\.io/)
    expect(t).toMatch(/Dernière mise à jour\s: 01\/11\/2026\./)
  })

  it('Webinaire: Google is listed among the processors, Resend sends the reminders', () => {
    expect(t).toMatch(/Google : invitations et séances en visio des webinaires/)
    expect(t).toMatch(/ainsi que des rappels et du questionnaire des webinaires/)
  })
})

describe('mentions légales', () => {
  // Hostinger's Universal Terms of Service § 2: the contracting entity for a customer in France is the Cyprus company.
  const t = text(<MentionsLegales />)
  it('names the Hostinger entity that contracts with a French customer, no longer Vercel', () => {
    expect(t).toContain('HOSTINGER INTERNATIONAL LIMITED')
    expect(t).toContain('61 Lordou Vironos str., 6023 Larnaca, Chypre')
    expect(t).not.toContain('Vilnius')
    expect(t).not.toContain('Vercel Inc.')
  })
  it('names the editor and says nothing the content gate bans', () => {
    expect(t).toContain('SIRET : 94090112700016')
    expect(t).not.toMatch(/IAPreneurs/i)
  })
  // US-96 (plan site-formation-lot1, U5): the declaration only in the L6352-12 form, and the photo credit.
  it('carries « Formation professionnelle » with the exact L6352-12 sentence, once', () => {
    expect(t).toContain(`Formation professionnelle ${NDA_LINE}`)
    expect(t.split('28760834576')).toHaveLength(2)
    expect(t).not.toMatch(/déclaration d'activité/i)
  })
  it('credits the photos and dates the update', () => {
    expect(t).toContain(`Crédits ${PHOTO_CREDIT.replaceAll('\u00a0', ' ')}.`)
    expect(t).toContain('Dernière mise à jour : 01/11/2026.')
  })
})
