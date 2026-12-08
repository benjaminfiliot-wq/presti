// Le contenu de la vitrine de l'AGENCE IA Presti (mission M5 de site-presti, 08/12/2026).
//
// Décision de Benjamin du 08/12/2026 : « le site ne parle plus que de l'agence IA » ; tout le SaaS (PrestiApp, Essai, Studio, Signature,
// site vitrine à 300 €, essai gratuit, inscription, tarifs) sort du site public (BRIEF-COMMUN.md, section 08/12). Aucun prix, nulle part :
// la formule dépend de l'activité (décision du 07/12) ; le seul appel à l'action est « Parlons de votre activité » (lib/rdvEntreprise.ts).
//
// Honnêteté : ce sont des SERVICES construits pour chaque client, après un audit, sur devis ; rien ici ne dit qu'une capacité est déjà
// livrée à quelqu'un, aucun chiffre de résultat, aucun avis, aucun logo de partenaire. Les scènes et le tableau de bord montrés sont des
// EXEMPLES (données fictives, marquées). Sources (fichier:ligne) citées à côté de chaque bloc :
//   V4 = D:/BENJA/Agence-IA/sources/Base_agence_IA_V4.md ; V6 = .../Base_agence_IA_V6_complete.md ; PLAN = crm-site/PLAN.md.

/** Cible : PME de 5 à 50 personnes où le patron est le goulot ; l'IA complète l'humain (V6:4900, 4906-4912, 4934). */
export const CIBLE = 'les PME de 5 à 50 personnes où tout repasse par le patron'

// ------------------------------------------------------------------ les deux métiers et leurs cinq niveaux

export type Niveau = {
  /** Étiquette mono de la carte. */
  etiquette: string
  titre: string
  texte: string
  phare?: boolean
}

export type Niche = {
  id: 'artisans' | 'grossistes'
  chemin: string
  /** Nom court (sélecteur, pied de page). */
  nom: string
  /** Libellé complet de la cible. */
  cible: string
  /** Page du métier. */
  titrePage: string
  accroche: string
  /** Quatre douleurs propres au métier (titre, phrase). */
  douleurs: { titre: string; texte: string }[]
  niveaux: Niveau[]
  /** Les onglets du tableau de bord, dans l'ordre. */
  onglets: string[]
}

/**
 * Les gammes par niche, du plus simple au plus complet : PLAN § 3 (validé par Benjamin le 07/12), lui-même tiré de V6:5318-5356
 * (offres corrigées par niveau), V6:4892-4898 (artisans 5-20), V6:4868-4882 (petits grossistes et fabricants 5-30), V6:4955-5000
 * (gestion commerciale), V6:5316 (« chaque offre = un tableau de bord + l'automatisation derrière »). AUCUN montant : les fourchettes
 * internes du PLAN § 3 restent hors du site.
 */
