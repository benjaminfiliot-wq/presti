import '@/app/globals.css'
import '@/app/vitrine.css'
import PublicPied from '@/app/PublicPied'
import PublicNav from '@/app/PublicNav'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import VitrineMotion from '@/app/VitrineMotion'
import OffreEntreprise from '@/app/OffreEntreprise'
import { PLANS, ESSAI_JOURS, offreMinimale } from '@/lib/plans'
import { FAQ } from '@/lib/faq'
import { beneficesVisibles, canauxOuverts, offreDe, pointsDe, pointsEnPlus } from '@/lib/vitrine'
import { LIEN_RDV, attributsRdv } from '@/lib/rdvEntreprise'

// La vitrine de Presti, refaite le 07/12/2026 (mission M1 de site-presti) d'après la structure et le rythme de vocalchat.ai
// (relevé : D:/BENJA/Agence-IA/crm-site/agents/site-presti/livrables/reference-vocalchat.md), avec la charte Presti en clair :
// fond blanc, un seul accent (le corail), boutons sombres (additif de Benjamin du 07/12). Neuf blocs au plus (M1, étape 2).
// AUCUN prix : ni montant, ni grille, ni JSON-LD `offers.price` (décision de Benjamin du 07/12). On propose, on s'adapte :
// l'outil s'essaie gratuitement, le sur-mesure commence par « Parlons de votre activité » (lib/rdvEntreprise.ts).
// Chaque texte qui annonce une capacité la lit dans lib/plans.ts et lib/flags.ts (lib/vitrine.ts) ; la grille complète des offres,
// le comparatif des logiciels et le formulaire de maquette vivent sur /offres.

const TITRE = 'Presti : vos demandes, devis, relances et factures, préparés pour vous'
const DESCRIPTION = 'Presti prépare la réponse à chaque demande, le devis sur vos tarifs, les relances et la facture. Essai gratuit, ou parlons de votre activité.'

// Google Search Console : la balise de vérification n'est posée QUE sur la landing — jamais sur
// /site ni /p, qui vivent sur le domaine de l'artisan (marque blanche).
export const metadata: Metadata = {
  title: { absolute: TITRE },
  description: DESCRIPTION,
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
}

const STUDIO = PLANS.studio.label
const SIGNATURE = PLANS.signature.label
// L'offre qui fait partir seule la réponse se lit dans lib/plans.ts (capacité `plateforme.ia.auto`), jamais recopiée.
const OFFRE_AUTO = (() => { const o = offreMinimale('plateforme.ia.auto'); return o ? PLANS[o].label : SIGNATURE })()

// La FAQ courte de l'accueil : un sous-ensemble de lib/faq.ts, la même source que /faq. Le balisage FAQPage reprend EXACTEMENT
// les questions affichées (règle « FAQ visible = FAQ JSON-LD »).
const QUESTIONS_ACCUEIL = ['Qu’est-ce que Presti ?', 'Combien ça coûte ?', 'Puis-je essayer gratuitement ?', 'Et pour une entreprise de plusieurs personnes ?', 'Est-ce que mes données sont en sécurité ?', 'Les devis générés sont-ils valables ?']
const FAQ_ACCUEIL = QUESTIONS_ACCUEIL.map((q) => FAQ.find((f) => f.question === q)).filter((f): f is (typeof FAQ)[number] => !!f)

const json = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')

