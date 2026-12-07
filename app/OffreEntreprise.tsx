import { PLANS } from '@/lib/plans'
import { LIEN_RDV, attributsRdv } from '@/lib/rdvEntreprise'
import { IconePoints, RangeePoints } from '@/app/VitrineVisuels'

// Le second palier de la vitrine : « Presti pour l'entreprise », le système sur mesure (036-023, enrichie par 036-026, refaite le
// 07/12/2026 par site-presti, mission M1). Aucun prix, aucun chiffre de gain, aucun témoignage (décision de Benjamin du 07/12 : on
// propose, on s'adapte à l'interlocuteur). Le titre et l'accroche viennent de PLANS.entreprise (lib/plans.ts) ; « sur devis » est
// son drapeau `surDevis`. Composant sans état et sans script : le sélecteur de métier est fait de boutons radio et de CSS, il
// marche sans JavaScript (app/vitrine.css, .vt-gamme).
//
// La gamme par niche reprend le plan validé par Benjamin le 07/12 (D:/BENJA/Agence-IA/crm-site/PLAN.md § 3), lui-même tiré des
// fichiers V : offres par niveau (Base_agence_IA_V6_complete.md:5318-5356), cible PME de 5 à 50 personnes où le patron est le goulot
// (V6:4900), l'IA complète l'humain (V6:4904-4910, 4934), parcours de la gestion commerciale (V6:4996), le tableau de bord grandit avec
// l'offre (V6:5356, 5398), les canaux sont des entrées et des alertes, pas l'interface (V6:4722). Ce sont des services construits pour
// chaque client, après l'audit, sur devis : rien ici ne dit qu'ils sont déjà dans l'outil en libre-service.
// 07/12/2026 (mission M2) : la variante `lp` devient la carte pleine largeur « Custom Workflow » de vocalchat.ai, en sombre : à gauche
// l'icône en points, le titre bicolore, une phrase, les cinq temps ; à droite le gros bouton et la gamme, que app/vitrine.css rend
// compacte dans cette carte (.vt-surmesure .vt-gamme : les cinq niveaux en puces, sans leur texte long, gardé pour /entreprise).

// Variante `abo` (page abonnement) : les trois bénéfices de 036-023, inchangés (prompt 6 § 2.2).
const BENEFICES = ['Votre équipe et vos rôles', 'Tous vos outils branchés', 'Des automatisations et des applications écrites pour vous']

// Les cinq temps du parcours (§ 2.8, d'après le § 2.4).
const TEMPS = ['Rendez-vous', 'Accueil', 'Proposition', 'Mise en service', 'Suivi mensuel']

const LIEN = '/contact?motif=entreprise'
const PAGE = '/entreprise'

export type Niveau = { niveau: string; titre: string; texte: string; phare?: boolean }
export type Gamme = { id: 'artisans' | 'grossistes'; nom: string; cible: string; niveaux: Niveau[] }

/** La gamme par niche, du plus simple au plus complet (PLAN § 3). Aucun montant : les fourchettes internes restent hors du site. */
export const GAMMES: Gamme[] = [
  {
    id: 'artisans',
    nom: 'Artisans et BTP',
    cible: 'Entreprises du bâtiment, de 5 à 20 personnes',
    niveaux: [
      { niveau: 'Pour commencer', titre: 'Un audit gratuit, et vos avis clients', texte: 'Nous regardons avec vous comment les demandes arrivent et ce qu’elles deviennent. Puis un assistant sollicite l’avis de vos clients après chaque chantier.' },
      { niveau: 'L’offre phare', titre: 'Une réceptionniste vocale et une réponse immédiate', texte: 'Les appels que personne ne peut prendre sont décrochés, la demande est qualifiée, puis transmise à votre équipe. Chaque demande écrite reçoit sa réponse sans attendre.', phare: true },
      { niveau: 'Gestion commerciale', titre: 'Des devis complets, puis la facturation et le stock', texte: 'Devis calculés sur vos tarifs et validés par un humain, puis les factures, les acomptes et le suivi des paiements, puis le stock. Les montants sont calculés, jamais devinés.' },
      { niveau: 'En complément', titre: 'Un assistant branché sur vos documents', texte: 'Vos procédures, vos prix, vos fiches techniques : votre équipe pose sa question, l’assistant répond à partir de vos propres documents.' },
      { niveau: 'Sur mesure', titre: 'L’application complète, à votre nom', texte: 'CRM, devis, factures, stock, voix, assistant et rôles de chacun dans votre équipe, réunis dans une seule application.' },
    ],
  },
  {
    id: 'grossistes',
    nom: 'Petits grossistes et fabricants',
    cible: 'Négoces, ateliers et fabricants, de 5 à 30 personnes',
    niveaux: [
      { niveau: 'Pour commencer', titre: 'Un audit gratuit de vos bons de commande', texte: 'Nous regardons comment vos commandes arrivent, qui les ressaisit, et où le temps se perd.' },
      { niveau: 'L’offre phare', titre: 'Vos commandes saisies pour vous, validées par un humain', texte: 'Les commandes reçues par téléphone, par e-mail ou en PDF sont lues et préparées dans votre logiciel de gestion. Une personne de votre équipe valide avant l’enregistrement.', phare: true },
      { niveau: 'Gestion commerciale', titre: 'Commande, réception, facture : rapprochées', texte: 'Le rapprochement de la commande, de la réception et de la facture, les écarts signalés, puis la facturation.' },
      { niveau: 'En complément', titre: 'Un assistant branché sur vos documents', texte: 'Procédures, prix, questions fréquentes : votre équipe interroge vos propres documents.' },
      { niveau: 'Sur mesure', titre: 'Le back-office complet, à votre nom', texte: 'CRM, commandes, factures, stock, assistant et rôles de chacun dans votre équipe, réunis dans une seule application.' },
    ],
  },
]

