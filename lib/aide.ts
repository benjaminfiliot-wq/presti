// Contenu d'aide de Presti — SOURCE UNIQUE pour le panneau « C'est quoi ? » (B1), les
// info-bulles ⓘ (B2) et le centre d'aide /aide (B4).
//
// Règle d'exactitude : chaque phrase décrit un comportement VU dans le code. Le
// commentaire `// source:` au-dessus de chaque article/info-bulle donne le fichier et
// la ligne vérifiés au moment de la rédaction — un changement de comportement doit
// s'accompagner d'une mise à jour ici, sinon l'aide ment.
//
// Vocabulaire : pas de jargon. « votre espace de conversation », pas « la plateforme » ;
// « le modèle », pas « Haiku » ou « Opus » ; « votre site », pas « le site tier 3 ».
// Vouvoiement partout. Aucune promesse chiffrée non mesurée (pas de « en quelques
// minutes », pas de pourcentages inventés).

import { ASSISTANT_TOURS_MAX, CREDIT_COST, ESSAI_JOURS, PLAFOND_PIECES_CHANTIER_MO, PLANS } from './plans'
import { FLAGS, type Flag } from './flags'
import { DEPARTEMENTS, NOMS_DEPARTEMENTS } from './agents/n8n/cartes'

export type Article = {
  id: string
  page: string
  titre: string
  aQuoiCaSert: string
  commentOnSenSert: string[]
  pourVosClients: string
  credits: string
  reglagesLies: string[]
  /** « toutes » : la fonctionnalité est dans toutes les offres, essai compris (25/10 : deux offres, l'Essentiel n'est plus vendu). */
  disponibleAvec: 'toutes' | 'studio' | 'signature'
  /** 03/11 (036-037) : l'article n'existe que si ce drapeau (lib/flags.ts) est levé — le même qui montre l'écran qu'il décrit.
   *  Une fonctionnalité non finie n'apparaît pas, son aide non plus. */
  drapeau?: Flag
}

/** L'écran « Mes outils » (app/crm/outils). Écrit ici seulement : app/ ne doit pas porter ce chemin hors de l'écran gardé par le drapeau
 *  `connexions` (scripts/connecter-ecran-qa.mjs, C6) ; le centre d'aide l'importe. */
export const PAGE_MES_OUTILS = '/crm/outils'

// 03/11 : la liste lisible des départements de vos assistants (« Accueil, Devis, … et Direction »), lue dans lib/agents/n8n/cartes.ts.
const departements = (): string => {
  const noms = DEPARTEMENTS.map((d) => NOMS_DEPARTEMENTS[d])
  return `${noms.slice(0, -1).join(', ')} et ${noms[noms.length - 1]}`
}

export type InfoBulle = {
  cle: string
  page: string
  label: string
  explication: string
  exemple: string
}

// Les modèles Standard et Pro coûtent le même prix en crédits ; seul Expert coûte plus.
// Dérivé de CREDIT_COST (lib/plans.ts) pour ne jamais désynchroniser l'aide du vrai tarif.
const creditsGeneration = (): string => {
  const { standard, pro, expert } = CREDIT_COST
  const base = standard === pro ? `${standard} crédit` : `${standard} à ${pro} crédits`
  return `${base} (modèle Standard ou Pro), ${expert} crédits (modèle Expert)`
}

