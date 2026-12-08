import { FlecheP } from '@/app/VitrineVisuels'
import { NICHES, type Niche } from '@/lib/agence'

// Les solutions de l'agence, par métier ET par niveau (mission M5, 08/12/2026) : un sélecteur de métier (boutons radio + CSS, sans
// JavaScript) et cinq cartes en mosaïque, du plus simple au plus complet : entrée, offre phare, gestion commerciale, complément, sur mesure.
// Sources : lib/agence.ts (NICHES) → PLAN § 3 → V6:5318-5356. Aucun montant : « sur devis, selon votre activité ».
// `une` : une seule niche (page du métier) : pas de sélecteur, les cartes portent leur texte complet.
export default function GammeAgence({ prefixe = 'g', une }: { prefixe?: string; une?: Niche['id'] }) {
  const niches = une ? NICHES.filter((n) => n.id === une) : NICHES
  const id = (n: Niche['id']) => `${prefixe}-niche-${n}`
  return (
    <div className={`vt-gamme${une ? ' vt-gamme--une' : ''}`} data-gamme-agence>
      {une ? null : niches.map((n, i) => (
        <input key={n.id} className="vt-radio" type="radio" name={`${prefixe}-niche`} id={id(n.id)} defaultChecked={i === 0} data-niche={n.id} />
      ))}
      {une ? null : (
        <div className="vt-seg" role="group" aria-label="Votre activité">
          {niches.map((n) => <label key={n.id} htmlFor={id(n.id)} data-niche={n.id}>{n.nom}</label>)}
        </div>
      )}
      <div className="vt-pans">
        {niches.map((n) => (
          <div key={n.id} className="vt-pan" data-niche={n.id}>
            <p className="vt-pan-cible">{n.cible}</p>
            <ol className="vt-niveaux">
              {n.niveaux.map((v, k) => (
                <li key={v.titre} className={`vt-niveau vt-niveau--${k + 1}${v.phare ? ' vt-niveau--phare' : ''}`}>
                  <span className="vt-niveau-h"><span className="vt-niveau-n" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span><span className="vt-etiq">{v.etiquette}</span></span>
                  <b>{v.titre}</b>
                  <p>{v.texte}</p>
                </li>
              ))}
            </ol>
            {une ? null : <p className="vt-pan-lien"><a className="vt-lien" href={n.chemin}>La page {n.nom}<FlecheP /></a></p>}
          </div>
        ))}
      </div>
    </div>
  )
}
