import type { CSSProperties, ReactNode } from 'react'
import Marque from '@/app/Marque'

// Les illustrations de la vitrine sombre (mission M2 de site-presti, 07/12/2026) : les visuels de vocalchat.ai (carrousel d'agents,
// scène d'appel, dessins en points, schéma isométrique, visuels des cartes du flux, icônes en points) refaits en SVG et en CSS, dans
// les couleurs de la landing Presti (jetons .lp de app/globals.css : noir, corail, gris chaud). Correspondance section par section :
// D:/BENJA/Agence-IA/crm-site/agents/site-presti/livrables/correspondance-vocalchat.md.
// Interdits : aucune image générée, aucun visage, aucun logo tiers, aucun montant (décision de Benjamin du 07/12), jamais de violet
// ni de bleu. Les scènes sont des interfaces d'EXEMPLE (personnes et demandes inventées) : elles le disent. Tout est décoratif
// (aria-hidden) sauf ce qui porte du texte utile, et tout est rendu côté serveur : visible sans JavaScript.

/* ---------------------------------------------------------------- points */

/** Bruit déterministe (même rendu serveur et client) pour varier l'éclat des points, comme les dessins en points de vocalchat. */
const bruit = (i: number, j: number, graine: number) => {
  const x = Math.sin(i * 12.9898 + j * 78.233 + graine * 37.719) * 43758.5453
  return x - Math.floor(x)
}
const TONS = {
  gris: ['#3A3733', '#5C5852', '#7A756D', '#9C968C', '#C7C2BA'],
  corail: ['#6E3A28', '#B85C3C', '#D97757', '#E8946F', '#F2B9A0'],
} as const
type Ton = keyof typeof TONS
const teinte = (ton: Ton, v: number) => TONS[ton][Math.min(4, Math.floor(v * 5))]

/** La flèche ↗ en points des boutons (vocalchat l'écrit dans une police matricielle ; ici, neuf points en SVG). */
export function FlecheP() {
  const pts = [[0, 4], [1, 3], [2, 2], [3, 1], [4, 0], [2, 0], [3, 0], [4, 1], [4, 2]]
  return (
    <svg className="vt-fp" viewBox="0 0 10 10" aria-hidden="true">
      {pts.map(([x, y]) => <circle key={`${x}-${y}`} cx={x * 2 + 1} cy={y * 2 + 1} r=".9" />)}
    </svg>
  )
}

/** Les dessins en points (« # » = un point ; le reste = vide). */
export const MOTIFS = {
  question: [
    '..#####..',
    '.#######.',
    '##.....##',
    '##.....##',
    '......##.',
    '.....##..',
    '....##...',
    '....##...',
    '.........',
    '....##...',
    '....##...',
  ],
  sablier: [
    '#########',
    '.#.....#.',
    '.##...##.',
    '..##.##..',
    '...###...',
    '....#....',
    '...#.#...',
    '..#...#..',
    '.#..#..#.',
    '.#.###.#.',
    '#########',
  ],
  horloge: [
    '...#####...',
    '..#.....#..',
    '.#...#...#.',
    '#....#....#',
    '#....#....#',
    '#....###..#',
    '#.........#',
    '#.........#',
    '.#.......#.',
    '..#.....#..',
    '...#####...',
  ],
  bulle: ['.#####.', '#######', '##.#.##', '#######', '.#####.', '.##....', '.#.....'],
  doc: ['####.', '#..##', '#...#', '#.#.#', '#...#', '#####'],
  cycle: ['.###.', '#...#', '#....', '#...#', '.###.'],
  facture: ['#####', '#...#', '#.#.#', '#...#', '#.#.#', '#####'],
  coche: ['....#', '...#.', '#.#..', '.#...', '.....'],
} satisfies Record<string, string[]>
export type Motif = keyof typeof MOTIFS

export function PointsDessin({ motif, ton = 'gris', pas = 26, graine = 1, className }: { motif: Motif; ton?: Ton; pas?: number; graine?: number; className?: string }) {
  const lignes = MOTIFS[motif]
  const l = lignes[0].length * pas, h = lignes.length * pas
  return (
    <svg className={className ? `vt-pd ${className}` : 'vt-pd'} viewBox={`0 0 ${l} ${h}`} width={l} height={h} aria-hidden="true">
      {lignes.flatMap((r, j) => [...r].map((c, i) => (c === '#'
        ? <circle key={`${i}-${j}`} cx={i * pas + pas / 2} cy={j * pas + pas / 2} r={pas * 0.29} fill={teinte(ton, 0.3 + bruit(i, j, graine) * 0.7)} />
        : null)))}
    </svg>
  )
}

