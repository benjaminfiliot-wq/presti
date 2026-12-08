#!/usr/bin/env node
// Socle CSS des pages publiques (M3, 08/12) : app/vitrine-socle.css = app/globals.css réduit à ce que la vitrine utilise.
//
// POURQUOI. globals.css pèse 253 Ko (console, éditeur, devis, landing d'avant…) ; la vitrine (/, /offres, /entreprise, /faq,
// /contact) n'en emploie qu'un cinquième, mais le navigateur doit le télécharger et l'analyser avant le premier rendu
// (Lighthouse mobile : « CSS inutilisé » ≈ 35 Ko, LCP −0,3 s). Les cinq pages importent donc le socle, pas globals.css.
//
// COMMENT. On part des cinq pages, on suit leurs imports (relatifs et « @/ ») pour réunir tous les fichiers qui peuvent produire du
// balisage public, et on collecte tous les mots de ces fichiers (surensemble volontaire de leurs classes : aussi celles d'un état, d'un
// ternaire, d'un commentaire). Une règle de globals.css reste si, pour au moins un de ses sélecteurs, chaque classe ou identifiant (hors
// :not/:is/:where/:has et attributs) est un de ces mots. Les règles sans classe (balises, :root, *) restent toutes. L'ordre, les @media et
// la cascade sont ceux de globals.css ; les @keyframes ne restent que s'ils sont nommés par une règle gardée.
//
// USAGE
//   node scripts/vitrine-socle-css.mjs             réécrit app/vitrine-socle.css
//   node scripts/vitrine-socle-css.mjs --verifier  sort 1 si le fichier n'est plus celui que produirait globals.css (juge)
//
// À relancer après toute modification de app/globals.css ou de l'import d'un composant public. Le fichier généré est versionné :
// le build n'a pas besoin de ce script. `postcss` vient avec Next (dépendance directe de next), il n'est pas déclaré à part.
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(path.join(RACINE, 'package.json'))
let postcss
try { postcss = require('postcss') } catch { console.error('postcss introuvable (il arrive avec next) : npm ci'); process.exit(2) }

const PAGES = ['app/page.tsx', 'app/offres/page.tsx', 'app/entreprise/page.tsx', 'app/faq/page.tsx', 'app/contact/page.tsx', 'app/layout.tsx', 'app/error.tsx', 'app/not-found.tsx', 'app/global-error.tsx'] // + la racine et les trois fichiers d'erreur : VerrouNatif (psh-verrou) et les pages d'erreur emploient des classes de globals.css
const SOURCE = 'app/globals.css'
const SORTIE = 'app/vitrine-socle.css'
const EXT = ['.tsx', '.ts', '.mjs', '.js', '.jsx']

function resoudre(depuis, spec) {
  let base
  if (spec.startsWith('@/')) base = path.join(RACINE, spec.slice(2))
  else if (spec.startsWith('.')) base = path.resolve(path.dirname(depuis), spec)
  else return null // paquet : pas du balisage de la maison
  if (spec.endsWith('.css')) return null
  const essais = [base, ...EXT.map((e) => base + e), ...EXT.map((e) => path.join(base, 'index' + e))]
  return essais.find((f) => fs.existsSync(f) && fs.statSync(f).isFile()) ?? null
}

function fichiersPublics() {
  const vus = new Set()
  const pile = PAGES.map((p) => path.join(RACINE, p))
  while (pile.length) {
    const f = pile.pop()
    if (vus.has(f)) continue
    vus.add(f)
    const txt = fs.readFileSync(f, 'utf8')
    for (const m of txt.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)) {
      const r = resoudre(f, m[1])
      if (r) pile.push(r)
    }
  }
  return [...vus].sort()
}

function mots(fichiers) {
  const s = new Set()
  for (const f of fichiers) for (const m of fs.readFileSync(f, 'utf8').matchAll(/[A-Za-z_][\w-]*/g)) s.add(m[0])
  return s
}

/** Classes et identifiants exigés par un sélecteur (null = sélecteur à garder d'office : échappements). */
function exigences(sel) {
  if (sel.includes('\\')) return null
  let s = sel.replace(/"[^"]*"|'[^']*'/g, '').replace(/\[[^\]]*\]/g, '')
  for (let i = 0; i < 4; i++) s = s.replace(/:(?:not|is|where|has|matches|-webkit-any|-moz-any)\([^()]*\)/g, '')
  return [...s.matchAll(/[.#]([A-Za-z_][\w-]*)/g)].map((m) => m[1])
}

function filtrer(racine, vocabulaire) {
  const garde = (sel) => { const ex = exigences(sel); return ex === null || ex.every((t) => vocabulaire.has(t)) }
  const parcourir = (noeud) => {
    for (const n of [...(noeud.nodes ?? [])]) {
      if (n.type === 'rule') {
        if (n.parent?.type === 'atrule' && /keyframes$/i.test(n.parent.name)) continue
        const gardes = n.selectors.filter(garde)
        if (!gardes.length) n.remove()
        else if (gardes.length !== n.selectors.length) n.selectors = gardes
      } else if (n.type === 'atrule') {
        if (/keyframes$|^font-face$|^property$|^counter-style$|^page$|^charset$|^import$/i.test(n.name)) continue
        parcourir(n)
        if (n.nodes && !n.nodes.length) n.remove()
      }
    }
  }
  parcourir(racine)
  // @keyframes orphelins
  const reste = racine.toString()
  for (const n of [...racine.nodes]) {
    if (n.type === 'atrule' && /keyframes$/i.test(n.name)) {
      const nom = n.params.trim()
      const hors = reste.replace(n.toString(), '')
      if (!new RegExp(`(^|[^\\w-])${nom.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\w-]|$)`).test(hors)) n.remove()
    }
  }
}

function produire() {
  const fichiers = fichiersPublics()
  const voc = mots(fichiers)
  const src = fs.readFileSync(path.join(RACINE, SOURCE), 'utf8')
  const racine = postcss.parse(src, { from: SOURCE })
  filtrer(racine, voc)
  const corps = racine.toString().replace(/\r\n/g, '\n')
  const entete = `/* GÉNÉRÉ — ne pas modifier à la main. Source : ${SOURCE}, réduit aux règles que les pages publiques peuvent employer.\n   Régénérer : node scripts/vitrine-socle-css.mjs   ·   Vérifier : node scripts/vitrine-socle-css.mjs --verifier\n   Pourquoi et comment : en tête de scripts/vitrine-socle-css.mjs. ${fichiers.length} fichiers publics examinés. */\n`
  return { texte: entete + corps.trimStart(), fichiers, src: src.length }
}

const { texte, fichiers, src } = produire()
const cible = path.join(RACINE, SORTIE)
if (process.argv.includes('--verifier')) {
  const actuel = fs.existsSync(cible) ? fs.readFileSync(cible, 'utf8').replace(/\r\n/g, '\n') : ''
  if (actuel !== texte) { console.error(`${SORTIE} n'est plus à jour : node scripts/vitrine-socle-css.mjs`); process.exit(1) }
  console.log(`ok : ${SORTIE} correspond à ${SOURCE} (${texte.length} / ${src} octets, ${fichiers.length} fichiers publics)`)
} else {
  fs.writeFileSync(cible, texte)
  console.log(`${SORTIE} écrit : ${texte.length} octets (globals.css : ${src}), ${fichiers.length} fichiers publics examinés`)
}
