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
    // Le carrousel du héros (M2, d'après vocalchat) : il avance seul toutes les 5 s ; il s'arrête au survol ou au focus, et pour de
    // bon dès que la personne le manipule. Sans script, il reste manipulable (boutons radio + CSS).
    const minuteries: number[] = []
    racine.querySelectorAll<HTMLElement>('[data-carrousel]').forEach((car) => {
      const radios = Array.from(car.querySelectorAll<HTMLInputElement>('input[type="radio"]'))
      if (radios.length < 2) return
      let pause = false, fini = false
      car.addEventListener('pointerenter', () => { pause = true })
      car.addEventListener('pointerleave', () => { pause = false })
      car.addEventListener('focusin', () => { pause = true })
      car.addEventListener('focusout', () => { pause = false })
      car.addEventListener('click', () => { fini = true })
      car.addEventListener('keydown', () => { fini = true })
      minuteries.push(window.setInterval(() => {
        if (pause || fini || document.hidden) return
        const i = radios.findIndex((r) => r.checked)
        radios[(i + 1) % radios.length].checked = true
      }, 5000))
    })
    return () => { io.disconnect(); clearTimeout(filet); minuteries.forEach((m) => clearInterval(m)) }
  }, [])
  return null
}
