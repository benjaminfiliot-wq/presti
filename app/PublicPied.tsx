import Marque from './Marque'
import { NICHES } from '@/lib/agence'
import { LIEN_RDV, attributsRdv } from '@/lib/rdvEntreprise'

// Pied de page public (accueil, métiers, FAQ, contact, pages légales), refait le 08/12/2026 (mission M5 de site-presti) pour l'AGENCE IA
// seule : le mot « Presti » géant (vocalchat.ai), puis une ligne de liens. Plus de produit, d'offres ni de « Se connecter » ; un seul
// bouton, « Parlons de votre activité ». `accueil` : sur l'accueil, les ancres restent locales ; ailleurs elles ramènent à l'accueil.
// Les liens légaux restent (CGU, confidentialité, mentions : obligations de l'éditeur ; leur contenu relève de Benjamin).
// Styles : app/vitrine.css (.vt-pied), autonome.
export default function PublicPied({ accueil = false }: { accueil?: boolean }) {
  const ancre = (id: string) => (accueil ? `#${id}` : `/#${id}`)
  return (
    <footer className="vt-pied">
      <div className="vt-pied-mot" aria-hidden="true">Presti</div>
      <div className="vt-pied-in">
        <div className="vt-pied-haut">
          <div className="vt-pied-marque">
            <span className="vt-marque"><Marque size={22} />Presti</span>
            <p>L’agence IA des PME où le patron est le goulot : appels, demandes, devis, commandes et relances pris en charge, validés par un humain.</p>
            <a className="vt-btn vt-btn--co vt-btn--sm" href={LIEN_RDV} {...attributsRdv} data-rdv>Parlons de votre activité</a>
          </div>
          <nav aria-label="Solutions">
            <b>Solutions</b>
            {NICHES.map((n) => <a key={n.id} href={n.chemin}>{n.nom}</a>)}
            <a href={ancre('tableau')}>Le tableau de bord</a>
            <a href={ancre('methode')}>La méthode</a>
          </nav>
          <nav aria-label="Aide">
            <b>Aide</b>
            <a href="/faq">Questions fréquentes</a>
            <a href="/contact">Nous écrire</a>
          </nav>
          <nav aria-label="Informations légales">
            <b>Légal</b>
            <a href="/cgu">Conditions générales</a>
            <a href="/confidentialite">Confidentialité</a>
            <a href="/mentions-legales">Mentions légales</a>
          </nav>
        </div>
        <div className="vt-pied-bas">© 2026 Presti · Agence IA</div>
      </div>
    </footer>
  )
}
