import type { ReactNode } from 'react'
import '@/app/vitrine.css'
import PublicNav from '@/app/PublicNav'
import PublicPied from '@/app/PublicPied'
import VitrineMotion from '@/app/VitrineMotion'
import TableauDeBord from '@/app/TableauDeBord'
import GammeAgence from '@/app/GammeAgence'
import { AppelFinal, Douleurs, FaqBloc, Fil, Hero, Methode, jsonLd } from '@/app/SectionsAgence'
import { FAQ } from '@/lib/faq'
import { SITE, niche, type Niche } from '@/lib/agence'

// La page d'un métier de l'agence (V4:246 : « agence générale et pages ICP artisans/industrie ; démo avec données fictives marquée ;
// pas de faux résultats »). Mission M5 de site-presti, 08/12/2026. Même système visuel que l'accueil : héros, douleurs du métier en une
// carte, la gamme détaillée niveau par niveau, le tableau de bord de ce métier montré en vrai (données d'EXEMPLE), la méthode, la FAQ,
// l'appel final. Aucun prix, aucun résultat chiffré, aucun avis.

const TITRES: Record<Niche['id'], ReactNode> = {
  artisans: <>Sur le chantier, <span>quelqu’un décroche.</span></>,
  grossistes: <>Vos commandes lues, <span>préparées, validées.</span></>,
}
const QUESTIONS = ['Combien ça coûte ?', 'L’IA remplace-t-elle mes équipes ?', 'Faut-il changer mes outils ?', 'Comment se passe un projet ?']

export default function PageMetier({ id }: { id: Niche['id'] }) {
  const n = niche(id)
  const faq = QUESTIONS.map((q) => FAQ.find((f) => f.question === q)).filter((f): f is (typeof FAQ)[number] => !!f)
  return (
    <div className="vt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.reponse } })),
      }) }} />
      {/* Aucun `offers` : pas de prix public, même à zéro (décision du 07/12). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `Presti, agence IA : ${n.titrePage}`,
        serviceType: 'Agence IA : appels, demandes, devis, commandes et relances pris en charge',
        areaServed: 'FR',
        audience: { '@type': 'Audience', audienceType: n.cible },
        provider: { '@type': 'Organization', name: 'Presti', url: SITE },
        url: `${SITE}${n.chemin}`,
      }) }} />
      <VitrineMotion />
      <PublicNav />
      <main>
        <Fil label={n.titrePage} path={n.chemin} />
        <Hero etiquette={`Agence IA · ${n.nom}`} titre={TITRES[id]} lede={n.accroche} secondaire={{ href: '#gamme', texte: 'Voir les solutions' }} />
        <Douleurs liste={n.douleurs} titreCache="Ce qui vous coûte du temps" pastille={`Ce qui vous coûte du temps, côté ${id === 'artisans' ? 'chantier' : 'atelier et entrepôt'}`} />

        <section className="vt-blk" id="gamme">
          <div className="vt-c">
            <h2 className="vt-titre c vt-tete vt-rv">Du plus simple <span>au plus complet</span></h2>
            <div className="vt-rv"><GammeAgence prefixe={`m-${id}`} une={id} /></div>
            <p className="vt-note vt-note--c">Chaque solution est construite pour vous, après un audit. Sur devis, selon votre activité : la formule vous est proposée après un échange.</p>
          </div>
        </section>

        <section className="vt-blk" id="tableau">
          <div className="vt-c">
            <h2 className="vt-titre c vt-tete vt-rv">Le tableau de bord <span>de votre métier</span></h2>
            <div className="vt-rv"><TableauDeBord ids={n.onglets} prefixe={`m-${id}`} /></div>
          </div>
        </section>

        <Methode />
        <FaqBloc liste={faq} />
        <AppelFinal />
      </main>
      <PublicPied />
    </div>
  )
}
