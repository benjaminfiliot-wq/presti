import { OUTILS } from '@/lib/agence'

// Le bandeau défilant « Se branche sur vos outils » (founderos.sh : rangée de logos aux bords fondus ; mission M5, 08/12/2026).
// Honnêteté : on n'y montre que des OUTILS réellement branchables (téléphone, e-mail, WhatsApp, agenda, logiciels de facturation…,
// lib/agence.ts, OUTILS), nommés EN TEXTE. Aucun logo tiers : ce ne sont pas des partenaires de Presti. La rangée est dupliquée pour la
// boucle ; la copie est aria-hidden. Sous « mouvement réduit », elle ne défile plus et se range en lignes (aucune copie).
export default function Bandeau() {
  return (
    <section className="vt-bandeau" aria-labelledby="bandeau-titre">
      <p id="bandeau-titre" className="vt-bandeau-t"><span>Se branche sur vos outils</span></p>
      <div className="vt-bandeau-piste">
        <ul className="vt-bandeau-ul">{OUTILS.map((o) => <li key={o}><i aria-hidden="true" />{o}</li>)}</ul>
        <ul className="vt-bandeau-ul vt-bandeau-copie" aria-hidden="true">{OUTILS.map((o) => <li key={o}><i aria-hidden="true" />{o}</li>)}</ul>
      </div>
    </section>
  )
}
