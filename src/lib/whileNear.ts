import gsap from 'gsap'
import { S } from './scroll'
/**
 * Runs `frame` every animation frame, but only while `el` is within a screen
 * and a half of the viewport. Pinned sections each drive their own loop; left
 * running off-screen, eight of them read layout every frame and halve the
 * frame rate on an integrated GPU. Returns the cleanup.
 *
 * The loops ride the GSAP ticker, behind Lenis (prioritised in scroll.ts): the
 * scroll is applied first and the style writes after it, all in one pass. On
 * their own rAF they ran first, dirtied the page, and Lenis's scrollTo then
 * forced a full-page style and layout every frame.
 */
export function whileNear(el: Element | null, frame: (now: number) => void, margin = '150% 0px') {
  if (!el) return () => {}
  const loop = () => frame(performance.now())
  let on = false
  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting === on) return
      on = e.isIntersecting
      if (on) gsap.ticker.add(loop)
      else {
        gsap.ticker.remove(loop)
        gsap.ticker.add(loop, true) // one more frame, so a section settles into its off-screen state
      }
    },
    { rootMargin: margin },
  )
  io.observe(el)
  return () => {
    io.disconnect()
    gsap.ticker.remove(loop)
  }
}

/*
 * Where a scroll track is, without a layout read per frame. Its document offset
 * is measured once (and again after any resize), then moved by the scroll
 * position the scroll system already keeps. Several loops calling
 * getBoundingClientRect between each other's style writes forced a full
 * layout per loop per frame.
 */
const docBox = new WeakMap<Element, { top: number; height: number; gen: number }>()
let gen = 0
if (typeof window !== 'undefined') {
  const bump = () => void gen++
  addEventListener('resize', bump)
  addEventListener('load', bump)
  document.fonts?.ready.then(bump).catch(() => {})
  new ResizeObserver(bump).observe(document.documentElement)
}
export function box(el: Element) {
  let c = docBox.get(el)
  if (!c || c.gen !== gen) {
    const r = el.getBoundingClientRect()
    c = { top: r.top + scrollY, height: r.height, gen }
    docBox.set(el, c)
  }
  const top = c.top - S.y
  return { top, bottom: top + c.height, height: c.height }
}

/*
 * Whether a track holds the middle of the screen. Footage rolls only then: sections hand over
 * across a screen of overlap, and two videos decoding at once halve the frame rate on an
 * integrated GPU. Only one section can hold the centre line, so only one film rolls.
 */
export const holdsCentre = (r: { top: number; bottom: number }) => r.top < innerHeight / 2 && r.bottom > innerHeight / 2
