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
      // Masks have their own batch; sharing targets here let overwrite:true kill the clip tween mid-reveal.
      ScrollTrigger.batch('[data-reveal]:not([data-reveal="mask"])', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'expo.out',
            // cap the spread: a nav jump batches every element passed, and a fixed step left late ones hidden for seconds
            stagger: Math.min(0.075, 0.6 / batch.length),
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
            stagger: Math.min(0.09, 0.6 / batch.length),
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

      /*
       * Pass-through. A section's copy recedes over the same scroll band in which the
       * camera travels to the next scene (its bottom edge crossing ~80% → 15% of the
       * viewport, see actBlend), so text and world leave together instead of the copy
       * scrolling flat over a moving camera. Hero and contact are the bookends: skipped,
       * and pinned scenes ([data-pinned]) leave through their own lens cut instead.
       */
      gsap.utils.toArray<HTMLElement>('section[data-act]:not(#top):not(#contact):not([data-pinned])').forEach((sec) => {
        const shell = sec.querySelector<HTMLElement>('.shell')
        if (!shell) return
        gsap.fromTo(
          shell,
          { opacity: 1, y: 0, scale: 1 },
          {
            opacity: 0,
            y: -70,
            scale: 0.96,
            ease: 'power2.in',
            scrollTrigger: { trigger: sec, start: 'bottom 75%', end: 'bottom 10%', scrub: true },
          },
        )
      })
    })
    return () => ctx.revert()
  }, [])
}
