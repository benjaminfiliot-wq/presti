// Juge 036-023, étendu par 036-026, REFAIT le 08/12/2026 (site-presti, mission M5) : le site public ne parle plus que de l'AGENCE IA.
//  - Décision de Benjamin du 08/12 : tout le SaaS (PrestiApp, Essai, Studio, Signature, site à 300 €, essai gratuit, inscription, tarifs)
//    sort de la vitrine ; aucun prix, nulle part ; le seul appel à l'action est le rendez-vous « Parlons de votre activité ».
//  - AVANT (036-023/026, M1) : la carte « Presti pour l'entreprise » sur l'accueil (GAMMES, <GammeEntreprise prefixe="lp" />), la page
//    /entreprise (cinq temps, sept applications, outils sous leur vrai nom, Francfort), WhatsApp interdit comme « drapeau baissé ».
//    Ces contrôles décrivaient la page /entreprise et la carte de l'accueil, qui n'existent plus : /entreprise renvoie à l'accueil
//    (permanentRedirect('/#solutions')), la gamme vit dans lib/agence.ts (NICHES) et s'affiche par app/GammeAgence.tsx.
//  - MAINTENANT : (1) la carte du tunnel d'abonnement (variante abo de app/OffreEntreprise.tsx, hors vitrine) garde ses contrôles
//    036-023 : sans prix, « Parler à l'équipe » vers /contact?motif=entreprise, titre et accroche lus dans PLANS.entreprise ;
//    (2) la gamme : deux métiers (artisans, grossistes), cinq niveaux chacun, exactement une offre phare, aucun montant ; (3) les pages :
//    /artisans et /grossistes-fabricants existent (canonique, barre et pied publics, gamme à une niche, tableau de bord du métier),
//    /entreprise et /offres redirigent, l'accueil monte les blocs de l'agence ; (4) le rendez-vous : un seul emplacement
//    (lib/rdvEntreprise.ts, NEXT_PUBLIC_CAL_URL, repli /contact?motif=entreprise, aucune adresse Cal.com en dur, https seulement) ;
//    (5) le contact : formulaire qualifiant, même corps envoyé à l'API ; (6) les interdits sur tous les textes de la vitrine : prix, mots du
//    SaaS (Studio, Signature, PrestiApp, essai, gratuit, crédit, abonnement, inscription, Stripe), « démo », chiffre de gain,
//    témoignage ou logo, mot creux, « rien ne sort d'Europe » ; (7) le sitemap, llms.txt et la FAQ ne disent plus que l'agence ;
//    (8) le juge est inscrit au lanceur.
//    WhatsApp n'est plus un interdit : c'est un canal d'ENTRÉE de l'agence (V6:4600-4650), jamais une fonction du logiciel.
// Il s'attaque lui-même : chaque contrôle a son mutant, qui DOIT être vu. Un mutant qui passe, ou qui ne change rien, fait sortir 1.
// Usage : node scripts/offre-entreprise-site-qa.mjs
import fs from 'node:fs'
import path from 'node:path'

const R = process.cwd()
const lire = (f) => { try { return fs.readFileSync(path.join(R, f), 'utf8').replace(/\r\n/g, '\n') } catch { return '' } }
const sansCommentaires = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '')

const COMPOSANT = 'app/OffreEntreprise.tsx'
const RDV = 'lib/rdvEntreprise.ts'
const LANCEUR = 'scripts/tout-verifier.mjs'
const MOI = 'scripts/offre-entreprise-site-qa.mjs'
// Les fichiers dont les textes sont montrés au public (la vitrine de l'agence).
const TEXTES = ['lib/agence.ts', 'lib/faq.ts', 'app/SectionsAgence.tsx', 'app/TableauDeBord.tsx', 'app/Bandeau.tsx', 'app/GammeAgence.tsx', 'app/PageMetier.tsx',
  'app/PublicNav.tsx', 'app/PublicPied.tsx', 'app/artisans/page.tsx', 'app/grossistes-fabricants/page.tsx', 'app/faq/page.tsx', 'app/contact/page.tsx',
  'app/contact/Formulaire.tsx', 'app/VitrineVisuels.tsx', 'public/llms.txt']
