import { PLANS } from '@/lib/plans'

// La carte « Presti Entreprise » du tunnel d'abonnement (/abonnement, après inscription : hors de la vitrine publique). Elle reste pour
// que le tunnel de paiement, qui n'est pas dans le périmètre de la vitrine, garde sa carte (036-023, enrichie par 036-026).
// 08/12/2026 (mission M5 de site-presti) : la vitrine publique ne parle plus que de l'agence IA (décision de Benjamin du 08/12) ; la variante
// `lp` (carte « sur mesure » de l'accueil) et la gamme par métier (GAMMES, GammeEntreprise, TABLEAU_GRANDIT) ont quitté ce fichier : leur
// contenu vit maintenant dans lib/agence.ts (NICHES), rendu par app/GammeAgence.tsx. /entreprise renvoie à l'accueil (#solutions).
// Aucun prix, aucun chiffre de gain, aucun témoignage (décision du 07/12). Le titre et l'accroche viennent de PLANS.entreprise
// (lib/plans.ts) ; « sur devis » est son drapeau `surDevis`.

// Les trois bénéfices de 036-023, inchangés (prompt 6 § 2.2).
const BENEFICES = ['Votre équipe et vos rôles', 'Tous vos outils branchés', 'Des automatisations et des applications écrites pour vous']

const LIEN = '/contact?motif=entreprise'
const PAGE = '/#solutions'

export default function OffreEntreprise({ variante }: { variante: 'abo' }) {
  void variante
  const p = PLANS.entreprise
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
