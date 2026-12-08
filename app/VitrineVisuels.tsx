import type { CSSProperties, ReactNode } from 'react'

// Les illustrations de la vitrine sombre (mission M2 de site-presti, 07/12/2026 ; reprise par M5 le 08/12 pour l'agence IA seule) : les
// visuels de vocalchat.ai (carrousel d'agents, dessins en points, icônes en points) refaits en SVG et en CSS, dans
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
  user: ico(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>),
  tel: ico(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />),
  croix: ico(<path d="M6 6l12 12M18 6 6 18" />),
  gauche: ico(<path d="m15 5-7 7 7 7" />),
  droite: ico(<path d="m9 5 7 7-7 7" />),
}

/* ---------------------------------------------------------------- héros : les cartes d'agents */

/**
 * Les quatre agents du carrousel du héros (à la place des visages de vocalchat) : ce que l'agence construit (V6:4898 réceptionniste
 * vocale ; V6:4968 devis avec règles de calcul et validation humaine ; V6:4966 relance des devis). Chaque carte est une petite interface
 * d'EXEMPLE : demandes et noms inventés, aucun montant.
 */
export const AGENTS: { id: string; nom: string; corps: ReactNode }[] = [
  {
    id: 'appels', nom: 'Réceptionniste vocale',
    corps: (
      <>
        <div className="vt-ag-t"><b>Appels</b><span className="vt-ag-tag">Exemple</span></div>
        <ul className="vt-ag-liste">
          <li className="on"><i>18 h</i><span><b>Fuite sur un chauffe-eau</b><small>Appel décroché · 18 h 40</small></span><em className="co">Qualifié</em></li>
          <li><i>17 h</i><span><b>Demande de devis</b><small>Appel décroché · 17 h 02</small></span><em>Rappel prévu</em></li>
          <li><i>11 h</i><span><b>Prise de rendez-vous</b><small>Appel décroché · 11 h 20</small></span><em className="ok">Validé</em></li>
        </ul>
      </>
    ),
  },
  {
    id: 'demandes', nom: 'Demandes écrites',
    corps: (
      <>
        <div className="vt-ag-t"><b>Demandes</b><span className="vt-ag-tag">Exemple</span></div>
        <ul className="vt-ag-liste">
          <li className="on"><i>MAIL</i><span><b>Rénovation d’une salle de bain</b><small>E-mail · 17 h 12</small></span><em className="co">Réponse prête</em></li>
          <li><i>WA</i><span><b>Volet roulant en panne</b><small>WhatsApp · 16 h 05</small></span><em>À relire</em></li>
          <li><i>WEB</i><span><b>Devis pour une terrasse</b><small>Formulaire · 09 h 30</small></span><em className="ok">Validée</em></li>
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
          <li><span>Dépose de l’ancien appareil</span><i style={{ '--l': 38 } as CSSProperties} /></li>
          <li><span>Fourniture du chauffe-eau</span><i style={{ '--l': 62 } as CSSProperties} /></li>
          <li><span>Pose et raccordement</span><i style={{ '--l': 48 } as CSSProperties} /></li>
          <li><span>Mise en service</span><i style={{ '--l': 30 } as CSSProperties} /></li>
        </ul>
        <div className="vt-ag-pied"><em className="co">Calculé sur vos prix</em><span className="vt-ag-bt">Valider</span></div>
      </>
    ),
  },
  {
    id: 'relances', nom: 'Relances',
    corps: (
      <>
        <div className="vt-ag-t"><b>Relances d’un devis</b><span className="vt-ag-tag">Exemple</span></div>
        <ol className="vt-ag-frise">
          <li className="fait"><i>1re</i><span>Envoyée</span></li>
          <li className="co"><i>2e</i><span>Prête</span></li>
          <li><i>3e</i><span>Prévue</span></li>
        </ol>
        <p className="vt-ag-msg">« Bonjour, je reviens vers vous au sujet de votre devis pour le chauffe-eau… »</p>
      </>
    ),
  },
]