export const NICHES: Niche[] = [
  {
    id: 'artisans',
    chemin: '/artisans',
    nom: 'Artisans et BTP',
    cible: 'Entreprises du bâtiment, de 5 à 20 personnes',
    titrePage: 'Artisans et BTP',
    accroche: 'Un appel manqué sur un chantier, c’est un client de moins. Nous construisons l’équipe digitale qui prend le relais.',
    douleurs: [
      { titre: 'Les appels sur le chantier', texte: 'Les mains dans le travail, personne ne décroche. Le client appelle l’entreprise suivante.' },
      { titre: 'Les devis du soir', texte: 'Le devis se prépare après la journée, à la main. Pendant ce temps, le client compare.' },
      { titre: 'Les ressaisies', texte: 'La même demande recopiée du téléphone au carnet, puis au logiciel de facturation.' },
      { titre: 'Les relances oubliées', texte: 'Relancer un devis ou une facture : la tâche qu’on repousse toujours.' },
    ],
    niveaux: [
      { etiquette: 'Entrée', titre: 'Un audit de départ, et vos avis clients', texte: 'Nous regardons avec vous comment les demandes arrivent et ce qu’elles deviennent. Puis un assistant sollicite l’avis de vos clients après chaque chantier.' },
      { etiquette: 'Offre phare', titre: 'Une réceptionniste vocale et une réponse immédiate', texte: 'Les appels que personne ne peut prendre sont décrochés, la demande est qualifiée, puis transmise à votre équipe. Chaque demande écrite reçoit sa réponse sans attendre.', phare: true },
      { etiquette: 'Gestion commerciale', titre: 'Des devis complets, puis la facturation et le stock', texte: 'Devis calculés sur vos prix et validés par un humain, puis les factures, les acomptes et le suivi des paiements, puis le stock. Les montants sont calculés, jamais devinés.' },
      { etiquette: 'En complément', titre: 'Un assistant branché sur vos documents', texte: 'Vos procédures, vos prix, vos fiches techniques : votre équipe pose sa question, l’assistant répond à partir de vos propres documents.' },
      { etiquette: 'Sur mesure', titre: 'L’application complète, à votre nom', texte: 'CRM, devis, factures, stock, voix, assistant et rôles de chacun dans votre équipe, réunis dans une seule application.' },
    ],
    onglets: ['demandes', 'devis', 'relances', 'stock', 'agenda'],
  },
  {
    id: 'grossistes',
    chemin: '/grossistes-fabricants',
    nom: 'Petits grossistes et fabricants',
    cible: 'Négoces, ateliers et fabricants, de 5 à 30 personnes',
    titrePage: 'Petits grossistes et fabricants',
    accroche: 'Des commandes par téléphone, par e-mail, en PDF, ressaisies à la main. Nous construisons le système qui les lit et les prépare pour vous.',
    douleurs: [
      { titre: 'Les commandes ressaisies', texte: 'Un bon de commande reçu en PDF, retapé ligne par ligne dans le logiciel de gestion.' },
      { titre: 'Les appels pendant la tournée', texte: 'Le téléphone sonne au quai ou à l’atelier. Une commande de plus qui attend.' },
      { titre: 'Les devis lents', texte: 'Un devis fabricant se prépare à la main, souvent en retard, parfois à côté des prix.' },
      { titre: 'Les écarts et les relances', texte: 'Commande, réception, facture ne tombent pas juste ; les relances passent après l’urgent.' },
    ],
    niveaux: [
      { etiquette: 'Entrée', titre: 'Un audit de vos bons de commande', texte: 'Nous regardons comment vos commandes arrivent, qui les ressaisit, et où le temps se perd.' },
      { etiquette: 'Offre phare', titre: 'Vos commandes saisies pour vous, validées par un humain', texte: 'Les commandes reçues par téléphone, par e-mail ou en PDF sont lues et préparées dans votre logiciel de gestion. Une personne de votre équipe valide avant l’enregistrement.', phare: true },
      { etiquette: 'Gestion commerciale', titre: 'Commande, réception, facture : rapprochées', texte: 'Le rapprochement de la commande, de la réception et de la facture, les écarts signalés, puis la facturation.' },
      { etiquette: 'En complément', titre: 'Un assistant branché sur vos documents', texte: 'Procédures, prix, questions fréquentes : votre équipe interroge vos propres documents.' },
      { etiquette: 'Sur mesure', titre: 'Le back-office complet, à votre nom', texte: 'CRM, commandes, factures, stock, assistant et rôles de chacun dans votre équipe, réunis dans une seule application.' },
    ],
    onglets: ['commandes', 'rapprochement', 'relances', 'stock', 'livraisons'],
  },
]

export const niche = (id: Niche['id']): Niche => NICHES.find((n) => n.id === id) as Niche

// ------------------------------------------------------------------ la page d'accueil

/** Les quatre douleurs de l'accueil (appels manqués, devis qui traînent, ressaisies, relances oubliées) : V6:4896, 4872, 4880. */
export const DOULEURS = [
  { titre: 'Les appels manqués', texte: 'Sur le chantier ou au comptoir, personne ne décroche. Le client appelle le suivant.', motif: 'question' as const, fort: true },
  { titre: 'Les devis qui traînent', texte: 'Le devis se prépare le soir, à la main. Pendant ce temps, le client compare.', motif: 'sablier' as const },
  { titre: 'Les ressaisies', texte: 'La même demande recopiée du téléphone à l’e-mail, puis dans le logiciel.', motif: 'doc' as const },
  { titre: 'Les relances oubliées', texte: 'Relancer un devis ou une facture : la tâche qu’on repousse toujours.', motif: 'horloge' as const },
]

