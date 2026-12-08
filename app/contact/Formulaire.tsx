'use client'

import { useState } from 'react'

// Le formulaire de contact public. Il remplace l'adresse email de l'entreprise, dont la boîte
// n'existe pas : un message écrit ici arrive vraiment, et son auteur en a la confirmation à
// l'écran. Une adresse publiée qui jette le courrier ne dit rien à personne.

// 036-026 : avec `?motif=entreprise`, le message est prérempli de quatre questions courtes (une réponse par ligne). L'API ne change
// pas : le corps envoyé garde ses quatre champs (nom, email, message, societe) ; le motif n'est pas transmis tant que le formulaire
// ne recueille pas la taille et l'activité en liste fermée (lib/demandesDemo.ts, lireMotif) : un motif seul serait refusé, journalisé.
// Le message prérempli passe les limites de l'API (10 à 4 000 caractères, lib/demandesDemo.ts:108-111) ; laissé tel quel, il est
// refusé ici, avant l'envoi, pour ne pas faire partir quatre questions sans réponse.
const QUESTIONS_ENTREPRISE = [
  'Votre entreprise et votre métier :',
  'Combien vous êtes :',
  'Vos outils (messagerie, agenda, CRM, compta…) :',
  'Ce qui vous fait perdre le plus de temps :',
]
const PREREMPLI_ENTREPRISE = QUESTIONS_ENTREPRISE.map((q) => `${q}\n`).join('\n')

// 08/12/2026 (mission M5) : la page /contact est toujours « Parlons de votre activité » (formulaire qualifiant) ; le bouton prend les classes de la
// vitrine (vt-btn), la page n'important plus globals.css. Le composant et l'API sont inchangés.
// 07/12/2026 (refonte M1, « Parlons de votre activité ») : trois champs qualifiants en liste fermée — métier, taille de l'équipe,
// besoin principal — pour qu'on s'adapte à l'interlocuteur. Ils n'ajoutent AUCUN champ au corps envoyé (la route /api/contact et
// lib/demandesDemo.ts ne changent pas, aucune migration) : leurs réponses s'écrivent en tête du message, une ligne chacune. Les ranger
// en colonnes séparées (table demandes_demo) relève du lot L19 du chantier 4, au « go » de Benjamin.
const QUALIFS: { cle: 'metier' | 'taille' | 'besoin'; libelle: string; choix: string[] }[] = [
  { cle: 'metier', libelle: 'Votre métier', choix: ['Artisan ou entreprise du bâtiment', 'Petit grossiste ou négoce', 'Fabricant ou atelier', 'Autre activité'] },
  { cle: 'taille', libelle: 'Taille de l’équipe', choix: ['Seul', '2 à 5 personnes', '6 à 20 personnes', '21 à 50 personnes', 'Plus de 50 personnes'] },
  { cle: 'besoin', libelle: 'Votre besoin principal', choix: ['Répondre aux demandes et aux appels', 'Devis et facturation', 'Commandes et stock', 'Relances et impayés', 'Autre besoin'] },
]
type Qualif = Record<(typeof QUALIFS)[number]['cle'], string>
const QUALIF_VIDE: Qualif = { metier: '', taille: '', besoin: '' }
/** Les réponses qualifiantes en tête du message, une ligne chacune (rien si aucune n'est choisie). */
const enTete = (q: Qualif): string => QUALIFS.filter((c) => q[c.cle]).map((c) => `${c.libelle} : ${q[c.cle]}`).join('\n')

export default function Formulaire({ motif }: { motif?: 'entreprise' } = {}) {
  const prerempli = motif === 'entreprise' ? PREREMPLI_ENTREPRISE : ''
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [texte, setTexte] = useState(prerempli)
  const [qualif, setQualif] = useState<Qualif>(QUALIF_VIDE)
  const [societe, setSociete] = useState('') // champ piège, invisible : seuls les robots le remplissent
  const [envoi, setEnvoi] = useState(false)
  const [etat, setEtat] = useState<{ type: 'ok' | 'err'; texte: string } | null>(null)

  async function envoyer(e: React.FormEvent) {
    e.preventDefault()
    if (envoi) return
    const tete = motif === 'entreprise' ? enTete(qualif) : ''
    if (prerempli && texte.trim() === prerempli.trim() && !tete) {
      setEtat({ type: 'err', texte: 'Choisissez votre métier, ou répondez à au moins une des questions avant d’envoyer.' })
      return
    }
    const message = tete ? `${tete}\n\n${texte}` : texte
    setEnvoi(true)
    setEtat(null)
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, email, message, societe }),
      })
      const d = await r.json().catch(() => ({}))
      if (r.ok) {
        setEtat({ type: 'ok', texte: 'Message reçu. Vous aurez une réponse à cette adresse, en général sous 24 h.' })
        setNom(''); setEmail(''); setTexte(prerempli); setQualif(QUALIF_VIDE)
      } else {
        setEtat({ type: 'err', texte: d.error ?? 'Votre message n’a pas pu partir. Réessayez dans un moment.' })
      }
    } catch {
      setEtat({ type: 'err', texte: 'Connexion interrompue. Votre message n’est pas parti — réessayez.' })
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <form className="ct-form" onSubmit={envoyer} noValidate>
      <label className="ct-champ">
        <span>Votre nom</span>
        <input value={nom} onChange={(e) => setNom(e.target.value)} required maxLength={120} autoComplete="name" />
      </label>

      <label className="ct-champ">
        <span>Votre email</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={200} autoComplete="email" />
        <em>C’est là que la réponse arrivera.</em>
      </label>

      {motif === 'entreprise' ? (
        <div className="ct-qualif">
          {QUALIFS.map((c) => (
            <label key={c.cle} className="ct-champ">
              <span>{c.libelle}</span>
              <select value={qualif[c.cle]} onChange={(e) => setQualif((q) => ({ ...q, [c.cle]: e.target.value }))} data-qualif={c.cle}>
                <option value="">Choisir…</option>
                {c.choix.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
            </label>
          ))}
        </div>
      ) : null}

      <label className="ct-champ">
        <span>{motif === 'entreprise' ? 'Votre entreprise, en quatre réponses' : 'Votre message'}</span>
        {/* En mode entreprise, l'en-tête qualifiant (au plus ~150 caractères) s'ajoute : la limite de l'API (4 000) tient. */}
        <textarea rows={motif === 'entreprise' ? 10 : 7} value={texte} onChange={(e) => setTexte(e.target.value)} required maxLength={motif === 'entreprise' ? 3700 : 4000} />
      </label>

      {/* Piège à robots : caché à l'œil ET aux lecteurs d'écran, jamais rempli par un humain. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
        <label>Société<input tabIndex={-1} autoComplete="off" value={societe} onChange={(e) => setSociete(e.target.value)} /></label>
      </div>

      <button type="submit" className="vt-btn vt-btn--co" disabled={envoi}>
        {envoi ? 'Envoi…' : 'Envoyer le message'}
      </button>

      {etat ? <p className={etat.type === 'ok' ? 'ct-ok' : 'ct-err'} role="status">{etat.texte}</p> : null}
    </form>
  )
}
