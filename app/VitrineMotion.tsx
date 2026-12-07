'use client'

import { useEffect } from 'react'

/**
 * Apparitions au défilement de la vitrine claire (refonte du 07/12, d'après le rythme de vocalchat.ai).
 * Léger : un IntersectionObserver et une classe, sans GSAP ni WebGL (plans/011-cadrage-01-11/chantier-2-landing-plan.md, lot 7).
 * Filet de sécurité, comme app/Motion.tsx : rien n'est caché tant que le script n'a pas armé la page (`.vt-arme`) ; sans
 * JavaScript, tout est visible ; sous prefers-reduced-motion, rien ne bouge ; après 4 s, tout est montré quoi qu'il arrive.
 */
export default function VitrineMotion() {
  useEffect(() => {
    const racine = document.querySelector<HTMLElement>('.vt')
    if (!racine || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const els = Array.from(racine.querySelectorAll<HTMLElement>('.vt-rv, .vt-rvk'))
    racine.querySelectorAll<HTMLElement>('.vt-rvk').forEach((g) => {
      Array.from(g.children).forEach((c, i) => (c as HTMLElement).style.setProperty('--d', `${Math.min(i, 8) * 0.07}s`))
    })
    // Ce qui est déjà à l'écran au chargement reste visible : on n'arme que ce qui est plus bas.
    const bas = els.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92)
    bas.forEach((el) => el.classList.add('vt-cache'))
    racine.classList.add('vt-arme')
    const io = new IntersectionObserver((entrees) => {
      for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('vt-vu'); io.unobserve(e.target) }
    }, { rootMargin: '0px 0px -8% 0px' })
    bas.forEach((el) => io.observe(el))
    const filet = setTimeout(() => bas.forEach((el) => el.classList.add('vt-vu')), 4000)
    return () => { io.disconnect(); clearTimeout(filet) }
  }, [])
  return null
}
