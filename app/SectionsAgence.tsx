import type { ReactNode } from 'react'
import Marque from '@/app/Marque'
import { AGENTS, FlecheP, ICONES, PointsDessin, RangeePoints } from '@/app/VitrineVisuels'
import { COMPARATIF, DOULEURS, FLUX, METHODE } from '@/lib/agence'
import { LIEN_RDV, attributsRdv } from '@/lib/rdvEntreprise'

// Les blocs de la vitrine de l'agence, partagés entre l'accueil et les pages des métiers (mission M5, 08/12/2026). Tous rendus côté
// serveur, visibles sans JavaScript. Structure et rythme : vocalchat.ai (héros, scène d'agent, douleurs en UNE carte, flux 2 × 2,
// comparatif coché/barré, FAQ en cartes, appel final) ; densité et produit montré : founderos.sh (voir app/TableauDeBord.tsx).
// Un seul appel à l'action : « Parlons de votre activité » (LIEN_RDV : Cal.com si NEXT_PUBLIC_CAL_URL est posée, sinon /contact).

export const Rdv = ({ className = 'vt-btn vt-btn--co', children = 'Parlons de votre activité' }: { className?: string; children?: ReactNode }) => (
  <a className={className} href={LIEN_RDV} {...attributsRdv} data-rdv>{children}<FlecheP /></a>
)

/** Le héros, centré (founderos) : pastille mono, titre, phrase, deux boutons pilule, puis (accueil) le carrousel des cartes d'agent. */
export function Hero({ etiquette, titre, lede, secondaire, carrousel = false }: { etiquette: string; titre: ReactNode; lede: string; secondaire: { href: string; texte: string }; carrousel?: boolean }) {
  return (
    <section className="vt-heros">
      <div className="vt-c">
        <div className="vt-heros-tete">
          <span className="vt-etiq vt-etiq--pastille"><i aria-hidden="true" />{etiquette}</span>
          <h1>{titre}</h1>
          <p className="vt-lede">{lede}</p>
          <div className="vt-cta">
            <Rdv />
            <a className="vt-btn vt-btn--ligne" href={secondaire.href}>{secondaire.texte}</a>
          </div>
        </div>
        {carrousel ? (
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
        ) : null}
      </div>
    </section>
  )
}

/** La carte d'agent vivante (vocalchat : « What are Voice AI Agents? ») : un appel entrant, Presti qui décroche, la suite. Exemple fictif. */
export function SceneAppel() {
  const onde = Array.from({ length: 28 }, (_, k) => k)
  return (
    <section className="vt-blk" id="exemple" aria-labelledby="scene-titre">
      <div className="vt-c">
        <h2 id="scene-titre" className="vt-titre c vt-rv">Un appel arrive. <span>Presti décroche.</span></h2>
        <div className="vt-scene vt-live" aria-label="Exemple : un appel entrant pris en charge par Presti">
          <div className="vt-appel vt-b" style={{ '--t': '0s' } as React.CSSProperties}>
            <span className="vt-appel-av" aria-hidden="true">{ICONES.user}</span>
            <span className="vt-appel-t"><small>Appel entrant · Exemple</small><b>Nouveau client</b></span>
            <span className="vt-appel-b vt-appel-b--non" aria-hidden="true">{ICONES.croix}</span>
            <span className="vt-appel-b vt-appel-b--oui" aria-hidden="true">{ICONES.tel}</span>
          </div>
          <span className="vt-trait" aria-hidden="true" />
          <div className="vt-rep vt-b" style={{ '--t': '.5s' } as React.CSSProperties}>
            <div className="vt-rep-tete">
              <span className="vt-rep-av" aria-hidden="true"><Marque size={28} /></span>
              <span className="vt-rep-k"><b>Réceptionniste Presti</b><em><i className="vt-pouls" aria-hidden="true" />Décroche</em></span>
              <span className="vt-onde" aria-hidden="true">{onde.map((k) => <i key={k} style={{ '--k': k } as React.CSSProperties} />)}</span>
            </div>
            <ol className="vt-script">
              <li className="vt-b vt-script-eux" style={{ '--t': '1.1s' } as React.CSSProperties}><small>Le client</small>« Bonjour, mon chauffe-eau fuit depuis ce matin. »</li>
              <li className="vt-b vt-script-ia" style={{ '--t': '2s' } as React.CSSProperties}><small>Presti</small>« Je prends votre demande. Quelle est la marque de l’appareil, et quelle est sa capacité ? »</li>
              <li className="vt-b vt-script-eux" style={{ '--t': '2.9s' } as React.CSSProperties}><small>Le client</small>« C’est un 200 litres, installé il y a dix ans. »</li>
              <li className="vt-b vt-script-ia" style={{ '--t': '3.8s' } as React.CSSProperties}><small>Presti</small>« Merci. Une personne de l’équipe vous rappelle dans la journée. »</li>
            </ol>
          </div>
          <span className="vt-trait" aria-hidden="true" />
          <div className="vt-suites vt-b" style={{ '--t': '4.6s' } as React.CSSProperties}>
            <span className="vt-suite">{ICONES.check}Demande qualifiée et transmise à l’équipe</span>
            <span className="vt-suite">{ICONES.check}Devis préparé, à valider par un humain</span>
          </div>
        </div>
        <p className="vt-note vt-note--c">Exemple : le client, l’appel et la demande sont inventés.</p>
      </div>
    </section>
  )
}

