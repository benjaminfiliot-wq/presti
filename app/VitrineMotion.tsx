'use client'

import { useEffect } from 'react'

/**
 * Apparitions au défilement de la vitrine (refonte du 07/12, d'après le rythme de vocalchat.ai ; reprise par M5, 08/12).
 * Léger : un IntersectionObserver et une classe, sans GSAP ni WebGL (plans/011-cadrage-01-11/chantier-2-landing-plan.md, lot 7).
 * Filet de sécurité, comme app/Motion.tsx : rien n'est caché tant que le script n'a pas armé la page (`.vt-arme`) ; sans
 * JavaScript, tout est visible ; sous prefers-reduced-motion, rien ne bouge ; après 4 s, tout est montré quoi qu'il arrive.
 *
 * M3 (08/12) : rien de tout cela ne part avant le premier rendu. Le plus grand rendu de la page est le titre du héros ; armer les
 * apparitions lit la géométrie de chaque bloc (une mise en page forcée de toute la page) et le carrousel pose ses écouteurs : ces
 * deux travaux passaient devant le titre. Ils attendent maintenant le premier rendu (« first-contentful-paint »), puis un
 * moment d'oisiveté du navigateur. Effet visible : aucun, sauf que les apparitions s'arment une fraction de seconde plus tard.
 */
function apresPremierRendu(f: () => void): () => void {
  let fait = false, idle = 0, filet = 0, po: PerformanceObserver | undefined
  const lancer = () => {
    if (fait) return
    fait = true
    clearTimeout(filet)
    po?.disconnect()
    if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(f, { timeout: 1500 })
    else idle = window.setTimeout(f, 200)
  }
  if (performance.getEntriesByName('first-contentful-paint').length) lancer()
  else {
    try {
      po = new PerformanceObserver(() => lancer())
      po.observe({ type: 'paint', buffered: true })
    } catch { /* navigateur sans PerformanceObserver « paint » : le filet ci-dessous suffit */ }
    filet = window.setTimeout(lancer, 2500)
  }
  return () => {
    fait = true
    clearTimeout(filet)
    po?.disconnect()
    if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle)
    clearTimeout(idle)
  }
}

export default function VitrineMotion() {
  useEffect(() => {
    const racine = document.querySelector<HTMLElement>('.vt')
    if (!racine) return
    const mouvement = !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window
    let io: IntersectionObserver | undefined
    let filet = 0, suite = 0
    const minuteries: number[] = []
    const oisif = (f: () => void) => (typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(f, { timeout: 400 }) : window.setTimeout(f, 60))
    // Sous le pli, la CSS ne met en page que ce qui approche de l'écran (content-visibility, vitrine.css). Ici, une fois le premier
    // rendu passé, on dépose cette réserve bloc après bloc, chacun dans un moment d'oisiveté : la page finit entièrement rendue (captures
    // pleine page, impression, « rechercher dans la page »), sans qu'une seule tâche longue ne vienne après le titre.
    const deplier = () => {
      const blocs = Array.from(racine.querySelectorAll<HTMLElement>('.vt-blk'))
      const un = () => {
        const b = blocs.shift()
        if (!b) return
        b.classList.add('vt-rendu')
        suite = oisif(un)
      }
      un()
    }
    const armer = () => {
      if (!racine.isConnected) return
      if (mouvement) {
        // `.vt-live` (M5) : la scène de l'appel ; ses lignes (.vt-b) s'écrivent l'une après l'autre quand la scène entre à l'écran.
        const els = Array.from(racine.querySelectorAll<HTMLElement>('.vt-rv, .vt-rvk, .vt-live'))
        racine.querySelectorAll<HTMLElement>('.vt-rvk').forEach((g) => {
          Array.from(g.children).forEach((c, i) => (c as HTMLElement).style.setProperty('--d', `${Math.min(i, 8) * 0.07}s`))
        })
        // Ce qui est déjà à l'écran au chargement reste visible : on n'arme que ce qui est plus bas.
        const bas = els.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92)
        bas.forEach((el) => el.classList.add('vt-cache'))
        racine.classList.add('vt-arme')
        io = new IntersectionObserver((entrees) => {
          for (const e of entrees) if (e.isIntersecting) { e.target.classList.add('vt-vu'); io?.unobserve(e.target) }
        }, { rootMargin: '0px 0px -8% 0px' })
        bas.forEach((el) => io?.observe(el))
        filet = window.setTimeout(() => bas.forEach((el) => el.classList.add('vt-vu')), 4000)
        // Le carrousel du héros (M2, d'après vocalchat) : il avance seul toutes les 5 s ; il s'arrête au survol ou au focus, et pour de
        // bon dès que la personne le manipule. Sans script, il reste manipulable (boutons radio + CSS).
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
      }
      suite = oisif(deplier)
    }
    const annuler = apresPremierRendu(armer)
    return () => {
      annuler(); io?.disconnect(); clearTimeout(filet); minuteries.forEach((m) => clearInterval(m))
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(suite)
      clearTimeout(suite)
    }
  }, [])
  return null
}