/** Le flux en quatre étapes : les canaux sont des entrées et des alertes, le tableau de bord est l'interface (V6:4600-4650, 4722, 5302-5316) ; l'humain valide (V6:4908). */
export const FLUX = [
  { titre: 'La demande arrive', texte: 'Par téléphone, formulaire, e-mail ou WhatsApp : toutes les entrées sont branchées sur le même système.' },
  { titre: 'L’IA qualifie et prépare', texte: 'Elle pose les questions qui manquent, prépare la réponse et le devis. Les montants sont calculés par des règles, jamais devinés.' },
  { titre: 'Un humain valide', texte: 'Au début, rien ne part sans votre accord. Les cas complexes passent à une personne de votre équipe.' },
  { titre: 'Tout arrive dans le tableau de bord', texte: 'Demandes, devis, relances, stock, agenda : vous suivez tout au même endroit. Les canaux ne servent qu’aux alertes.' },
]

/** « L'IA complète l'humain » (V6:4902-4912, 4934) : des critères vérifiables, aucun chiffre, aucun coût. */
export const COMPARATIF: { presti: string; autre: string }[] = [
  { presti: 'Décroche quand personne ne peut', autre: 'Disponible sur ses horaires' },
  { presti: 'Prépare le devis, un humain valide', autre: 'Le devis attend la fin de journée' },
  { presti: 'Relance sans jamais oublier', autre: 'Les relances passent après l’urgent' },
  { presti: 'Branchée sur vos outils existants', autre: 'Un logiciel de plus à saisir' },
  { presti: 'Passe la main à une personne pour les cas complexes', autre: 'Une seule personne à la fois' },
]

/** La méthode, en cinq temps : V4:254 (accès limités → plan → prototype → tests → recette → mise en service → formation → stabilisation → maintenance), V6:6534 (tester le parcours avec un faux lead). */
export const METHODE = [
  { titre: 'Audit', texte: 'Nous regardons comment arrivent vos appels, vos demandes, vos commandes, et où le temps se perd.' },
  { titre: 'Prototype', texte: 'Un prototype sur un cas réel, branché sur vos outils, avec des données de test.' },
  { titre: 'Tests', texte: 'Nous testons le parcours complet avec une fausse demande, de l’entrée jusqu’à la relance.' },
  { titre: 'Mise en service', texte: 'Accès limités, validation humaine au début, formation de votre équipe.' },
  { titre: 'Suivi', texte: 'Stabilisation, puis maintenance ou transfert : nous restons à vos côtés après le lancement.' },
]

/** Le bandeau « Se branche sur vos outils » : seulement des outils réellement branchables (V6:4600-4650 canaux ; V6:4974 logiciel de facturation ; PLAN l. 146 agenda). Des noms en texte, aucun logo tiers. */
export const OUTILS = [
  'Téléphone', 'E-mail', 'WhatsApp', 'Telegram', 'Formulaire de votre site', 'Agenda', 'Logiciel de facturation',
  'Logiciel de gestion', 'Comptabilité', 'Tableur', 'Vos documents',
]

// ------------------------------------------------------------------ le tableau de bord montré en vrai (données d'EXEMPLE)

export type Ligne = { cells: string[]; etat?: 'co' | 'ok' | 'att' }
export type Onglet = {
  id: string
  label: string
  /** Titre de l'écran (comme « Good morning, Operator » chez founderos). */
  titre: string
  sous: string
  /** Pastilles d'état, en mono. */
  pastilles: string[]
  /** Trois chiffres d'interface (des comptes de démonstration, jamais un résultat). */
  kpis: { v: string; l: string }[]
  /** Un tableau, ou une semaine pour l'agenda. */
  colonnes: string[]
  lignes: Ligne[]
  note: string
  semaine?: { jour: string; evts: { h: string; t: string; fort?: boolean }[] }[]
}

/**
 * Le tableau de bord que l'on livre (V6:5302-5316 : « Dashboard = l'interface principale », simple au début puis de plus en plus complet ;
 * V6:4640 : leads, devis, validation, alertes ; V6:4978 : stock et alertes de rupture ; V6:4996 : demande → devis → validation → acceptation
 * → commande → intervention → facture → paiement). Tout est FICTIF : entreprise, demandes, références, nombres. Aucun montant en euros.
 */
