import '@/app/vitrine-socle.css'
import '@/app/vitrine.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import PublicNav from '@/app/PublicNav'
import PublicPied from '@/app/PublicPied'
import VitrineMotion from '@/app/VitrineMotion'
import { GammeEntreprise, TABLEAU_GRANDIT } from '@/app/OffreEntreprise'
import { PLANS } from '@/lib/plans'
import { FlecheP, PointsDessin, RangeePoints } from '@/app/VitrineVisuels'
import { LIEN_RDV, attributsRdv } from '@/lib/rdvEntreprise'

// La page « Presti pour l'entreprise » (036-026 ; prompt 6 § 2.8), refaite le 07/12/2026 au style de la vitrine claire (mission M1 de
// site-presti, additif de Benjamin : charte Presti avec le schéma de couleurs de vocalchat.ai). Elle présente le VRAI produit : ce
// qui est construit pour l'entreprise, la gamme par métier (PLAN du 07/12 § 3 ; Base_agence_IA_V6_complete.md:5318-5356), comment ça
// se passe, ce qui est garanti. Chaque phrase d'avant le 07/12 a sa source dans .orchestre/preuves/036-026/resume.md.
// Interdits (juge : scripts/offre-entreprise-site-qa.mjs) : aucun prix, aucun chiffre de gain, aucun témoignage, aucun logo, aucune
// capture ; aucune fonction derrière un drapeau baissé de lib/flags.ts ; aucun mot creux.
// Le rendez-vous : lib/rdvEntreprise.ts (Cal.com cloud, NEXT_PUBLIC_CAL_URL ; repli : /contact?motif=entreprise).
// 07/12/2026 (mission M2) : en sombre Presti, aux patterns de vocalchat.ai (en-tête en deux colonnes, cartes de 32 px, appel final à
// lueur corail) ; mêmes contenus, une phrase en tête.

export const metadata: Metadata = {
  title: 'L’offre Entreprise : le système sur mesure, par métier',
  description:
    'Un système construit pour votre entreprise, artisans et BTP ou petits grossistes et fabricants, branché sur vos outils (Gmail, Outlook, Google Agenda, Slack, Teams, votre CRM). Sur devis, après un échange.',
  alternates: { canonical: '/entreprise' },
}

const LIEN = LIEN_RDV

// Le sommaire de l'en-tête : les sections de cette page, rien d'autre.
const SOMMAIRE = [
  { href: '#gamme', label: 'Votre gamme, par métier' },
  { href: '#organigramme', label: 'Votre organigramme d’assistants' },
  { href: '#outils', label: 'Vos outils branchés' },
  { href: '#applications', label: 'Votre CRM et vos applications' },
  { href: '#donnees', label: 'Vos données en Europe' },
  { href: '#comparer', label: 'Studio, Signature, Entreprise' },
  { href: '#garanties', label: 'Vos garanties' },
]