// Tous les articles écrits, drapeaux levés ou non. Ce que l'artisan lit, c'est ARTICLES (en bas du fichier) : les seuls dont le drapeau est levé.
export const TOUS_ARTICLES: Article[] = [
  // source: app/outils/page.tsx ; app/api/tools/reponse/route.ts (15/10 : fait partie de la plateforme, verrou `plateforme.conversation` : Studio et au-dessus)
  {
    id: 'outils',
    page: '/outils',
    titre: 'Rédiger une réponse à coller à un client',
    aQuoiCaSert:
      "Vous collez la demande d'un client, Presti rédige une réponse dans votre ton. " +
      'La réponse reste modifiable avant que vous la copiiez. Rien ne part tout seul depuis cet écran : ' +
      "c'est vous qui la collez où vous voulez (SMS, email, Le Bon Coin…). Cet outil fait partie de la plateforme, à partir de l’offre Studio.",
    commentOnSenSert: [
      "Collez la demande de votre client dans le champ prévu.",
      'Indiquez son nom si vous le connaissez (facultatif).',
      'Choisissez le modèle à utiliser.',
      'Cliquez « Générer la réponse ».',
      'Relisez, modifiez si besoin, puis cliquez « Copier la réponse ».',
    ],
    pourVosClients:
      "Le client ne reçoit rien automatiquement : la réponse générée ici est à copier-coller vous-même où vous le souhaitez.",
    credits: creditsGeneration(),
    reglagesLies: ['/abonnement'],
    disponibleAvec: 'studio'
  },

  // source: app/dashboard/page.tsx:84-180 (KPI, lien de contact, liste des demandes, changement de statut)
  {
    id: 'dashboard',
    page: '/dashboard',
    titre: 'Votre tableau de bord : demandes reçues et lien de contact (plateforme, dès Studio)',
    aQuoiCaSert:
      "Cet écran résume votre activité : demandes reçues, celles à traiter, chantiers gagnés et réponses de l'assistant envoyées à vos clients. Il affiche aussi votre lien de contact à partager. La plateforme (le lien, les demandes, les réponses de l'assistant) commence avec l'offre Studio : pendant l'essai, cet écran se réduit à vos raccourcis (devis, factures, tarifs).",
    commentOnSenSert: [
      'Copiez votre lien de contact et partagez-le (fiche Google, page Facebook, signature mail…). Pas dans une annonce Le Bon Coin : ses règles interdisent les liens vers un autre site.',
      'Repérez les demandes marquées « à répondre ».',
      'Cliquez « Voir le détail » pour lire le message du client et la réponse envoyée.',
      'Changez le statut (Nouveau, Répondu, Gagné, Perdu) au fil du suivi.',
    ],
    pourVosClients:
      'Chaque client qui utilise votre lien crée ici une demande ; toute réponse qui lui a été envoyée est visible dans le détail.',
    credits: 'Aucun — cet écran ne fait que consulter et changer un statut.',
    reglagesLies: ['/plateforme', '/profil'],
    disponibleAvec: 'toutes',
  },

  // source: app/plateforme/page.tsx:8-223 (réglages de l'assistant, appliqués côté serveur)
  {
    id: 'plateforme',
    page: '/plateforme',
    titre: "Ma plateforme : comment l'assistant se comporte avec vos clients",
    aQuoiCaSert:
      "C'est ici que vous réglez le comportement de l'assistant sur votre espace de conversation : mode de réponse, " +
      'modèle, ton, horaires, mots qui déclenchent une alerte, et sa façon d’écrire. Tout ce que vous réglez ici ' +
      'est appliqué côté serveur, à la première réponse comme aux suivantes et aux relances. Le devis brouillon ' +
      'créé par une règle (offre Signature) et la facture d’acompte se règlent dans l’onglet Automatisations.',
    commentOnSenSert: [
      'Choisissez le mode de réponse : Automatique (offre Signature), Assistée (vous validez d’un clic, le mode de l’offre Studio) ou Manuelle.',
      'Choisissez le modèle et le ton utilisés par l’assistant.',
      "Réglez les horaires : 24h/24 ou seulement sur une plage horaire.",
      "Réglez les mots qui coupent l'assistant et vous alertent. Le devis brouillon créé par une règle (offre Signature) et la facture d’acompte : onglet Automatisations.",
      'Cliquez « Enregistrer ».',
    ],
    pourVosClients:
      "En mode Automatique (offre Signature), le client reçoit une réponse immédiate rédigée par l'assistant. En Assistée, rien ne part " +
      'sans votre validation. En Manuelle, vous répondez toujours vous-même.',
    credits: `Chaque réponse ou devis généré automatiquement consomme un crédit : ${creditsGeneration()}.`,
    reglagesLies: ['/messages', '/profil', '/abonnement'],
    disponibleAvec: 'studio',
  },

  // source: app/messages/page.tsx:30-288 (boîte de réception unifiée, suggestion IA, devis auto)
  {
    id: 'messages',
    page: '/messages',
    titre: 'Messages : votre boîte de réception unique',
    aQuoiCaSert:
      "Toutes vos conversations arrivent ici — celles de votre espace de conversation et celles des boîtes email que " +
      "vous avez connectées. Vous pouvez répondre vous-même, demander à l'assistant de proposer une réponse (rien " +
      "n'est envoyé sans vous), ou générer un devis chiffré directement depuis la conversation.",
    commentOnSenSert: [
      'Ouvrez une conversation dans la liste.',
      "Lisez la demande du client et les photos jointes s'il y en a.",
      "Cliquez « Proposer une réponse » pour un brouillon rédigé par l'assistant, ou écrivez le vôtre.",
      'Relisez, puis cliquez « Envoyer ».',
      'Cliquez « Devis auto » pour générer un devis chiffré à partir de toute la conversation.',
    ],
    pourVosClients:
      "Rien ne part automatiquement depuis cet écran : chaque envoi (réponse, devis) est un geste que vous faites vous-même.",
    credits: `« Proposer une réponse » et « Devis auto » consomment chacun un crédit : ${creditsGeneration()}, selon le modèle réglé dans Ma plateforme.`,
    reglagesLies: ['/messages/canaux', '/plateforme'],
    disponibleAvec: 'studio'
  },

  // source: app/messages/canaux/page.tsx ; app/api/canaux/route.ts:1-40 (chiffrement + test avant enregistrement) ; 21/10 : lib/canaux/telegram.ts
  // (bot de l'artisan, jeton chiffré), lib/canaux/notifications.ts (e-mails de notification des réseaux, expéditeur vérifié), lib/canaux/reseaux.ts
  // (liens ?src= et QR), lib/canaux/importProspects.ts (import CSV, aucun envoi) — drapeaux canauxTelegram, canauxNotifications, canauxLiens, importProspects
  {
    id: 'canaux',
    page: '/messages/canaux',
    titre: 'Canaux : tous vos messages au même endroit',
    aQuoiCaSert:
      'Reliez une adresse email (OVH, Gmail, Orange, Free…) pour que les demandes qui y arrivent se rangent aussi ' +
      "dans votre boîte de réception Presti. Votre mot de passe est chiffré avant d'être enregistré, et la connexion " +
      'est testée avant validation. Les boîtes connectées sont relevées automatiquement chaque matin, et à chaque ' +
      'ouverture de vos messages. ' +
      'Telegram : créez votre bot avec @BotFather et collez son jeton ici ; vos clients écrivent à votre bot, et vous répondez depuis Presti. ' +
      'LinkedIn, Facebook, Instagram, TikTok, PagesJaunes, Houzz, 123devis… : branchez la boîte qui reçoit leurs e-mails de notification ; chaque message arrive ici avec une réponse préparée, et « Copier et ouvrir » la colle dans la conversation d’origine. ' +
      '« Vos réseaux » vous donne, pour chaque réseau, un lien vers votre page, un QR code et le texte à coller dans votre bio et votre message d’accueil : la demande arrive ici avec le nom du réseau. ' +
      'Prospects de vos publicités : déposez l’export CSV du formulaire, ils arrivent « À contacter », et aucun message ne leur est envoyé.',
    commentOnSenSert: [
      "Saisissez votre adresse email et son mot de passe (un « mot de passe d'application » pour Gmail ou Outlook).",
      "Si votre hébergeur n'est pas reconnu, ouvrez « Mon serveur n'est pas reconnu » et indiquez le serveur IMAP et son port.",
      'Cliquez « Connecter ma boîte ».',
      'Au besoin, cliquez « Relever maintenant » pour forcer une relève immédiate.',
      'Pour Telegram, ouvrez @BotFather dans Telegram, créez un bot, copiez son jeton et collez-le dans « Telegram ».',
      'Dans « Vos réseaux », copiez le lien ou le QR code de chaque réseau et collez-le dans votre bio et vos messages d’accueil.',
      'Pour une publicité, exportez les prospects du formulaire en CSV et déposez le fichier dans « Prospects de vos publicités » : vérifiez l’aperçu, puis importez.',
    ],
    pourVosClients: "Ils vous écrivent où ils veulent ; vous voyez tout ici. Votre nom reste le seul visible : la page et le bot sont à votre marque.",
    credits: 'Aucun',
    reglagesLies: ['/messages'],
    disponibleAvec: 'studio'
  },

  // source: app/devis/page.tsx:19-93 (liste, statuts, suppression)
  {
    id: 'devis',
    page: '/devis',
    titre: 'Devis : tous vos documents au même endroit',
    aQuoiCaSert:
      'Cet écran liste tous vos devis avec leur statut (Brouillon, Envoyé, Accepté, Refusé, Expiré) et leur montant TTC. ' +
      "Vous pouvez ouvrir un devis pour le modifier, ou le supprimer s'il n'a jamais été envoyé.",
    commentOnSenSert: [
      'Cliquez « Nouveau devis ».',
      "Décrivez le chantier pour que l'IA propose un chiffrage.",
      'Ajustez les lignes, enregistrez.',
      "Envoyez-le au client ou téléchargez le PDF.",
    ],
    pourVosClients:
      "Rien ne leur arrive tant que vous n'avez pas cliqué « Envoyer au client » depuis l'éditeur d'un devis — sauf " +
      "deux cas : si vous passez vous-même son statut à « Envoyé », un devis rattaché à une conversation y devient visible " +
      "pour le client ; et la règle « Tout auto » (offre Signature, onglet Automatisations) l'envoie seule dans la conversation.",
    credits: `La génération IA du chiffrage consomme un crédit — voir l'article « Éditeur de devis ».`,
    reglagesLies: ['/devis/nouveau', '/tarifs'],
    disponibleAvec: 'toutes',
  },

  // source: app/devis/[id]/page.tsx:20-432 (chiffrage IA, aperçu live, envoi, création de facture)
  {
    id: 'devis.editeur',
    page: '/devis/[id]',
    titre: 'Éditeur de devis : chiffrer, personnaliser, envoyer',
    aQuoiCaSert:
      "Décrivez le chantier : l'IA propose des lignes chiffrées, en s'appuyant sur votre bibliothèque de tarifs quand " +
      "elle existe. Vous ajustez chaque ligne, réglez la remise et l'acompte, et l'aperçu à droite montre, en direct, " +
      'un rendu fidèle du PDF qui sera envoyé (la mise en page du PDF peut différer légèrement).',
    commentOnSenSert: [
      "Renseignez le client, l'adresse du chantier et l'objet.",
      "Décrivez le chantier et cliquez « Chiffrer avec l'IA ».",
      'Ajustez les lignes et les paramètres (validité, remise, acompte).',
      'Cliquez « Enregistrer ».',
      'Téléchargez le PDF ou cliquez « Envoyer au client ».',
      'Une fois le devis accepté, cliquez « Créer la facture » : elle reprend les lignes.',
    ],
    pourVosClients:
      "Le client ne reçoit rien tant que vous n'avez pas cliqué « Envoyer au client » (sauf statut passé à la main à « Envoyé » " +
      "ou règle « Tout auto », voir l'article « Devis »). Sur le PDF, il doit apposer la " +
      'mention manuscrite « Devis reçu avant l’exécution des travaux » avant de signer.',
    credits: `« Chiffrer avec l'IA » consomme un crédit : ${creditsGeneration()}.`,
    reglagesLies: ['/tarifs', '/parametres?onglet=legal'],
    disponibleAvec: 'toutes',
  },

  // source: app/factures/page.tsx:17-108 (émise/payée/annulée, jamais supprimable) ; app/api/factures/route.ts:1-30
  {
    id: 'factures',
    page: '/factures',
    titre: 'Factures : émises, payées, jamais supprimées',
    aQuoiCaSert:
      'Une facture se crée depuis un devis, avec le bouton « Créer la facture » — jamais depuis zéro sur cet écran. ' +
      'Elle liste vos factures avec leur statut. Une facture ne se supprime jamais, la loi impose de la conserver : ' +
      'en cas d’erreur, on émet un avoir qui l’annule.',
    commentOnSenSert: [
      'Ouvrez un devis accepté et cliquez « Créer la facture ».',
      'Revenez ici pour voir la liste de vos factures.',
      'Cliquez sur une ligne ou « PDF » pour ouvrir le document.',
      'Cliquez « Marquer payée » une fois réglée.',
      'Cliquez « XML » sur une facture pour télécharger son fichier Factur-X, utile à votre comptable ou à un donneur d’ordre public. C’est un fichier à télécharger : il n’est pas transmis pour vous à une plateforme agréée.',
      'Avec l’offre Studio ou Signature, cochez « Relancer automatiquement mes factures échues » en haut de l’écran : une relance est prévue après l’échéance (J+3, J+10, J+21 réglables) et s’arrête dès que la facture est payée ou que le client répond. En Signature, elle part seule ; en Studio, elle est préparée et vous l’envoyez d’un clic depuis cet écran. Pendant l’essai, ce réglage s’affiche verrouillé.',
      'En cas d’erreur, cliquez « Émettre un avoir » — il n’existe ni « Supprimer » ni « Annuler » : l’avoir est la façon légale d’annuler une facture.',
    ],
    pourVosClients: 'Le PDF de facture reprend automatiquement les lignes du devis accepté.',
    credits: 'Aucun — la facture reprend les lignes du devis, sans nouvel appel à l’IA.',
    reglagesLies: ['/devis', '/parametres?onglet=legal'],
    disponibleAvec: 'toutes',
  },

  // source: app/devis/[id]/page.tsx (choix « Devis simple / par lots ») ; lib/DevisPDF.tsx (titre et sous-total HT par lot) ; lib/ai.ts (lot renseigné en mode lots)
  // — drapeau devisLots, migration 0176 (devis.type_devis, devis_lignes.lot)
  {
    id: 'devis.lots',
    page: '/devis/[id]',
    titre: 'Devis par lots : un sous-total par corps de métier',
    aQuoiCaSert:
      'Pour un chantier tous corps d’état ou une rénovation en plusieurs corps de métier, choisissez « Devis par lots » au-dessus des lignes. ' +
      'Chaque ligne porte son lot (« Lot 1 — Démolition »…) ; renommer un lot change toutes ses lignes, « Regrouper les lignes par lot » les remet à la suite. ' +
      'Sur le PDF, chaque lot a son titre et son sous-total HT ; le total HT, la TVA et le TTC sont exactement ceux du devis. Le chiffrage IA renseigne les lots : vérifiez-les comme les prix.',
    commentOnSenSert: [
      'Ouvrez le devis et choisissez « Devis par lots ».',
      'Affectez chaque ligne à un lot, ou laissez le chiffrage IA le faire, puis relisez.',
      'Cliquez « Regrouper les lignes par lot » pour les remettre dans l’ordre.',
      'Ouvrez le PDF : chaque lot a son sous-total.',
    ],
    pourVosClients: 'Votre client compare lot par lot ; les montants totaux ne changent pas.',
    credits: 'Aucun en plus du chiffrage IA, s’il est utilisé.',
    reglagesLies: ['/devis', '/tarifs'],
    disponibleAvec: 'toutes',
  },

  // source: lib/facturesTypes.ts (calculs), lib/facturesTypesServeur.ts, lib/factureDepuisDevis.ts ; garde-fous en base : migration 0176
  // (factures_situation_verifier : jamais plus que le devis, avancement qui ne recule pas, numéro de situation jamais réutilisé) — drapeau facturesSituation
  {
    id: 'factures.types',
    page: '/factures',
    titre: 'Facture, acompte, situation de travaux, solde : choisir le type',
    aQuoiCaSert:
      '« Créer la facture » vous laisse choisir : Facture (tout le devis, ou le solde si des acomptes ou des situations sont déjà facturés), Facture d’acompte (un pourcentage du devis), Situation de travaux, Facture de solde (la dernière : le devis moins chaque acompte et chaque situation). ' +
      'Pour une situation, saisissez l’avancement CUMULÉ depuis le début du chantier (30 %, puis 70 %, puis 100 %), en global ou lot par lot. Montant = avancement cumulé × montant du devis − tout ce qui est déjà facturé. ' +
      'L’avancement ne recule pas, ne dépasse pas 100 %, et rien n’est jamais facturé au-delà du devis. Chaque situation porte son numéro, la référence du devis, le montant du marché, le cumul antérieur, le cumul à date et son montant. ' +
      'Une facture est émise et scellée dès sa création ; une erreur se corrige par un avoir, qui remet le reste à facturer à jour. La retenue de garantie n’est pas encore gérée.',
    commentOnSenSert: [
      'Ouvrez un devis accepté et cliquez « Créer la facture ».',
      'Choisissez le type : Facture, Acompte, Situation de travaux ou Solde.',
      'Pour une situation, saisissez l’avancement cumulé (global ou par lot) : le montant s’affiche avant de valider.',
      'Validez : la facture est numérotée et scellée.',
    ],
    pourVosClients: 'Votre client reçoit des factures claires : sur chaque situation, il voit ce qui a déjà été facturé et ce qu’il paie cette fois.',
    credits: 'Aucun.',
    reglagesLies: ['/factures', '/devis'],
    disponibleAvec: 'toutes',
  },

  // source: app/chiffres/page.tsx ; app/api/compta/tableau/route.ts (lecture serveur, filtrée sur votre compte) ; lib/comptaTableau.ts (règles de calcul) ; app/chiffres/TableauCompta.tsx (affichage) ; app/chiffres/ComptaArtisan.tsx (vos fichiers)
  {
    id: 'chiffres',
    page: '/chiffres',
    // (13/10) « votre compta, tenue à jour toute seule » : l'écran est un tableau de bord calculé sur vos données, pas une
    // comptabilité (ni journal, ni déclaration) — même correction que la vitrine (audit des promesses, site, ligne 14).
    titre: 'Mes chiffres : votre tableau de bord comptable, à jour tout seul',
    aQuoiCaSert:
      'Cet écran additionne pour vous ce qui est déjà dans Presti : vos factures, vos devis et vos demandes, sans rien importer. ' +
      'Vous y voyez votre chiffre d’affaires et l’encaissé mois par mois, les impayés et leur retard, vos meilleurs clients, ' +
      'vos devis acceptés ou en attente et d’où viennent vos demandes. Chaque nouvelle facture change le tableau à la prochaine ouverture. ' +
      'Vous pouvez y ajouter vos dépenses et vos ventes hors Presti en déposant vos fichiers Excel ou CSV : l’assistant les range, vous validez.',
    commentOnSenSert: [
      'Choisissez la période en haut (ce mois, 3 mois, l’année…) : les cartes et le graphique suivent. Les impayés, eux, sont toujours ceux du jour.',
      'Touchez « Préparer la relance » sur un impayé : un brouillon s’affiche, rien n’est envoyé sans vous.',
      'Pour vos dépenses, déposez un relevé ou un fichier Excel dans « Vos fichiers » : l’assistant le range, le tableau le compte en aperçu, puis touchez « Valider ».',
      'Pour qu’une facture compte comme encaissée, marquez-la « payée » dans Factures.',
      'Avec l’offre Signature, un encart « Automatisations » vous envoie un e-mail quand une facture reste impayée trop longtemps et envoie chaque mois à votre comptable le journal de vos factures (CSV). Les deux se règlent dans cet encart et sont éteints tant que vous ne les cochez pas.',
    ],
    pourVosClients: 'Rien : vos clients ne voient jamais cet écran, il n’est visible que de vous.',
    credits: 'Aucun pour le tableau de bord. Un crédit Standard par dépôt de fichiers rangé par l’assistant.',
    reglagesLies: ['/factures', '/devis'],
    disponibleAvec: 'studio',
  },

  // source: app/inventaire/page.tsx:9-213 ; app/api/inventaire/route.ts:11-26 (réservé Studio/Signature)
  {
    id: 'inventaire',
    page: '/inventaire',
    titre: 'Inventaire : votre stock à l’atelier et dans le camion',
    aQuoiCaSert:
      "L'écran s'ouvre sur ce qui manque, pas sur la liste complète : c'est la seule chose qu'un artisan vient " +
      'vraiment vérifier avant de partir sur un chantier. Vous suivez votre stock par lieu (atelier, camion) et ' +
      'scannez un code-barres pour ajouter un article ou enregistrer une réception.',
    commentOnSenSert: [
      "Ajoutez un article : nom, unité, seuil d'alerte, code-barres facultatif.",
      'Scannez un code-barres connu à la livraison : une unité est ajoutée automatiquement.',
      'Utilisez + et − pour un mouvement rapide, ou « Compter » pour saisir une quantité réelle.',
      'Surveillez le bloc « À racheter » avant de partir sur un chantier.',
    ],
    pourVosClients: 'Rien de visible pour eux — c’est un outil interne à votre activité.',
    credits: 'Aucun',
    reglagesLies: ['/abonnement'],
    disponibleAvec: 'studio',
  },

  // 03/11 (036-037). Placé AVANT l'article « crm » : /crm s'ouvre maintenant sur cet écran, c'est donc lui que le panneau « ? » montre.
  // source: app/AppShell.tsx:40-44 (« Outil de gestion » au menu sous le drapeau crm ; Devis, Factures, Mes tarifs, Inventaire sortis du menu) ;
  // app/crm/Gestion.tsx:14-16 (aucune donnée lue, ouvert à tous les comptes, aucune adresse supprimée), :19-22 (PORTES : « CRM 3D », « Tableau de bord »),
  // :27-38 (ECRANS et leurs trois groupes), :75 et :88 (badge « Offre Signature » sur la porte 3D sans la capacité crm), :95 (BoiteAgents), :78 et :111-119 (« Mes outils »)
  {
    id: 'gestion',
    page: '/crm',
    titre: 'L’outil de gestion : CRM 3D ou tableau de bord, avec vos devis et vos factures',
    aQuoiCaSert:
      'Vos devis, vos factures, vos tarifs et votre stock ne sont plus dans le menu : tout s’ouvre depuis « Outil de gestion ». ' +
      'En haut, deux portes : « CRM 3D », votre entreprise en maquette, et « Tableau de bord », la vue normale de ce qui est à faire aujourd’hui. ' +
      'Dessous, chaque écran est rangé en trois groupes : « Pièces » (Devis, Factures, Mes tarifs, Stock), « Chantiers et clients » (Clients, Chantiers, Planning, Équipe et véhicules) et « Pilotage » (Pipeline, Mes chiffres). ' +
      'Les anciennes adresses marchent toujours : un favori vers vos devis ou vos factures ouvre le même écran qu’avant.',
    commentOnSenSert: [
      'Ouvrez « Outil de gestion » dans le menu.',
      'Choisissez « CRM 3D » pour la maquette, ou « Tableau de bord » pour la vue normale.',
      'Pour un devis ou une facture, cliquez « Devis » ou « Factures » dans le groupe « Pièces » : ce sont les écrans que vous connaissez.',
      'Sans l’offre Signature, la porte « CRM 3D » porte la mention « Offre Signature » ; tous les autres écrans restent ceux de votre offre.',
      'Si vos assistants vous ont préparé des propositions, la boîte « À valider » s’affiche sous les deux portes (article « Vos assistants »).',
    ],
    pourVosClients: 'Rien ne change pour eux : cet écran range vos écrans, il n’envoie rien à personne.',
    credits: 'Aucun : ouvrir l’outil de gestion ne consomme pas de crédit.',
    reglagesLies: ['/devis', '/factures', '/dashboard'],
    disponibleAvec: 'toutes',
    drapeau: 'crm',
  },

  // source: app/crm/page.tsx ; app/crm/atelier/Atelier.tsx (réglages : métier, lieu, statut) ; lib/crm/infrastructure.ts:127-131 (18 métiers), :342 Atelier.tsx (saisie libre) ;
  // lib/crm/carte.ts:1-9 (position réelle, adresse sans le nom du client) ; app/crm/atelier/Stock.tsx:7-8 (le stock de l'atelier EST l'inventaire) ; app/crm/useTempsReel.ts ;
  // 03/11 : app/crm/Gestion.tsx:20 (la porte « CRM 3D » ouvre /crm?vue=atelier)
  {
    id: 'crm',
    page: '/crm',
    titre: 'CRM 3D : votre entreprise en maquette vivante',
    aQuoiCaSert:
      'Le CRM montre votre entreprise comme une maquette en 3D (avec un repli en 2D si votre appareil ne suit pas) : votre local, vos chantiers, votre équipe, vos véhicules, avec les alertes posées dessus. ' +
      'La maquette s’adapte à vous : à votre métier (choisi dans la liste, rattaché à l’une des 18 maquettes de métier, ou écrit librement avec « Écrire mon métier »), à votre lieu (chez vous, atelier, entrepôt, ou un camion-atelier si vous n’avez pas de local), à votre statut (à votre compte ou en société) et à vos véhicules. ' +
      'Chaque chantier est placé à sa position réelle d’après son adresse, avec un bâtiment qui change selon le type de chantier. Tout ce qui se voit est cliquable : un objet ouvre ce qui le concerne. ' +
      'Le stock de l’atelier est votre inventaire : le remplir ici le remplit aussi dans Inventaire. La maquette se met à jour en direct.',
    commentOnSenSert: [
      'Ouvrez « Outil de gestion » dans le menu, puis la porte « CRM 3D » : la maquette s’affiche.',
      'Dans « Réglages de l’atelier », choisissez votre métier dans la liste ou écrivez-le, puis votre lieu de travail : la maquette change.',
      'Cliquez sur un objet (bâtiment, chantier, véhicule, stock, bureau…) : un panneau s’ouvre avec ses informations et les actions possibles.',
      'Ajoutez ou comptez du stock directement depuis une structure de stockage : c’est le même stock que dans Inventaire.',
      'Surveillez les pastilles d’alerte : retard, livraison, stock sous le seuil, chantier à facturer ou sans équipe.',
    ],
    pourVosClients:
      'Vos clients ne voient jamais le CRM. Pour placer un chantier sur la carte, son adresse (adresse, code postal, ville, jamais le nom du client) est envoyée à la Base Adresse Nationale, le service public de géolocalisation des adresses.',
    credits: 'Aucun crédit : le CRM ne fait appel à l’IA pour rien.',
    reglagesLies: ['/crm', '/inventaire', '/abonnement'],
    disponibleAvec: 'signature',
  },

  // 03/11 (036-037). Les assistants de l'artisan, par département, et la boîte « À valider ». Le palier réel n'est PAS servi : rien n'est envoyé.
  // source: lib/agents/n8n/cartes.ts:11-16 (DEPARTEMENTS, NOMS_DEPARTEMENTS), :4-6 (valider ne fait rien partir) ; app/crm/BoiteAgents.tsx:48-50 (la boîte
  // n'existe que s'il y a des cartes), :55-57 (titre « À valider » et compteur), :60-63 (« Mode essai … Rien n’est envoyé à vos clients, répondez comme
  // d’habitude. « Valider » ou « Refuser » nous aide à les régler. »), :88-100 (département, proposition, « Pourquoi », « Sources »), :72-73 (« Déjà
  // traitées »), :105-106 (Valider, Refuser) ; app/api/assistant/agents/route.ts:14-19 (la route n'envoie rien, sur aucune offre ; garde de l'assistant :
  // offre avec la capacité assistant), aucun appel aux crédits ; RAPPORT-0311.md « Vers 21 h 30 » (départements mis en marche compte par compte par Presti)
  {
    id: 'assistants',
    page: '/crm',
    titre: 'Vos assistants : un par département, et la boîte « À valider »',
    aQuoiCaSert:
      `Vos assistants sont rangés par département de votre entreprise : ${departements()}. ` +
      'Chacun prépare le travail de son département et le pose dans la boîte « À valider » de l’outil de gestion : ce qu’il propose, pourquoi, et la source de chaque fait. ' +
      'Aujourd’hui, ils sont en mode essai : ils s’entraînent sur vos vraies demandes, mais rien n’est envoyé à vos clients. Continuez de répondre comme d’habitude. ' +
      'Les départements se mettent en marche un par un, compte par compte, réglés par l’équipe Presti : tant qu’aucun n’a rien préparé pour vous, la boîte n’apparaît pas.',
    commentOnSenSert: [
      'Ouvrez « Outil de gestion » : la boîte « À valider » est sous les deux portes, avec le nombre de propositions en attente.',
      'Lisez une proposition : le département qui l’a préparée, le texte proposé, « Pourquoi », et ses « Sources ».',
      'Cliquez « Valider » si elle est juste, « Refuser » sinon. En mode essai, ce clic note seulement votre avis : l’écran répond « Carte validée. Rien n’est parti », et votre choix sert à régler vos assistants.',
      'Répondez à votre client comme d’habitude : valider une proposition ne lui a rien envoyé.',
      'Les propositions déjà traitées se retrouvent dans « Déjà traitées ».',
    ],
    pourVosClients: 'Rien ne leur est envoyé : en mode essai, ni « Valider » ni « Refuser » ne fait partir un message.',
    credits: 'Aucun : valider ou refuser une proposition ne consomme pas de crédit.',
    // Pas de lien vers /crm : app/AidePanneau.tsx (hors de ce lot) le nomme encore « CRM atelier ».
    reglagesLies: ['/messages'],
    disponibleAvec: 'studio',
    drapeau: 'boiteAgents',
  },

  // 03/11 (036-037). « Mes outils » et le bouton « Connecter » : Google seulement (Gmail, Google Agenda, Google Drive), le seul circuit qui existe.
  // source: app/crm/outils/vue.tsx:17-24 (OUTILS : trois outils Google, leur rôle mot pour mot), :86-93 (« Connecté » seulement après une vraie lecture),
  // :146 (autorisation expirée : travail en pause, rien n'est perdu), :150-154 (« Retirer », « Retirer l’accès » : autorisation effacée, rien supprimé
  // chez Google), :165 (« Connecter … », « Reconnecter … »), :194 (chapô), :224 (pied) ; MOTIFS_RETOUR.portee_refusee (:55) ; app/crm/Gestion.tsx:76-78 et
  // :111-119 (le lien « Mes outils » sous le drapeau connexions, si l'offre ouvre au moins un outil : canaux.email ou assistant, dès Studio)
  {
    id: 'mes-outils',
    page: PAGE_MES_OUTILS,
    titre: 'Mes outils : brancher Google, et le retirer',
    aQuoiCaSert:
      'Dans « Mes outils », vous branchez les outils Google que vous utilisez déjà, pour que vos assistants y lisent ce qu’il faut pour préparer le travail. ' +
      'Trois outils se branchent, tous chez Google : Gmail (les demandes qui arrivent dans votre boîte, en lecture seule : rien n’est envoyé ni effacé depuis Gmail), ' +
      'Google Agenda (vos créneaux occupés, pour ne jamais proposer une heure déjà prise, sans le titre ni les invités de vos rendez-vous) et ' +
      'Google Drive (seulement les fichiers créés pour vous ou ceux que vous ouvrez vous-même). Aucun autre outil ne se branche ici.',
    commentOnSenSert: [
      'Ouvrez « Outil de gestion », puis « Mes outils », en bas de l’écran.',
      'Cliquez « Connecter Gmail », « Connecter Google Agenda » ou « Connecter Google Drive » : Google vous demande d’autoriser l’accès. Laissez toutes les cases cochées, sinon rien n’est branché.',
      'De retour dans Presti, un message dit si l’outil est connecté. Il n’est dit « Connecté » qu’après une vraie lecture réussie.',
      'Pour couper l’accès : « Retirer », puis « Retirer l’accès ». L’autorisation est effacée tout de suite et vos assistants n’y ont plus accès ; rien n’est supprimé chez Google.',
      'Si l’autorisation a expiré, le bouton devient « Reconnecter Gmail » (ou le nom de l’outil concerné) : le travail qui dépend de l’outil est en pause, rien n’est perdu, et il reprend dès la reconnexion.',
    ],
    pourVosClients: 'Vos clients ne voient rien de cet écran : brancher ou retirer un outil n’envoie aucun message.',
    credits: 'Aucun : brancher ou retirer un outil ne consomme pas de crédit.',
    reglagesLies: ['/abonnement'],
    disponibleAvec: 'studio',
    drapeau: 'connexions',
  },

  // source: lib/crm/accueil.ts:1-14 (salle d'attente, arrivée en direct) ; lib/crm/assistants.ts:1-9 (poste des assistants) ; app/crm/atelier/Vivant.tsx
  {
    id: 'crm.accueil',
    page: '/crm#accueil',
    titre: 'L’accueil en direct et le poste des assistants',
    aQuoiCaSert:
      'L’accueil de la maquette est une salle d’attente en trois files : les nouvelles demandes, les devis en attente de votre client, et les devis signés à planifier. ' +
      'Une nouvelle demande y apparaît en direct (une bannière discrète, un colis qui tombe dans la maquette en 3D). ' +
      'Près du bureau, le poste des assistants regroupe quatre rôles : relancer les devis, encaisser, facturer, tenir l’agenda. Il ne fait que PRÉPARER : il compte ce qui attend votre validation, en montre trois éléments au plus, et vous renvoie vers l’écran où vous agissez.',
    commentOnSenSert: [
      'Cliquez sur l’accueil pour ouvrir la salle d’attente.',
      'Sur une ligne, cliquez sur son action (« Répondre » ouvre la conversation, par exemple).',
      'Cliquez sur le poste des assistants pour voir ce qui vous attend : devis à relancer, factures échues, chantiers à facturer, rappels du jour.',
      'Cliquez sur un élément : l’écran habituel s’ouvre, vous relisez et vous décidez.',
    ],
    pourVosClients: 'Rien ne part chez un client depuis ces panneaux : chaque ligne renvoie vers un écran existant où c’est vous qui envoyez.',
    credits: 'Aucun.',
    reglagesLies: ['/crm', '/messages', '/devis', '/factures'],
    disponibleAvec: 'signature',
  },

  // source: app/crm/FicheChantier.tsx ; lib/crm/plan.ts (plan par pièce) ; app/crm/PointageCompagnon.tsx + app/pointage/[jeton] (lien de pointage, 21/10) ;
  // lib/crm/avancementAuto.ts + app/api/crm/pieces/route.ts:86-92 (photo « Après » → proposition) ; lib/assistant/avancement.ts (avancer_chantier) ; lib/crm/carte.ts:92-103 (valider) ; lib/crm/serveur.ts:89-93 (validation automatique, éteinte par défaut) ;
  // app/crm/Pieces.tsx ; lib/plans.ts PLAFOND_PIECES_CHANTIER_MO ; app/crm/ApresChantier.tsx ; app/crm/SuiviClient.tsx ; lib/crm/suivi.ts:1-8
  {
    id: 'crm.chantier',
    page: '/crm/chantiers/[id]',
    titre: 'La fiche chantier : plan par pièces, validation, photos, suivi client',
    aQuoiCaSert:
      'Chaque chantier a sa fiche : ses tâches, son équipe, le matériel réservé, ses notes. Le plan du chantier est un schéma par pièce (pas un plan à l’échelle) : chaque tâche est rangée dans sa pièce, que l’on devine d’après son libellé et que vous pouvez corriger. ' +
      'Quand toutes les tâches sont cochées, « Valider le chantier » le termine et le retire de la carte (vos données restent) ; vous pouvez aussi activer « Valider automatiquement ». ' +
      `La section « Photos et pièces » garde les fichiers du chantier dans un espace privé (jusqu’à ${PLAFOND_PIECES_CHANTIER_MO.signature / 1024} Go). ` +
      'L’encart « Après le chantier » prépare la demande d’avis et le rappel d’entretien (désactivé tant que vous ne l’activez pas). Le lien de suivi donne à votre client une page en lecture seule : le nom de votre entreprise, le titre du chantier, son état, ses dates et l’avancement, global et pièce par pièce, sans prix, sans adresse, sans nom de client. ' +
      'L’avancement se met aussi à jour sans ressaisie : une photo « Après » dont la légende nomme une pièce propose de cocher les tâches de cette pièce ; l’assistant de gestion coche ce que vous lui dites (« la cuisine des Martin est finie ») ; et le lien de pointage laisse un compagnon cocher, depuis son téléphone et sans compte, ce qu’il a terminé.',
    commentOnSenSert: [
      'Ouvrez un chantier depuis la maquette ou l’onglet Chantiers.',
      'Cochez les tâches au fil de l’eau : l’avancement et le dessin du bâtiment suivent.',
      'Ajoutez photos et pièces dans « Photos et pièces » ; pour une photo « Après », nommez la pièce dans la légende et confirmez les tâches proposées.',
      'Pour un compagnon, cliquez « Créer le lien de pointage », copiez le lien (il ne s’affiche qu’une fois) et donnez-le-lui ; « Révoquer » le coupe.',
      'Quand tout est fait, cliquez « Valider le chantier » ; vous pouvez le remettre sur la carte si besoin.',
      'Pour tenir votre client au courant, créez le lien de suivi et envoyez-le-lui vous-même.',
    ],
    pourVosClients:
      'Seul le lien de suivi est visible de votre client. Le message de demande d’avis ou d’entretien ne part que lorsque vous l’avez relu et confirmé. Le compagnon qui a le lien de pointage ne voit que les tâches du chantier : ni prix, ni client, et il ne peut que cocher « fait ».',
    credits: 'Aucun.',
    reglagesLies: ['/crm', '/factures'],
    disponibleAvec: 'signature',
  },

  // source: app/crm/Planning.tsx ; lib/crm/ics.ts:1-7 (flux d'agenda) ; lib/crm/rappelsTour.ts:1-6 (notification du matin) ; app/crm/Rappels.tsx
  {
    id: 'crm.agenda',
    page: '/crm#agenda',
    titre: 'Planning, rappels et lien d’agenda',
    aQuoiCaSert:
      'L’onglet Planning montre la semaine : les chantiers, les rendez-vous, les conflits, et vous permet de décaler un chantier. Les rappels (relancer un devis, passer un coup de fil…) se posent sur un dossier. ' +
      '« Abonner mon agenda » vous donne un lien privé que Google Agenda, l’agenda de l’iPhone ou Outlook relisent seuls : il porte vos chantiers et vos rendez-vous, jamais l’e-mail ni le téléphone d’un client, ni un montant. ' +
      'Chaque matin, si des rappels sont dus, une notification vous prévient.',
    commentOnSenSert: [
      'Ouvrez l’onglet Planning du CRM.',
      'Repérez les conflits et décalez un chantier si besoin.',
      'Dans « Abonner mon agenda », cliquez « Créer mon lien d’agenda », copiez le lien (il ne s’affiche qu’une fois) et collez-le dans votre agenda.',
      'Activez les notifications sur votre appareil (Paramètres → Notifications) pour recevoir le rappel du matin.',
    ],
    pourVosClients: 'Rien ne part chez vos clients : le lien d’agenda est privé, à garder pour vous.',
    credits: 'Aucun.',
    reglagesLies: ['/crm', '/parametres?onglet=notifications'],
    disponibleAvec: 'signature',
  },

  // 25/10 : Studio et au-dessus (lib/plans.ts STUDIO `assistant`) ; ses outils CRM refusés sans `crm` (lib/assistant/garde.ts).
  // source: app/assistant/page.tsx ; app/crm/assistant/PanneauAssistant.tsx (dans l'atelier, 21/10) ; lib/assistant/lectures-tout.ts, actions-tout.ts (relié à tout) ;
  // lib/pilote/regles.ts (exception du Pilote automatique) ; lib/assistant/outils-actions.ts:1-20 (direct ou confirmation) ; lib/assistant/cartes.ts:17 (carte valable 24 h) ; lib/plans.ts ASSISTANT_TOURS_MAX
  {
    id: 'assistant',
    page: '/assistant',
    titre: 'L’assistant de gestion : une phrase, et il prépare',
    aQuoiCaSert:
      'Vous écrivez ce que vous voulez dans la conversation : un devis, une facture, une relance, un ajustement de stock, une mise à jour de tarif, une demande à classer, un réglage de votre plateforme, et avec l’offre Signature un chantier ou son avancement. L’assistant le prépare avec vos propres données : demandes et messages, devis, factures, tarifs, inventaire, profil et chiffres (et vos chantiers avec le CRM). ' +
      'Avec l’offre Signature, il s’ouvre aussi dans l’atelier du CRM (bouton « Assistant », ou « Demander à l’assistant » sur un objet) : il sait de quel chantier ou de quel objet vous parlez, et l’objet qu’il touche s’illumine dans la maquette. ' +
      'Ce qui part chez un client, ce qui ne se défait pas ou touche à la comptabilité (envoyer, relancer, émettre une facture, encaisser, supprimer, changer des prix en lot) n’est jamais fait seul : il vous présente une carte avec le texte exact, et rien ne se passe avant votre clic sur « Confirmer ». ' +
      'Le reste (brouillons, tarifs, stock, tâches, notes) est fait tout de suite, noté au journal des actions et annulable quand c’est possible. Il n’agit que lorsque vous lui écrivez. Le bouton « Briefing du matin » résume ce qui est urgent, en retard ou en attente. ' +
      'Seule exception, que vous activez vous-même avec l’offre Signature : le Pilote automatique (article suivant).',
    commentOnSenSert: [
      'Ouvrez « Assistant » dans le menu.',
      'Écrivez votre demande avec vos mots, ou cliquez « Briefing du matin ».',
      'Lisez la réponse. Si une carte apparaît, relisez le texte exact et les avant/après.',
      'Cliquez « Confirmer » pour que ça parte, ou ignorez la carte : elle expire au bout de 24 heures.',
      'Retrouvez ce qui a été fait dans le journal des actions et annulez ce qui peut l’être.',
    ],
    pourVosClients:
      'Votre client ne reçoit rien tant que vous n’avez pas confirmé la carte correspondante, sauf pour les types d’envoi que vous avez confiés au Pilote automatique.',
    credits: `${CREDIT_COST.standard} crédit par message (${CREDIT_COST.expert} crédits avec le modèle Expert, offre Signature), dans la limite de ${ASSISTANT_TOURS_MAX} messages par conversation.`,
    reglagesLies: ['/crm', '/inventaire', '/tarifs'],
    disponibleAvec: 'studio',
  },

  // source: lib/pilote/regles.ts:1-27 (garde-fous, DELAI_ANNULATION_MIN, PLAFOND_AUTO_JOUR), :37-44 (types) ; app/parametres/SectionPilote.tsx (« Partira bientôt »,
  // « Annuler », « Journal », couper = tout annuler) ; lib/envoisServeur.ts:47-52 (mention de l'assistant sur une réponse automatique) ; lib/plans.ts `assistant.pilote`
  {
    id: 'pilote',
    page: '/parametres?onglet=pilote',
    titre: 'Pilote automatique : ce que vous choisissez part seul, avec 10 minutes pour annuler',
    aQuoiCaSert:
      'Par défaut, rien ne part chez un client sans votre clic. Le Pilote automatique vous laisse choisir, type par type, ce qui peut partir seul : réponses aux prospects, relances de devis, relances d’impayés, envoi de devis, envoi de factures déjà émises, autres messages de l’assistant à vos clients. ' +
      'Chaque envoi préparé apparaît dans « Partira bientôt » et part au bout de 10 minutes, sauf si vous cliquez « Annuler ». ' +
      'Certaines choses restent toujours à votre clic, quel que soit le réglage : un devis dont une ligne n’a pas un prix venant de vos tarifs (ou de vous), l’émission d’une facture, un encaissement ou un remboursement. Au plus 20 envois automatiques par jour, rien pendant une pause, jamais deux fois le même ; tout est inscrit au « Journal ».',
    commentOnSenSert: [
      'Ouvrez Paramètres → Pilote automatique.',
      'Activez le pilote, puis cochez seulement les types d’envoi que vous voulez confier.',
      'Surveillez « Partira bientôt » : « Annuler » arrête un envoi avant son départ.',
      'Pour tout arrêter d’un coup, coupez le pilote : tout ce qui attendait est annulé immédiatement.',
    ],
    pourVosClients:
      'Le message part en votre nom, comme si vous l’aviez validé. Une réponse à une demande envoyée automatiquement porte la mention de l’assistant.',
    credits: 'Aucun crédit en plus : le pilote envoie ce qui a déjà été préparé.',
    reglagesLies: ['/parametres?onglet=pilote', '/assistant', '/messages'],
    disponibleAvec: 'signature',
  },

  // source: app/profil/page.tsx (présentation, contacts, domaine et site à la demande)
  {
    id: 'profil',
    page: '/profil',
    titre: 'Ma page : votre plateforme de contact',
    aQuoiCaSert:
      'Vous présentez votre activité, vos prestations et vos coordonnées sur la page que vous partagez avec vos clients. ' +
      'Avec l’offre Studio et au-dessus, vous pouvez aussi connecter votre nom de domaine à votre page de conversation.',
    commentOnSenSert: [
      'Complétez votre présentation, votre zone d’intervention, vos disponibilités et vos prestations.',
      'Ajoutez les coordonnées que vous souhaitez afficher, puis cliquez « Enregistrer ».',
      'Partagez le lien de votre page avec vos clients.',
      'Pour supprimer un site existant : Paramètres → « Données & confidentialité ».',
    ],
    pourVosClients:
      'Avec la plateforme (offre Studio et au-dessus), votre page de contact leur permet de vous écrire. Si vous la désactivez, ils voient un message poli au lieu du formulaire. Pendant l’essai, il n’y a pas de plateforme : ils voient seulement vos coordonnées publiques.',
    credits: 'Aucun — modifier votre profil ne consomme pas de crédit.',
    reglagesLies: ['/plateforme', '/parametres?onglet=legal', '/abonnement'],
    disponibleAvec: 'toutes',
  },

  // source: app/parametres/page.tsx:156-233 (onglet Entreprise & légal) ; lib/legalArtisan.ts (mentions manquantes)
  {
    id: 'parametres.legal',
    page: '/parametres?onglet=legal',
    titre: 'Entreprise & légal : les informations obligatoires sur vos documents',
    aQuoiCaSert:
      'Ces informations (SIRET, forme juridique, adresse, régime de TVA, assurance décennale, médiateur de la ' +
      'consommation) apparaissent sur vos devis, vos factures et vos mentions légales. Presti vous indique ' +
      'précisément ce qu’il vous manque.',
    commentOnSenSert: [
      'Renseignez le SIRET et la forme juridique.',
      "Renseignez l'adresse complète de l'entreprise.",
      "Cochez si vous êtes assujetti à la TVA — sinon la mention de franchise s'affiche automatiquement sur vos documents.",
      'Renseignez votre assurance décennale (obligatoire sur les devis du bâtiment).',
      'Renseignez votre médiateur de la consommation (obligatoire dès que vous travaillez pour des particuliers).',
      'Cliquez « Enregistrer ».',
    ],
    pourVosClients:
      'Tant qu’il manque une mention bloquante (nom, forme juridique, SIRET, adresse, assurance décennale), un devis ne peut pas être envoyé et une facture ne peut pas être émise : Presti dit laquelle compléter. Sur votre site, une mention absente affiche « non communiqué ».',
    credits: 'Aucun',
    reglagesLies: ['/devis/nouveau', '/factures'],
    disponibleAvec: 'toutes',
  },

  // source: app/parametres/SectionNotifications.tsx (v9 J2) ; lib/notifications.ts (email + push) ; app/api/push/*
  {
    id: 'parametres.notifications',
    page: '/parametres?onglet=notifications',
    titre: 'Notifications : sur votre téléphone et par email',
    aQuoiCaSert:
      'Presti vous prévient quand un client vous écrit (dès son premier message, même s’il n’a pas encore laissé ses ' +
      'coordonnées), quand l’assistant a préparé un devis à valider, et quand un client répond à un devis. Par email ; ' +
      'sur votre téléphone aussi, si vous activez les notifications sur l’appareil. Quand vos demandes sont en pause, ' +
      'les nouveaux messages vous attendent dans Messages sans notification. Sur le téléphone, une notification ne contient ' +
      'jamais le contenu du message ni le nom du client : elle vous dit qu’il s’est passé quelque chose et vous ouvre la ' +
      'conversation. L’email, lui, reprend le nom et le message du client, pour que vous puissiez lui répondre d’un clic. ' +
      'Exemple : vous êtes sur un chantier, un client écrit à 11 h 02 — votre téléphone vibre, vous répondez en trente secondes.',
    commentOnSenSert: [
      'Sur votre téléphone, ouvrez Presti puis Paramètres → Notifications.',
      'Touchez « Activer sur cet appareil » et acceptez la demande du navigateur.',
      'Touchez « M’envoyer un test » : la notification doit arriver dans la seconde.',
      'Sur iPhone : installez d’abord Presti sur l’écran d’accueil (Safari → Partager → « Sur l’écran d’accueil »), ouvrez-la depuis son icône, puis activez.',
      'Dans « Ce qui vous est envoyé », cochez ou décochez Email et Push pour chaque événement.',
      'Un appareil que vous ne reconnaissez pas ? « Retirer » : il ne recevra plus rien.',
    ],
    pourVosClients: 'Rien ne change pour eux : ils sont répondus de la même façon, notification ou pas.',
    credits: 'Aucun crédit : une notification ne coûte rien.',
    reglagesLies: [
      'Paramètres → Notifications → « Ce qui vous est envoyé » : Email et Push par événement.',
      'Se déconnecter retire les notifications de l’appareil ; « Fermer toutes mes sessions » (Sécurité) les retire de tous.',
    ],
    disponibleAvec: 'toutes',
  },

  // source: app/parametres/page.tsx:236-248 (onglet Sécurité) ; app/api/securite/sessions/route.ts (révocation réelle)
  {
    id: 'parametres.securite',
    page: '/parametres?onglet=securite',
    titre: 'Sécurité : mot de passe, sessions et double authentification',
    aQuoiCaSert:
      'Changez votre mot de passe, stocké haché — personne, pas même Presti, ne peut le lire. Vous pouvez aussi ' +
      'fermer toutes vos autres sessions ouvertes : elles sont invalidées côté serveur, pas seulement oubliées sur ' +
      'l’appareil — aussitôt pour toutes les actions de Presti ; une session déjà ouverte peut encore lire directement ' +
      'certaines listes (devis, factures, demandes) pendant une heure au plus, le temps que son jeton expire. ' +
      'La double authentification ajoute un second verrou : à chaque connexion, en plus du mot de passe, Presti ' +
      'demande un code à 6 chiffres que votre téléphone affiche (application Google Authenticator, Microsoft ' +
      'Authenticator ou équivalent). Quelqu’un qui aurait deviné ou volé votre mot de passe ne pourrait rien en ' +
      'faire sans votre téléphone. Exemple : un ancien salarié connaît encore votre mot de passe — sans votre ' +
      'téléphone, il reste à la porte.',
    commentOnSenSert: [
      'Saisissez un nouveau mot de passe (10 caractères minimum).',
      'Cliquez « Changer mon mot de passe ».',
      'En cas de doute sur un appareil utilisé, cliquez « Fermer toutes mes sessions ».',
      'Reconnectez-vous : vous êtes désormais le seul connecté.',
      'Pour la double authentification : cliquez « Activer », scannez le QR code avec l’application de votre téléphone, tapez le code à 6 chiffres qu’elle affiche. C’est fait.',
      'Pour la retirer : cliquez « Désactiver » et tapez un dernier code.',
    ],
    pourVosClients: 'Aucun effet visible pour eux.',
    credits: 'Aucun',
    reglagesLies: [],
    disponibleAvec: 'toutes',
  },

  // source: app/parametres/page.tsx:250-261 (onglet Données & confidentialité) ; app/api/donnees/export/route.ts
  {
    id: 'parametres.donnees',
    page: '/parametres?onglet=donnees',
    titre: 'Données & confidentialité : exporter et supprimer',
    aQuoiCaSert:
      'Exportez toutes vos données en un seul fichier (profil, conversations, messages, devis, factures, clients), ' +
      'ou supprimez une partie (site, plateforme) séparément, sans toucher au reste de votre compte. ' +
      'Les devis envoyés et factures émises ne sont jamais supprimables : la loi l’impose.',
    commentOnSenSert: [
      'Cliquez « Exporter toutes mes données » pour récupérer le fichier.',
      'Pour supprimer une partie, cliquez « Ouvrir les suppressions ».',
      'Chaque suppression vous montre d’abord ce qui disparaît et ce qui est conservé, avant de confirmer.',
    ],
    pourVosClients: 'Aucun effet, sauf si vous supprimez la plateforme ou le site : ils deviennent alors inaccessibles pour eux.',
    credits: 'Aucun',
    reglagesLies: ['/profil#donnees'],
    disponibleAvec: 'toutes',
  },

  // source: app/abonnement/page.tsx:15-71 (formules, crédits, Stripe)
  {
    id: 'abonnement',
    page: '/abonnement',
    titre: 'Abonnement : votre formule et vos crédits',
    aQuoiCaSert:
      'Chaque formule vous donne un nombre de crédits chaque mois (1 crédit = 1 génération IA, le modèle Expert en ' +
      'consomme plus), rechargés à chaque renouvellement, sans engagement. Vous comparez ici les formules et changez ' +
      'à tout moment.',
    commentOnSenSert: [
      'Comparez les deux formules : Studio prépare tout et vous validez, Signature envoie tout seul.',
      `Cliquez « Essayer … jours gratuits » (${ESSAI_JOURS.studio} jours en Studio, ${ESSAI_JOURS.signature} en Signature, sans carte, une fois par compte) ou, si votre essai n’est plus disponible, « S’abonner à … ».`,
      'Renseignez votre adresse de facturation sur la page Stripe sécurisée ; pendant l’essai, aucune carte n’est demandée.',
      'Vous êtes redirigé vers votre tableau de bord. À la fin de l’essai, ajoutez une carte pour continuer ; sans carte, rien n’est prélevé et vous repassez à l’offre d’Essai.',
    ],
    pourVosClients: 'Aucun effet direct — cela détermine ce que vous pouvez faire pour eux (modèles, inventaire).',
    credits: 'Aucun — cette page sert à obtenir des crédits, elle n’en consomme pas.',
    reglagesLies: ['/tarifs', '/plateforme'],
    disponibleAvec: 'toutes',
  },

  // source: app/cgu/page.tsx §4 « Support et assistance » (délais écrits) ; lib/plans.ts:139
  // (la grille vend « Support prioritaire » à la seule offre Signature).
  // La grille annonçait cette ligne sans que le mot ait de sens nulle part : l'aide dit
  // exactement ce qui est dû, offre par offre, pour qu'un abonné n'ait pas à ouvrir les CGU.
  {
    id: 'support',
    page: '/abonnement',
    titre: 'Support : qui répond, et en combien de temps',
    aQuoiCaSert:
      'Le support répond par écrit, par le formulaire « Nous écrire » ou à l’adresse email des mentions légales — ' +
      'les deux arrivent au même endroit. Le délai de première réponse dépend de votre formule : 3 jours ouvrés en ' +
      'Essai, 2 en Studio, 1 en Signature. C’est cela, le « support prioritaire » de Signature : un ' +
      'jour ouvré, et le passage en tête de file quand plusieurs demandes attendent.',
    commentOnSenSert: [
      'Écrivez depuis la page « Nous écrire », ou par email : décrivez ce que vous faisiez et ce que vous attendiez.',
      'Les jours ouvrés vont du lundi au vendredi, hors jours fériés ; un message envoyé le samedi compte à partir du lundi.',
      'Le délai porte sur la première réponse, pas sur la correction : elle dépend du problème, parfois d’un prestataire.',
      'Un problème de sécurité passe avant tout le reste, quelle que soit votre formule.',
      'Si le délai n’est pas tenu, dites-le par écrit : votre demande passe en tête de file, et vous pouvez résilier sans frais (CGU, article 4).',
    ],
    pourVosClients: 'Aucun effet direct — vos clients écrivent à vous, jamais à Presti.',
    credits: 'Aucun',
    reglagesLies: [],
    disponibleAvec: 'toutes',
  },

  // source: lib/plans.ts STUDIO / SIGNATURE (25/10 : `plateforme.ia.auto`, `relances.auto`, `factures.relances.auto`, `assistant.pilote`, `plateforme.regles`,
  // `chiffres.auto`, `crm`, `plateforme.ia.expert` en Signature ; `assistant` en Studio) ; lib/plateformeConfig.ts:184 (modeEffectif : sans l'offre, « assistée ») ;
  // app/api/cron/relances/route.ts:159-180 (relance de conversation PROPOSÉE sans `relances.auto`) ; lib/relancesImpayesTour.ts:14-17, :81 (impayé « à valider ») ;
  // lib/pilote/regles.ts:9-20 (jamais un prix hors tarifs, jamais un paiement), :24 (10 minutes)
  {
    id: 'offres',
    page: '/abonnement',
    titre: 'Studio ou Signature : ce qui part seul et ce que vous validez',
    aQuoiCaSert:
      `Les deux offres font le même travail pour vous : la réponse à chaque demande est préparée en moins d’une minute, le devis est chiffré sur vos prix, les relances et l’assistant de gestion sont prêts. La différence, c’est qui appuie sur « Envoyer ». ` +
      `Avec ${PLANS.studio.label} (${PLANS.studio.prixMois} € par mois), tout est automatisé et préparé, mais rien ne part chez un client sans votre clic. ` +
      `Avec ${PLANS.signature.label} (${PLANS.signature.prixMois} € par mois), tout part automatiquement, et vous gardez la main pour reprendre une conversation ou annuler.`,
    commentOnSenSert: [
      `${PLANS.studio.label} — la réponse à une demande vous attend dans Messages : vous la relisez, vous l’envoyez d’un clic.`,
      `${PLANS.studio.label} — les relances des conversations (J+2, J+5, J+10) et, si vous les activez, celles des factures impayées sont rédigées pour vous : vous êtes prévenu, et elles ne partent qu’après votre clic.`,
      `${PLANS.studio.label} — l’assistant de gestion prépare devis, factures et relances ; ce qui part chez un client attend votre confirmation.`,
      `${PLANS.signature.label} — en mode « Automatique » (Ma plateforme), la réponse part seule, jour et nuit ; les relances des conversations et des impayés partent seules ; le Pilote automatique envoie ce que vous lui confiez après 10 minutes pour annuler ; vos règles d’automatisation préparent le devis.`,
      `${PLANS.signature.label} — en plus : le CRM, le modèle Expert, l’alerte impayés et l’export mensuel à votre comptable.`,
      'Dans les deux offres, jamais : un devis dont un prix ne vient pas de vos tarifs ne part seul, et aucun encaissement ni remboursement ne se fait sans vous.',
      // 03/11 : lib/plans.ts:120 (entreprise, surDevis) ; app/OffreEntreprise.tsx:57-63 (carte de /abonnement : « Sur devis », « Parler à l’équipe »)
      `Pour une entreprise avec une équipe, une troisième offre existe : « ${PLANS.entreprise.label} », sur devis (article « ${PLANS.entreprise.label} »).`,
    ],
    pourVosClients:
      'Vos clients reçoivent les mêmes messages, à votre nom. En Signature, ils les reçoivent sans attendre que vous soyez disponible ; un message envoyé seul par l’assistant le dit.',
    credits: `Les mêmes règles dans les deux offres : ${creditsGeneration()} (Expert : offre Signature). ${PLANS.studio.label} : ${PLANS.studio.creditsMois} crédits par mois ; ${PLANS.signature.label} : ${PLANS.signature.creditsMois}.`,
    reglagesLies: ['/abonnement', '/plateforme', '/parametres?onglet=pilote'],
    disponibleAvec: 'toutes',
  },

  // 03/11 (036-037). L'offre Entreprise : aucun prix public, aucun chiffre de gain, aucun outil nommé (seul Google se branche aujourd'hui).
  // Sans drapeau : la carte est montrée à tous, sans condition (app/abonnement/page.tsx:9 importe OffreEntreprise, qui n'appelle aucun actif()).
  // source: lib/plans.ts:15-18 (sur mesure, sur devis, sans prix public, même autonomie que Signature), :119-120 (entreprise : surDevis, crédits de Signature
  // tant que le contrat n'en fixe pas d'autres) ; app/OffreEntreprise.tsx:57-63 (carte de /abonnement : « Sur devis », « Parler à l’équipe », « Tout savoir sur
  // l’offre Entreprise ») ; app/entreprise/page.tsx:112 (« le prix se fixe après le rendez-vous de découverte, dans la proposition »), :136 ;
  // app/contact/page.tsx:24-34 (?motif=entreprise : « Parlons de votre activité », titre renommé le 07/12 par la refonte de la vitrine)
  {
    id: 'entreprise',
    page: '/abonnement',
    titre: `${PLANS.entreprise.label} : l’offre sur devis`,
    aQuoiCaSert:
      `À côté de ${PLANS.studio.label} et ${PLANS.signature.label}, une troisième offre est faite pour les entreprises : « ${PLANS.entreprise.label} ». ` +
      'Elle est construite sur mesure : votre équipe, vos outils, vos automatisations, avec la même autonomie que Signature. ' +
      'Elle n’a pas de prix public : le prix se fixe sur devis, après un premier rendez-vous.',
    commentOnSenSert: [
      `Dans Abonnement, repérez la carte « ${PLANS.entreprise.label} ».`,
      'Cliquez « Tout savoir sur l’offre Entreprise » : la page explique ce qui est construit pour l’entreprise, comment ça se passe et ce qui est garanti.',
      'Cliquez « Parler à l’équipe » : la page « Parlons de votre activité » s’ouvre, avec son formulaire de contact.',
      'Le prix se fixe après le rendez-vous, dans une proposition, sur devis.',
    ],
    pourVosClients: 'Aucun effet direct : vos clients vous écrivent toujours à vous, à votre nom.',
    credits: `Ceux de ${PLANS.signature.label} (${PLANS.entreprise.creditsMois} par mois), tant que le contrat n’en fixe pas d’autres.`,
    reglagesLies: ['/abonnement'],
    disponibleAvec: 'toutes',
  },

  // source: app/tarifs/page.tsx:8-219 ; app/api/tarifs/route.ts:1-30 (aucun verrou de plan)
  {
    id: 'tarifs',
    page: '/tarifs',
    titre: 'Mes tarifs : les prix que vous payez vraiment',
    aQuoiCaSert:
      'Sans vos tarifs, l’IA chiffre vos devis sur des moyennes nationales : plausible, mais faux. Chaque prix que ' +
      'vous ajoutez ici est repris tel quel dans vos devis, avec sa provenance.',
    commentOnSenSert: [
      'Ajoutez un prix à la main (désignation, prix HT, unité, fournisseur).',
      'Ou importez un fichier CSV — Presti reconnaît les colonnes tout seul.',
      'Vérifiez l’aperçu (tarifs reconnus, colonnes détectées) avant d’enregistrer.',
      'Confirmez l’import.',
    ],
    pourVosClients: 'Leurs devis reflètent vos vrais prix fournisseurs, pas une moyenne nationale.',
    credits: 'Aucun',
    reglagesLies: ['/devis/nouveau'],
    disponibleAvec: 'toutes',
  },
]