/** L'icône en points d'une carte d'offre (vocalchat : 4 × 6 points de nuances de l'accent). `plein` = nombre de points allumés. */
export function IconePoints({ graine, plein = 14 }: { graine: number; plein?: number }) {
  const cellules = Array.from({ length: 24 }, (_, k) => ({ i: k % 4, j: Math.floor(k / 4), v: bruit(k % 4, Math.floor(k / 4), graine) }))
  const seuil = [...cellules].sort((a, b) => b.v - a.v)[Math.max(0, plein - 1)].v
  return (
    <svg className="vt-ip" viewBox="0 0 64 96" aria-hidden="true">
      {cellules.map(({ i, j, v }) => (
        <circle key={`${i}-${j}`} cx={i * 16 + 8} cy={j * 16 + 8} r="5" fill={v >= seuil ? teinte('corail', v) : 'rgba(255,255,255,.07)'} />
      ))}
    </svg>
  )
}

/** Une rangée de points en nuances (appel final, carte « sur mesure »). */
export function RangeePoints({ n = 12, lignes = 1, ton = 'corail', graine = 3 }: { n?: number; lignes?: number; ton?: Ton; graine?: number }) {
  return (
    <svg className="vt-rp" viewBox={`0 0 ${n * 22} ${lignes * 22}`} width={n * 22} height={lignes * 22} aria-hidden="true">
      {Array.from({ length: n * lignes }, (_, k) => {
        const i = k % n, j = Math.floor(k / n), v = bruit(i, j, graine)
        return <circle key={k} cx={i * 22 + 11} cy={j * 22 + 11} r="6" fill={v < 0.18 ? 'rgba(255,255,255,.08)' : teinte(ton, v)} />
      })}
    </svg>
  )
}

/* ---------------------------------------------------------------- icônes (trait) */

const ico = (d: ReactNode) => <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
export const ICONES = {
  lien: ico(<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>),
  mail: ico(<><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>),
  cloche: ico(<><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /></>),
  envoi: ico(<><path d="M21 3 10 14" /><path d="m21 3-7 18-4-7-7-4z" /></>),
  check: ico(<path d="m5 12.5 4.5 4.5L19 7.5" />),
  croix: ico(<path d="M6 6l12 12M18 6 6 18" />),
  gauche: ico(<path d="m15 5-7 7 7 7" />),
  droite: ico(<path d="m9 5 7 7-7 7" />),
}

/* ---------------------------------------------------------------- héros : les cartes d'agents */

/** Les quatre agents du carrousel du héros (à la place des visages de vocalchat). Chaque carte est une petite interface d'exemple. */
export const AGENTS: { id: string; nom: string; corps: ReactNode }[] = [
  {
    id: 'reception', nom: 'Réception des demandes',
    corps: (
      <>
        <div className="vt-ag-t"><b>Demandes</b><span className="vt-ag-tag">Exemple</span></div>
        <ul className="vt-ag-liste">
          <li className="on"><i>MG</i><span><b>Mme Garnier</b><small>Page de contact · 22 h 14</small></span><em className="co">Réponse prête</em></li>
          <li><i>TP</i><span><b>M. Petit</b><small>E-mail · 21 h 02</small></span><em>À relire</em></li>
          <li><i>LT</i><span><b>Les Tilleuls</b><small>Telegram · 18 h 40</small></span><em className="ok">Validée</em></li>
        </ul>
      </>
    ),
  },
  {
    id: 'devis', nom: 'Devis',
    corps: (
      <>
        <div className="vt-ag-t"><b>Devis · chauffe-eau</b><span className="vt-ag-tag">Exemple</span></div>
        <ul className="vt-ag-lignes">
          <li><span>Dépose de l’ancien appareil</span><i style={{ '--l': '38%' } as CSSProperties} /></li>
          <li><span>Fourniture du chauffe-eau</span><i style={{ '--l': '62%' } as CSSProperties} /></li>
          <li><span>Pose et raccordement</span><i style={{ '--l': '48%' } as CSSProperties} /></li>
          <li><span>Mise en service</span><i style={{ '--l': '30%' } as CSSProperties} /></li>
        </ul>
        <div className="vt-ag-pied"><em className="co">Chiffré sur vos tarifs</em><span className="vt-ag-bt">Relire</span></div>
      </>
    ),
  },
  {
    id: 'relances', nom: 'Relances',
    corps: (
      <>
        <div className="vt-ag-t"><b>Relances de la conversation</b><span className="vt-ag-tag">Exemple</span></div>
        <ol className="vt-ag-frise">
          <li className="fait"><i>J+2</i><span>Envoyée</span></li>
          <li className="co"><i>J+5</i><span>Prête</span></li>
          <li><i>J+10</i><span>Prévue</span></li>
        </ol>
        <p className="vt-ag-msg">« Bonjour Madame Garnier, je reviens vers vous au sujet de votre chauffe-eau… »</p>
      </>
    ),
  },
  {
    id: 'facture', nom: 'Facture',
    corps: (
      <>
        <div className="vt-ag-t"><b>Facture</b><span className="vt-ag-tag">Exemple</span></div>
        <ol className="vt-ag-etapes">
          <li className="ok"><i>{ICONES.check}</i>Devis accepté</li>
          <li className="co"><i>{ICONES.check}</i>Facture créée en un clic</li>
          <li><i />Export Factur-X</li>
        </ol>
        <div className="vt-ag-pied"><em>Depuis le devis, rien à recopier</em></div>
      </>
    ),
  },
]