const ico = (d: ReactNode) => <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
const I = {
  contrat: ico(<><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" /><path d="M8 13h8M8 17h5" /></>),
  liste: ico(<><path d="M9 6h11M9 12h11M9 18h11" /><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17" /></>),
  main: ico(<><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>),
  stop: ico(<><circle cx="12" cy="12" r="9" /><path d="m5.6 5.6 12.8 12.8" /></>),
  plus: ico(<><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M12 8v8M8 12h8" /></>),
  europe: ico(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18" /></>),
}

// L'organigramme (§ 2.6). On ne garde chez un client que les services qu'exige un irritant signé : ceux-ci sont des exemples.
const SERVICES: { nom: string; specialistes: string[] }[] = [
  { nom: 'Accueil et qualification', specialistes: ['Lecteur de vos boîtes', 'Trieur', 'Qualificateur à votre grille', 'Répondeur'] },
  { nom: 'Ventes', specialistes: ['Chiffreur sur vos prix', 'Rédacteur de propositions', 'Relanceur'] },
  { nom: 'Administratif', specialistes: ['Pièce manquante', 'Échéances', 'Archiviste'] },
  { nom: 'Finance', specialistes: ['Facturier', 'Relanceur d’impayés', 'Export au comptable'] },
]
const AUTRES_SERVICES = ['Opérations', 'Après-vente et réputation', 'Direction', 'Marketing']

// Les outils, sous leur vrai nom : seulement ceux qu'un nœud n8n natif ou une API documentée relie (OUTILLAGE.md § 3 et § 7).
const OUTILS: { groupe: string; noms: string[] }[] = [
  { groupe: 'Messagerie et agenda', noms: ['Gmail', 'Outlook', 'Google Agenda'] },
  { groupe: 'Documents et tableurs', noms: ['Google Drive', 'Google Docs', 'Google Sheets', 'OneDrive', 'Excel'] },
  { groupe: 'Équipe', noms: ['Slack', 'Microsoft Teams', 'Google Chat'] },
  { groupe: 'CRM', noms: ['HubSpot', 'Pipedrive', 'Salesforce', 'Zoho CRM', 'Odoo', 'Airtable', 'Notion', 'monday', 'ClickUp'] },
  { groupe: 'Paiement et compta', noms: ['Stripe', 'QuickBooks', 'Xero', 'Pennylane', 'Tiime', 'Sage'] },
  { groupe: 'Signature et avis', noms: ['Yousign', 'DocuSign', 'Fiche Google'] },
]

// Les sept applications du § 2.5 : pour qui, ce qu'elle fait.
const APPLICATIONS: { nom: string; pour: string; fait: string; large?: boolean }[] = [
  { nom: 'Centre de commande de direction', pour: 'gérant, associés', fait: 'Vos données à jour, la page du matin, l’approbation d’un clic de ce que préparent les assistants, leur organigramme et leur état, le coût de l’IA.', large: true },
  { nom: 'CRM sur mesure', pour: 'administratif, commerciaux', fait: 'Vos étapes, vos champs, vos vues par rôle. Une ligne « fait » sous chaque action, et l’import de votre export pour démarrer sur vos vrais chiffres.' },
  { nom: 'Vue « monde » de l’entreprise', pour: 'direction', fait: 'Vos sites, vos équipes, vos chantiers et votre stock, dessinés comme un monde cliquable, sur vos vraies données.' },
  { nom: 'App de terrain', pour: 'compagnons, techniciens', fait: 'Les chantiers du jour, les photos, les PV, la signature du client, le temps passé, le matériel utilisé.' },
  { nom: 'Portail de vos clients', pour: 'vos clients', fait: 'Le suivi du dossier, les documents, les devis à signer, les factures, la demande d’intervention avec photo.' },
  { nom: 'Formulaires métier', pour: 'votre équipe, vos clients', fait: 'Demande d’intervention, état des lieux, check-list de fin de chantier, avec dictée.' },
  { nom: 'Tableaux de bord et rapports', pour: 'direction, comptable', fait: 'Vos indicateurs face à votre point de départ, chaque chiffre avec sa source et sa date, et le PDF du lundi.', large: true },
]

// Studio, Signature et Entreprise côte à côte (§ 2.2), sans les lignes dont la fonction n'est pas en ligne (organisation
// multi-membres, mode privé). Les colonnes Studio et Signature disent ce que lib/plans.ts leur donne aujourd'hui.
const COMPARE: { ligne: string; studio: string; signature: string; entreprise: string }[] = [
  { ligne: 'Autonomie', studio: PLANS.studio.accroche, signature: PLANS.signature.accroche, entreprise: 'Celle de Signature, réglée type par type et fixée au contrat.' },
  { ligne: 'Assistants', studio: 'L’assistant de gestion, qui prépare', signature: 'L’assistant de gestion et le Pilote automatique', entreprise: 'Un organigramme d’assistants propre à votre entreprise, chaque service avec son chef' },
  { ligne: 'Ce qui les guide', studio: 'Vos réglages', signature: 'Vos réglages', entreprise: 'Vos procédures écrites, recueillies une à une' },
  { ligne: 'Outils', studio: 'Votre boîte e-mail', signature: 'Votre boîte e-mail', entreprise: 'Tous vos outils : Google Workspace ou Microsoft 365, Slack ou Teams, votre CRM, votre compta, votre signature électronique, vos tableurs' },
  { ligne: 'Données', studio: 'Celles que vous gérez dans Presti', signature: 'Celles que vous gérez dans Presti', entreprise: 'Les vôtres, synchronisées depuis vos outils, avec la date de la dernière synchronisation' },
  { ligne: 'CRM', studio: 'Non inclus', signature: 'Le CRM « atelier »', entreprise: 'Un CRM sur mesure : vos champs, vos étapes, vos rôles, vos vues' },
  { ligne: 'Applications', studio: 'La console Presti', signature: 'La console Presti', entreprise: 'Des applications sur mesure : centre de commande, app de terrain, portail de vos clients, formulaires, tableaux de bord' },
  { ligne: 'Pilotage', studio: 'Votre console et « Mes chiffres »', signature: 'Votre console et « Mes chiffres »', entreprise: 'Page du matin de direction, rapport du lundi, bilan à un mois, point mensuel' },
  { ligne: 'Évolution', studio: 'Celle du produit', signature: 'Celle du produit', entreprise: 'De nouveaux assistants, services et applications par avenant, sans toucher au reste' },
]

// Les cinq temps (§ 2.8), chacun résumé d'après les étapes du § 2.4.
const TEMPS: { titre: string; texte: string }[] = [
  { titre: 'Rendez-vous', texte: 'Un rendez-vous de découverte : votre métier, vos outils, ce qui vous fait perdre le plus de temps. Vos chiffres se lisent dans vos outils, pas à l’estime.' },
  { titre: 'Accueil', texte: 'Un formulaire en deux temps, avec dictée : d’abord vos outils et vos accès, puis chaque tâche, pas à pas. Vos procédures deviennent des compétences écrites, que vous relisez.' },
  { titre: 'Proposition', texte: 'Ce qui sera construit, le calendrier et le coût récurrent mesuré, en deux options réelles. Le devis vous est envoyé avant, puis parcouru avec vous ligne à ligne. Vous signez le devis, le contrat de sous-traitance et l’annexe d’autonomie.' },
  { titre: 'Mise en service', texte: 'Tout est d’abord construit et testé sur des données de test, sans toucher vos outils. Puis le mode ombre sur vos vraies données : tout se prépare, rien ne sort. Puis la validation d’un clic. Puis l’automatique, type par type, sur votre accord écrit.' },
  { titre: 'Suivi mensuel', texte: 'La page du matin, le rapport du lundi, un bilan à un mois, puis un point chaque mois. Chaque refus de votre part ajuste une procédure ou une règle.' },
]

// Les garanties (§ 2.4, § 2.6, § 2.9, § 2.2).
const GARANTIES: { icone: ReactNode; titre: string; texte: string }[] = [
  { icone: I.contrat, titre: 'Un contrat de sous-traitance RGPD', texte: 'Article 28 : Presti agit comme sous-traitant, et chaque sous-traitant ultérieur est nommé.' },
  { icone: I.liste, titre: 'La liste des accès en écriture, signée', texte: 'Vos outils commencent en lecture. Un assistant n’écrit que là où vous l’avez signé.' },
  { icone: I.main, titre: 'Rien ne part sans votre accord au début', texte: 'Mode ombre, puis validation d’un clic. L’automatique vient type par type, quand vous l’acceptez par écrit.' },
  { icone: I.stop, titre: 'Ce qui ne part jamais seul', texte: 'Encaisser, rembourser ou payer ; émettre ou modifier une facture scellée ; supprimer des données ; répondre seul à un avis négatif. Même au contrat.' },
  { icone: I.plus, titre: 'De nouveaux assistants par avenant', texte: 'Un service, un assistant ou une application de plus s’ajoute par avenant, sans toucher au reste.' },
]

const QUESTIONS: { q: string; r: string }[] = [
  { q: 'Combien ça coûte ?', r: 'Ça dépend de votre activité : c’est sur devis, il n’y a pas de prix public. Le prix se fixe après le rendez-vous de découverte, dans la proposition, avec deux options réelles et un devis parcouru avec vous ligne à ligne.' },
  { q: 'En combien de temps est-ce en place ?', r: 'Le calendrier est écrit dans la proposition, pour ce qui sera construit chez vous. Chaque outil est d’abord essayé en lecture : on ne promet rien avant d’avoir vu qu’il se lit bien.' },
  { q: 'Faut-il changer d’outils ?', r: 'Non. On branche ceux que vous utilisez déjà : les assistants travaillent dans vos outils, pas à côté.' },
  { q: 'Où vont nos données ?', r: 'Votre base de données est hébergée chez Supabase, à Francfort. D’un client à l’autre, seuls les gabarits se réutilisent, jamais les données. Les modèles d’IA ne sont pas tous en Europe : chaque fournisseur est nommé dans le contrat de sous-traitance, et aucune de vos données ne part vers un modèle gratuit en ligne.' },
  { q: 'Qui valide ce qui part ?', r: 'Vous, au début : rien ne sort sans votre clic. Ensuite, seuls les types d’action que vous acceptez par écrit partent seuls. Payer, encaisser, rembourser, supprimer des données ou répondre à un avis négatif ne partent jamais seuls.' },
  { q: 'Est-ce le même moteur que Signature ?', r: 'Oui, avec la même autonomie, réglée par type d’action et fixée au contrat. Ce qui change, c’est que les assistants, le CRM et les applications sont écrits pour vous.' },
]

export default function Entreprise() {
  const p = PLANS.entreprise
  return (
    <div className="vt">
      <VitrineMotion />
      <PublicNav />

      <main>
        {/* 1. L'en-tête : la promesse, deux phrases, le bouton. */}
        <section className="vt-page-tete">
          <div className="vt-c">
            <div className="vt-heros-grille">
              <div>
                <span className="vt-pastille"><i aria-hidden="true" />{p.label}</span>
                <h1 style={{ maxWidth: '12em' }}>Votre équipe d’assistants IA, <span>construite pour votre entreprise.</span></h1>
              </div>
              <div className="vt-heros-droite">
                <p className="vt-lede">Pour les entreprises de 5 à 50 personnes où tout repasse par le patron : des assistants écrits pour vous, dans vos outils, et rien ne part sans votre accord au début.</p>
                <div className="vt-cta">
                  <a className="vt-btn vt-btn--co" href={LIEN} {...attributsRdv} data-entreprise-rdv>Parlons de votre activité</a>
                  <a className="vt-btn vt-btn--ligne" href="#parcours">Comment ça se passe</a>
                </div>
              </div>
            </div>
            <ul className="vt-faits" aria-label="En bref">
              <li>Sur devis, aucun prix public</li>
              <li>Même autonomie que Signature</li>
              <li>Base de données à Francfort</li>
            </ul>
            <nav aria-label="Sur cette page">
              <ul className="vt-sommaire">
                {SOMMAIRE.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}
              </ul>
            </nav>
          </div>
        </section>

        {/* 2. La gamme par métier : le sélecteur, du plus simple au plus complet (PLAN § 3), et le tableau de bord qui grandit. */}
        <section className="vt-blk" id="gamme">
          <div className="vt-c">
            <div className="vt-tete vt-rv">
              <h2 className="vt-titre">Votre gamme, selon votre métier.</h2>
              <p>On commence petit, là où vous perdez le plus, et on monte quand ça sert. Choisissez votre activité.</p>
            </div>
            <div className="vt-rv"><GammeEntreprise prefixe="ent" /></div>
            <div className="vt-sous vt-rv">
              <h3>Le tableau de bord grandit avec vous</h3>
              <p>Le téléphone, l’e-mail et vos réseaux restent des entrées et des alertes : tout se pilote depuis un seul tableau de bord.</p>
              <ol className="vt-grille3">
                {TABLEAU_GRANDIT.map((t, i) => <li key={t.titre}><span className="vt-num">{String(i + 1).padStart(2, '0')}</span><b>{t.titre}</b><p>{t.texte}</p></li>)}
              </ol>
            </div>
          </div>
        </section>

        {/* 3. Ce que vous obtenez. */}
        <section className="vt-blk" id="contenu">
          <div className="vt-c">
            <div className="vt-tete vt-rv">
              <h2 className="vt-titre">Une équipe, vos outils, vos applications.</h2>
              <p>Tout est construit pour vous, à partir de ce qui vous fait perdre du temps : on ne garde que ce qui vous sert.</p>
            </div>

            {/* 3a. L'organigramme d'assistants, dessiné en code (§ 2.6). */}
            <div className="vt-sous" id="organigramme">
              <h3 className="vt-rv">Votre organigramme d’assistants</h3>
              <p className="vt-rv">Qui décide, qui exécute, qui rapporte. Vous pouvez parler à chaque niveau, par exemple « Où en est la relance des impayés ? » : l’assistant lit l’état réel, il ne devine pas.</p>
              <figure className="vt-org vt-rv" aria-label="L’organigramme de vos assistants, du haut vers le bas">
                <div className="vt-rang">
                  <div className="vt-rang-l"><small>Rang 0</small><b>Vous</b></div>
                  <div className="vt-noeuds"><div className="vt-noeud vt-noeud--vous"><b>Vous et votre équipe</b><em>Vous décidez, vous validez, vous pouvez tout couper.</em></div></div>
                </div>
                <div className="vt-rang">
                  <div className="vt-rang-l"><small>Rang 1</small><b>Pilotage</b></div>
                  <div className="vt-noeuds">
                    <div className="vt-noeud"><b>Le Cerveau</b><em>Trie, lit et écrit, parle, vérifie. Il répartit le travail et ne décide jamais d’un montant.</em></div>
                    <div className="vt-noeud"><b>La porte de conformité</b><em>Un veto sur tout ce qui sort. Elle ne peut rien envoyer elle-même.</em></div>
                  </div>
                </div>
                <div className="vt-rang">
                  <div className="vt-rang-l"><small>Rangs 2 et 3</small><b>Services</b></div>
                  <div>
                    <div className="vt-noeuds">
                      {SERVICES.map((s) => (
                        <div key={s.nom} className="vt-noeud">
                          <span className="vt-noeud-chef">Chef de service</span>
                          <b>{s.nom}</b>
                          <ul>{s.specialistes.map((x) => <li key={x}>{x}</li>)}</ul>
                        </div>
                      ))}
                    </div>
                    <p className="vt-note">Et selon ce qui vous fait perdre du temps : {AUTRES_SERVICES.join(', ')}.</p>
                  </div>
                </div>
                <div className="vt-rang">
                  <div className="vt-rang-l"><small>Rang 3</small><b>Connecteurs</b></div>
                  <div className="vt-noeuds"><div className="vt-noeud"><b>Vos outils</b><em>Les connecteurs lisent, et n’écrivent que sur la liste d’accès que vous signez.</em></div></div>
                </div>
              </figure>
            </div>

            {/* 3b. Les outils, sous leur vrai nom, en étiquettes de texte. */}
            <div className="vt-sous" id="outils">
              <h3 className="vt-rv">Vos outils branchés, sous leur vrai nom</h3>
              <p className="vt-rv">Les assistants travaillent dans vos outils, pas à côté. Vous donnez vous-même chaque accès ; chaque outil commence en lecture, et on vérifie qu’il se lit bien avant de vous promettre quoi que ce soit.</p>
              <dl className="vt-outils vt-rvk">
                {OUTILS.map((g) => (
                  <div key={g.groupe}>
                    <dt>{g.groupe}</dt>
                    <dd><ul>{g.noms.map((n) => <li key={n}>{n}</li>)}</ul></dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* 3c. Le CRM et les applications sur mesure (§ 2.5). */}
            <div className="vt-sous" id="applications">
              <h3 className="vt-rv">Votre CRM et vos applications sur mesure</h3>
              <p className="vt-rv">À votre nom et à vos couleurs. On part de ce catalogue, on choisit et on adapte ce qu’exige votre entreprise. Un écran par rôle, et tout ce qu’un assistant fait, un bouton le fait aussi.</p>
              <ul className="vt-apps vt-rvk">
                {APPLICATIONS.map((a) => (
                  <li key={a.nom} className={a.large ? 'large' : undefined}>
                    <span>Pour : {a.pour}</span>
                    <b>{a.nom}</b>
                    <p>{a.fait}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3d. Les données en Europe — sans dire que rien n'en sort : les modèles d'IA ne sont pas tous en Europe. */}
            <div className="vt-europe vt-sous vt-rv" id="donnees">
              {I.europe}
              <div>
                <h3>Vos données hébergées en Europe</h3>
                <p>Votre base de données est chez Supabase, à Francfort (région eu-central-1). D’un client à l’autre, seuls les gabarits se réutilisent, jamais les données. Les modèles d’IA, eux, ne sont pas tous en Europe : chaque fournisseur est nommé dans le contrat de sous-traitance, et aucune de vos données ne part vers un modèle gratuit en ligne.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Studio, Signature et Entreprise côte à côte (§ 2.2). */}
        <section className="vt-blk" id="comparer">
          <div className="vt-c">
            <div className="vt-tete c vt-rv">
              <span className="vt-pastille">{PLANS.studio.label}, {PLANS.signature.label}, Entreprise</span>
              <h2 className="vt-titre vt-titre--espace">Ce que le sur-mesure ajoute.</h2>
              <p>Le même moteur que Signature, avec la même autonomie. Ce qui change, c’est que tout est écrit pour vous.</p>
            </div>
            <div className="vt-table-cadre vt-rv" role="region" aria-label="Comparaison, défilement horizontal" tabIndex={0}>
              <table className="vt-table">
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Ligne</span></th>
                    <th scope="col">{PLANS.studio.label}</th>
                    <th scope="col">{PLANS.signature.label}</th>
                    <th scope="col" className="vt-col">Entreprise</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((l) => (
                    <tr key={l.ligne}>
                      <th scope="row">{l.ligne}</th>
                      <td data-col={PLANS.studio.label}>{l.studio}</td>
                      <td data-col={PLANS.signature.label}>{l.signature}</td>
                      <td data-col="Entreprise" className="vt-col">{l.entreprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 5. Comment ça se passe : les cinq temps (§ 2.8, § 2.4). */}
        <section className="vt-blk" id="parcours">
          <div className="vt-c">
            <div className="vt-tete c vt-rv">
              <h2 className="vt-titre">Cinq temps, et rien ne se construit sans votre accord écrit.</h2>
            </div>
            <ol className="vt-temps vt-rvk">
              {TEMPS.map((t, i) => (
                <li key={t.titre}>
                  <i aria-hidden="true">{i + 1}</i>
                  <b>{t.titre}</b>
                  <p>{t.texte}</p>
                </li>
              ))}
            </ol>
            <div className="vt-faq-plus vt-rv">
              <p className="vt-note">Le premier temps, c’est un rendez-vous.</p>
              <p><a className="vt-btn vt-btn--ligne" href={LIEN} {...attributsRdv} data-entreprise-rdv>Parlons de votre activité<FlecheP /></a></p>
            </div>
          </div>
        </section>

        {/* 6. Les garanties. */}
        <section className="vt-blk" id="garanties">
          <div className="vt-c">
            <div className="vt-tete c vt-rv"><h2 className="vt-titre">Ce qui est écrit au contrat.</h2></div>
            <ul className="vt-gars vt-rvk">
              {GARANTIES.map((g) => (
                <li key={g.titre} className="vt-gar">
                  {g.icone}
                  <b>{g.titre}</b>
                  <p>{g.texte}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Questions fréquentes. */}
        <section className="vt-blk" id="questions">
          <div className="vt-c vt-c--etroit">
            <h2 className="vt-titre c vt-rv">Ce qu’on nous demande avant le rendez-vous.</h2>
            <div className="vt-faq">
              {QUESTIONS.map((f) => (
                <details className="vt-q" key={f.q}>
                  <summary>{f.q}<i aria-hidden="true" /></summary>
                  <div className="vt-q-r">{f.r}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Le bandeau final. */}
        <section className="vt-blk">
          <div className="vt-c">
            <div className="vt-final vt-rv">
              <PointsDessin motif="bulle" pas={7} graine={9} />
              <h2><span>Parlons.</span><br />De ce qui vous fait perdre du temps.</h2>
              <p>Un premier rendez-vous pour comprendre votre entreprise et vos outils. Ensuite, une proposition avec deux options réelles.</p>
              <RangeePoints n={12} />
              <div className="vt-cta">
                <a className="vt-btn" href={LIEN} {...attributsRdv} data-entreprise-rdv>Parlons de votre activité<FlecheP /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicPied />
    </div>
  )
}
