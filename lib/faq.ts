// La FAQ de l'AGENCE IA Presti (mission M5 de site-presti, 08/12/2026). Remplace la FAQ du produit logiciel (offres, formules, tarifs) :
// décision de Benjamin du 08/12 (BRIEF-COMMUN.md) : le site ne parle plus que de l'agence IA, et aucun prix n'est affiché nulle part.
// La même source alimente l'accueil, les pages des métiers et /faq ; le balisage FAQPage de chaque page reprend EXACTEMENT les questions
// affichées (règle « FAQ visible = FAQ JSON-LD »). Chaque réponse ne dit que ce que les fichiers V autorisent (sources à droite) :
//   V4 = D:/BENJA/Agence-IA/sources/Base_agence_IA_V4.md ; V6 = .../Base_agence_IA_V6_complete.md.
export const FAQ: { question: string; reponse: string }[] = [
  // V6:4900 (cible), V6:4944 (deux niches prioritaires), V6:5316 (chaque offre = un tableau de bord + l'automatisation derrière).
  { question: 'Qu’est-ce que Presti ?', reponse: 'Presti est une agence IA pour les PME de 5 à 50 personnes où tout repasse par le patron : artisans et BTP, petits grossistes et fabricants. Nous construisons l’équipe digitale qui prend les appels, qualifie les demandes, prépare les devis ou les commandes et relance, branchée sur vos outils, avec un tableau de bord pour tout suivre. Un humain valide ce qui compte.' },
  { question: 'Pour qui travaillez-vous ?', reponse: 'Pour deux métiers en priorité : les entreprises du bâtiment (de 5 à 20 personnes) et les petits grossistes et fabricants (de 5 à 30 personnes). Si votre activité est proche et que tout repasse par vous, parlons-en.' },
  // Réponse imposée par Benjamin (décision du 07/12, reprise le 08/12) : aucun montant, nulle part.
  { question: 'Combien ça coûte ?', reponse: 'Ça dépend de votre activité : on vous propose une solution après un échange. Nous regardons votre métier, vos outils et ce qui vous fait perdre du temps, puis nous vous présentons une proposition adaptée. Aucun prix n’est affiché sur ce site.' },
  // V6:4902-4912, V6:4934 : « l'IA complète l'humain ».
  { question: 'L’IA remplace-t-elle mes équipes ?', reponse: 'Non. L’IA complète l’humain : elle prend les appels que personne ne peut prendre, qualifie, prépare, puis passe la main à une personne pour les cas complexes. Vous ne remplacez personne ; vous arrêtez de perdre les demandes que votre équipe n’a pas le temps de traiter.' },
  // V6:4906 (transfert, escalade).
  { question: 'Que se passe-t-il quand l’IA ne sait pas répondre ?', reponse: 'La demande est transmise à une personne de votre équipe, avec ce qui a déjà été recueilli. L’IA ne devine ni un prix, ni un engagement.' },
  // V6:4968 (agent de devis + règles de calcul + validation humaine), V6:4908 (« l'agent propose, l'humain valide »).
  { question: 'Qui valide les devis et les montants ?', reponse: 'Les montants sont calculés par des règles, à partir de vos prix, jamais devinés par l’IA. Et au début, rien ne part sans l’accord d’une personne de votre équipe : devis, relances, commandes.' },
  // V6:6496 (ne pas imposer de changer toutes ses habitudes), V6:4848 (Excel, papier, WhatsApp, vieux logiciel), V6:4974 (logiciel de facturation).
  { question: 'Faut-il changer mes outils ?', reponse: 'Notre point de départ est de nous brancher sur ce que vous utilisez déjà : téléphone, e-mail, WhatsApp, agenda, logiciel de facturation ou de gestion. Nous regardons à l’audit ce qui peut être branché ; le tableau de bord réunit le tout.' },
  // V4:254 (livraison), V4:248 (proposition : périmètre, exclusions, données, responsabilités), V6:6534 (tester le parcours avec un faux lead).
  { question: 'Comment se passe un projet ?', reponse: 'En cinq temps : un audit, un prototype, des tests avec une fausse demande, la mise en service avec une validation humaine au début, puis le suivi. La proposition précise le périmètre avant que quoi que ce soit ne soit construit.' },
  // V6:4470-4476 (instance dédiée par client, hébergée par nous), V4:248 (la proposition précise données et responsabilités).
  { question: 'Où sont hébergées mes données ?', reponse: 'Nous partons d’une instance dédiée à chaque client, hébergée par nous : vos données ne sont pas mélangées à celles d’un autre client. Les données et les responsabilités sont précisées dans la proposition.' },
  // lib/rdvEntreprise.ts : Cal.com (rendez-vous de 30 minutes) ou formulaire de contact.
  { question: 'Comment prendre rendez-vous ?', reponse: 'Avec le bouton « Parlons de votre activité » : un rendez-vous de 30 minutes. Vous pouvez aussi nous écrire par le formulaire de contact.' },
]
