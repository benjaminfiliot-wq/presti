import '@/app/vitrine-socle.css'
import '@/app/vitrine.css'
import type { Metadata } from 'next'
import PublicNav from '@/app/PublicNav'
import PublicPied from '@/app/PublicPied'
import VitrineMotion from '@/app/VitrineMotion'
import OffreDetail from '@/app/OffreDetail'
import OffreEntreprise, { TABLEAU_GRANDIT } from '@/app/OffreEntreprise'
import { FlecheP, ICONES, IconePoints, PointsDessin, RangeePoints } from '@/app/VitrineVisuels'
import MaquetteForm from '@/app/MaquetteForm'
import { METIERS } from '@/lib/agents/acquisition/contrat'
import { actif } from '@/lib/flags'
import { OFFRES, ESSAI_JOURS, PLANS, CREDIT_COST, COUT_RECHERCHE } from '@/lib/plans'
import { pointsCourts } from '@/lib/vitrine'
import { LIEN_RDV, attributsRdv } from '@/lib/rdvEntreprise'

// « Nos offres » (refonte du 07/12/2026, mission M1 de site-presti) : le détail du bloc 7 de l'accueil, SANS AUCUN MONTANT (décision
// de Benjamin du 07/12 : on propose, on s'adapte à l'interlocuteur). La mission demandait de transformer /tarifs : cette adresse est
// l'écran « Mes tarifs » de la console de l'artisan (app/tarifs, bibliothèque de prix, fermé aux robots par app/robots.ts) ; la
// page publique vit donc ici, sur /offres, l'adresse que le cadrage du 01/11 lui donnait déjà
// (plans/011-cadrage-01-11/chantier-2-landing-plan.md, § 0 bis, rang 16).
// Le détail de chaque offre est TOUTE la grille de lib/plans.ts (OffreDetail, sans coupe) ; le montant ne se lit qu'au tunnel
// d'abonnement (/abonnement), après l'inscription.
// 07/12/2026 (mission M2) : même système que l'accueil, en sombre Presti et aux patterns de vocalchat.ai : en-tête en deux colonnes,
// cartes d'offre (icône en points, titre bicolore, une phrase, gros bouton, cinq puces courtes), le détail complet replié dessous,
// la carte pleine largeur du sur-mesure, le tableau de bord en trois cartes, l'appel final à lueur corail.

export const metadata: Metadata = {
  title: 'Nos offres : l’outil, ou le système sur mesure',
  description: 'PrestiApp, l’outil (Essai, Studio, Signature), et Presti pour l’entreprise, le système sur mesure par métier. Essai gratuit, sans carte.',
  alternates: { canonical: '/offres' },
}