/** Le tableau de bord qui grandit avec l'offre (V6:5356, 5398) : l'interface, quand les canaux ne sont que des entrées et des alertes. */
export const TABLEAU_GRANDIT = [
  { titre: 'Le tableau de bord simple', texte: 'Demandes, devis, rendez-vous et alertes, sur un seul écran.' },
  { titre: 'Avec vos modules', texte: 'Le CRM, les devis, les factures, le stock s’ajoutent quand vous en avez besoin.' },
  { titre: 'L’application complète', texte: 'Tous les modules, et un accès par rôle pour chacun dans votre équipe.' },
]

/** Le sélecteur de métier et la gamme. `prefixe` rend les identifiants uniques si la gamme paraît deux fois sur une page. */
export function GammeEntreprise({ prefixe = 'g' }: { prefixe?: string }) {
  const id = (g: Gamme['id']) => `${prefixe}-niche-${g}`
  return (
    <div className="vt-gamme" data-gamme-entreprise>
      {GAMMES.map((g, i) => (
        <input key={g.id} className="vt-radio" type="radio" name={`${prefixe}-niche`} id={id(g.id)} defaultChecked={i === 0} data-niche={g.id} />
      ))}
      <div className="vt-seg" role="group" aria-label="Votre activité">
        {GAMMES.map((g) => <label key={g.id} htmlFor={id(g.id)} data-niche={g.id}>{g.nom}</label>)}
      </div>
      <div className="vt-pans">
        {GAMMES.map((g) => (
          <div key={g.id} className="vt-pan" data-niche={g.id}>
            <p className="vt-pan-cible">{g.cible}</p>
            <ol className="vt-niveaux">
              {g.niveaux.map((n, k) => (
                <li key={n.titre} className={`vt-niveau${n.phare ? ' vt-niveau--phare' : ''}`}>
                  <span className="vt-niveau-n" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span>
                  <span className="vt-niveau-k">{n.niveau}</span>
                  <b>{n.titre}</b>
                  <p>{n.texte}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function OffreEntreprise({ variante }: { variante: 'lp' | 'abo' }) {
  const p = PLANS.entreprise
  if (variante === 'lp') {
    return (
      <div className="vt-surmesure" data-offre-entreprise>
        <div className="vt-sm-g">
          <IconePoints graine={53} plein={16} />
          <h3 className="vt-sm-titre"><span>Sur mesure · </span>{p.label}</h3>
          <p>Pour les entreprises de 5 à 50 personnes où tout repasse par le patron : nous construisons le système qui prend le relais, branché sur vos outils.</p>
          <p>{p.accroche}</p>
          <RangeePoints n={14} lignes={2} ton="gris" graine={7} />
          {p.surDevis ? <p className="vt-ent-devis">Sur devis, selon votre activité : la formule vous est proposée après un premier échange.</p> : null}
          <ol className="vt-sm-temps" aria-label="Comment ça se passe, en cinq temps">
            {TEMPS.map((t) => <li key={t}>{t}</li>)}
          </ol>
          <p><a className="vt-lien" href={PAGE} data-entreprise-page>Tout savoir sur l’offre Entreprise</a></p>
        </div>
        <div className="vt-sm-d">
          <a className="vt-btn vt-btn--mono" href={LIEN_RDV} {...attributsRdv} data-entreprise-rdv>Parlons de votre activité</a>
          <GammeEntreprise prefixe="lp" />
        </div>
      </div>
    )
  }
  return (
    <div className="abo-card abo-ent" data-offre-entreprise style={{ gridColumn: '1 / -1' }}>
      <div className="abo-name">{p.label}</div>
      {p.surDevis ? <div className="abo-credits">Sur devis</div> : null}
      <div className="abo-for">{p.accroche}</div>
      <ul className="abo-list">
        {BENEFICES.map((b) => <li key={b}>{b}</li>)}
      </ul>
      <a className="psh-btn ghost" href={LIEN} data-entreprise-contact style={{ display: 'inline-flex', width: 'auto', justifyContent: 'center' }}>Parler à l’équipe</a>
      <a href={PAGE} data-entreprise-page style={{ display: 'inline-block', marginTop: '.6rem', textDecoration: 'underline', textUnderlineOffset: '.15em' }}>Tout savoir sur l’offre Entreprise</a>
    </div>
  )
}