const PAGES_AGENCE = ['app/page.tsx', 'app/artisans/page.tsx', 'app/grossistes-fabricants/page.tsx', 'app/faq/page.tsx', 'app/contact/page.tsx']

const QUESTIONS = ['Votre entreprise et votre métier', 'Combien vous êtes', 'Vos outils', 'Ce qui vous fait perdre le plus de temps']

// Les interdits de texte (sur le source sans commentaires : identifiants compris, aucun n'y prête).
const PRIX = /\d\s?(€|euros?\b|EUR\b)|€\s?\d|\beuros?\b|\/\s?mois\b|par mois|à partir de\s*\d/i
// Sans l'option `i` : « prestiapp.fr » (le nom de domaine) n'est pas « PrestiApp » (le nom de l'ancien produit).
const SAAS = /\bStudio\b|\bSignature\b|PrestiApp|\b[Ee]ssais?\b|[Gg]ratuit|\b[Cc]r[ée]dits?\b|[Aa]bonnement|[Ii]nscri(?:ption|re|vez)|Stripe|Se connecter|Essayer/
const DEMO = /(^|[^\p{L}])d[ée]mos?(?![\p{L}])|demander une d[ée]mo/iu
const GAIN = /\d+\s?%|(^|[^\p{L}\d])x\s?\d+\b|\b\d+\s?x(?![\p{L}\d])|gagne[rz]?\s+(jusqu|\d|des heures)|\d+\s*(heures|h)\s+(gagn|économis)|économise[rz]?\s+\d/iu
const TEMOIGNAGE = /<img\b|<blockquote\b|<q\b|<cite\b|témoign|\blogos?\b|★|\b\d+\s*\/\s*5\b|\b\d{2,}\s+(clients|avis)\b/i
const CREUX = /révolutionn|booster|clé en main|solution innovante/i
const EUROPE_FAUX = /(rien|aucune donnée|tout)\s+(ne\s+)?(sort|quitte|reste)[^.]{0,40}Europe|100\s?%\s+(en\s+)?Europe/i