export const ONGLETS: Record<string, Onglet> = {
  demandes: {
    id: 'demandes', label: 'Demandes', titre: 'Les demandes du jour', sous: 'Appels, e-mails, messages et formulaire, au même endroit.',
    pastilles: ['3 à valider', '2 rappels prévus', '12 appels pris'],
    kpis: [{ v: '7', l: 'demandes à traiter' }, { v: '12', l: 'appels pris par l’IA' }, { v: '3', l: 'rappels prévus' }],
    colonnes: ['Entrée', 'Demande', 'État'],
    lignes: [
      { cells: ['Téléphone · 18 h 40', 'Fuite sur un chauffe-eau', 'Qualifiée'], etat: 'co' },
      { cells: ['E-mail · 17 h 12', 'Rénovation d’une salle de bain', 'Réponse prête'], etat: 'co' },
      { cells: ['WhatsApp · 16 h 05', 'Volet roulant en panne', 'Transmise à l’équipe'] },
      { cells: ['Formulaire · 09 h 30', 'Devis pour une terrasse', 'Validée'], etat: 'ok' },
    ],
    note: 'La réponse est préparée ; une personne de l’équipe valide avant l’envoi.',
  },
  devis: {
    id: 'devis', label: 'Devis et facturation', titre: 'Devis et facturation', sous: 'De la demande à l’encaissement, sans ressaisie.',
    pastilles: ['3 devis à valider', '2 factures en attente'],
    kpis: [{ v: '3', l: 'devis à valider' }, { v: '5', l: 'devis envoyés' }, { v: '2', l: 'factures en attente' }],
    colonnes: ['Pièce', 'Client', 'État'],
    lignes: [
      { cells: ['DV-0412 · Salle de bain', 'Client A', 'Prêt à valider'], etat: 'co' },
      { cells: ['DV-0409 · Terrasse', 'Client B', 'Envoyé'] },
      { cells: ['FA-0188 · Acompte', 'Client C', 'Payée'], etat: 'ok' },
      { cells: ['FA-0185 · Solde', 'Client D', 'Relancée'], etat: 'att' },
    ],
    note: 'Les montants sont calculés par des règles sur vos prix, jamais devinés par l’IA.',
  },
  relances: {
    id: 'relances', label: 'Relances', titre: 'Les relances', sous: 'Rien ne s’oublie : chaque relance est prévue, préparée, puis validée ou envoyée.',
    pastilles: ['2 prêtes', '4 prévues'],
    kpis: [{ v: '2', l: 'relances prêtes' }, { v: '4', l: 'relances prévues' }, { v: '1', l: 'à reprendre par vous' }],
    colonnes: ['Dossier', 'Relance', 'État'],
    lignes: [
      { cells: ['DV-0409 · Terrasse', 'Première relance', 'Envoyée'], etat: 'ok' },
      { cells: ['DV-0407 · Volets', 'Deuxième relance', 'Prête, à valider'], etat: 'co' },
      { cells: ['FA-0185 · Solde', 'Facture en attente', 'Prévue demain, 9 h'] },
      { cells: ['DV-0403 · Cuisine', 'Troisième relance', 'À reprendre par vous'], etat: 'att' },
    ],
    note: 'Au début, aucune relance ne part sans votre accord.',
  },
  stock: {
    id: 'stock', label: 'Stock', titre: 'Le stock', sous: 'Les mouvements, les seuils, les ruptures signalées.',
    pastilles: ['1 alerte', '3 références suivies'],
    kpis: [{ v: '3', l: 'références suivies' }, { v: '1', l: 'alerte de rupture' }, { v: '2', l: 'sorties du jour' }],
    colonnes: ['Référence', 'En stock', 'État'],
    lignes: [
      { cells: ['Chauffe-eau 200 L', '12 · seuil 5', 'Suffisant'], etat: 'ok' },
      { cells: ['Raccord 22 mm', '4 · seuil 10', 'À réapprovisionner'], etat: 'att' },
      { cells: ['Joint fibre', '60 · seuil 20', 'Suffisant'], etat: 'ok' },
    ],
    note: 'Un module de stock, ou une connexion à votre logiciel de gestion existant.',
  },
  agenda: {
    id: 'agenda', label: 'Agenda', titre: 'L’agenda de la semaine', sous: 'Les rendez-vous pris, les visites, les interventions.',
    pastilles: ['5 rendez-vous', '1 à confirmer'],
    kpis: [{ v: '5', l: 'rendez-vous' }, { v: '2', l: 'visites' }, { v: '1', l: 'à confirmer' }],
    colonnes: [], lignes: [],
    note: 'Les rendez-vous pris par téléphone ou par message arrivent directement dans l’agenda.',
    semaine: [
      { jour: 'Lun', evts: [{ h: '09 h', t: 'Visite · salle de bain' }] },
      { jour: 'Mar', evts: [{ h: '14 h', t: 'Intervention · chauffe-eau', fort: true }] },
      { jour: 'Mer', evts: [{ h: '10 h', t: 'Rendez-vous · terrasse' }, { h: '16 h', t: 'Rappel client' }] },
      { jour: 'Jeu', evts: [] },
      { jour: 'Ven', evts: [{ h: '11 h', t: 'Visite · cuisine', fort: true }] },
    ],
  },
  // --- les onglets propres aux petits grossistes et fabricants
  commandes: {
    id: 'commandes', label: 'Commandes', titre: 'Les commandes reçues', sous: 'Téléphone, e-mail, PDF : lues, préparées, validées par une personne.',
    pastilles: ['4 à valider', '9 enregistrées'],
    kpis: [{ v: '4', l: 'commandes à valider' }, { v: '9', l: 'enregistrées aujourd’hui' }, { v: '1', l: 'ligne à vérifier' }],
    colonnes: ['Commande', 'Entrée', 'État'],
    lignes: [
      { cells: ['CMD-2031 · Boulangerie', 'PDF par e-mail', 'À valider'], etat: 'co' },
      { cells: ['CMD-2030 · Restaurant', 'Téléphone', 'Saisie dans le logiciel'], etat: 'ok' },
      { cells: ['CMD-2029 · Épicerie', 'WhatsApp', 'Une ligne à vérifier'], etat: 'att' },
      { cells: ['CMD-2028 · Traiteur', 'E-mail', 'Enregistrée'], etat: 'ok' },
    ],
    note: 'Une personne de votre équipe valide avant l’enregistrement dans votre logiciel de gestion.',
  },
  rapprochement: {
    id: 'rapprochement', label: 'Rapprochement', titre: 'Commande, réception, facture', sous: 'Les trois pièces mises en face, les écarts signalés.',
    pastilles: ['2 écarts', '14 rapprochées'],
    kpis: [{ v: '14', l: 'pièces rapprochées' }, { v: '2', l: 'écarts signalés' }, { v: '3', l: 'factures à émettre' }],
    colonnes: ['Dossier', 'Pièces', 'État'],
    lignes: [
      { cells: ['CMD-2024', 'Commande · réception · facture', 'Concordent'], etat: 'ok' },
      { cells: ['CMD-2022', 'Commande · réception · facture', 'Écart sur une quantité'], etat: 'att' },
      { cells: ['CMD-2020', 'Commande · réception', 'Facture à émettre'], etat: 'co' },
    ],
    note: 'Les écarts sont signalés à une personne : l’IA ne tranche pas à votre place.',
  },
  livraisons: {
    id: 'livraisons', label: 'Livraisons', titre: 'Les livraisons de la semaine', sous: 'Les enlèvements, les tournées, les réceptions.',
    pastilles: ['4 livraisons', '1 à confirmer'],
    kpis: [{ v: '4', l: 'livraisons' }, { v: '2', l: 'réceptions' }, { v: '1', l: 'à confirmer' }],
    colonnes: [], lignes: [],
    note: 'Les créneaux pris par téléphone ou par message arrivent directement dans le planning.',
    semaine: [
      { jour: 'Lun', evts: [{ h: '08 h', t: 'Tournée · secteur nord' }] },
      { jour: 'Mar', evts: [{ h: '10 h', t: 'Réception · fournisseur', fort: true }] },
      { jour: 'Mer', evts: [{ h: '08 h', t: 'Tournée · secteur sud' }, { h: '15 h', t: 'Enlèvement client' }] },
      { jour: 'Jeu', evts: [] },
      { jour: 'Ven', evts: [{ h: '09 h', t: 'Livraison · à confirmer', fort: true }] },
    ],
  },
}

// ------------------------------------------------------------------ pages : adresse du site (le titre et la description de l'accueil vivent dans app/page.tsx, en chaînes littérales : le juge promesses-qa PR-5 les y lit)

export const SITE = 'https://prestiapp.fr'
