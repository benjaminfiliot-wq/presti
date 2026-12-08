import '@/app/vitrine-socle.css'
import '@/app/vitrine.css'
import PublicPied from '@/app/PublicPied'
import PublicNav from '@/app/PublicNav'
import type { Metadata } from 'next'
import Marque from '@/app/Marque'
import VitrineMotion from '@/app/VitrineMotion'
import OffreEntreprise from '@/app/OffreEntreprise'
import { AGENTS, FlecheP, ICONES, IconePoints, Isometrique, PointsDessin, RangeePoints, VisuelCanaux, VisuelPrepare, VisuelSuivi, VisuelValide } from '@/app/VitrineVisuels'
import { PLANS, ESSAI_JOURS, offreMinimale } from '@/lib/plans'
import { FAQ } from '@/lib/faq'
import { beneficesVisibles, canauxCourts, pointsCourts } from '@/lib/vitrine'
import { LIEN_RDV, attributsRdv } from '@/lib/rdvEntreprise'

// La vitrine de Presti, refaite le 07/12/2026 (mission M2 de site-presti) : les PATTERNS de vocalchat.ai (structure, composants,
// proportions, illustrations, mouvement) dans les COULEURS NOIRES de Presti (correction de Benjamin du 07/12 : le fond clair de M1
// est refusé). Correspondance section par section : D:/BENJA/Agence-IA/crm-site/agents/site-presti/livrables/correspondance-vocalchat.md.
// Ordre de vocalchat : héros + carrousel d'agents → scène « une demande arrive » → douleurs en UNE carte → bénéfices + schéma
// isométrique → flux 2 × 2 → comparatif → offres en cartes → FAQ en cartes → appel final → pied au mot géant.
// AUCUN prix : ni montant, ni grille, ni JSON-LD `offers.price` (décision de Benjamin du 07/12). On propose, on s'adapte :
// l'outil s'essaie gratuitement, le sur-mesure commence par « Parlons de votre activité » (lib/rdvEntreprise.ts).
// Une phrase par carte. Chaque capacité nommée se lit dans lib/plans.ts et lib/flags.ts (lib/vitrine.ts) ; le détail des offres
// vit sur /offres, celui du sur-mesure sur /entreprise.

const TITRE = 'Presti : vos demandes, devis, relances et factures, préparés pour vous'
const DESCRIPTION = 'Presti prépare la réponse à vos demandes, le devis sur vos tarifs, les relances et la facture. Essai gratuit, ou parlons de votre activité.'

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

// Les trois douleurs (PLAN § 4 : demandes et appels perdus, devis qui traînent, factures et relances) : un titre, une phrase,
// un dessin en points. Aucun chiffre.
const DOULEURS = [
  { titre: 'Les demandes perdues', texte: 'Le client écrit pendant que vous êtes sur un toit. Sans réponse, il appelle le suivant.', motif: 'question' as const },
  { titre: 'Les devis qui traînent', texte: 'Le devis se tape le soir, après le chantier. Pendant ce temps, le client compare.', motif: 'sablier' as const, fort: true },
  { titre: 'Les relances oubliées', texte: 'Relancer un devis ou une facture, c’est la tâche qu’on repousse toujours.', motif: 'horloge' as const },
]

// Le comparatif honnête : des critères vérifiables dans le code, aucun chiffre, aucun coût.
const COMPARATIF: { presti: string; autre: string }[] = [
  { presti: 'Une réponse prête, même le soir', autre: 'Les messages du soir attendent' },
  { presti: 'Le devis chiffré sur vos tarifs', autre: 'Le devis tapé ligne par ligne' },
  { presti: 'Les relances J+2, J+5 et J+10', autre: 'Les relances au bon souvenir' },
  { presti: 'La facture depuis le devis, en un clic', autre: 'Le devis recopié dans la facture' },
  { presti: 'Jamais un prix estimé sans vous', autre: 'Tout repose sur votre soirée' },
]

