'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Marque from './Marque'
import { LIEN_RDV, attributsRdv } from '@/lib/rdvEntreprise'

// Barre publique de Presti, refaite le 08/12/2026 (mission M5 de site-presti) pour l'AGENCE IA seule : plus de « Se connecter »,
// plus d'« Essayer gratuitement » (décision de Benjamin du 08/12 : le SaaS sort du site public). Le seul appel à l'action est
// « Parlons de votre activité » (lib/rdvEntreprise.ts : Cal.com si NEXT_PUBLIC_CAL_URL est posée, sinon /contact).
// Styles : app/vitrine.css (.vt-nav), autonome : aucune dépendance à globals.css. Mobile : un bouton de menu ouvre un tiroir plein
// écran ; cibles ≥ 44 px, fermeture à Échap, focus gardé dans le tiroir, aria-expanded/controls.
// Ancres de l'accueil : #solutions, #tableau, #methode (gardées par PublicPied).

const LIENS = [
  { href: '/#solutions', label: 'Solutions' },
  { href: '/#tableau', label: 'Tableau de bord' },
  { href: '/#methode', label: 'Méthode' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
]

export default function PublicNav({ accueil = false }: { accueil?: boolean }) {
  const [ouvert, setOuvert] = useState(false)
  const tiroir = useRef<HTMLDivElement>(null)
  const bouton = useRef<HTMLButtonElement>(null)

  const fermer = useCallback(() => { setOuvert(false); bouton.current?.focus() }, [])

  useEffect(() => {
    if (!ouvert) return
    const t = tiroir.current
    const focusables = () => Array.from(t?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
    focusables()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); fermer(); return }
      if (e.key !== 'Tab') return
      // Le bouton de menu reste dans le cycle (il est au-dessus du tiroir) : Tab ne sort pas du dialogue.
      const f = [...focusables(), ...(bouton.current ? [bouton.current] : [])]
      if (!f.length) return
      const premier = f[0], dernier = f[f.length - 1]
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus() }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus() }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [ouvert, fermer])

  // Les ancres de l'accueil restent des ancres sur l'accueil lui-même.
  const lien = (href: string) => (accueil && href.startsWith('/#') ? href.slice(1) : href)

  // Le tiroir est FRÈRE de l'en-tête (pas dedans) : le backdrop-filter de l'en-tête ferait de lui le bloc conteneur des descendants
  // fixes, et le tiroir serait cantonné à la hauteur de la barre (bug mobile du 29/10).
  return (
    <>
      <header className="vt-nav">
        <nav className="vt-nav-in" aria-label="Navigation principale">
          <a className="vt-marque" href="/"><Marque size={26} />Presti</a>
          <div className="vt-nav-liens">
            {LIENS.map((l) => <a key={l.href} href={lien(l.href)}>{l.label}</a>)}
          </div>
          <a className="vt-btn vt-btn--co vt-btn--sm vt-nav-cta" href={LIEN_RDV} {...attributsRdv} data-rdv>Parlons de votre activité</a>
          <button ref={bouton} type="button" className="vt-burger" aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={ouvert} aria-controls="vt-tiroir" onClick={() => setOuvert((v) => !v)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {ouvert ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>
      </header>
      <div id="vt-tiroir" ref={tiroir} className="vt-tiroir" role="dialog" aria-modal="true" aria-label="Menu" hidden={!ouvert}>
        <nav aria-label="Menu mobile">
          {LIENS.map((l) => <a key={l.href} href={lien(l.href)} onClick={() => setOuvert(false)}>{l.label}</a>)}
        </nav>
        <a className="vt-btn vt-btn--co vt-btn--lg" href={LIEN_RDV} {...attributsRdv} data-rdv onClick={() => setOuvert(false)}>Parlons de votre activité</a>
      </div>
    </>
  )
}
