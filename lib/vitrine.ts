// Les textes de la vitrine (accueil, /offres) qui annoncent une capacité : chacun déclare les capacités de lib/plans.ts qui le
// rendent vrai, et le drapeau de lib/flags.ts qui le montre. Rien ici n'est affiché si l'offre n'a pas la capacité ou si le
// drapeau est baissé : « un texte = une capacité réelle » (mission M1 de site-presti, règle 5 de son AGENTS.md).
// AUCUN prix ici, ni ailleurs sur la vitrine (décision de Benjamin du 07/12/2026) : les montants ne vivent que dans lib/plans.ts,
// pour le tunnel d'abonnement après inscription (/abonnement).
import { FLAGS, type Flag } from './flags'
import { PLANS, offreMinimale, type Capacite, type PlanId } from './plans'

export type PointVitrine = {
  texte: string
  /** La même ligne en quelques mots, pour les cinq puces d'une carte d'offre (format vocalchat, mission M2). */
  court: string
  /** Toutes ces capacités sont nécessaires pour que le texte soit vrai. */
  capacites: Capacite[]
  /** Le texte n'est montré que drapeau levé. */
  flag?: Flag
  /** Le texte n'est pas montré à une offre qui a cette capacité (sa version « automatique » le remplace). */
  sauf?: Capacite
}

const visible = (p: PointVitrine) => !p.flag || FLAGS[p.flag]
const a = (id: PlanId, p: PointVitrine) =>
  visible(p) && p.capacites.every((c) => PLANS[id].capacites.includes(c)) && !(p.sauf && PLANS[id].capacites.includes(p.sauf))

/** Ce qu'une offre inclut, en une ligne chacun, dans l'ordre de la chaîne (demande → devis → relances → facture → gestion). */
export const POINTS_OFFRES: PointVitrine[] = [
  { texte: 'Devis chiffrés par l’IA sur vos tarifs, que vous relisez avant l’envoi', court: 'Devis chiffrés sur vos tarifs', capacites: ['devis.ia', 'devis.prix_artisan'] },
  { texte: 'Factures conformes, avec l’export Factur-X', court: 'Factures conformes, Factur-X', capacites: ['factures', 'factures.electronique'] },
  { texte: 'Votre page de contact : chaque demande arrive dans Presti', court: 'Votre page de contact', capacites: ['plateforme.conversation'] },
  { texte: 'La réponse à chaque demande préparée dans votre ton : vous la validez d’un clic', court: 'Réponse préparée, vous validez', capacites: ['plateforme.conversation'], sauf: 'plateforme.ia.auto' },
  { texte: 'La réponse à chaque demande part seule, jour et nuit', court: 'Réponse envoyée seule, jour et nuit', capacites: ['plateforme.ia.auto'] },
  { texte: 'Relances des conversations (J+2, J+5, J+10) préparées : vous les validez', court: 'Relances J+2, J+5, J+10 préparées', capacites: ['relances'], sauf: 'relances.auto' },
  { texte: 'Relances des conversations (J+2, J+5, J+10) envoyées seules', court: 'Relances envoyées seules', capacites: ['relances.auto'] },
  { texte: 'Relances des factures impayées préparées, une fois activées', court: 'Relances d’impayés préparées', capacites: ['factures.relances'], flag: 'relancesImpayes', sauf: 'factures.relances.auto' },
  { texte: 'Relances des factures impayées envoyées seules, une fois activées', court: 'Relances d’impayés envoyées seules', capacites: ['factures.relances.auto'], flag: 'relancesImpayes' },
  { texte: 'Votre boîte e-mail branchée', court: 'Votre boîte e-mail branchée', capacites: ['canaux.email'] },
  { texte: 'L’assistant de gestion : briefing du matin, devis, factures et stock par la conversation', court: 'Assistant de gestion', capacites: ['assistant'], flag: 'assistant' },
  { texte: '« Mes chiffres » : facturé, encaissé, ce qui traîne', court: '« Mes chiffres »', capacites: ['chiffres'] },
  { texte: 'Stock par lieu et recherche chez vos fournisseurs', court: 'Stock et recherche fournisseurs', capacites: ['inventaire.stock', 'inventaire.recherche_ia'], flag: 'inventaireRecherche' },
  { texte: 'Le Pilote automatique et vos règles d’automatisation', court: 'Pilote automatique et règles', capacites: ['assistant.pilote', 'plateforme.regles'], flag: 'piloteAutomatique' },
  { texte: 'Le CRM de vos chantiers : pipeline, équipe, planning', court: 'Le CRM de vos chantiers', capacites: ['crm'], flag: 'crm' },
  { texte: 'Alerte impayés et export mensuel à votre comptable, une fois activés', court: 'Export mensuel au comptable', capacites: ['chiffres.auto'], flag: 'comptaAlerteImpayes' },
  { texte: 'Support prioritaire', court: 'Support prioritaire', capacites: ['support.prioritaire'] },
]

