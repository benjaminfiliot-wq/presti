import '@/app/vitrine.css'
import type { Metadata } from 'next'
import PublicNav from '@/app/PublicNav'
import PublicPied from '@/app/PublicPied'
import VitrineMotion from '@/app/VitrineMotion'
import Formulaire from '@/app/contact/Formulaire'
import { Fil } from '@/app/SectionsAgence'
import { LIEN_RDV, RDV_EXTERNE } from '@/lib/rdvEntreprise'

// /contact de l'agence IA (mission M5, 08/12/2026) : « Parlons de votre activité ». Le formulaire est qualifiant (métier, taille de
// l'équipe, besoin principal) pour que nous nous adaptions à l'interlocuteur ; quand NEXT_PUBLIC_CAL_URL est posée (lib/rdvEntreprise.ts), un lien
// réserve directement un rendez-vous de 30 minutes (Cal.com cloud). L'API /api/contact et le formulaire ne changent pas. `?motif=…` est ignoré :
// la page n'a plus qu'un seul usage.
export const metadata: Metadata = {
  title: 'Parlons de votre activité',
  description: 'Dites-nous votre métier, la taille de votre équipe et ce qui vous fait perdre du temps : nous vous proposons ensuite une solution adaptée, et un rendez-vous.',
  alternates: { canonical: '/contact' },
  // Pas de bloc `openGraph` ici, et c'est voulu : il remplacerait celui du layout racine EN ENTIER, image de partage comprise.
}

export default function Contact() {
  return (
    <div className="vt">
      <VitrineMotion />
      <PublicNav />
      <main>
        <Fil label="Parlons de votre activité" path="/contact" />
        <div className="vt-c vt-page-tete">
          <span className="vt-etiq vt-etiq--pastille"><i aria-hidden="true" />Contact</span>
          <h1>Parlons de votre <span>activité</span></h1>
          <p className="vt-lede">Dites-nous votre métier, la taille de votre équipe et ce qui vous fait perdre du temps : nous vous proposons ensuite une solution adaptée, et un rendez-vous.</p>
        </div>
        <div className="vt-c vt-contact">
          <aside>
            <ul className="vt-points">
              <li><i /><span>Un rendez-vous de découverte : votre métier, vos outils, ce qui vous fait perdre le plus de temps.</span></li>
              <li><i /><span>Une proposition adaptée à votre activité, parcourue avec vous ligne à ligne.</span></li>
              <li><i /><span>Rien n’est construit sans votre accord écrit.</span></li>
            </ul>
            <p className="vt-note">Vous voulez d’abord voir comment on travaille ? <a className="vt-lien" href="/#methode">La méthode en cinq temps</a>, ou <a className="vt-lien" href="/faq">les questions fréquentes</a>.</p>
          </aside>
          <div className="vt-carte">
            {RDV_EXTERNE ? (
              <div className="ct-rdv" data-rdv-externe>
                <p>Vous préférez en parler directement ? Réservez un rendez-vous de 30 minutes.</p>
                <a className="vt-btn vt-btn--co vt-btn--sm" href={LIEN_RDV} rel="noopener">Choisir un créneau</a>
              </div>
            ) : null}
            <Formulaire motif="entreprise" />
          </div>
        </div>
      </main>
      <PublicPied />
    </div>
  )
}
