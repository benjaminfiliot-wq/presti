// Le rendez-vous « Parlons de votre activité » (vitrine, offre Entreprise) : UN seul emplacement, lu par tous les boutons.
//
// Décision de Benjamin du 07/12/2026 (additif de la mission M1 de site-presti) : la prise de rendez-vous passe par Cal.com cloud.
// Le lien Cal.com (fourni par Benjamin le 07/12, voir .env.local.example) se pose dans la variable d'environnement publique
// NEXT_PUBLIC_CAL_URL (Vercel), jamais en dur ici. Sans valeur, ou avec une valeur qui n'est pas une adresse https, chaque bouton mène au formulaire de contact
// qualifiant (/contact?motif=entreprise), qui existe et envoie déjà la demande : on ne perd jamais une demande.
// NEXT_PUBLIC_* est remplacée à la compilation : changer le lien demande un nouveau déploiement.

export const CONTACT_ENTREPRISE = '/contact?motif=entreprise'

/** L'adresse Cal.com si elle est posée et lisible (https seulement), sinon null. */
export function lienCal(brut: string | undefined | null): string | null {
  const v = (brut ?? '').trim()
  if (!v) return null
  try {
    const u = new URL(v)
    return u.protocol === 'https:' ? u.toString() : null
  } catch {
    return null
  }
}

/** Le lien de tous les boutons « Parlons de votre activité ». */
export const LIEN_RDV: string = lienCal(process.env.NEXT_PUBLIC_CAL_URL) ?? CONTACT_ENTREPRISE

/** Vrai quand le bouton ouvre la page de réservation externe (Cal.com) plutôt que notre formulaire. */
export const RDV_EXTERNE = LIEN_RDV !== CONTACT_ENTREPRISE

/** Attributs du lien : une page externe s'ouvre sans donner la main à la page d'origine. */
export const attributsRdv = RDV_EXTERNE ? { rel: 'noopener' } : {}
