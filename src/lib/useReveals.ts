import { useEffect } from 'react'
import gsap from 'gsap'
import { onScroll } from './scroll'
import { box } from './whileNear'

/*
 * No ScrollTrigger here: on every scroll tick it read pageYOffset after the pinned sections
 * had written their styles, forcing a full-page style and layout each frame (a third of the
 * main thread in Services). Reveals use an IntersectionObserver; the pass-through rides the
 * shared scroll tick with cached geometry.
 */

/**
 * One reveal system for the whole page.
 *
 * Elements marked [data-reveal] animate in once as they enter, batched so everything that
 * enters together staggers as one group. data-reveal="mask" wipes in, "scale" grows in.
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

    const masks = nodes.filter((n) => n.dataset.reveal === 'mask')
    const rest = nodes.filter((n) => n.dataset.reveal !== 'mask')
    gsap.set(rest, { opacity: 0, y: 26 })
    gsap.set(masks, { opacity: 1, y: 0, clipPath: 'inset(0% 100% 0% 0%)' })
    gsap.set(rest.filter((n) => n.dataset.reveal === 'scale'), { opacity: 0, y: 0, scale: 0.94 })

    const play = (batch: HTMLElement[], vars: gsap.TweenVars) => {
      // cap the spread: a nav jump batches every element passed, and a fixed step left late ones hidden for seconds
      gsap.to(batch, { ...vars, stagger: Math.min(0.075, 0.6 / batch.length), overwrite: true, onStart: () => batch.forEach((el) => el.classList.add('is-in')) })
    }
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting || e.boundingClientRect.top < 0).map((e) => e.target as HTMLElement)
        hit.forEach((el) => io.unobserve(el))
        const m = hit.filter((el) => el.dataset.reveal === 'mask')
        const r = hit.filter((el) => el.dataset.reveal !== 'mask')
        if (r.length) play(r, { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'expo.out' })
        if (m.length) play(m, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'expo.out' })
      },
      // enters at 90% of the viewport, like the old 'top 90%' start
      { rootMargin: '0px 0px -10% 0px' },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/**
 * Pass-through. A section's copy recedes over the same scroll band in which the camera travels
 * to the next scene (its bottom edge crossing 75% → 10% of the viewport, see actBlend), so text
 * and world leave together instead of the copy scrolling flat over a moving camera. Hero and
 * contact are the bookends: skipped, and pinned scenes ([data-pinned]) leave through their own
 * lens cut instead.
 */
export function useParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = gsap.utils
      .toArray<HTMLElement>('section[data-act]:not(#top):not(#contact):not([data-pinned])')
      .map((sec) => ({ sec, shell: sec.querySelector<HTMLElement>('.shell'), last: -1 }))
      .filter((x): x is { sec: HTMLElement; shell: HTMLElement; last: number } => !!x.shell)
    const unsub = onScroll((s) => {
      for (const it of items) {
        const b = box(it.sec).bottom / s.vh
        const k = Math.min(1, Math.max(0, (0.75 - b) / 0.65))
        const e = Math.round(k * k * 1000) / 1000 // power2.in
        if (e === it.last) continue
        it.last = e
        it.shell.style.opacity = String(1 - e)
        it.shell.style.transform = e ? `translate3d(0, ${-70 * e}px, 0) scale(${1 - 0.04 * e})` : ''
      }
    })
    return () => {
      unsub()
      items.forEach((it) => {
        it.shell.style.opacity = ''
        it.shell.style.transform = ''
      })
    }
  }, [])
}