/** Les douleurs en UNE carte (48 px), quatre colonnes, la première mise en avant (« Missed calls = missed revenue »). */
export function Douleurs({ liste = DOULEURS, pastille = 'Ce que ça vous coûte aujourd’hui', titreCache }: { liste?: { titre: string; texte: string; motif?: 'question' | 'sablier' | 'doc' | 'horloge'; fort?: boolean }[]; pastille?: string; titreCache?: string }) {
  const motifs = ['question', 'sablier', 'doc', 'horloge'] as const
  return (
    <section className="vt-blk" id="douleurs">
      <div className="vt-c">
        {titreCache ? <h2 className="sr-only">{titreCache}</h2> : null}
        <div className="vt-nuit vt-rv">
          <span className="vt-pastille">{pastille}<FlecheP /></span>
          <ul className="vt-douleurs">
            {liste.map((d, k) => (
              <li key={d.titre} className={k === 0 ? 'fort' : undefined}>
                <span className="vt-douleur-n" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span>
                <h3>{d.titre}</h3>
                <p>{d.texte}</p>
                <PointsDessin motif={d.motif ?? motifs[k % 4]} ton={k === 0 ? 'corail' : 'gris'} pas={26} graine={k + 2} />
                {k === 0 ? <a className="vt-btn" href="#comment">Voir comment<FlecheP /></a> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Le flux 2 × 2 : de l'entrée au tableau de bord, en passant par la validation humaine (V6:4600-4650, 4908, 5302-5316). */
export function Flux() {
  const canaux = ['Téléphone', 'Formulaire', 'E-mail', 'WhatsApp']
  return (
    <section className="vt-blk" id="comment">
      <div className="vt-c">
        <h2 className="vt-titre c vt-tete vt-rv">De la demande au tableau de bord</h2>
        <ol className="vt-etapes vt-rvk">
          <li className="vt-etape">
            <div className="vt-vis vt-vis-canaux" aria-hidden="true">
              <div className="vt-vis-rang"><span className="vt-tuile">{ICONES.tel}</span><span className="vt-fil" /><span className="vt-tuile vt-tuile--marque"><Marque size={34} /></span><span className="vt-fil vt-fil--d" /><span className="vt-tuile">{ICONES.mail}</span></div>
              <div className="vt-vis-puces">{canaux.map((c) => <span key={c}>{c}</span>)}</div>
            </div>
            <div><span className="vt-etiq">Étape 01</span><h3>{FLUX[0].titre}</h3><p>{FLUX[0].texte}</p></div>
          </li>
          <li className="vt-etape">
            <div className="vt-vis vt-vis-arbre" aria-hidden="true">
              <span className="vt-vis-chip"><i className="vt-pouls" />Demande qualifiée</span>
              <svg viewBox="0 0 300 60" preserveAspectRatio="none"><path d="M150 0 V28 M40 60 V28 H260 V60 M150 28 V60" /></svg>
              <div className="vt-vis-trois">
                <span><PointsDessin motif="bulle" pas={6} graine={2} />Réponse</span>
                <span><PointsDessin motif="question" pas={4} graine={5} />Questions</span>
                <span className="fort"><PointsDessin motif="doc" ton="corail" pas={6} graine={7} />Devis</span>
              </div>
            </div>
            <div><span className="vt-etiq">Étape 02</span><h3>{FLUX[1].titre}</h3><p>{FLUX[1].texte}</p></div>
          </li>
          <li className="vt-etape">
            <div className="vt-vis vt-vis-valide" aria-hidden="true">
              <div className="vt-vis-ligne"><b>Devis</b><span>Préparé par l’IA</span><em className="vt-vis-bt">Valider</em></div>
              <div className="vt-vis-ligne"><b>Cas complexe</b><span>Passé à l’équipe</span><em className="vt-inter"><i /></em></div>
              <span className="vt-vis-ok"><i>{ICONES.check}</i>Validé par un humain</span>
            </div>
            <div><span className="vt-etiq">Étape 03</span><h3>{FLUX[2].titre}</h3><p>{FLUX[2].texte}</p></div>
          </li>
          <li className="vt-etape">
            <div className="vt-vis vt-vis-suivi" aria-hidden="true">
              <div className="vt-pile">
                <div className="vt-pile-av"><span className="vt-pile-i"><PointsDessin motif="cycle" ton="corail" pas={7} graine={4} /></span><span><small>Tableau de bord</small><b>Tout au même endroit</b></span></div>
                <ol className="vt-pile-frise"><li className="on">Demandes</li><li>Devis</li><li>Relances</li></ol>
              </div>
              <span className="vt-pile-d1" /><span className="vt-pile-d2" />
            </div>
            <div><span className="vt-etiq">Étape 04</span><h3>{FLUX[3].titre}</h3><p>{FLUX[3].texte}</p></div>
          </li>
        </ol>
      </div>
    </section>
  )
}

/** « L'IA complète l'humain » : colonne Presti cochée, colonne embauche classique barrée (vocalchat : « vs. Traditional Hiring »). Aucun chiffre ni coût. */
export function Comparatif() {
  return (
    <section className="vt-blk" id="comparatif">
      <div className="vt-c">
        <div className="vt-cmp-tete vt-rv">
          <h2 className="vt-titre">Presti <span className="vt-vs">vs.</span><br />une embauche de plus</h2>
          <Rdv className="vt-btn vt-btn--ligne" />
        </div>
        <div className="vt-cmp vt-rv">
          <div className="vt-cmp-col vt-cmp-col--presti">
            <span className="vt-cmp-marque"><Marque size={26} />Presti</span>
            <ul>{COMPARATIF.map((l) => <li key={l.presti}><span className="vt-cmp-i">{ICONES.check}</span>{l.presti}</li>)}</ul>
          </div>
          <div className="vt-cmp-col">
            <span className="vt-cmp-t">Une embauche classique</span>
            <ul>{COMPARATIF.map((l) => <li key={l.autre}><span className="vt-cmp-i">{ICONES.croix}</span>{l.autre}</li>)}</ul>
          </div>
        </div>
        <p className="vt-note vt-note--c">Presti complète votre équipe, il ne remplace personne : quand la demande sort du cadre, elle passe à une personne.</p>
      </div>
    </section>
  )
}

/** La méthode en cinq temps (V4:254, V6:6534). */
export function Methode({ titre = 'Une méthode en cinq temps' }: { titre?: string }) {
  return (
    <section className="vt-blk" id="methode">
      <div className="vt-c">
        <h2 className="vt-titre c vt-tete vt-rv">{titre}</h2>
        <ol className="vt-methode vt-rvk">
          {METHODE.map((m, k) => (
            <li key={m.titre}>
              <span className="vt-etiq">{String(k + 1).padStart(2, '0')}</span>
              <h3>{m.titre}</h3>
              <p>{m.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** La FAQ en cartes accordéon. Le balisage FAQPage de la page reprend EXACTEMENT ces questions (règle « FAQ visible = FAQ JSON-LD »). */
export function FaqBloc({ liste, titre = 'Les questions qu’on nous pose', plus = true }: { liste: { question: string; reponse: string }[]; titre?: string; plus?: boolean }) {
  return (
    <section className="vt-blk" id="questions">
      <div className="vt-c">
        <h2 className="vt-titre c vt-rv">{titre}</h2>
        <div className="vt-faq">
          {liste.map((f) => (
            <details className="vt-q" key={f.question}>
              <summary>{f.question}<i aria-hidden="true" /></summary>
              <div className="vt-q-r">{f.reponse}</div>
            </details>
          ))}
        </div>
        {plus ? <p className="vt-faq-plus"><a className="vt-lien" href="/faq">Toutes les questions</a></p> : null}
      </div>
    </section>
  )
}

/** L'appel final (vocalchat : « Let's talk. Book a free consultation ») : carte à lueur corail, un seul bouton. */
export function AppelFinal() {
  return (
    <section className="vt-blk" id="contact-final">
      <div className="vt-c">
        <div className="vt-final vt-rv">
          <PointsDessin motif="bulle" pas={7} graine={9} />
          <h2><span>Parlons.</span><br />De votre activité, de votre besoin.</h2>
          <p>Un échange de trente minutes : votre métier, vos outils, ce qui vous fait perdre du temps. Nous vous proposons ensuite une solution adaptée.</p>
          <RangeePoints n={12} />
          <div className="vt-cta"><Rdv className="vt-btn vt-btn--lg" /></div>
        </div>
      </div>
    </section>
  )
}

/** Fil d'Ariane des pages internes : visuel + BreadcrumbList (comme app/Breadcrumb.tsx, sans dépendre de globals.css). */
export function Fil({ label, path }: { label: string; path: string }) {
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://prestiapp.fr' },
      { '@type': 'ListItem', position: 2, name: label, item: `https://prestiapp.fr${path}` },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <nav aria-label="Fil d'Ariane" className="vt-fil-ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><span aria-current="page">{label}</span></nav>
    </>
  )
}

export const jsonLd = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')
