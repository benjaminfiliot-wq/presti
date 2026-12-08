import '@/app/vitrine.css'
import type { Metadata } from 'next'
import PublicPied from '@/app/PublicPied'
import PublicNav from '@/app/PublicNav'
import VitrineMotion from '@/app/VitrineMotion'
import Bandeau from '@/app/Bandeau'
import TableauDeBord from '@/app/TableauDeBord'
import GammeAgence from '@/app/GammeAgence'
import { AppelFinal, Comparatif, Douleurs, FaqBloc, Flux, Hero, Methode, Rdv, SceneAppel, jsonLd } from '@/app/SectionsAgence'
import { FAQ } from '@/lib/faq'
import { CIBLE, SITE } from '@/lib/agence'

// L'accueil de l'AGENCE IA Presti, refait le 08/12/2026 (mission M5 de site-presti). Décision de Benjamin du 08/12 : « le site ne parle plus
// que de l'agence IA » ; tout le SaaS (PrestiApp, Essai, Studio, Signature, site vitrine vendu, période d’essai, tarifs) sort du site public. Design :
// les patterns de vocalchat.ai (héros, scène d'agent, douleurs en UNE carte, flux 2 × 2, comparatif coché/barré, FAQ en cartes, appel final,
// pied au mot géant) et le produit MONTRÉ EN VRAI de founderos.sh (tableau de bord en onglets, bandeau défilant, pilules à ombre interne),
// dans les couleurs noires de Presti, un seul accent corail. Grille d'écarts : livrables/reference-founderos.md.
// Contenu : lib/agence.ts (sources V4/V6 citées bloc par bloc). AUCUN prix (décision du 07/12), aucun résultat chiffré, aucun avis, aucun
// logo de partenaire ; scènes et tableau de bord = EXEMPLES fictifs, marqués. Un seul appel à l'action : « Parlons de votre activité »
// (lib/rdvEntreprise.ts). Ancres gardées par PublicNav et PublicPied : #solutions, #tableau, #methode, #comment.

const TITRE = 'Presti : l’agence IA qui prend vos appels, vos devis et vos relances'
const DESCRIPTION = 'Presti est l’agence IA des PME de 5 à 50 personnes : appels, demandes, devis et relances pris en charge, branchés sur vos outils, validés par un humain.'

export const metadata: Metadata = {
  title: { absolute: TITRE },
  description: DESCRIPTION,
  // Google Search Console : la balise de vérification n'est posée QUE sur l'accueil.
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
}

// La FAQ courte de l'accueil : un sous-ensemble de lib/faq.ts, la même source que /faq. Le balisage FAQPage reprend EXACTEMENT les questions affichées.
const QUESTIONS_ACCUEIL = ['Qu’est-ce que Presti ?', 'Combien ça coûte ?', 'L’IA remplace-t-elle mes équipes ?', 'Que se passe-t-il quand l’IA ne sait pas répondre ?', 'Faut-il changer mes outils ?', 'Comment se passe un projet ?']
const FAQ_ACCUEIL = QUESTIONS_ACCUEIL.map((q) => FAQ.find((f) => f.question === q)).filter((f): f is (typeof FAQ)[number] => !!f)

export default function Home() {
  return (
    <div className="vt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_ACCUEIL.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.reponse } })),
      }) }} />
      {/* Aucun `offers` : pas de prix public, même à zéro (décision du 07/12). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Presti', url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/marque/presti-icone-512.png`, width: 512, height: 512 } },
          { '@type': 'WebSite', '@id': `${SITE}/#site`, url: SITE, name: 'Presti', inLanguage: 'fr-FR', publisher: { '@id': `${SITE}/#org` } },
          { '@type': 'ProfessionalService', '@id': `${SITE}/#agence`, name: 'Presti, agence IA', url: SITE, description: DESCRIPTION, areaServed: 'FR', audience: { '@type': 'Audience', audienceType: CIBLE }, provider: { '@id': `${SITE}/#org` } },
        ],
      }) }} />

      <VitrineMotion />
      <PublicNav accueil />

      <main>
        {/* 1. HÉROS — centré (founderos), pastille mono, deux pilules ; dessous, le carrousel des agents de l'agence (en exemple). V6:4900, 4906-4912. */}
        <Hero
          etiquette="Agence IA · PME de 5 à 50 personnes"
          titre={<>Les appels, devis et relances pris en charge. <span>Vous validez.</span></>}
          lede="Presti est l’agence IA des PME où tout repasse par le patron. Nous construisons l’équipe digitale qui prend les appels, prépare les devis et relance, branchée sur vos outils : un humain valide ce qui compte."
          secondaire={{ href: '#tableau', texte: 'Voir le tableau de bord' }}
          carrousel
        />

        {/* 2. SE BRANCHE SUR VOS OUTILS — bandeau défilant (founderos), outils réellement branchables, en texte. */}
        <Bandeau />

        {/* 3. LA CARTE D'AGENT VIVANTE — un appel entrant pris en charge (vocalchat : « What are Voice AI Agents? »). Exemple fictif. */}
        <SceneAppel />

        {/* 4. DOULEURS — une carte, quatre colonnes : appels manqués, devis qui traînent, ressaisies, relances oubliées. */}
        <Douleurs />

        {/* 5. WORKFLOW — de l'entrée au tableau de bord, par la validation humaine (V6:4600-4650, 4908, 5302-5316). */}
        <Flux />

        {/* 6. LE TABLEAU DE BORD QU'ON LIVRE, MONTRÉ EN VRAI — onglets (founderos) : demandes, devis et facturation, relances, stock, agenda. */}
        <section className="vt-blk" id="tableau">
          <div className="vt-c">
            <h2 className="vt-titre c vt-tete vt-rv">Le tableau de bord <span>qu’on vous livre</span></h2>
            <div className="vt-rv"><TableauDeBord ids={['demandes', 'devis', 'relances', 'stock', 'agenda']} prefixe="tb" /></div>
            <p className="vt-note vt-note--c">Simple au début, de plus en plus complet : le tableau de bord grandit avec votre solution.</p>
          </div>
        </section>

        {/* 7. L'IA FACE À UNE EMBAUCHE CLASSIQUE — « L'IA complète l'humain » (V6:4902-4912). */}
        <Comparatif />

        {/* 8. SOLUTIONS — par métier ET par niveau : entrée, offre phare, gestion commerciale, complément, sur mesure. Sans prix. */}
        <section className="vt-blk" id="solutions">
          <div className="vt-c">
            <h2 className="vt-titre c vt-tete vt-rv">Des solutions par métier, <span>du plus simple au plus complet</span></h2>
            <div className="vt-rv"><GammeAgence prefixe="g" /></div>
            <p className="vt-note vt-note--c">Chaque solution est construite pour vous, après un audit. Sur devis, selon votre activité : la formule vous est proposée après un échange.</p>
            <div className="vt-cta" style={{ justifyContent: 'center', marginTop: '1.6rem' }}><Rdv /></div>
          </div>
        </section>

        {/* 9. MÉTHODE — audit, prototype, tests, mise en service, suivi (V4:254). */}
        <Methode />

        {/* 10. FAQ COURTE — mêmes questions que le balisage FAQPage ci-dessus, lues dans lib/faq.ts (la source de /faq). */}
        <FaqBloc liste={FAQ_ACCUEIL} />

        {/* 11. APPEL FINAL — carte à lueur corail, un seul bouton. */}
        <AppelFinal />
      </main>

      <PublicPied accueil />
    </div>
  )
}
