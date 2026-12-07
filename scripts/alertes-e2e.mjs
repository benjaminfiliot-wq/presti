// Les alertes (prompt v6 §6) — prouver chaque email sans attendre l'incident.
//
//   node --experimental-strip-types --import ./scripts/ts-loader.mjs scripts/alertes-e2e.mjs
//       → à sec : joue la vraie ronde, rend ce qui partirait, n'envoie RIEN (suite gratuite)
//   … --simulations-a-sec       → vérifie les exemples sans réseau ni configuration
//   … --simuler solde_ia        → envoie l'exemple de CE motif, marqué [SIMULATION]
//   … --simuler tous            → tous les motifs, un email chacun (deux pour « paiement »)
//
// Aucun appel IA. Les emails de simulation partent par Resend vers l'adresse des alertes
// (EMAIL_ENTREPRISE / PRESTI_ALERTES_EMAIL), jamais vers un artisan réel : le motif
// « crédits d'un artisan » et « paiement » utilisent l'adresse de l'entreprise comme artisan fictif.
import fs from 'node:fs'

const simulationsASec = process.argv.includes('--simulations-a-sec')
if (!simulationsASec) {
  for (const l of fs.readFileSync('.env.local', 'utf8').split('\n')) {
    const m = l.trimEnd().match(/^([A-Z0-9_]+)=(.*)$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '')
  }
}

const { ronde, MOTIFS, coutIADuMois } = await import('../lib/alertes.ts')
const { EMAIL_ENTREPRISE } = await import('../lib/email.ts')

const i = process.argv.indexOf('--simuler')
const simuler = i > -1 ? process.argv[i + 1] : null
let ok = 0, ko = 0
const T = (n, c, d = '') => { if (c) { ok++; console.log(`  ✅ ${n}`) } else { ko++; console.log(`  ❌ ${n}${d ? ` — ${d}` : ''}`) } }

async function verifierSimulations() {
  const historiques = ['solde_ia', 'credits_artisan', 'paiement', 'erreurs', 'cron_muet', 'domaine_mail', 'securite', 'digest']
  T('les motifs historiques existent toujours et la liste n’a pas de doublon', historiques.every((m) => MOTIFS.includes(m)) && new Set(MOTIFS).size === MOTIFS.length)
  for (const motif of MOTIFS) {
    const { candidates, envoyees, ignorees } = await ronde({ simuler: motif, aSec: true })
    T(`${motif} : exemple complet, aucun envoi`, candidates.length === (motif === 'paiement' ? 2 : 1)
      && candidates.every((a) => a.motif === motif && a.sujet.trim() && a.corps.trim())
      && envoyees.length === 0 && ignorees.length === 0)
  }
}

if (!simulationsASec) {
  T('l’adresse des alertes n’est pas la boîte inexistante du domaine', !/contact@prestiapp\.fr/.test(EMAIL_ENTREPRISE))
}

if (simulationsASec) {
  await verifierSimulations()
} else if (!simuler) {
  console.log('\n── Ronde à sec (rien n’est envoyé)')
  const r = await ronde({ aSec: true })
  T('la ronde se termine sans exception', true)
  console.log(`  ${r.candidates.length} alerte(s) partirai(en)t aujourd’hui${r.candidates.length ? ' :' : '.'}`)
  for (const c of r.candidates) console.log(`   · ${c.motif}${c.cle ? ` (${c.cle})` : ''} → ${c.a === 'entreprise' ? 'entreprise' : c.a.email} — ${c.sujet}`)
  const cout = await coutIADuMois()
  if (!cout) console.log('  ⏭  budget IA non mesuré : ANTHROPIC_ADMIN_KEY absente (action humaine H5)')
  else if (cout.erreur) T('l’API Admin Anthropic répond', false, cout.erreur)
  else {
    T('l’API Admin Anthropic répond', true)
    const parEspace = cout.parEspace ?? {}
    const detail = Object.entries(parEspace).map((e) => e[0] + ' ' + Number(e[1]).toFixed(2) + ' $').join(' · ')
    console.log('  facture de l’organisation ce mois : ' + cout.usd.toFixed(2) + ' $' + (detail ? ' (' + detail + ')' : ''))
    console.log('  (toute l’organisation, développement compris — le coût du PRODUIT est estimé à part)')
    T('la facture est ventilée par espace de travail', typeof cout.parEspace === 'object' && cout.parEspace !== null)
  }
  await verifierSimulations()
} else {
  const liste = simuler === 'tous' ? MOTIFS : [simuler]
  console.log(`\n── Simulation : ${liste.join(', ')}`)
  for (const m of liste) {
    if (!MOTIFS.includes(m)) { T(`motif connu : ${m}`, false, `attendus : ${MOTIFS.join(', ')}`); continue }
    const r = await ronde({ simuler: m })
    T(`${m} → ${r.envoyees.length} email(s) parti(s) vers ${EMAIL_ENTREPRISE}`, r.envoyees.length >= 1 && r.ignorees.length === 0, JSON.stringify(r.ignorees))
    await new Promise((res) => setTimeout(res, 700)) // ne pas rafaler Resend
  }
}

console.log(`\n${ko ? '❌' : '✅'} ${ok} réussis, ${ko} échoués`)
// Sortie douce : sur Windows, un process.exit() immédiat déclenche parfois une assertion libuv
// (UV_HANDLE_CLOSING) pendant la fermeture des connexions — un faux rouge dans le lanceur.
process.exitCode = ko ? 1 : 0
setTimeout(() => process.exit(process.exitCode), 200)