/* Icônes SVG (trait) — jamais d'emoji comme icône. */
const ico = (d: ReactNode) => <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
const I = {
  message: ico(<><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z" /></>),
  devis: ico(<><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" /><path d="M8 13h8M8 17h5" /></>),
  relance: ico(<><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" /><path d="M3 21v-5h5" /></>),
  check: ico(<path d="m5 12.5 4.5 4.5L19 7.5" />),
  croix: ico(<path d="M6 6l12 12M18 6 6 18" />),
  fleche: ico(<><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>),
}

// Les trois douleurs (M1, étape 2.3) : sans chiffre, dites comme l'artisan les vit.
const DOULEURS = [
  { titre: 'Les demandes et les appels perdus', texte: 'Le client écrit pendant que vous êtes sur un toit. Sans réponse, il contacte le suivant.' },
  { titre: 'Les devis qui traînent', texte: 'Le devis se tape le soir, après le chantier. Pendant ce temps, le client compare.', fort: true },
  { titre: 'Les factures et les relances', texte: 'Relancer un devis ou un impayé, c’est la tâche qu’on repousse toujours.' },
]

// Le comparatif honnête (M1, étape 2.6) : des critères vérifiables dans le code, aucun chiffre, aucun coût.
const COMPARATIF: { presti: string; autre: string }[] = [
  { presti: 'Une réponse préparée à chaque demande, même le soir et le week-end', autre: 'Les demandes du soir attendent le lendemain' },
  { presti: 'Le devis chiffré sur vos tarifs, que vous relisez', autre: 'Le devis tapé ligne par ligne, après le chantier' },
  { presti: `Les relances J+2, J+5 et J+10 préparées, envoyées seules avec ${SIGNATURE}`, autre: 'Les relances dépendent de la mémoire de chacun' },
  { presti: 'La facture créée depuis le devis accepté, en un clic', autre: 'Le devis recopié dans la facture' },
  { presti: 'Vous choisissez ce qui part seul ; jamais un prix estimé ni un paiement sans vous', autre: 'Chaque message reste à écrire, chaque relance à penser' },
]

export default function Home() {
  const canaux = canauxOuverts()
  const benefices = beneficesVisibles()
  return (
    <div className="vt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_ACCUEIL.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.reponse } })),
      }) }} />
      {/* Aucun `offers` : pas de prix public, même à zéro (décision du 07/12). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Presti',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: 'https://prestiapp.fr',
        description: DESCRIPTION,
        provider: { '@type': 'Organization', name: 'Presti', url: 'https://prestiapp.fr' },
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json({
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Organization', '@id': 'https://prestiapp.fr/#org', name: 'Presti', url: 'https://prestiapp.fr', logo: { '@type': 'ImageObject', url: 'https://prestiapp.fr/marque/presti-icone-512.png', width: 512, height: 512 } },
          { '@type': 'WebSite', '@id': 'https://prestiapp.fr/#site', url: 'https://prestiapp.fr', name: 'Presti', inLanguage: 'fr-FR', publisher: { '@id': 'https://prestiapp.fr/#org' } },
        ],
      }) }} />

      <VitrineMotion />
      <PublicNav accueil />

      <main>
        {/* 1. HÉROS — le résultat pour l'artisan, deux portes : essayer l'outil, ou parler de son activité. */}
        <section className="vt-heros">
          <div className="vt-c vt-heros-grille">
            <div>
              <span className="vt-pastille"><i aria-hidden="true" />Pour les artisans du bâtiment et les petites entreprises</span>
              <h1>Le premier qui répond <span>décroche le chantier.</span></h1>
            </div>
            <div className="vt-heros-droite">
              <p className="vt-lede">Presti prépare la réponse à chaque demande, le devis sur vos tarifs, les relances et la facture. Avec {STUDIO}, vous validez d’un clic ; avec {OFFRE_AUTO}, tout part seul, sans jamais un prix estimé ni un paiement sans vous.</p>
              <div className="vt-cta">
                <a className="vt-btn vt-btn--lg" href="/signup">Essayer gratuitement</a>
                <a className="vt-btn vt-btn--clair vt-btn--lg" href={LIEN_RDV} {...attributsRdv} data-rdv>Parlons de votre activité<span className="vt-fl">{I.fleche}</span></a>
              </div>
              <p className="vt-confiance">Essai gratuit, sans carte bancaire, sans engagement.</p>
            </div>
          </div>
        </section>

        {/* 2. LA SCÈNE — une demande arrive, Presti la traite (façon carte d'agent de vocalchat). Interface dessinée en code, marquée
            « Exemple » : la personne et la demande sont inventées. Aucun montant. */}
        <section className="vt-blk vt-scene-blk" id="exemple" aria-labelledby="scene-titre">
          <div className="vt-c">
            <h2 id="scene-titre" className="vt-titre c vt-rv">Une demande arrive. Presti s’en occupe.</h2>
            <div className="vt-scene vt-rvk" aria-label="Exemple : une demande de client traitée par Presti">
              <div className="vt-appel">
                <span className="vt-appel-av" aria-hidden="true">MG</span>
                <span><small>Nouvelle demande · 22 h 14</small><b>Mme Garnier</b></span>
                <span className="vt-tag">Exemple</span>
              </div>
              <span className="vt-trait" aria-hidden="true" />
              <div className="vt-bulle">
                <p className="vt-bulle-client">« Bonjour, mon chauffe-eau ne chauffe plus depuis hier soir. Vous pouvez passer cette semaine ? »</p>
                <div className="vt-bulle-rep">
                  <span className="vt-bulle-k">Réponse préparée par Presti, dans votre ton</span>
                  <p>Bonjour Madame Garnier, merci pour votre message. Pour préparer mon passage : de quelle marque est votre chauffe-eau, et quelle est sa capacité ?</p>
                </div>
              </div>
              <span className="vt-trait" aria-hidden="true" />
              <ul className="vt-suite">
                <li><span className="vt-suite-i">{I.devis}</span>Devis préparé sur vos tarifs, à relire</li>
                <li><span className="vt-suite-i">{I.relance}</span>Relances J+2, J+5, J+10 préparées</li>
                <li className="vt-suite--ok"><span className="vt-suite-i">{I.check}</span>Validé d’un clic, ou envoyé seul avec {OFFRE_AUTO}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 3. TROIS DOULEURS — la seule grande carte sombre de la page (rythme de vocalchat). */}
        <section className="vt-blk" id="douleurs">
          <div className="vt-c">
            <div className="vt-nuit vt-rv">
              <span className="vt-pastille vt-pastille--nuit">Ce qui fait perdre des chantiers</span>
              <ul className="vt-douleurs">
                {DOULEURS.map((d) => (
                  <li key={d.titre} className={d.fort ? 'fort' : undefined}>
                    <b>{d.titre}</b>
                    <p>{d.texte}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. COMMENT ÇA MARCHE — quatre étapes en cartes 2 × 2. Les canaux nommés sont seulement ceux dont le drapeau est levé. */}
        <section className="vt-blk" id="comment">
          <div className="vt-c">
            <div className="vt-tete c vt-rv">
              <h2 className="vt-titre">Comment ça marche</h2>
              <p>Quatre temps, de la demande à la facture. Vous gardez la main sur ce qui compte.</p>
            </div>
            <ol className="vt-etapes vt-rvk">
              <li className="vt-etape">
                <span className="vt-etape-n">01</span>
                <h3>La demande arrive</h3>
                <ul className="vt-puces">{canaux.map((c) => <li key={c}>{c}</li>)}</ul>
                <p className="vt-note">La page de contact et la boîte branchée commencent avec {PLANS.studio.label}.</p>
              </li>
              <li className="vt-etape">
                <span className="vt-etape-n">02</span>
                <h3>Presti prépare</h3>
                <p>La réponse dans votre ton, qui pose les questions qui manquent, sans inventer de prix ni de créneau. Puis le devis chiffré sur vos tarifs.</p>
              </li>
              <li className="vt-etape">
                <span className="vt-etape-n">03</span>
                <h3>Vous validez, ou ça part seul</h3>
                <p>Avec {STUDIO}, rien ne part sans votre clic. Avec {SIGNATURE}, la réponse et les relances partent seules, jour et nuit. Jamais un prix estimé, jamais un paiement sans vous.</p>
              </li>
              <li className="vt-etape">
                <span className="vt-etape-n">04</span>
                <h3>Suivi, relances, facture</h3>
                <p>Les relances à J+2, J+5 et J+10 après la réponse, la facture en un clic quand le devis est accepté, et vos chiffres à jour.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* 5. BÉNÉFICES — façon « Perfect workflow » : seulement des capacités vraies, chacune avec l'offre qui l'ouvre (lue dans lib/plans.ts). */}
        <section className="vt-blk vt-blk--doux" id="fonctionnalites">
          <div className="vt-c vt-benef">
            <div className="vt-tete vt-rv">
              <h2 className="vt-titre">Tout ce qui suit la demande, au même endroit.</h2>
              <p>Ce que Presti fait aujourd’hui, rien de plus. Chaque ligne dit à partir de quelle offre.</p>
            </div>
            <ul className="vt-benef-liste vt-rvk">
              {benefices.map((b) => (
                <li key={b.titre}>
                  <span className="vt-benef-o">{offreDe(b.capacites)}</span>
                  <b>{b.titre}</b>
                  <p>{b.texte}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. COMPARATIF HONNÊTE — deux colonnes, cochées / barrées, sur des critères vérifiables, sans chiffre ni coût. */}
        <section className="vt-blk" id="comparatif">
          <div className="vt-c">
            <div className="vt-tete vt-tete--ligne vt-rv">
              <h2 className="vt-titre">Presti, <span className="vt-vs">ou</span> tout faire soi-même.</h2>
              <p>Seul ou avec un secrétariat, tout repose sur le temps qu’il reste après le chantier.</p>
            </div>
            <div className="vt-cmp vt-rv">
              <div className="vt-cmp-col vt-cmp-col--presti">
                <span className="vt-cmp-t">Avec Presti</span>
                <ul>{COMPARATIF.map((l) => <li key={l.presti}><span className="vt-cmp-i">{I.check}</span>{l.presti}</li>)}</ul>
              </div>
              <div className="vt-cmp-col">
                <span className="vt-cmp-t">Seul ou avec un secrétariat</span>
                <ul>{COMPARATIF.map((l) => <li key={l.autre}><span className="vt-cmp-i">{I.croix}</span>{l.autre}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        {/* 7. NOS OFFRES, SANS PRIX — deux paliers. L'identifiant reste « tarifs » : la barre et le pied y renvoient (/#tarifs). */}
        <section className="vt-blk" id="tarifs">
          <div className="vt-c">
            <div className="vt-tete c vt-rv">
              <h2 className="vt-titre">Nos offres</h2>
              <p>L’outil pour l’artisan qui veut gagner du temps tout de suite ; le système sur mesure pour l’entreprise qui veut aller plus loin. Le tarif dépend de votre activité : il vous est présenté avant tout engagement.</p>
            </div>

            <div className="vt-palier vt-rv">
              <div className="vt-palier-tete">
                <span className="vt-pastille">Palier 1 · L’outil</span>
                <h3 className="vt-palier-titre">PrestiApp, <span>l’outil</span></h3>
              </div>
              <div className="vt-offres vt-rvk">
                <div className="vt-offre">
                  <b className="vt-offre-nom">{PLANS.gratuit.label}</b>
                  <p className="vt-offre-acc">{PLANS.gratuit.accroche}</p>
                  <ul className="vt-coches">{pointsDe('gratuit').map((t) => <li key={t}>{t}</li>)}</ul>
                  <a className="vt-btn vt-btn--clair" href="/signup">Essayer gratuitement</a>
                </div>
                <div className="vt-offre vt-offre--fort">
                  <span className="vt-offre-essai">{ESSAI_JOURS.studio} jours d’essai, sans carte</span>
                  <b className="vt-offre-nom">{STUDIO}</b>
                  <p className="vt-offre-acc">{PLANS.studio.accroche}</p>
                  <ul className="vt-coches">{pointsEnPlus('studio', 'gratuit').map((t) => <li key={t}>{t}</li>)}</ul>
                  <a className="vt-btn" href="/signup">Essayer gratuitement</a>
                </div>
                <div className="vt-offre">
                  <span className="vt-offre-essai">{ESSAI_JOURS.signature} jours d’essai, sans carte</span>
                  <b className="vt-offre-nom">{SIGNATURE}</b>
                  <p className="vt-offre-acc">{PLANS.signature.accroche}</p>
                  <p className="vt-offre-plus">Tout {STUDIO}, et :</p>
                  <ul className="vt-coches">{pointsEnPlus('signature', 'studio').map((t) => <li key={t}>{t}</li>)}</ul>
                  <a className="vt-btn vt-btn--clair" href="/signup">Essayer gratuitement</a>
                </div>
              </div>
              <p className="vt-offres-bas"><a className="vt-lien" href="/offres">Tout ce qui est inclus, ligne par ligne</a></p>
            </div>

            <div className="vt-palier vt-rv">
              <OffreEntreprise variante="lp" />
            </div>
          </div>
        </section>

        {/* 8. FAQ COURTE — mêmes questions que le balisage FAQPage ci-dessus, lues dans lib/faq.ts (la source de /faq). */}
        <section className="vt-blk vt-blk--doux" id="questions">
          <div className="vt-c vt-c--etroit">
            <h2 className="vt-titre c vt-rv">Les questions qu’on nous pose</h2>
            <div className="vt-faq">
              {FAQ_ACCUEIL.map((f) => (
                <details className="vt-q" key={f.question}>
                  <summary>{f.question}<i aria-hidden="true" /></summary>
                  <div className="vt-q-r">{f.reponse}</div>
                </details>
              ))}
            </div>
            <p className="vt-faq-plus"><a className="vt-lien" href="/faq">Toutes les questions</a></p>
          </div>
        </section>

        {/* 9. APPEL FINAL — deux portes, comme le héros. Carte claire au corail pâle : la carte des douleurs reste la seule sombre. */}
        <section className="vt-blk">
          <div className="vt-c">
            <div className="vt-final vt-rv">
              <h2>Parlons de votre activité.</h2>
              <p>Essayez l’outil gratuitement, ou prenez rendez-vous : nous regardons ensemble ce qui vous fait perdre du temps, et nous vous proposons la formule adaptée.</p>
              <div className="vt-cta">
                <a className="vt-btn vt-btn--lg" href="/signup">Essayer gratuitement</a>
                <a className="vt-btn vt-btn--clair vt-btn--lg" href={LIEN_RDV} {...attributsRdv} data-rdv>Parlons de votre activité<span className="vt-fl">{I.fleche}</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicPied accueil />
    </div>
  )
}