/** Les lignes d'une offre. */
export const pointsDe = (id: PlanId): string[] => POINTS_OFFRES.filter((p) => a(id, p)).map((p) => p.texte)

/** Les cinq puces courtes d'une carte d'offre (M2) : les lignes vraies de l'offre, absentes de l'offre précédente, dans l'ordre. */
export const pointsCourts = (id: PlanId, precedente?: PlanId, n = 5): string[] => {
  const avant = new Set(precedente ? POINTS_OFFRES.filter((p) => a(precedente, p)).map((p) => p.court) : [])
  return POINTS_OFFRES.filter((p) => a(id, p)).map((p) => p.court).filter((t) => !avant.has(t)).slice(0, n)
}

/** Les lignes d'une offre qui ne sont pas dans l'offre précédente (« tout X, plus : »). */
export const pointsEnPlus = (id: PlanId, precedente: PlanId): string[] => {
  const avant = new Set(pointsDe(precedente))
  return pointsDe(id).filter((t) => !avant.has(t))
}

/** L'offre la plus basse qui rend vrai un texte : « Dès l’essai », sinon le nom de l'offre lu dans lib/plans.ts. */
export function offreDe(capacites: Capacite[]): string {
  if (capacites.every((c) => PLANS.gratuit.capacites.includes(c))) return 'Dès l’essai'
  const ids = capacites.map((c) => offreMinimale(c))
  if (ids.includes(null)) return ''
  return `Dès ${PLANS[ids.includes('signature') ? 'signature' : 'studio'].label}`
}

export type Benefice = { titre: string; texte: string; capacites: Capacite[]; flags?: Flag[] }

/** Le bloc « Tout ce qui suit la demande » de l'accueil (façon « Perfect workflow » de vocalchat, capacités vraies seulement). */
export const BENEFICES: Benefice[] = [
  { titre: 'Une réponse à chaque demande', texte: 'Préparée dans votre ton, sans inventer de prix ni de créneau.', capacites: ['plateforme.conversation'] },
  { titre: 'Le devis sur vos tarifs', texte: 'Chiffré par l’IA à partir de vos prix ; vous ajustez une ligne, le PDF conforme part au client.', capacites: ['devis.ia', 'devis.prix_artisan'] },
  { titre: 'Lots, acomptes, situations', texte: 'Un sous-total par corps de métier, les factures d’acompte, les situations de travaux et le solde.', capacites: ['factures'], flags: ['devisLots', 'facturesSituation'] },
  { titre: 'Des relances qui ne s’oublient pas', texte: 'Après la réponse au client (J+2, J+5, J+10), et sur les factures impayées une fois activées.', capacites: ['relances', 'factures.relances'], flags: ['relancesImpayes'] },
  { titre: 'La facture en un clic', texte: 'Le devis accepté devient une facture conforme, avec l’export Factur-X.', capacites: ['factures', 'factures.electronique'] },
  { titre: 'Un assistant de gestion', texte: 'Le briefing du matin, et vos devis, factures et stock menés par la conversation.', capacites: ['assistant'], flags: ['assistant'] },
  { titre: '« Mes chiffres »', texte: 'Facturé, encaissé, ce qui traîne : calculé à partir de vos devis et de vos factures, rien à saisir.', capacites: ['chiffres'] },
  { titre: 'Le CRM de vos chantiers', texte: 'Le pipeline des demandes, les chantiers, l’équipe, le planning de la semaine.', capacites: ['crm'], flags: ['crm', 'crmPlanning'] },
]
export const beneficesVisibles = (): Benefice[] => BENEFICES.filter((b) => (b.flags ?? []).every((f) => FLAGS[f]))

/** Les entrées réellement ouvertes (étape « La demande arrive ») : un canal derrière un drapeau baissé n'est pas nommé. */
const CANAUX: { nom: string; court: string; flag?: Flag }[] = [
  { nom: 'Votre page de contact, par un lien ou un QR code (fiche Google, Facebook, signature e-mail)', court: 'Page de contact', flag: 'canauxLiens' },
  { nom: 'Votre boîte e-mail', court: 'E-mail' },
  { nom: 'Les notifications de vos réseaux et des plateformes de devis', court: 'Notifications', flag: 'canauxNotifications' },
  { nom: 'Telegram', court: 'Telegram', flag: 'canauxTelegram' },
  { nom: 'WhatsApp', court: 'WhatsApp', flag: 'canauxWhatsapp' },
  { nom: 'Le Bon Coin', court: 'Le Bon Coin', flag: 'canauxLeboncoin' },
]
export const canauxOuverts = (): string[] => CANAUX.filter((c) => !c.flag || FLAGS[c.flag]).map((c) => c.nom)
/** Les mêmes entrées, nommées en un ou deux mots (visuel de la carte « La demande arrive »). */
export const canauxCourts = (): string[] => CANAUX.filter((c) => !c.flag || FLAGS[c.flag]).map((c) => c.court)