export const INFOBULLES: InfoBulle[] = [
  // ── /outils ──────────────────────────────────────────────────────────────
  // source: app/outils/page.tsx:64
  {
    cle: 'outils.demande',
    page: '/outils',
    label: 'La demande de votre client',
    explication: 'Collez ici le message tel que le client vous l’a envoyé — Presti s’appuie dessus pour rédiger la réponse.',
    exemple: 'Vous collez « Bonjour, j’ai une fuite sous mon évier, pouvez-vous passer cette semaine ? » et cliquez Générer.',
  },
  // source: app/outils/page.tsx:66
  {
    cle: 'outils.nom_client',
    page: '/outils',
    label: 'Nom du client (facultatif)',
    explication: 'Donné à l’assistant pour personnaliser la réponse, par exemple pour l’interpeller par son prénom.',
    exemple: 'Vous indiquez « Marie » : la réponse générée peut commencer par « Bonjour Marie ».',
  },

  // ── /dashboard ───────────────────────────────────────────────────────────
  // source: app/dashboard/page.tsx:166-169
  {
    cle: 'dashboard.statut',
    page: '/dashboard',
    label: 'Statut',
    explication: 'Où en est cette demande dans votre suivi : Nouveau, Répondu, Gagné ou Perdu.',
    exemple: 'Le chantier est signé : vous passez le statut sur « Gagné » pour le sortir de votre liste à traiter.',
  },

  // ── /plateforme ──────────────────────────────────────────────────────────
  // source: app/plateforme/page.tsx:133-136
  {
    cle: 'plateforme.demandes_pause',
    page: '/plateforme',
    label: 'Demandes ouvertes / en pause',
    explication:
      'En pause, votre page continue d’enregistrer les demandes mais n’envoie plus rien automatiquement — utile en congés ou en surcharge. Rien n’est perdu.',
    exemple: 'Vous partez une semaine : vous activez la pause, les demandes s’accumulent, vous les traitez à votre retour.',
  },
  // source: app/plateforme/page.tsx:35-39, 138-145
  {
    cle: 'plateforme.mode_reponse',
    page: '/plateforme',
    label: 'Mode de réponse',
    explication:
      'Automatique : l’assistant répond tout de suite, en direct (offre Signature). Assistée : il prépare, vous validez d’un clic (le mode de l’offre Studio ; la plateforme n’existe pas pendant l’essai) ; le client voit « votre message est bien reçu ». Manuelle : rien n’est préparé, aucun crédit, vous écrivez tout. Et sur n’importe quel fil, « je prends la main » fait taire l’assistant jusqu’à « rendre la main ». Le choix s’enregistre au clic ; la ligne « mode appliqué par le serveur » dit ce qui est réellement en vigueur.',
    exemple: 'En Assistée, un client écrit à 22 h ; vous voyez la réponse proposée le lendemain matin et l’envoyez d’un clic.',
  },
  // source: app/plateforme/page.tsx:43, 147-153 ; lib/models.ts:10-15
  {
    cle: 'plateforme.modele',
    page: '/plateforme',
    label: 'Modèle utilisé',
    explication:
      'Le modèle que l’assistant utilise pour répondre sur votre espace de conversation, dès le premier message, et pour « Proposer une réponse » et « Devis auto ». « Par défaut » : le modèle Standard, inclus dans toutes les formules. Un modèle plus poussé n’est utilisable que si votre formule l’inclut, sinon Presti utilise le meilleur modèle disponible pour vous.',
    exemple: 'Vous réglez Expert alors que votre formule ne l’inclut pas : Presti rédige quand même, avec le meilleur modèle inclus dans votre formule.',
  },
  // source: app/plateforme/page.tsx:40-42, 155-158
  {
    cle: 'plateforme.ton',
    page: '/plateforme',
    label: 'Ton',
    explication: 'Le style des réponses générées : Sobre, Chaleureux ou Direct. C’est ce réglage qui fait foi ; le message que vous avez écrit à l’inscription ne sert plus que d’exemple de votre manière d’écrire.',
    exemple: 'Vous choisissez Chaleureux : les réponses de l’assistant commencent par une formule accueillante plutôt qu’un ton neutre.',
  },
  // source: app/plateforme/page.tsx:160-172
  {
    cle: 'plateforme.auto_24_7',
    page: '/plateforme',
    label: 'Répondre 24h/24 / seulement sur une plage',
    explication:
      'Hors de la plage choisie, l’assistant ne répond plus automatiquement — c’est vous qui répondez.',
    exemple: 'Vous réglez la plage 8h–20h : une demande reçue à 23 h attend votre réponse le lendemain.',
  },
  // (12/10) Les bulles « Devis automatique » (envoi sous un seuil) et « Facture automatique » (à l'acceptation) sont retirées :
  // aucun écran ne les affichait, et elles décrivaient des réglages que le serveur ne lit nulle part (audit des promesses,
  // produit, lignes 47 et 48). Le devis brouillon automatique et la facture d'acompte vivent dans l'onglet Automatisations.
  // source: app/plateforme/page.tsx:194-200
  {
    cle: 'plateforme.escalade_mots',
    page: '/plateforme',
    label: 'Mots qui coupent l’assistant et vous alertent',
    explication: 'Si le client emploie l’un de ces mots, l’assistant se tait (en mode Automatique comme en Assistée : aucune réponse n’est préparée, aucun crédit n’est pris) et vous recevez une alerte — c’est vous qui répondez.',
    exemple: 'Un client écrit « fuite » et « urgence » : l’assistant ne répond pas seul, vous êtes alerté pour traiter vous-même.',
  },
  // source: app/plateforme/page.tsx:202-206
  {
    cle: 'plateforme.limite_messages',
    page: '/plateforme',
    label: 'Reprise humaine après',
    explication: 'Au-delà de ce nombre de réponses de l’assistant dans une même conversation, la main vous revient.',
    exemple: 'Vous réglez 8 : après 8 réponses de l’assistant sans que la conversation avance, c’est à vous de reprendre la main.',
  },
  // source: app/plateforme/page.tsx:213-214
  {
    cle: 'plateforme.nom_assistant',
    page: '/plateforme',
    label: 'Nom affiché (facultatif)',
    explication: 'Le nom sous lequel l’assistant se présente à vos clients, à la place de votre propre nom.',
    exemple: 'Vous indiquez « L’atelier » : le client voit les messages de l’assistant signés « L’atelier », pas votre nom personnel.',
  },
  // source: app/plateforme/page.tsx:215-216
  {
    cle: 'plateforme.message_accueil',
    page: '/plateforme',
    label: 'Message d’accueil (facultatif)',
    explication: 'Le premier message que voit un client qui ouvre votre espace de conversation.',
    exemple: '« Décrivez votre projet, je vous réponds tout de suite » — le client le lit avant même d’avoir écrit.',
  },
  // source: app/plateforme/Reglages.tsx (persona, §9 G2) — lib/ai.ts blocPersona
  {
    cle: 'plateforme.style_exemples',
    page: '/plateforme',
    label: 'Votre façon d’écrire',
    explication: 'Collez jusqu’à trois messages que vous avez écrits vous-même à des clients : l’assistant en imite le ton, les formules et le rythme. Il n’en reprend jamais un prix, un délai ou un détail de chantier.',
    exemple: 'Vous collez « Bonjour Madame, je passe jeudi matin jeter un œil, ça vous va ? » : l’assistant adopte ce ton simple et direct dans ses réponses.',
  },
  {
    cle: 'plateforme.vouvoiement',
    page: '/plateforme',
    label: 'Vous ou tu',
    explication: 'L’assistant vouvoie vos clients par défaut. Vous pouvez lui demander de tutoyer, si c’est votre habitude.',
    exemple: 'Vous choisissez « Tu » : l’assistant écrit « je te propose un créneau jeudi » au lieu de « je vous propose ».',
  },
  {
    cle: 'plateforme.longueur',
    page: '/plateforme',
    label: 'Longueur des réponses',
    explication: 'Courte : une ou deux phrases. Moyenne : deux à cinq. Longue : l’assistant prend le temps d’expliquer.',
    exemple: 'Vous réglez « Courte » : à « c’est possible en cuisine ? », l’assistant répond « Oui, tout à fait. Vous avez une photo du mur ? ».',
  },
  {
    cle: 'plateforme.formules',
    page: '/plateforme',
    label: 'Formules d’ouverture et de clôture',
    explication: 'Votre façon de commencer un échange et de proposer la suite. L’ouverture ne sert qu’au premier message ; la clôture est adaptée, pas recopiée à chaque fois.',
    exemple: 'Ouverture « Bonjour et merci pour votre message » ; clôture « Je reste à votre disposition » — l’assistant les reprend à sa manière.',
  },
  {
    cle: 'plateforme.emojis',
    page: '/plateforme',
    label: 'Émojis',
    explication: 'Autorise l’assistant à glisser un émoji de temps en temps — jamais plus d’un par message, jamais dans un message sérieux.',
    exemple: 'Activé : « Bien reçu, je regarde ça ce soir 👍 ». Désactivé : « Bien reçu, je regarde ça ce soir. »',
  },
  // source: app/plateforme/Apparence.tsx (§9 G2) — lib/plateformeStyle.ts
  {
    cle: 'plateforme.apparence.avatar',
    page: '/plateforme',
    label: 'Avatar de l’assistant',
    explication: 'La petite image à côté des messages de l’assistant. Sans rien régler, c’est votre logo ou votre photo.',
    exemple: 'Vous envoyez le dessin de votre camion : il apparaît à côté de chaque réponse sur votre page de conversation.',
  },
  {
    cle: 'plateforme.apparence.polices',
    page: '/plateforme',
    label: 'Polices',
    explication: 'Les mêmes huit couples que pour votre site : titres et texte assortis. Sans rien régler, ce sont les polices de l’ambiance.',
    exemple: 'Vous choisissez « Chantier » : les titres deviennent larges et robustes, comme sur votre site.',
  },
  {
    cle: 'plateforme.apparence.fond',
    page: '/plateforme',
    label: 'Fond de la page',
    explication: 'Une couleur, un dégradé entre deux couleurs, ou une de vos photos en fond. Un fond sombre passe automatiquement le texte en clair.',
    exemple: 'Vous mettez une photo d’atelier en fond : la conversation se lit sur un voile légèrement flouté par-dessus.',
  },
  {
    cle: 'plateforme.apparence.accent2',
    page: '/plateforme',
    label: 'Couleur secondaire',
    explication: 'La deuxième couleur des dégradés et des petites étiquettes. Si elle est trop pâle pour être lue, elle est assombrie juste ce qu’il faut — on vous le dit.',
    exemple: 'Accent corail + secondaire bordeaux : vos bulles passent de l’un à l’autre en dégradé.',
  },
  {
    cle: 'plateforme.apparence.composeur',
    page: '/plateforme',
    label: 'Zone de saisie',
    explication: 'La forme de la zone où le client écrit : classique (collée en bas), flottante (détachée, avec une ombre) ou carrée.',
    exemple: 'Vous choisissez « Flottante » : la zone de saisie se détache du bas de page, comme dans une application de messagerie.',
  },
  {
    cle: 'plateforme.apparence.schema',
    page: '/plateforme',
    label: 'Clair, sombre ou automatique',
    explication: 'Par défaut, l’ambiance décide. « Sombre » force le mode nuit ; « Automatique » suit le réglage du téléphone ou de l’ordinateur du client.',
    exemple: 'Automatique : un client qui a son téléphone en mode sombre le soir voit votre page en sombre.',
  },
  {
    cle: 'plateforme.apparence.amorces',
    page: '/plateforme',
    label: 'Amorces',
    explication: 'Les phrases proposées au client avant qu’il n’écrive, pour démarrer en un clic. Sans rien régler, elles viennent de vos prestations.',
    exemple: '« Un devis pour une terrasse », « Une fuite sous l’évier » : le client clique et la conversation démarre.',
  },

  // ── /messages/canaux ─────────────────────────────────────────────────────
  // source: app/messages/canaux/page.tsx:133-134
  {
    cle: 'canaux.adresse',
    page: '/messages/canaux',
    label: 'Votre adresse email',
    explication: 'L’adresse dont les messages reçus doivent venir se ranger dans votre boîte de réception Presti.',
    exemple: 'Vous connectez contact@mon-entreprise.fr : un client qui vous écrit à cette adresse apparaît dans Messages.',
  },
  // source: app/messages/canaux/page.tsx:135-139
  {
    cle: 'canaux.mot_de_passe',
    page: '/messages/canaux',
    label: 'Mot de passe',
    explication:
      'Le mot de passe de cette boîte email, chiffré avant d’être enregistré. Avec Gmail ou Outlook, votre mot de passe habituel ne fonctionne pas : il faut un « mot de passe d’application ».',
    exemple: 'Vous créez un mot de passe d’application dans les réglages de sécurité de votre compte Gmail, et le collez ici.',
  },

  // ── /devis/[id] ──────────────────────────────────────────────────────────
  // source: app/devis/[id]/page.tsx:248
  {
    cle: 'devis.client_nom',
    page: '/devis/[id]',
    label: 'Nom du client',
    explication: 'Le nom qui apparaît sur le devis, dans le bloc « Adressé à ».',
    exemple: 'Vous saisissez « Marie Dupont » : c’est ce nom qui figure en haut du PDF envoyé.',
  },
  // source: app/devis/[id]/page.tsx:249
  {
    cle: 'devis.client_email',
    page: '/devis/[id]',
    label: 'Email',
    explication: 'L’adresse à laquelle le devis est envoyé quand vous cliquez « Envoyer au client ».',
    exemple: 'Sans cette adresse renseignée, le bouton « Envoyer au client » refuse d’envoyer le devis.',
  },
  // source: app/devis/[id]/page.tsx:251-252
  {
    cle: 'devis.client_adresse',
    page: '/devis/[id]',
    label: 'Adresse du chantier',
    explication: 'L’adresse où les travaux ont lieu, affichée sur le devis sous le nom du client.',
    exemple: '« 12 rue des Lilas, 75011 Paris » apparaît sur le PDF, sous le nom de votre client.',
  },
  // source: app/devis/[id]/page.tsx:253-254
  {
    cle: 'devis.objet',
    page: '/devis/[id]',
    label: 'Objet du devis',
    explication: 'Le résumé du chantier, affiché en tête du devis.',
    exemple: '« Rénovation électrique appartement » — c’est ce que le client lit en premier sur le PDF.',
  },
  // source: app/devis/[id]/page.tsx:293
  {
    cle: 'devis.validite',
    page: '/devis/[id]',
    label: 'Validité (jours)',
    explication: 'Le nombre de jours pendant lesquels les prix indiqués restent valables pour le client.',
    exemple: 'Réglé à 90 jours, le devis affiche « Valable jusqu’au » une date 90 jours après son émission.',
  },
  // source: app/devis/[id]/page.tsx:294
  {
    cle: 'devis.remise',
    page: '/devis/[id]',
    label: 'Remise globale (%)',
    explication: 'Un pourcentage retiré du total HT avant calcul de la TVA.',
    exemple: 'Une remise de 5 % sur un total de 1 000 € HT retire 50 € avant que la TVA soit calculée.',
  },
  // source: app/devis/[id]/page.tsx:295, 409, 421-422
  {
    cle: 'devis.acompte',
    page: '/devis/[id]',
    label: 'Acompte (%)',
    explication: 'Le pourcentage du total TTC demandé à la commande, affiché en bas du devis.',
    exemple: 'Un acompte à 30 % sur un devis de 1 000 € TTC affiche « Acompte 30 % à la commande — 300 € ».',
  },
  // source: app/devis/[id]/page.tsx:296-300
  {
    cle: 'devis.statut',
    page: '/devis/[id]',
    label: 'Statut',
    explication: 'L’état du devis : Brouillon, Envoyé, Accepté, Refusé ou Expiré.',
    exemple: 'Le client a donné son accord oral : vous passez le devis en « Accepté » avant de créer la facture.',
  },
  // source: app/devis/[id]/page.tsx:314-318
  {
    cle: 'devis.tva_regime',
    page: '/devis/[id]',
    label: 'Régime de TVA',
    explication:
      'Franchise en base : aucune TVA n’est facturée, une mention légale l’indique. Assujetti : la TVA est calculée sur chaque ligne.',
    exemple: 'En franchise, un devis de 1 000 € HT reste à 1 000 € TTC, avec la mention de franchise inscrite en bas de page.',
  },
  // source: app/devis/[id]/page.tsx:333
  {
    cle: 'devis.iban',
    page: '/devis/[id]',
    label: 'IBAN (pour le règlement)',
    explication: 'Affiché dans les mentions du devis pour que le client sache où virer son paiement.',
    exemple: 'Vous renseignez votre IBAN une fois : il apparaît ensuite sur tous vos devis, dans les mentions.',
  },
  // source: app/devis/[id]/page.tsx:334
  {
    cle: 'devis.conditions_paiement',
    page: '/devis/[id]',
    label: 'Conditions de paiement',
    explication: 'Le texte affiché dans les mentions du devis pour préciser vos modalités de règlement.',
    exemple: '« Acompte 30 %, solde à la fin des travaux » — inscrit tel quel dans les mentions du PDF.',
  },

  // ── /profil ──────────────────────────────────────────────────────────────
  // source: app/profil/page.tsx:310-312
  {
    cle: 'profil.logo',
    page: '/profil',
    label: 'Photo / logo',
    explication: 'L’image affichée à côté de votre nom, sur votre page de contact.',
    exemple: 'Vous mettez votre logo d’entreprise : il apparaît en haut de votre page de contact.',
  },
  // source: app/profil/page.tsx:318-319
  {
    cle: 'profil.bio',
    page: '/profil',
    label: 'Présentation (bio)',
    explication: 'Le texte de présentation affiché sur votre page de contact.',
    exemple: '« Artisan plombier depuis 15 ans, devis clair et sans surprise » — visible directement par vos clients.',
  },
  // source: app/profil/page.tsx:321
  {
    cle: 'profil.zone',
    page: '/profil',
    label: 'Zone d’intervention',
    explication: 'La zone géographique où vous vous déplacez, affichée sur votre page et votre site.',
    exemple: '« La Rochelle et 30 km alentour » — un client hors zone voit tout de suite qu’il n’est pas concerné.',
  },
  // source: app/profil/page.tsx:322
  {
    cle: 'profil.horaires',
    page: '/profil',
    label: 'Disponibilités',
    explication: 'Vos horaires affichés aux clients, indépendants des horaires de réponse de l’assistant réglés dans Ma plateforme.',
    exemple: '« Lun–Ven 8h–18h · Urgences 7j/7 » — affiché sur votre page, à titre d’information pour le client.',
  },
  // source: app/profil/page.tsx:386
  {
    cle: 'profil.telephone',
    page: '/profil',
    label: 'Téléphone (affiché)',
    explication: 'Le numéro visible par vos clients sur votre page. Laissez vide pour ne pas l’afficher.',
    exemple: 'Un client clique sur le numéro affiché et appelle directement depuis son téléphone.',
  },
  // source: app/profil/page.tsx:387
  {
    cle: 'profil.email',
    page: '/profil',
    label: 'Email (affiché)',
    explication: 'L’adresse visible par vos clients sur votre page. Laissez vide pour ne pas l’afficher.',
    exemple: 'Un client préfère écrire plutôt qu’appeler : il utilise l’adresse affichée ici.',
  },
  // source: app/profil/page.tsx (15/10 : à partir de Studio, `site.domaine_perso`)
  {
    cle: 'profil.domaine',
    page: '/profil',
    label: 'Votre nom de domaine',
    explication:
      'Votre propre adresse (ex : mon-entreprise.fr) sert votre site s’il est publié, sinon votre page de contact — à partir de l’offre Studio, avec la plateforme.',
    exemple: 'Vous connectez mon-entreprise.fr, ajoutez les enregistrements DNS indiqués chez votre hébergeur, puis cliquez « Vérifier ».',
  },

  // (12/10) Les douze bulles « Réglages fins » du site (StyleAvance.tsx) sont retirées : cet écran n'est importé nulle part
  // depuis la fermeture du constructeur (drapeau constructeurSite), elles décrivaient des réglages qu'aucun artisan ne voit.

  // ── /parametres ──────────────────────────────────────────────────────────
  // source: app/parametres/page.tsx:174-175
  {
    cle: 'parametres.siret',
    page: '/parametres?onglet=legal',
    label: 'SIRET',
    explication: 'Votre numéro d’entreprise, obligatoire sur tous vos devis et factures.',
    exemple: 'Sans SIRET renseigné, vos mentions légales affichent « non communiqué » à la place de ce numéro.',
  },
  // source: app/parametres/page.tsx:176-177
  {
    cle: 'parametres.forme_juridique',
    page: '/parametres?onglet=legal',
    label: 'Forme juridique',
    explication: 'Le statut de votre entreprise, affiché sur vos documents (ex : Micro-entreprise, SARL, EI).',
    exemple: '« Auto-entrepreneur » apparaît sous votre nom sur chaque devis émis.',
  },
  // source: app/parametres/page.tsx:178-183
  {
    cle: 'parametres.adresse',
    page: '/parametres?onglet=legal',
    label: 'Adresse de l’entreprise',
    explication: 'L’adresse légale de votre entreprise, obligatoire sur vos devis et factures.',
    exemple: 'Numéro, rue, code postal et ville renseignés une fois, repris sur tous vos documents.',
  },
  // source: app/parametres/page.tsx:184-187
  {
    cle: 'parametres.assujetti_tva',
    page: '/parametres?onglet=legal',
    label: 'Je suis assujetti à la TVA',
    explication:
      'Décoché, une mention légale de franchise en base s’affiche automatiquement sur vos devis et factures (0 % de TVA). Coché, vous facturez la TVA.',
    exemple: 'Vous cochez la case et saisissez votre numéro de TVA : vos prochains devis calculent la TVA sur chaque ligne au lieu d’afficher la franchise.',
  },
  // source: app/parametres/page.tsx:188
  {
    cle: 'parametres.tva_num',
    page: '/parametres?onglet=legal',
    label: 'Numéro de TVA intracommunautaire',
    explication: 'Votre numéro de TVA, affiché sur vos documents une fois que vous êtes assujetti.',
    exemple: '« FR… » suivi de vos chiffres, repris sur vos devis et factures dès que la case TVA est cochée.',
  },
  // source: app/parametres/page.tsx:193-206 ; lib/facturation.ts:14-30
  {
    cle: 'parametres.mention_base',
    page: '/parametres?onglet=legal',
    label: 'Référence légale de la mention',
    explication:
      'Le texte exact de la mention de franchise dépend de la référence légale choisie : la loi a changé de référence (du CGI au CIBS) le 1er septembre 2026, l’ancienne restant admise jusqu’au 31 décembre 2027.',
    exemple: 'Votre comptable préfère encore « art. 293 B du CGI » : vous choisissez « CGI (ancienne) » plutôt que « Automatique ».',
  },
  // source: app/parametres/page.tsx:208-209
  {
    cle: 'parametres.iban',
    page: '/parametres?onglet=legal',
    label: 'IBAN (pour le règlement de vos factures)',
    explication: 'Affiché sur vos factures pour que le client sache où virer son règlement.',
    exemple: 'Renseigné une fois ici, il apparaît ensuite sur chaque facture émise, sans le ressaisir.',
  },
  // source: app/parametres/page.tsx:212-213
  {
    cle: 'parametres.assurance_nom',
    page: '/parametres?onglet=legal',
    label: 'Assureur',
    explication: 'Le nom de votre assureur décennale, obligatoire sur les devis du bâtiment.',
    exemple: '« AXA » apparaît dans le bloc « Assurance professionnelle » de vos devis.',
  },
  // source: app/parametres/page.tsx:214-215
  {
    cle: 'parametres.assurance_contrat',
    page: '/parametres?onglet=legal',
    label: 'N° de contrat',
    explication: 'Le numéro de votre contrat d’assurance décennale, affiché sur vos devis à côté du nom de l’assureur.',
    exemple: 'Sans ce numéro, le bloc assurance de vos devis reste incomplet, exposé au même risque de non-conformité.',
  },
  // source: app/parametres/page.tsx:216-217
  {
    cle: 'parametres.assurance_zone',
    page: '/parametres?onglet=legal',
    label: 'Zone géographique couverte',
    explication: 'La zone géographique garantie par votre assurance décennale, affichée sur vos devis.',
    exemple: '« France métropolitaine » précise jusqu’où votre garantie décennale s’applique.',
  },
  // source: app/parametres/page.tsx:218-219
  {
    cle: 'parametres.assurance_activites',
    page: '/parametres?onglet=legal',
    label: 'Activités couvertes',
    explication: 'Les activités garanties par votre assurance décennale, affichées sur vos devis.',
    exemple: '« Électricité » précise que c’est bien cette activité que couvre votre contrat, pas une autre.',
  },
  // source: app/parametres/page.tsx:221-228
  {
    cle: 'parametres.mediateur_nom',
    page: '/parametres?onglet=legal',
    label: 'Nom du médiateur',
    explication:
      'Le médiateur de la consommation auquel vous avez adhéré — obligatoire dès que vous travaillez pour des particuliers. Sans lui, vos mentions légales ne peuvent pas l’afficher.',
    exemple: '« CM2C — Centre de la médiation de la consommation de conciliateurs de justice » apparaît alors dans vos mentions légales.',
  },
  // source: app/parametres/page.tsx:229-230
  {
    cle: 'parametres.mediateur_url',
    page: '/parametres?onglet=legal',
    label: 'Site du médiateur',
    explication: 'Le lien vers le site du médiateur, affiché dans vos mentions légales à côté de son nom.',
    exemple: 'Un client en litige peut cliquer ce lien depuis vos mentions légales pour saisir le médiateur.',
  },
  // source: app/parametres/page.tsx:240-242
  {
    cle: 'parametres.mot_de_passe',
    page: '/parametres?onglet=securite',
    label: 'Nouveau mot de passe',
    explication: 'Remplace votre mot de passe actuel. Stocké haché : personne ne peut le lire, seulement le remplacer.',
    exemple: 'Vous saisissez un nouveau mot de passe de 10 caractères ou plus et cliquez « Changer mon mot de passe ».',
  },
  // source: app/parametres/SectionSecurite.tsx (bloc « Double authentification »)
  {
    cle: 'parametres.deux_facteurs',
    page: '/parametres?onglet=securite',
    label: 'Double authentification',
    explication: 'Un second verrou : à chaque connexion, en plus du mot de passe, Presti demande un code à 6 chiffres affiché par une application sur votre téléphone. Un mot de passe volé ne suffit plus.',
    exemple: 'Vous scannez le QR code avec Google Authenticator, tapez le code affiché, et c’est activé. À la prochaine connexion, après le mot de passe, on vous demande le code du moment.',
  },
  // source: app/login/page.tsx (étape 2 de la connexion)
  {
    cle: 'connexion.code_2fa',
    page: '/login',
    label: 'Code de votre application d’authentification',
    explication: 'Ouvrez l’application sur votre téléphone (Google Authenticator, Microsoft Authenticator…) : le code à 6 chiffres affiché à côté de « Presti » change toutes les 30 secondes.',
    exemple: 'L’application affiche 482 913 : vous tapez 482913 et vous êtes connecté. Si le code est refusé, vérifiez que l’heure de votre téléphone est bien réglée automatiquement.',
  },
  // source: app/login/page.tsx, app/parametres/SectionSecurite.tsx (v7 bloc 2)
  {
    cle: 'securite.code_email',
    page: '/login',
    label: 'Code envoyé par email',
    explication:
      'Depuis un appareil que Presti ne connaît pas, votre mot de passe ne suffit plus : un code à 6 chiffres part à votre adresse, valable 10 minutes, à usage unique, cinq essais. Cochez « Se souvenir de cet appareil » pour ne plus le saisir pendant 30 jours sur celui-ci ; la liste des appareils reconnus est dans Paramètres → Sécurité, et chacun s’y retire d’un clic. Si vous avez activé l’application d’authentification, c’est son code qui est demandé à la place.',
    exemple: 'Vous ouvrez Presti depuis un nouveau téléphone : l’email « Votre code Presti : 482 913 » arrive en quelques secondes, vous tapez 482913, et vous êtes connecté.',
  },
]

/** Les articles montrés : sans drapeau, ou drapeau levé. Pur (les drapeaux en argument) pour que le juge le rejoue drapeau baissé. */
export const articlesVisibles = (liste: readonly Article[], drapeaux: Readonly<Record<string, boolean>> = FLAGS): Article[] =>
  liste.filter((a) => !a.drapeau || drapeaux[a.drapeau] === true)

/** Ce que l'artisan lit (centre d'aide, panneau « ? », recherche) : une fonctionnalité non finie n'apparaît pas, son article non plus. */
export const ARTICLES: Article[] = articlesVisibles(TOUS_ARTICLES)

// Recherche plein texte simple sur les articles : insensible à la casse et aux accents.
const sansAccents = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export const chercher = (q: string): Article[] => {
  const requete = sansAccents(q.trim())
  if (!requete) return []
  const mots = requete.split(/\s+/).filter(Boolean)
  return ARTICLES.filter((a) => {
    const hay = sansAccents(
      [a.titre, a.aQuoiCaSert, a.pourVosClients, a.commentOnSenSert.join(' '), a.id, a.page].join(' '),
    )
    return mots.every((m) => hay.includes(m))
  })
}
