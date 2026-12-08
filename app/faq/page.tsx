import '@/app/vitrine.css'
import type { Metadata } from 'next'
import PublicNav from '@/app/PublicNav'
import PublicPied from '@/app/PublicPied'
import VitrineMotion from '@/app/VitrineMotion'
import { AppelFinal, Fil, jsonLd } from '@/app/SectionsAgence'
import { FAQ } from '@/lib/faq'

// /faq de l'agence IA (mission M5, 08/12/2026) : toutes les questions de lib/faq.ts, en cartes accordéon (vocalchat). Le balisage FAQPage
// reprend EXACTEMENT les questions affichées. Aucun prix : « Combien ça coûte ? » répond « ça dépend de votre activité ».
export const metadata: Metadata = {
  // Sans cette ligne, la canonique du layout racine ('/') s'applique : la page se déclarerait comme étant l'accueil.
  alternates: { canonical: '/faq' },
  title: 'FAQ',
  description: 'Questions fréquentes sur Presti, agence IA pour les PME : à qui nous nous adressons, comment se passe un projet, qui valide, vos outils, vos données.',
  // Pas de bloc `openGraph` ici, et c'est voulu : en redéclarer un remplacerait celui du layout racine EN ENTIER, image de partage comprise.
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.reponse } })),
}

export default function FaqPage() {
  return (
    <div className="vt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <VitrineMotion />
      <PublicNav />
      <main>
        <Fil label="FAQ" path="/faq" />
        <div className="vt-c vt-page-tete">
          <span className="vt-etiq vt-etiq--pastille"><i aria-hidden="true" />Aide</span>
          <h1>Questions <span>fréquentes</span></h1>
          <p className="vt-lede">Tout ce qu’il faut savoir sur Presti : à qui nous nous adressons, comment se passe un projet, qui valide, vos outils, vos données.</p>
        </div>
        <section className="vt-blk" id="questions">
          <div className="vt-c">
            <div className="vt-faq" style={{ marginTop: 0 }}>
              {FAQ.map((f) => (
                <details className="vt-q" key={f.question}>
                  <summary>{f.question}<i aria-hidden="true" /></summary>
                  <div className="vt-q-r">{f.reponse}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
        <AppelFinal />
      </main>
      <PublicPied />
    </div>
  )
}