export default function Offres() {
  return (
    <div className="vt">
      <VitrineMotion />
      <PublicNav />
      <main>
        <section className="vt-page-tete">
          <div className="vt-c vt-heros-grille">
            <div>
              <span className="vt-pastille"><i aria-hidden="true" />Nos offres</span>
              <h1>L’outil, ou <span>le système sur mesure.</span></h1>
            </div>
            <div className="vt-heros-droite">
              <p className="vt-lede">Pas de grille ici : la bonne formule dépend de votre activité. Le tarif de l’outil vous est présenté avant tout engagement ; le sur-mesure commence par un échange.</p>
              <div className="vt-cta">
                <a className="vt-btn vt-btn--co" href="/signup">Essayer gratuitement</a>
                <a className="vt-btn vt-btn--ligne" href={LIEN_RDV} {...attributsRdv} data-rdv>Parlons de votre activité<FlecheP /></a>
              </div>
            </div>
          </div>
        </section>

        {/* Palier 1 : PrestiApp, l'outil. Les durées d'essai se lisent dans ESSAI_JOURS, le détail dans la grille (OffreDetail). */}
        <section className="vt-blk" id="outil">
          <div className="vt-c">
            <h2 className="vt-titre vt-tete vt-rv">PrestiApp, <span>l’outil</span></h2>
            <div className="vt-offres vt-rvk">
              <div className="vt-offre">
                <div className="vt-offre-haut">
                  <IconePoints graine={11} />
                  <div>
                    <b className="vt-offre-nom"><span>{PLANS.gratuit.label}</span> gratuit</b>
                    <p className="vt-offre-acc">{PLANS.gratuit.accroche}</p>
                  </div>
                </div>
                <a className="vt-btn vt-btn--mono" href="/signup">Essayer gratuitement</a>
                <ul className="vt-coches">
                  {[...pointsCourts('gratuit'), `${PLANS.gratuit.creditsMois} crédits offerts, sans carte`].map((t) => <li key={t}><span className="vt-cmp-i">{ICONES.check}</span>{t}</li>)}
                </ul>
              </div>
              {OFFRES.map((o, k) => (
                <div key={o.id} className={`vt-offre${o.id === 'studio' ? ' vt-offre--fort' : ''}`}>
                  <div className="vt-offre-haut">
                    <IconePoints graine={23 + k * 14} />
                    <div>
                      <b className="vt-offre-nom"><span>{o.label}</span>{o.id === 'studio' ? ', vous validez' : ', tout part seul'}</b>
                      <p className="vt-offre-acc">{o.accroche}</p>
                      <span className="vt-offre-essai" data-essai-gratuit={o.id}>{ESSAI_JOURS[o.id]} jours d’essai gratuit</span>
                    </div>
                  </div>
                  <a className="vt-btn vt-btn--mono" href="/signup">Essayer gratuitement</a>
                  <ul className="vt-coches">{pointsCourts(o.id, o.id === 'studio' ? 'gratuit' : 'studio').map((t) => <li key={t}><span className="vt-cmp-i">{ICONES.check}</span>{t}</li>)}</ul>
                  <details className="vt-detail">
                    <summary>Tout ce qui est inclus</summary>
                    <OffreDetail id={o.id} classe="lp-plist" />
                  </details>
                  <a className="vt-payer" href={`/signup?abonnement=${o.id}`} data-payer-direct={o.id}>Ou vous abonner directement, sans essai</a>
                </div>
              ))}
            </div>
            <p className="vt-note vt-rv">Chaque formule donne des crédits chaque mois, rechargés à chaque renouvellement : 1 crédit = 1 réponse préparée, 1 devis chiffré par l’IA ou 1 dépôt de fichiers de compta ; une recherche chez vos fournisseurs en coûte {COUT_RECHERCHE.standard}, le modèle Expert {CREDIT_COST.expert}. Sans engagement, résiliable à tout moment.</p>
          </div>
        </section>

        {/* Palier 2 : le système sur mesure (carte pleine largeur, sélecteur de métier sans script), et le tableau de bord qui grandit. */}
        <section className="vt-blk" id="entreprise">
          <div className="vt-c">
            <h2 className="vt-titre vt-tete vt-rv">{PLANS.entreprise.label}, <span>le système sur mesure</span></h2>
            <div className="vt-rv"><OffreEntreprise variante="lp" /></div>
            <div className="vt-sous">
              <h3 className="vt-sous-t vt-rv">Le tableau de bord grandit avec vous</h3>
              <ol className="vt-grille3 vt-rvk">
                {TABLEAU_GRANDIT.map((t, i) => <li key={t.titre}><span className="vt-num">{String(i + 1).padStart(2, '0')}</span><b>{t.titre}</b><p>{t.texte}</p></li>)}
              </ol>
            </div>

            {/* Le site vitrine, présenté comme un service, sans son prix (M1 : « peut rester présenté comme service, sans prix »).
                La commande se fait après connexion (/site/commander), comme l'abonnement : le montant ne se lit qu'à ce moment-là. */}
            {actif('siteCommandeVente') ? (
              <div className="vt-service vt-rv vt-sous">
                <div>
                  <b>Et le site de votre entreprise</b>
                  <p>Nous réalisons le site vitrine de votre activité, à la demande, sans abonnement. Le tarif vous est présenté au moment de la commande, depuis votre compte.</p>
                </div>
                <a className="vt-btn vt-btn--ligne" href="/site/commander">Commander un site<FlecheP /></a>
              </div>
            ) : null}
          </div>
        </section>

        {/* La maquette sans compte (décision 1 de Benj, 06/10 ; route 026-145, drapeau prospectsEntrant) : déplacée de l'accueil vers
            cette page le 07/12 (l'accueil tient en neuf blocs). Pour l'artisan qui n'est pas prêt à créer un compte. */}
        {actif('prospectsEntrant') ? (
          <section className="vt-blk vt-blk--doux" id="maquette">
            <div className="vt-c">
              <div className="lp-mq vt-rv">
                <div className="lp-mq-texte">
                  <span className="vt-pastille">Pas encore prêt à essayer&nbsp;?</span>
                  <h2>Recevez la maquette de votre site.</h2>
                  <p>Donnez votre activité et votre site actuel ou votre compte Instagram : l&apos;assistant IA de Presti prépare une maquette de site pour votre entreprise et vous l&apos;envoie à l&apos;adresse que vous indiquez, sans délai garanti. Gratuit, sans compte, sans carte.</p>
                  <p className="lp-mq-note">Une seule demande par entreprise. Vous pouvez refuser toute suite en répondant STOP.</p>
                </div>
                <MaquetteForm metiers={METIERS.map((m) => ({ id: m.id, libelle: m.libelle }))} />
              </div>
            </div>
          </section>
        ) : null}

        <section className="vt-blk">
          <div className="vt-c">
            <div className="vt-final vt-rv">
              <PointsDessin motif="bulle" pas={7} graine={9} />
              <h2><span>Parlons.</span><br />De votre activité, de votre formule.</h2>
              <p>Dites-nous votre métier, la taille de votre équipe et ce qui vous prend le plus de temps : nous vous proposons la formule adaptée.</p>
              <RangeePoints n={12} />
              <div className="vt-cta">
                <a className="vt-btn" href={LIEN_RDV} {...attributsRdv} data-rdv>Parlons de votre activité<FlecheP /></a>
                <a className="vt-btn vt-btn--ligne" href="/faq">Les questions fréquentes</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <PublicPied />
    </div>
  )
}