// Les cartes de l'outil (format « Custom AI Solutions » de vocalchat) : icône en points, titre bicolore, une phrase (l'accroche de
// lib/plans.ts), un gros bouton, cinq puces courtes lues dans lib/vitrine.ts (capacités vraies de l'offre). Aucun montant.
const PUCES_ESSAI = [...pointsCourts('gratuit'), `${PLANS.gratuit.creditsMois} crédits offerts`, 'Sans carte bancaire, sans engagement'] // Essai gratuit : crédits offerts
const CARTES: { id: string; nom: string; suite: string; accroche: string; essai?: number; puces: string[]; fort?: boolean; graine: number }[] = [
  { id: 'gratuit', nom: PLANS.gratuit.label, suite: 'gratuit', accroche: PLANS.gratuit.accroche, puces: PUCES_ESSAI, graine: 11 },
  { id: 'studio', nom: STUDIO, suite: ', vous validez', accroche: PLANS.studio.accroche, essai: ESSAI_JOURS.studio, puces: pointsCourts('studio', 'gratuit'), fort: true, graine: 23 },
  { id: 'signature', nom: SIGNATURE, suite: ', tout part seul', accroche: PLANS.signature.accroche, essai: ESSAI_JOURS.signature, puces: pointsCourts('signature', 'studio'), graine: 37 },
]

