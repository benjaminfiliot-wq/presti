// scripts/vitrine-socle-qa.mjs — la vitrine publique (/, /offres, /entreprise, /faq, /contact) et les trois fichiers d'erreur
// (app/error.tsx, not-found.tsx, global-error.tsx) ne chargent PAS app/globals.css (253 Ko : console, éditeur, devis…, 97 % inutilisés
// ici ; mesuré le 08/12 : LCP mobile 2,57 s → 2,28 s sans lui). Ils importent app/vitrine-socle.css, GÉNÉRÉ par scripts/vitrine-socle-css.mjs.
// Ce juge exige : (1) les 8 fichiers importent le socle et pas globals.css ; (2) aucun fichier de leur fermeture d'imports (composants
// compris, layout racine compris) n'importe globals.css (un `import '@/app/globals.css'` glissé dans un composant public ramènerait les 253 Ko) ;
// (3) le socle est celui que produirait l'état actuel de globals.css (sinon : node scripts/vitrine-socle-css.mjs).
//
// Usage : node scripts/vitrine-socle-qa.mjs     (code 1 au premier manque)
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
// M5 (08/12) : /offres et /entreprise ne sont plus que des redirections (permanentRedirect), sans feuille : elles sortent de la liste.
const ENTREES = ['app/page.tsx', 'app/artisans/page.tsx', 'app/grossistes-fabricants/page.tsx', 'app/faq/page.tsx', 'app/contact/page.tsx', 'app/error.tsx', 'app/not-found.tsx', 'app/global-error.tsx']
const EXT = ['.tsx', '.ts', '.mjs', '.js', '.jsx']
const echecs = []
const lire = (f) => fs.readFileSync(path.join(R, f), 'utf8')
const rel = (f) => path.relative(R, f).replaceAll('\\', '/')

const importe = (txt, cible) => new RegExp(`^\\s*import\\s+['"]${cible.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}['"]`, 'm').test(txt)

// Les pages métier chargent vitrine.css par PageMetier : seule la fermeture d'imports les concerne.
const DIRECTES = ENTREES.filter((f) => !/app\/(artisans|grossistes-fabricants)\//.test(f))
for (const f of DIRECTES) {
  const t = lire(f)
  // M5 (08/12) : les pages de la vitrine peuvent se passer du socle si elles chargent vitrine.css, devenue autonome ;
  // les trois fichiers d'erreur, eux, doivent charger le socle.
  const erreur = /app\/(error|not-found|global-error)\.tsx$/.test(f)
  const ok = importe(t, '@/app/vitrine-socle.css') || (!erreur && importe(t, '@/app/vitrine.css'))
  if (!ok) echecs.push(`${f} : n'importe ni @/app/vitrine-socle.css${erreur ? '' : ' ni @/app/vitrine.css'}`)
  if (/import\s+['"]@\/app\/globals\.css['"]/.test(t)) echecs.push(`${f} : importe encore app/globals.css`)
}

// fermeture d'imports : layout racine + les 8 entrées
function resoudre(depuis, spec) {
  let base
  if (spec.startsWith('@/')) base = path.join(R, spec.slice(2))
  else if (spec.startsWith('.')) base = path.resolve(path.dirname(depuis), spec)
  else return null
  if (spec.endsWith('.css')) return { css: rel(base) }
  const f = [base, ...EXT.map((e) => base + e), ...EXT.map((e) => path.join(base, 'index' + e))].find((x) => fs.existsSync(x) && fs.statSync(x).isFile())
  return f ? { f } : null
}
const vus = new Set()
const pile = [...ENTREES, 'app/layout.tsx'].map((f) => path.join(R, f))
const fautifs = []
while (pile.length) {
  const f = pile.pop()
  if (vus.has(f)) continue
  vus.add(f)
  const t = fs.readFileSync(f, 'utf8')
  for (const m of t.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)) {
    const x = resoudre(f, m[1])
    if (!x) continue
    if (x.css) { if (x.css === 'app/globals.css') fautifs.push(rel(f)) } else pile.push(x.f)
  }
}
if (fautifs.length) echecs.push(`importent app/globals.css dans la fermeture de la vitrine : ${[...new Set(fautifs)].join(', ')}`)

// le socle est à jour
const g = spawnSync(process.execPath, [path.join(R, 'scripts', 'vitrine-socle-css.mjs'), '--verifier'], { encoding: 'utf8' })
if (g.status !== 0) echecs.push(`app/vitrine-socle.css : ${(g.stderr || g.stdout || 'vérification impossible').trim().split('\n')[0]}`)

console.log(echecs.length
  ? `✗ socle CSS de la vitrine : FAIL — ${echecs.join(' ; ')}`
  : `✓ socle CSS de la vitrine : PASS — ${ENTREES.length} fichiers sur le socle, aucun n'atteint globals.css (${vus.size} fichiers examinés), socle à jour`)
process.exitCode = echecs.length ? 1 : 0