/* ---------------------------------------------------------------- bénéfices : le schéma isométrique */

const TUILES: { x: number; y: number; l?: number; nom: string; motif: Motif; fort?: boolean }[] = [
  { x: 30, y: 250, nom: 'Demande', motif: 'bulle' },
  { x: 250, y: 40, nom: 'Devis', motif: 'doc', fort: true },
  { x: 470, y: 40, nom: 'Relance', motif: 'cycle' },
  { x: 250, y: 290, l: 330, nom: 'Facture', motif: 'facture' },
  { x: 470, y: 520, nom: 'Encaissé', motif: 'coche' },
]

/** Le schéma isométrique de cartes reliées (vocalchat : « Perfect workflow »), très pâle, décoratif. */
export function Isometrique() {
  return (
    <div className="vt-iso" aria-hidden="true">
      <div className="vt-iso-plan">
        <svg className="vt-iso-liens" viewBox="0 0 700 700">
          <path d="M105 250 C105 150 180 115 250 115" />
          <path d="M400 115 H470" />
          <path d="M545 190 C545 240 500 260 470 290" />
          <path d="M180 325 H250" />
          <path d="M545 440 V520" />
        </svg>
        {TUILES.map((t) => (
          <div key={t.nom} className={`vt-iso-tuile${t.fort ? ' fort' : ''}`} style={{ left: t.x, top: t.y, width: t.l ?? 150 }}>
            <div className="vt-iso-in"><PointsDessin motif={t.motif} ton={t.fort ? 'corail' : 'gris'} pas={9} graine={t.x} /></div>
            <span className="vt-iso-l">{t.nom}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- flux : les visuels des quatre cartes */

/** 1. La demande arrive : les entrées réellement ouvertes, reliées à Presti. */
export function VisuelCanaux({ canaux }: { canaux: string[] }) {
  return (
    <div className="vt-vis vt-vis-canaux" aria-hidden="true">
      <div className="vt-vis-rang">
        <span className="vt-tuile">{ICONES.lien}</span>
        <span className="vt-fil" />
        <span className="vt-tuile vt-tuile--marque"><Marque size={34} /></span>
        <span className="vt-fil vt-fil--d" />
        <span className="vt-tuile">{ICONES.mail}</span>
      </div>
      <div className="vt-vis-puces">{canaux.map((c) => <span key={c}>{c}</span>)}</div>
    </div>
  )
}

/** 2. Presti prépare : un arbre qui part de « Réponse prête ». */
export function VisuelPrepare() {
  return (
    <div className="vt-vis vt-vis-arbre" aria-hidden="true">
      <span className="vt-vis-chip"><i className="vt-pouls" />Réponse prête</span>
      <svg viewBox="0 0 300 60" preserveAspectRatio="none"><path d="M150 0 V28 M40 60 V28 H260 V60 M150 28 V60" /></svg>
      <div className="vt-vis-trois">
        <span><PointsDessin motif="bulle" pas={6} graine={2} />Réponse</span>
        <span><PointsDessin motif="question" pas={4} graine={5} />Questions</span>
        <span className="fort"><PointsDessin motif="doc" ton="corail" pas={6} graine={7} />Devis</span>
      </div>
    </div>
  )
}

/** 3. Vous validez, ou ça part seul : les deux réglages, et l'état « validé » (le seul vert de la page). */
export function VisuelValide({ studio, signature }: { studio: string; signature: string }) {
  return (
    <div className="vt-vis vt-vis-valide" aria-hidden="true">
      <div className="vt-vis-ligne"><b>{studio}</b><span>Vous validez</span><em className="vt-vis-bt">Valider</em></div>
      <div className="vt-vis-ligne"><b>{signature}</b><span>Part seul</span><em className="vt-inter"><i /></em></div>
      <span className="vt-vis-ok"><i>{ICONES.check}</i>Validé</span>
    </div>
  )
}

/** 4. Suivi, relances, facture : la carte de relance à bord lumineux, sur une pile. */
export function VisuelSuivi() {
  return (
    <div className="vt-vis vt-vis-suivi" aria-hidden="true">
      <div className="vt-pile">
        <div className="vt-pile-av">
          <span className="vt-pile-i"><PointsDessin motif="cycle" ton="corail" pas={7} graine={4} /></span>
          <span><small>Relance de la conversation</small><b>J+2 · prête</b></span>
        </div>
        <ol className="vt-pile-frise"><li className="on">J+2</li><li>J+5</li><li>J+10</li></ol>
      </div>
      <span className="vt-pile-d1" /><span className="vt-pile-d2" />
    </div>
  )
}