export default function Home() {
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
        {/* 1. HÉROS — titre à gauche, une phrase et deux boutons à droite ; dessous, le carrousel des agents Presti (à la place des
            visages de vocalchat), en boutons radio + CSS : il marche sans JavaScript, VitrineMotion le fait défiler. */}
        <section className="vt-heros">
          <div className="vt-c">
            <div className="vt-heros-grille">
              <h1>Le premier qui répond <span>décroche le chantier.</span></h1>
              <div className="vt-heros-droite">
                <p className="vt-lede">Presti prépare la réponse à vos demandes, le devis sur vos tarifs, les relances et la facture. Vous validez, ou tout part seul.</p>
                <div className="vt-cta">
                  <a className="vt-btn vt-btn--co" href="/signup">Essayer gratuitement</a>
                  <a className="vt-btn vt-btn--ligne" href={LIEN_RDV} {...attributsRdv} data-rdv>Parlons de votre activité<FlecheP /></a>
                </div>
                <p className="vt-confiance">Essai gratuit, sans carte bancaire, sans engagement.</p>
              </div>
            </div>
            <div className="vt-car" data-carrousel role="group" aria-roledescription="carrousel" aria-label="Les agents de Presti, en exemple">
              {AGENTS.map((a, k) => (
                <input key={a.id} className="vt-car-r" type="radio" name="vt-car" id={`vt-car-${k}`} data-k={k} defaultChecked={k === 0} aria-label={`${k + 1} sur ${AGENTS.length} : ${a.nom}`} />
              ))}
              <div className="vt-car-piste">
                {AGENTS.map((a, k) => (
                  <figure key={a.id} className="vt-agent" data-k={k} style={{ margin: 0 }}>
                    <div className="vt-ag">{a.corps}</div>
                    <figcaption className="vt-agent-nom">Presti<em>{' · '}</em>{a.nom}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="vt-car-nav" aria-hidden="true">
                {AGENTS.map((a, k) => (
                  <span key={a.id} style={{ display: 'contents' }}>
                    <label htmlFor={`vt-car-${(k + AGENTS.length - 1) % AGENTS.length}`} data-pour={k} title="Agent précédent">{ICONES.gauche}</label>
                    <label htmlFor={`vt-car-${(k + 1) % AGENTS.length}`} data-pour={k} title="Agent suivant">{ICONES.droite}</label>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. LA SCÈNE — façon « What are Voice AI Agents? » : pilule de la demande, trait, carte de la réponse (points de saisie),
            trait, pilule du devis. Interface dessinée en code, marquée « Exemple » : la personne et la demande sont inventées. */}
        <section className="vt-blk" id="exemple" aria-labelledby="scene-titre">
          <div className="vt-c">
            <h2 id="scene-titre" className="vt-titre c vt-rv">Une demande arrive. <span>Presti s’en occupe.</span></h2>
            <div className="vt-scene vt-rvk" aria-label="Exemple : une demande de client traitée par Presti">
              <div className="vt-appel">
                <span className="vt-appel-av" aria-hidden="true">MG</span>
                <span className="vt-appel-t"><small>Nouvelle demande · Exemple</small><b>Mme Garnier</b></span>
                <span className="vt-appel-b vt-appel-b--non" aria-hidden="true">{ICONES.croix}</span>
                <span className="vt-appel-b vt-appel-b--oui" aria-hidden="true">{ICONES.envoi}</span>
              </div>
              <span className="vt-trait" aria-hidden="true" />
              <div className="vt-rep">
                <span className="vt-rep-av" aria-hidden="true"><Marque size={30} /></span>
                <div>
                  <span className="vt-rep-k">Réponse préparée par <em>Presti</em></span>
                  <span className="vt-saisie" aria-hidden="true"><i /><i /><i /></span>
                  <p>« Bonjour Madame Garnier, de quelle marque est votre chauffe-eau, et quelle est sa capacité ? »</p>
                </div>
              </div>
              <span className="vt-trait" aria-hidden="true" />
              <span className="vt-suite">{ICONES.check}Devis prêt sur vos tarifs, à relire</span>
            </div>
          </div>
        </section>

        {/* 3. TROIS DOULEURS — UNE grande carte (48 px), la colonne centrale mise en avant, des dessins en points. */}
        <section className="vt-blk" id="douleurs">
          <div className="vt-c">
            <div className="vt-nuit vt-rv">
              <span className="vt-pastille">Ce qui fait perdre des chantiers<FlecheP /></span>
              <ul className="vt-douleurs">
                {DOULEURS.map((d, k) => (
                  <li key={d.titre} className={d.fort ? 'fort' : undefined}>
                    <h3>{d.titre}</h3>
                    <p>{d.texte}</p>
                    <PointsDessin motif={d.motif} ton={d.fort ? 'corail' : 'gris'} pas={30} graine={k + 2} />
                    {d.fort ? <a className="vt-btn" href="#comment">Voir comment<FlecheP /></a> : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. TOUT CE QUI SUIT LA DEMANDE — façon « Perfect workflow » : titre à gauche, les bénéfices vrais en deux colonnes
            (titres de lib/vitrine.ts, filtrés par drapeaux), le schéma isométrique à droite. */}
        <section className="vt-blk" id="fonctionnalites">
          <div className="vt-c vt-benef">
            <div className="vt-benef-g">
              <h2 className="vt-titre vt-rv">Tout ce qui suit la demande, au même endroit.</h2>
              <ul className="vt-benef-liste vt-rvk">
                {benefices.map((b) => (
                  <li key={b.titre}><span className="vt-q4" aria-hidden="true"><i /><i /><i /><i /></span>{b.titre}</li>
                ))}
              </ul>
            </div>
            <Isometrique />
          </div>
        </section>

        {/* 5. COMMENT ÇA MARCHE — façon « Fully automated workflow » : 2 × 2 cartes, un visuel en haut, un titre, une phrase. Les
            entrées nommées sont celles dont le drapeau est levé (lib/vitrine.ts). */}
        <section className="vt-blk" id="comment">
          <div className="vt-c">
            <h2 className="vt-titre c vt-tete vt-rv">Comment ça marche</h2>
            <ol className="vt-etapes vt-rvk">
              <li className="vt-etape">
                <VisuelCanaux canaux={canauxCourts()} />
                <div><h3>La demande arrive</h3><p>Par votre page de contact, votre boîte e-mail ou vos notifications : tout arrive dans Presti.</p></div>
              </li>
              <li className="vt-etape">
                <VisuelPrepare />
                <div><h3>Presti prépare</h3><p>La réponse dans votre ton, les questions qui manquent, puis le devis chiffré sur vos tarifs.</p></div>
              </li>
              <li className="vt-etape">
                <VisuelValide studio={STUDIO} signature={SIGNATURE} />
                <div><h3>Vous validez, ou ça part seul</h3><p>Avec {STUDIO}, rien ne part sans votre clic ; avec {OFFRE_AUTO}, tout part seul.</p></div>
              </li>
              <li className="vt-etape">
                <VisuelSuivi />
                <div><h3>Suivi, relances, facture</h3><p>Les relances à J+2, J+5 et J+10, puis la facture en un clic quand le devis est accepté.</p></div>
              </li>
            </ol>
          </div>
        </section>

        {/* 6. COMPARATIF HONNÊTE — façon « vs. Traditional Hiring » : critères vérifiables, aucun chiffre ni coût. */}
        <section className="vt-blk" id="comparatif">
          <div className="vt-c">
            <div className="vt-cmp-tete vt-rv">
              <h2 className="vt-titre">Presti <span className="vt-vs">vs.</span><br />tout faire soi-même</h2>
              <a className="vt-btn vt-btn--ligne" href={LIEN_RDV} {...attributsRdv} data-rdv>Parlons de votre activité<FlecheP /></a>
            </div>
            <div className="vt-cmp vt-rv">
              <div className="vt-cmp-col vt-cmp-col--presti">
                <span className="vt-cmp-marque"><Marque size={26} />Presti</span>
                <ul>{COMPARATIF.map((l) => <li key={l.presti}><span className="vt-cmp-i">{ICONES.check}</span>{l.presti}</li>)}</ul>
              </div>
              <div className="vt-cmp-col">
                <span className="vt-cmp-t">Tout faire soi-même</span>
                <ul>{COMPARATIF.map((l) => <li key={l.autre}><span className="vt-cmp-i">{ICONES.croix}</span>{l.autre}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        {/* 7. NOS OFFRES, SANS PRIX — façon « Custom AI Solutions » : les cartes de l'outil, puis la carte pleine largeur du
            sur-mesure. L'identifiant reste « tarifs » : la barre et le pied y renvoient (/#tarifs). */}
        <section className="vt-blk" id="tarifs">
          <div className="vt-c">
            <h2 className="vt-titre c vt-tete vt-rv">Nos offres, <span>adaptées à votre activité</span></h2>
            <div className="vt-offres vt-rvk">
              {CARTES.map((c) => (
                <div key={c.id} className={`vt-offre${c.fort ? ' vt-offre--fort' : ''}`}>
                  <div className="vt-offre-haut">
                    <IconePoints graine={c.graine} />
                    <div>
                      <b className="vt-offre-nom"><span>{c.nom}</span>{c.suite.startsWith(',') ? c.suite : ` ${c.suite}`}</b>
                      <p className="vt-offre-acc">{c.accroche}</p>
                      {c.essai ? <span className="vt-offre-essai">{c.essai} jours d’essai gratuit</span> : null}
                    </div>
                  </div>
                  <a className="vt-btn vt-btn--mono" href="/signup">Essayer gratuitement</a>
                  <ul className="vt-coches">{c.puces.map((t) => <li key={t}><span className="vt-cmp-i">{ICONES.check}</span>{t}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="vt-rv"><OffreEntreprise variante="lp" /></div>
            <p className="vt-faq-plus"><a className="vt-lien" href="/offres">Tout ce qui est inclus, ligne par ligne</a></p>
          </div>
        </section>

        {/* 8. FAQ COURTE — mêmes questions que le balisage FAQPage ci-dessus, lues dans lib/faq.ts (la source de /faq). */}
        <section className="vt-blk" id="questions">
          <div className="vt-c">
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

        {/* 9. APPEL FINAL — façon « Let's talk. Book a free consultation » : carte sombre, lueur corail en bas. */}
        <section className="vt-blk">
          <div className="vt-c">
            <div className="vt-final vt-rv">
              <PointsDessin motif="bulle" pas={7} graine={9} />
              <h2><span>Parlons.</span><br />De votre activité, de votre formule.</h2>
              <p>Essayez l’outil gratuitement, ou prenez rendez-vous : nous regardons ensemble ce qui vous fait perdre du temps.</p>
              <RangeePoints n={12} />
              <div className="vt-cta">
                <a className="vt-btn" href={LIEN_RDV} {...attributsRdv} data-rdv>Parlons de votre activité<FlecheP /></a>
                <a className="vt-btn vt-btn--ligne" href="/signup">Essayer gratuitement</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicPied accueil />
    </div>
  )
}
