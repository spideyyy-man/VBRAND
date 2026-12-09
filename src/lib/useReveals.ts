import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * One reveal system for the whole page.
 *
 * Elements marked [data-reveal] animate in once as they enter, batched so a
 * single ScrollTrigger handles an entire section instead of one per node.
 * Elements can opt into a slower/offset entrance with data-reveal="up|mask|scale".
 */
export function useReveals(deps: unknown[] = []) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nodes = gsap.utils.toArray<HTMLElement>('[data-reveal]')

    if (reduce) {
      gsap.set(nodes, { opacity: 1, y: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' })
      nodes.forEach((n) => n.classList.add('is-in'))
      return
    }

    gsap.set(nodes, { opacity: 0, y: 26 })
    gsap.set('[data-reveal="mask"]', { opacity: 1, y: 0, clipPath: 'inset(0% 100% 0% 0%)' })
    gsap.set('[data-reveal="scale"]', { opacity: 0, y: 0, scale: 0.94 })

    const ctx = gsap.context(() => {
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.075,
            overwrite: true,
            onStart: () => batch.forEach((el) => el.classList.add('is-in')),
          })
        },
      })

      ScrollTrigger.batch('[data-reveal="mask"]', {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'expo.out',
            stagger: 0.09,
            overwrite: true,
            onStart: () => batch.forEach((el) => el.classList.add('is-in')),
          })
        },
      })
    })

    requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** Parallax offset for decorative layers. Intensity is set with data-speed. */
export function useParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallax ?? 0.12)
        gsap.to(el, {
          yPercent: -speed * 100,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
      })
    })
    return () => ctx.revert()
  }, [])
}