/** Retourne la liste des échecs pour un état donné des sources. */
function juger({ composant, plans, agence, pagesTxt, textes, redirEnt, redirOff, sitemap, llms, lanceur, rdv, abo }) {
  const e = []
  // — 036-023 : la carte du tunnel d'abonnement (variante abo), hors vitrine —
  if (!/<OffreEntreprise\b/.test(abo)) e.push('app/abonnement/page.tsx ne rend pas <OffreEntreprise /> (carte absente)')
  if (!/import OffreEntreprise from '@\/app\/OffreEntreprise'/.test(abo)) e.push("app/abonnement/page.tsx n'importe pas OffreEntreprise")
  const c = sansCommentaires(composant)
  if (/\d\s?(€|euros?|EUR)|€\s?\d/i.test(c)) e.push('un prix est écrit en dur dans la carte')
  if (/\bprix\w*\s*[:=]\s*\d/.test(c) || /\bprixMois\b/.test(c)) e.push('la carte lit ou écrit un prix')
  const liens = [...c.matchAll(/(?:const (?:LIEN|PAGE)\s*=\s*|href=)['"]([^'"]+)['"]/g)].map((m) => m[1])
  if (!liens.includes('/contact?motif=entreprise')) e.push(`le lien ne mène pas à /contact?motif=entreprise (lu : ${liens.join(', ') || 'aucun'})`)
  if (!/LIEN\}/.test(c) && !/href="\/contact\?motif=entreprise"/.test(c)) e.push("le bouton n'utilise pas le lien")
  if (!/Parler à l[’']équipe/.test(c)) e.push('bouton « Parler à l’équipe » absent')
  if (!/PLANS\.entreprise/.test(c) || !/\{p\.accroche\}/.test(c) || !/\{p\.label\}/.test(c)) e.push('titre/accroche ne viennent pas de PLANS.entreprise')
  const accroche = plans.match(/entreprise:\s*\{[^}]*accroche:\s*'([^']+)'/)?.[1]
  if (!accroche) e.push('PLANS.entreprise.accroche introuvable dans lib/plans.ts')
  else if (c.includes(accroche.slice(0, 25))) e.push("l'accroche est recopiée en dur dans la carte")
  if (!/surDevis:\s*true/.test(plans.match(/entreprise:\s*\{[^}]*\}/)?.[0] ?? '')) e.push("PLANS.entreprise n'est pas surDevis")
  const nb = (c.match(/BENEFICES = \[([^\]]*)\]/)?.[1].match(/'[^']+'/g) ?? []).length
  if (nb < 1 || nb > 3) e.push(`${nb} bénéfices (1 à 3 attendus, variante abo)`)
  if (/\b\d+\s?%|témoignage|logo/i.test(c)) e.push('chiffre de gain, témoignage ou logo inventé')
  if (/Presti/.test(c.replace(/PLANS\.entreprise/g, ''))) e.push('le mot « Presti » est écrit dans la carte (il vient de PLANS)')
  if (!liens.includes('/#solutions') || (c.match(/href=\{PAGE\}/g) ?? []).length < 1) e.push('le lien « Tout savoir » de la carte ne mène pas aux solutions de l’accueil (/#solutions)')
  if (/<GammeEntreprise|export const GAMMES|IconePoints/.test(c)) e.push('la gamme est revenue dans la carte du tunnel (elle vit dans lib/agence.ts)')

  // — M5 : la gamme de l'agence (lib/agence.ts) : deux métiers, cinq niveaux, une offre phare chacun, aucun montant —
  const niches = agence.match(/export const NICHES: Niche\[\] = \[[\s\S]*?\n\]/)?.[0] ?? ''
  for (const niche of ['artisans', 'grossistes']) {
    const bloc = niches.split(`id: '${niche}'`)[1]?.split(/\n  \},?\s*\n/)[0] ?? ''
    const niveaux = (bloc.match(/\{ etiquette: '/g) ?? []).length
    if (niveaux !== 5) e.push(`la gamme « ${niche} » porte ${niveaux} niveaux (5 attendus : entrée, offre phare, gestion commerciale, complément, sur mesure)`)
    if ((bloc.match(/phare: true/g) ?? []).length !== 1) e.push(`la gamme « ${niche} » n'a pas exactement une offre phare`)
    if (!new RegExp(`chemin: '/${niche === 'artisans' ? 'artisans' : 'grossistes-fabricants'}'`).test(niches.split(`id: '${niche}'`)[1] ?? '')) e.push(`la gamme « ${niche} » n'a pas l'adresse de sa page`)
  }
  if ((niches.match(/id: '(artisans|grossistes)'/g) ?? []).length !== 2) e.push('lib/agence.ts : NICHES doit compter exactement deux métiers')

  // — M5 : les pages —
  for (const [f, id] of [['app/artisans/page.tsx', 'artisans'], ['app/grossistes-fabricants/page.tsx', 'grossistes']]) {
    const s = sansCommentaires(pagesTxt[f] ?? '')
    if (!s) { e.push(`page ${f} absente`); continue }
    const chemin = id === 'artisans' ? '/artisans' : '/grossistes-fabricants'
    if (!new RegExp(`alternates:\\s*\\{\\s*canonical:\\s*'${chemin}'\\s*\\}`).test(s)) e.push(`${f} n'a pas son canonique (${chemin})`)
    if (!/title:\s*'[^']+'/.test(s) || !/description:\s*'[^']+'/.test(s)) e.push(`${f} n'a pas de titre ou de description`)
    if (!new RegExp(`<PageMetier id="${id}" />`).test(s)) e.push(`${f} ne rend pas <PageMetier id="${id}" />`)
  }
  const pm = sansCommentaires(pagesTxt['app/PageMetier.tsx'] ?? '')
  if (!/<PublicNav\b/.test(pm) || !/<PublicPied\b/.test(pm)) e.push('PageMetier : barre et pied publics absents')
  if (!/<GammeAgence\b[^>]*une=\{id\}/.test(pm)) e.push('PageMetier : la gamme de UN métier (<GammeAgence une=…>) est absente')
  if (!/<TableauDeBord\b[^>]*ids=\{n\.onglets\}/.test(pm)) e.push('PageMetier : le tableau de bord du métier est absent')
  if (/offers|price/i.test(pm)) e.push('PageMetier : un balisage « offers » ou « price »')
  const acc = sansCommentaires(pagesTxt['app/page.tsx'] ?? '')
  for (const bloc of ['<Hero', '<Bandeau', '<SceneAppel', '<Douleurs', '<Flux', '<TableauDeBord', '<Comparatif', '<GammeAgence', '<Methode', '<FaqBloc', '<AppelFinal']) if (!acc.includes(bloc)) e.push(`l'accueil ne monte pas ${bloc}`)
  for (const id of ['id="solutions"', 'id="tableau"']) if (!acc.includes(id)) e.push(`l'accueil n'a plus l'ancre ${id} (barre et pied y renvoient)`)
  if (/<OffreEntreprise\b|PLANS\b|lib\/plans|\/signup|\/login/.test(acc)) e.push("l'accueil monte encore le SaaS (OffreEntreprise, PLANS, /signup ou /login)")
  if (!/redirect|permanentRedirect/.test(redirEnt) || !/'\/#solutions'/.test(redirEnt)) e.push('/entreprise ne renvoie pas à /#solutions')
  if (!/permanentRedirect\(/.test(redirEnt)) e.push('/entreprise : la redirection n’est pas permanente')
  if (!/'\/#solutions'/.test(redirOff) || !/permanentRedirect\(/.test(redirOff)) e.push('/offres ne renvoie pas (de façon permanente) à /#solutions')
  if (/path: '\/(offres|entreprise)'/.test(sansCommentaires(sitemap))) e.push('le sitemap annonce encore /offres ou /entreprise')
  for (const ch of ['/artisans', '/grossistes-fabricants', '/faq', '/contact']) if (!new RegExp(`path: '${ch}'`).test(sitemap)) e.push(`le sitemap n'annonce pas ${ch}`)
  for (const ch of ['/artisans', '/grossistes-fabricants']) if (!llms.includes(`https://prestiapp.fr${ch}`)) e.push(`llms.txt ne mène pas à ${ch}`)
  if (/prestiapp\.fr\/(offres|entreprise|signup|tarifs)/.test(llms)) e.push('llms.txt mène encore à une page du SaaS ou à une page supprimée')

  // — M5 : le rendez-vous, un seul emplacement — Cal.com par la variable publique, repli sur le contact qualifiant, rien en dur —
  const rv = sansCommentaires(rdv)
  if (!/export const CONTACT_ENTREPRISE = '\/contact\?motif=entreprise'/.test(rv)) e.push("lib/rdvEntreprise.ts : le repli n'est pas /contact?motif=entreprise")
  if (!/lienCal\(process\.env\.NEXT_PUBLIC_CAL_URL\) \?\? lienCal\(CAL_PAR_DEFAUT\) \?\? CONTACT_ENTREPRISE/.test(rv)) e.push('lib/rdvEntreprise.ts : le lien ne vient pas de NEXT_PUBLIC_CAL_URL avec repli')
  const tousTextes = Object.values(textes).join('\n')
  // 08/12 : une seule adresse Cal.com admise, la valeur par défaut fournie par Benjamin, dans CAL_PAR_DEFAUT ; nulle part ailleurs.
  const rvSansDefaut = rv.replace(/export const CAL_PAR_DEFAUT = 'https:\/\/cal\.com\/[^']+'/, '')
  if (!/export const CAL_PAR_DEFAUT = 'https:\/\/cal\.com\//.test(rv)) e.push('lib/rdvEntreprise.ts : pas de CAL_PAR_DEFAUT vers cal.com')
  if (/cal\.com\//i.test(rvSansDefaut + c + tousTextes)) e.push('une adresse Cal.com est écrite en dur ailleurs que dans CAL_PAR_DEFAUT (NEXT_PUBLIC_CAL_URL)')
  if (!/protocol === 'https:'/.test(rv)) e.push('lib/rdvEntreprise.ts : une adresse non https serait acceptée')
  const nav = sansCommentaires(textes['app/PublicNav.tsx'] ?? ''), sec = sansCommentaires(textes['app/SectionsAgence.tsx'] ?? '')
  if (!/href=\{LIEN_RDV\}/.test(nav) || !/Parlons de votre activité/.test(nav)) e.push('la barre ne mène pas au rendez-vous « Parlons de votre activité » (LIEN_RDV)')
  if (!/href=\{LIEN_RDV\}/.test(sec) || !/Parlons de votre activité/.test(sec)) e.push('les blocs de l’agence ne mènent pas au rendez-vous (LIEN_RDV)')

  // — le contact : formulaire qualifiant, corps de l'API inchangé —
  const ct = sansCommentaires(textes['app/contact/page.tsx'] ?? ''), fo = sansCommentaires(textes['app/contact/Formulaire.tsx'] ?? '')
  if (!/Parlons de votre/.test(ct)) e.push("le contact n'a pas le titre « Parlons de votre activité »")
  if (!/<Formulaire motif="entreprise"/.test(ct)) e.push('le contact ne passe pas le motif qualifiant au formulaire')
  const qs = (fo.match(/const QUESTIONS_ENTREPRISE = \[([\s\S]*?)\]/)?.[1].match(/'[^']+'/g) ?? []).map((q) => q.slice(1, -1))
  for (const q of QUESTIONS) if (!qs.some((x) => x.startsWith(q))) e.push(`le message prérempli n'a pas la question « ${q} »`)
  const prerempli = qs.map((q) => `${q}\n`).join('\n').trim()
  if (prerempli.length < 10 || prerempli.length > 4000) e.push(`le message prérempli sort des limites de l'API (${prerempli.length} caractères, 10 à 4 000)`)
  if (!/JSON\.stringify\(\{ nom, email, message, societe \}\)/.test(fo)) e.push('le corps envoyé à l’API a changé')

  // — les interdits, sur tous les textes de la vitrine et sur la carte du tunnel —
  const aVerifier = { ...textes, [COMPOSANT]: c }
  for (const [f, s0] of Object.entries(aVerifier)) {
    const s = f === 'public/llms.txt' ? s0 : sansCommentaires(s0)
    if (PRIX.test(s)) e.push(`${f} : un prix, un montant ou « à partir de » est écrit`)
    if (f !== COMPOSANT && SAAS.test(s)) e.push(`${f} : un mot du SaaS (Studio, Signature, PrestiApp, essai, gratuit, crédit, abonnement, inscription, Stripe, Se connecter)`)
    if (DEMO.test(s)) e.push(`${f} : « démo » dans un texte visible`)
    if (GAIN.test(s)) e.push(`${f} : un chiffre de gain`)
    if (f !== 'app/PageMetier.tsx' && TEMOIGNAGE.test(s)) e.push(`${f} : un témoignage, un logo, une note ou un nombre de clients`)
    if (CREUX.test(s)) e.push(`${f} : un mot creux`)
    if (EUROPE_FAUX.test(s)) e.push(`${f} : « rien ne sort d’Europe »`)
  }

  // — le lanceur —
  const inscrit = (lanceur.match(new RegExp(`args:\\s*\\['${MOI.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}'\\]`, 'g')) ?? []).length
  if (inscrit !== 1) e.push(`le juge est inscrit ${inscrit} fois dans SUITES de ${LANCEUR} (1 attendu)`)
  return e
}

const reel = {
  composant: lire(COMPOSANT), plans: lire('lib/plans.ts'), agence: lire('lib/agence.ts'), abo: lire('app/abonnement/page.tsx'),
  pagesTxt: Object.fromEntries(['app/page.tsx', 'app/PageMetier.tsx', ...PAGES_AGENCE].map((f) => [f, lire(f)])),
  textes: Object.fromEntries(TEXTES.map((f) => [f, lire(f)])),
  redirEnt: lire('app/entreprise/page.tsx'), redirOff: lire('app/offres/page.tsx'), sitemap: lire('app/sitemap.ts'), llms: lire('public/llms.txt'),
  lanceur: lire(LANCEUR), rdv: lire(RDV),
}
let n = 0, vus = 0; const echecs = []
const ok = (cond, msg) => { n++; if (!cond) echecs.push(msg) }

const base = juger(reel)
ok(base.length === 0, `état réel : ${base.join(' | ')}`)

/** Un mutant : il doit changer la source ET être vu par le motif attendu. `champ` = « clé » ou « clé.sous-clé ». */
function mutant(nom, champ, muter, motif) {
  const [k, sk] = champ.split('::')
  const avant = sk ? reel[k][sk] : reel[k]
  const apres = muter(avant)
  if (apres === avant) { ok(false, `mutant « ${nom} » inopérant (la source n'a pas changé)`); return }
  const etat = sk ? { ...reel, [k]: { ...reel[k], [sk]: apres } } : { ...reel, [k]: apres }
  // Les textes sont aussi lus par la clé `pagesTxt` pour les pages : on garde les deux vues cohérentes.
  if (sk && reel.pagesTxt[sk] !== undefined && k === 'textes') etat.pagesTxt = { ...reel.pagesTxt, [sk]: apres }
  if (sk && reel.textes[sk] !== undefined && k === 'pagesTxt') etat.textes = { ...reel.textes, [sk]: apres }
  const vu = juger(etat).some((x) => motif.test(x))
  ok(vu, `mutant « ${nom} » non vu`)
  if (vu) vus++
}

// La carte du tunnel (036-023)
mutant('carte retirée du tunnel', 'abo', (s) => s.replace(/<OffreEntreprise[^>]*\/>/, ''), /carte absente/)
mutant('prix écrit dans la carte', 'composant', (s) => s.replace('Sur devis', 'À partir de 199 €'), /prix|montant/)
mutant('lien cassé', 'composant', (s) => s.replace("'/contact?motif=entreprise'", "'/contakt'"), /lien/)
mutant('accroche en dur', 'composant', (s) => s.replaceAll('{p.accroche}', 'Sur mesure pour vous'), /accroche/)
mutant('« Tout savoir » ne mène plus aux solutions', 'composant', (s) => s.replace("const PAGE = '/#solutions'", "const PAGE = '/entreprise'"), /solutions de l’accueil/)
mutant('gamme revenue dans la carte', 'composant', (s) => s.replace('export default function', 'export const GAMMES = []\nexport default function'), /gamme est revenue/)
// La gamme de l'agence
mutant('un niveau de moins', 'agence', (s) => s.replace(/\n      \{ etiquette: 'En complément', titre: 'Un assistant branché sur vos documents', texte: 'Vos procédures[^\n]*/, ''), /5 attendus/)
mutant('offre phare retirée', 'agence', (s) => s.replace(', phare: true },', ' },'), /offre phare/)
mutant('un seul métier', 'agence', (s) => s.replace("id: 'grossistes',", "id: 'autre',"), /exactement deux métiers|grossistes/)
mutant('adresse de métier cassée', 'agence', (s) => s.replace("chemin: '/artisans'", "chemin: '/artisan'"), /adresse de sa page/)
// Les pages
mutant('page métier absente', 'pagesTxt::app/artisans/page.tsx', () => '', /absente/)
mutant('canonique retiré', 'pagesTxt::app/grossistes-fabricants/page.tsx', (s) => s.replace("alternates: { canonical: '/grossistes-fabricants' },", ''), /canonique/)
mutant('page métier sans PageMetier', 'pagesTxt::app/artisans/page.tsx', (s) => s.replace('<PageMetier id="artisans" />', '<div />'), /ne rend pas <PageMetier/)
mutant('page métier sans tableau de bord', 'pagesTxt::app/PageMetier.tsx', (s) => s.replace('<TableauDeBord ids={n.onglets}', '<div ids={n.onglets}'), /tableau de bord du métier/)
mutant('page métier sans sa gamme', 'pagesTxt::app/PageMetier.tsx', (s) => s.replace('une={id}', ''), /gamme de UN métier/)
mutant('balisage « offers » sur une page métier', 'pagesTxt::app/PageMetier.tsx', (s) => s.replace("'@type': 'Service',", "'@type': 'Service', offers: { price: 1 },"), /offers|price/)
mutant('accueil sans tableau de bord', 'pagesTxt::app/page.tsx', (s) => s.replace('<TableauDeBord ', '<div '), /ne monte pas <TableauDeBord/)
mutant('accueil sans bandeau', 'pagesTxt::app/page.tsx', (s) => s.replace('<Bandeau />', ''), /ne monte pas <Bandeau/)
mutant('ancre #solutions perdue', 'pagesTxt::app/page.tsx', (s) => s.replace('id="solutions"', 'id="offres"'), /ancre id="solutions"/)
mutant('SaaS remonté sur l’accueil', 'pagesTxt::app/page.tsx', (s) => s.replace('<PublicNav accueil />', '<PublicNav accueil /><a href="/signup">Essayer</a>'), /monte encore le SaaS/)
mutant('/entreprise ne redirige plus', 'redirEnt', (s) => s.replace("permanentRedirect('/#solutions')", "permanentRedirect('/')"), /ne renvoie pas à \/#solutions/)
mutant('/entreprise redirection provisoire', 'redirEnt', (s) => s.replaceAll('permanentRedirect', 'redirect'), /pas permanente/)
mutant('/offres ne redirige plus', 'redirOff', (s) => s.replace("permanentRedirect('/#solutions')", "permanentRedirect('/offres-saas')"), /\/offres ne renvoie pas/)
mutant('sitemap : /offres revenu', 'sitemap', (s) => s.replace("{ path: '/artisans', priority: 0.8 },", "{ path: '/offres', priority: 0.8 },\n    { path: '/artisans', priority: 0.8 },"), /sitemap annonce encore/)
mutant('sitemap : /artisans oublié', 'sitemap', (s) => s.replace("{ path: '/artisans', priority: 0.8 },", ''), /sitemap n'annonce pas \/artisans/)
mutant('llms.txt vers le SaaS', 'llms', (s) => s.replace('https://prestiapp.fr/artisans', 'https://prestiapp.fr/signup'), /llms\.txt/)
// Le rendez-vous
mutant('repli du rendez-vous cassé', 'rdv', (s) => s.replace("CONTACT_ENTREPRISE = '/contact?motif=entreprise'", "CONTACT_ENTREPRISE = '/contact'"), /repli/)
mutant('adresse Cal.com en dur', 'rdv', (s) => s.replace('lienCal(process.env.NEXT_PUBLIC_CAL_URL)', "lienCal('https://cal.com/quelquun/rdv')"), /NEXT_PUBLIC_CAL_URL/)
mutant('sans valeur par défaut', 'rdv', (s) => s.replace(' ?? lienCal(CAL_PAR_DEFAUT)', ''), /NEXT_PUBLIC_CAL_URL avec repli/)
mutant('adresse http acceptée', 'rdv', (s) => s.replace("u.protocol === 'https:'", "u.protocol.startsWith('http')"), /non https/)
mutant('barre sans rendez-vous', 'textes::app/PublicNav.tsx', (s) => s.replaceAll('href={LIEN_RDV}', 'href="/contact"'), /barre ne mène pas au rendez-vous/)
mutant('blocs sans rendez-vous', 'textes::app/SectionsAgence.tsx', (s) => s.replaceAll('href={LIEN_RDV}', 'href="/contact"'), /blocs de l’agence ne mènent pas/)
// Le contact
mutant('contact sans le motif qualifiant', 'textes::app/contact/page.tsx', (s) => s.replace('<Formulaire motif="entreprise" />', '<Formulaire />'), /ne passe pas le motif/)
mutant('question manquante', 'textes::app/contact/Formulaire.tsx', (s) => s.replace("  'Combien vous êtes :',\n", ''), /question « Combien vous êtes »/)
mutant('corps de l’API changé', 'textes::app/contact/Formulaire.tsx', (s) => s.replace('JSON.stringify({ nom, email, message, societe })', 'JSON.stringify({ nom, email, message, societe, motif })'), /corps envoyé/)
mutant('« démo » au contact', 'textes::app/contact/page.tsx', (s) => s.replace('Parlons de votre <span>activité</span>', 'Demandez votre <span>démo</span>'), /démo|Parlons de votre/)
// Les interdits de texte
mutant('prix dans la FAQ', 'textes::lib/faq.ts', (s) => s.replace('Aucun prix n’est affiché sur ce site.', 'À partir de 490 € par mois.'), /prix|montant/)
mutant('montant dans les données', 'textes::lib/agence.ts', (s) => s.replace("'Un audit de départ, et vos avis clients'", "'Un audit à 500 €, et vos avis clients'"), /prix|montant/)
mutant('« gratuit » dans un titre', 'textes::lib/agence.ts', (s) => s.replace("'Un audit de départ, et vos avis clients'", "'Un audit gratuit, et vos avis clients'"), /mot du SaaS/)
mutant('Studio dans la FAQ', 'textes::lib/faq.ts', (s) => s.replace('Qu’est-ce que Presti ?', 'Qu’est-ce que Studio ?'), /mot du SaaS/)
mutant('« Essayer » dans la barre', 'textes::app/PublicNav.tsx', (s) => s.replace('Parlons de votre activité</a>\n          <button', 'Essayer gratuitement</a>\n          <button'), /mot du SaaS|rendez-vous/)
mutant('lien « Se connecter » dans le pied', 'textes::app/PublicPied.tsx', (s) => s.replace('<a href="/faq">Questions fréquentes</a>', '<a href="/login">Se connecter</a>'), /mot du SaaS/)
mutant('chiffre de gain', 'textes::app/SectionsAgence.tsx', (s) => s.replace('Presti complète votre équipe', 'Gagnez 10 heures par semaine : Presti complète votre équipe'), /chiffre de gain/)
mutant('pourcentage de gain', 'textes::lib/agence.ts', (s) => s.replace('Les appels manqués', '30 % d’appels en moins'), /chiffre de gain/)
mutant('témoignage', 'textes::app/SectionsAgence.tsx', (s) => s.replace('</main>', '</main><blockquote>« Formidable » — Jean, plombier</blockquote>').replace('<section className="vt-blk" id="methode">', '<blockquote>« Formidable »</blockquote><section className="vt-blk" id="methode">'), /témoignage/)
mutant('logo de partenaire', 'textes::app/Bandeau.tsx', (s) => s.replace('<section className="vt-bandeau"', '<img src="/logos/partenaire.svg" alt="" /><section className="vt-bandeau"'), /témoignage, un logo/)
mutant('mot creux', 'textes::lib/agence.ts', (s) => s.replace('Les appels manqués', 'Une solution innovante, clé en main'), /mot creux/)
mutant('« rien ne sort d’Europe »', 'textes::lib/faq.ts', (s) => s.replace('vos données ne sont pas mélangées à celles d’un autre client', 'rien ne sort d’Europe'), /Europe/)
mutant('juge retiré du lanceur', 'lanceur', (s) => s.replace(`args: ['${MOI}']`, "args: ['scripts/autre.mjs']"), /inscrit 0 fois/)

if (echecs.length) { console.error(`ÉCHEC (${echecs.length}/${n}) :\n- ${echecs.join('\n- ')}`); process.exit(1) }
console.log(`OK : ${n} contrôles, ${TEXTES.length} fichiers de texte de la vitrine jugés, gamme (2 métiers × 5 niveaux), pages métier, redirections, rendez-vous et contact jugés, ${vus} mutants vus`)
