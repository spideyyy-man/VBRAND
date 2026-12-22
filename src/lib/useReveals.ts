import { useEffect } from 'react'
import gsap from 'gsap'
import { onScroll } from './scroll'
import { box } from './whileNear'
import { W } from '../three/path'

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
 * Fly-through. Every hand-off that is not a lens cut is one camera move: the outgoing scene rushes
 * past the lens (scales up around the screen centre and dissolves, in front), while the incoming one
 * approaches out of the depth of the 3D world behind it. Both are tied to the scroll, over the same
 * band in which the WebGL camera travels to the next set (see actBlend), so page and world move as
 * one shot. The hero's iris and the two pulled-up cuts (-mt, LensCut) keep their own transitions.
 */
export function useFlythrough() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const secs = gsap.utils.toArray<HTMLElement>('main > section')
    const cut = (el?: HTMLElement) => !!el && parseFloat(getComputedStyle(el).marginTop) < 0
    const items = secs.map((sec, i) => ({
      sec,
      enter: i > 0 && secs[i - 1].id !== 'top' && !cut(sec),
      exit: i < secs.length - 1 && sec.id !== 'top' && !cut(secs[i + 1]),
      last: '',
    }))
    const smooth = (v: number) => v * v * (3 - 2 * v)
    const clamp = (v: number) => Math.min(1, Math.max(0, v))
    // an editor's cut, named on the incoming section: data-cut="rack" | "whip" | "leak"; anything else flies through
    const cutOf = (i: number) => (i >= 0 && i < secs.length ? secs[i].dataset.cut ?? '' : '')
    const fx = document.getElementById('cutfx')
    let lastFx = ''
    const unsub = onScroll((s) => {
      let whip = 0
      let whipDir = 0
      let leak = 0
      for (const [idx, it] of items.entries()) {
        const b = box(it.sec)
        const e = it.enter ? smooth(clamp(b.top / s.vh)) : 0 // 1 while still deep, 0 once landed
        const k = it.exit ? clamp(1 - b.bottom / s.vh) : 0 // 0 in place, 1 once past the lens
        const kk = k * k
        const cin = it.enter ? cutOf(idx) : ''
        const cout = it.exit ? cutOf(idx + 1) : ''
        // the cut's own moment, 0..1..0 across the hand-over, read from whichever side is moving
        if (cin === 'whip' && e) {
          whip = Math.max(whip, Math.sin(Math.PI * (1 - e)))
          whipDir = 1 - e
        }
        if (cout === 'whip' && k) {
          whip = Math.max(whip, Math.sin(Math.PI * k))
          whipDir = k
        }
        if (cin === 'leak' && e) leak = Math.max(leak, Math.sin(Math.PI * (1 - e)))
        if (cout === 'leak' && k) leak = Math.max(leak, Math.sin(Math.PI * k))
        // off screen it needs no styling (and a scaled layer per far section would cost memory)
        const key = b.top < s.vh && b.bottom > 0 && (e || kk) ? `${e.toFixed(3)}|${kk.toFixed(3)}` : ''
        if (key === it.last) continue
        it.last = key
        const st = it.sec.style
        if (!key) {
          st.transform = st.opacity = st.transformOrigin = st.zIndex = st.willChange = st.filter = ''
          continue
        }
        st.willChange = 'transform, opacity'
        st.transformOrigin = `50% ${(s.vh / 2 - b.top).toFixed(0)}px` // the centre of the screen, not of the section
        st.zIndex = kk ? '11' : '' // the scene passing the camera is the nearer one
        // each side of a hand-over moves the way its cut does
        const parts: string[] = []
        let op = 1
        let blur = 0
        if (e) {
          if (cin === 'whip') {
            parts.push(`translate3d(${(e * e * 70).toFixed(2)}vw,0,0) skewX(${(-e * 6).toFixed(2)}deg)`)
            op *= clamp((1 - e) / 0.5)
          } else if (cin === 'leak') {
            parts.push(`scale(${(1 + 0.04 * e).toFixed(4)})`)
            op *= 1 - e
          } else if (cin === 'rack') {
            parts.push(`scale(${(1 + 0.03 * e).toFixed(4)})`)
            op *= clamp((1 - e) / 0.6)
            blur = Math.max(blur, e)
          } else {
            parts.push(`scale(${(1 - 0.36 * e).toFixed(4)})`)
            op *= clamp((1 - e) / 0.7)
          }
        }
        if (k) {
          if (cout === 'whip') {
            parts.push(`translate3d(${(-kk * 70).toFixed(2)}vw,0,0) skewX(${(-k * 6).toFixed(2)}deg)`)
            op *= 1 - kk
          } else if (cout === 'leak') {
            parts.push(`scale(${(1 + 0.05 * k).toFixed(4)})`)
            op *= 1 - k
          } else if (cout === 'rack') {
            op *= 1 - kk
            blur = Math.max(blur, k)
          } else {
            parts.push(`scale(${(1 + 0.55 * kk).toFixed(4)})`)
            op *= 1 - kk
          }
        }
        st.transform = parts.join(' ')
        st.opacity = op.toFixed(3)
        // the focus racks off one scene onto the next; stepped, so the blur re-rasterises a handful of times, not every frame
        st.filter = blur > 0.05 ? `blur(${Math.ceil(blur * 6) * 2}px)` : ''
      }
      W.whip = whip
      const f = `${whip.toFixed(3)}|${whipDir.toFixed(3)}|${leak.toFixed(3)}`
      if (fx && f !== lastFx) {
        lastFx = f
        fx.style.setProperty('--whip', whip.toFixed(3))
        fx.style.setProperty('--wx', `${(whipDir * -100).toFixed(1)}%`)
        fx.style.setProperty('--leak', leak.toFixed(3))
        fx.style.visibility = whip || leak ? '' : 'hidden'
      }
    })
    return () => {
      unsub()
      items.forEach(({ sec: { style: st } }) => (st.transform = st.opacity = st.transformOrigin = st.zIndex = st.willChange = st.filter = ''))
    }
  }, [])
}
