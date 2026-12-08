import type { ReactNode } from 'react'
import Marque from '@/app/Marque'
import { ONGLETS, type Onglet } from '@/lib/agence'

// Le tableau de bord que l'agence livre, MONTRÉ EN VRAI dans la page, à la manière de founderos.sh (mission M5, 08/12/2026) :
// une rangée de pilules-onglets, et dessous une fenêtre d'application (barre latérale, fil d'Ariane, titre, pastilles d'état, cartes
// en verre, tableau) qui change de page à chaque onglet. Ce n'est pas une illustration : c'est l'interface d'un tableau de bord type
// (V6:5302-5316 : « le dashboard est l'interface principale »), avec des DONNÉES FICTIVES, marquées « Exemple » dans la barre de la
// fenêtre et sous la fenêtre. Aucun montant en euros, aucun chiffre de gain : seulement des comptes de démonstration.
// Boutons radio + CSS : les onglets marchent sans JavaScript et au clavier (flèches), rien n'est caché au rendu serveur sauf les
// pages inactives. Les écrans ne sont pas lus par les lecteurs d'écran en double : la barre latérale est décorative (aria-hidden).

const ICONE: Record<string, ReactNode> = {
  demandes: <path d="M4 5h16v11H9l-5 4z" />,
  devis: <><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7M9 17h5" /></>,
  relances: <><path d="M4 12a8 8 0 0 1 14-5l2 2" /><path d="M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2" /><path d="M4 20v-5h5" /></>,
  stock: <><path d="M3 8l9-5 9 5-9 5z" /><path d="M3 8v8l9 5 9-5V8M12 13v8" /></>,
  agenda: <><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  commandes: <><path d="M5 4h14v16H5z" /><path d="M9 9h6M9 13h6M9 17h3" /></>,
  rapprochement: <><path d="M4 8h12l-3-3M20 16H8l3 3" /></>,
  livraisons: <><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" /></>,
}
const ICONE_LOUPE = <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.2-4.2" /></svg>
const Ico = ({ id }: { id: string }) => <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONE[id]}</svg>

function Pan({ o, tous }: { o: Onglet; tous: Onglet[] }) {
  return (
    <div className="vt-fen-pan" data-k={o.id} role="group" aria-label={`${o.label} : écran d’exemple`}>
      <aside className="vt-fen-lat" aria-hidden="true">
        <span className="vt-fen-marque"><Marque size={22} /><b>Presti</b></span>
        <span className="vt-fen-g">Au quotidien</span>
        {tous.slice(0, 3).map((t) => <span key={t.id} className={`vt-fen-i${t.id === o.id ? ' on' : ''}`}><Ico id={t.id} />{t.label}</span>)}
        <span className="vt-fen-g">Gestion</span>
        {tous.slice(3).map((t) => <span key={t.id} className={`vt-fen-i${t.id === o.id ? ' on' : ''}`}><Ico id={t.id} />{t.label}</span>)}
      </aside>
      <div className="vt-fen-main">
        <div className="vt-fen-bar">
          <span className="vt-fen-fil">votre-entreprise <i>/</i> <b>{o.label.toLowerCase()}</b></span>
          <span className="vt-fen-rech" aria-hidden="true">{ICONE_LOUPE}Rechercher</span>
          <span className="vt-fen-ex">Exemple · données fictives</span>
        </div>
        <h3 className="vt-fen-titre">{o.titre}</h3>
        <p className="vt-fen-sous">{o.sous}</p>
        <ul className="vt-fen-pastilles">{o.pastilles.map((p, k) => <li key={p} className={k === 0 ? 'co' : undefined}>{p}</li>)}</ul>
        <div className="vt-fen-kpis">
          {o.kpis.map((k, i) => (
            <div key={k.l} className={`vt-fen-kpi${i === 0 ? ' fort' : ''}`}>
              <b>{k.v}</b>
              <span>{k.l}</span>
              {i === 0 ? <em className="vt-fen-barres" aria-hidden="true">{[5, 8, 4, 9, 6, 10, 7].map((h, j) => <i key={j} style={{ height: `${h * 3 + 4}px` }} />)}</em> : null}
            </div>
          ))}
        </div>
        {o.semaine ? (
          <div className="vt-fen-sem">
            {o.semaine.map((j) => (
              <div key={j.jour} className="vt-fen-jour">
                <span>{j.jour}</span>
                {j.evts.length ? j.evts.map((e) => <p key={e.h + e.t} className={e.fort ? 'co' : undefined}><b>{e.h}</b>{e.t}</p>) : <p className="vide">Libre</p>}
              </div>
            ))}
          </div>
        ) : (
          <div className="vt-fen-tab" role="table" aria-label={`${o.label} : lignes d’exemple`}>
            <div className="vt-fen-th" role="row">{o.colonnes.map((c) => <span key={c} role="columnheader">{c}</span>)}</div>
            {o.lignes.map((l) => (
              <div key={l.cells[0]} className="vt-fen-tr" role="row">
                {l.cells.map((c, i) => (
                  <span key={i} role="cell" className={i === l.cells.length - 1 ? `vt-etat${l.etat ? ` ${l.etat}` : ''}` : undefined}>{i === l.cells.length - 1 ? <em>{c}</em> : c}</span>
                ))}
              </div>
            ))}
          </div>
        )}
        <p className="vt-fen-note"><i aria-hidden="true" />{o.note}</p>
      </div>
    </div>
  )
}

/** `ids` : les onglets à montrer, dans l'ordre ; `prefixe` : rend les identifiants uniques si deux tableaux paraissent sur une page. */
export default function TableauDeBord({ ids, prefixe = 'tb' }: { ids: string[]; prefixe?: string }) {
  const tous = ids.map((i) => ONGLETS[i]).filter(Boolean)
  return (
    <div className="vt-tb" data-tableau>
      {tous.map((o, k) => (
        <input key={o.id} className="vt-tb-r" type="radio" name={`${prefixe}-onglet`} id={`${prefixe}-${o.id}`} data-k={o.id} defaultChecked={k === 0} aria-label={o.label} />
      ))}
      <div className="vt-tb-onglets" role="group" aria-label="Écrans du tableau de bord">
        {tous.map((o) => <label key={o.id} htmlFor={`${prefixe}-${o.id}`} data-pour={o.id}>{o.label}</label>)}
      </div>
      <div className="vt-fen">
        {tous.map((o) => <Pan key={o.id} o={o} tous={tous} />)}
      </div>
      <p className="vt-tb-legende">Exemple d’un tableau de bord type : l’entreprise, les pièces et les nombres sont fictifs. Le vôtre est construit pour votre activité.</p>
    </div>
  )
}
