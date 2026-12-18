import { S } from './scroll'
/**
 * Runs `frame` every animation frame, but only while `el` is within a screen
 * and a half of the viewport. Pinned sections each drive their own loop; left
 * running off-screen, eight of them read layout every frame and halve the
 * frame rate on an integrated GPU. Returns the cleanup.
 */
export function whileNear(el: Element | null, frame: (now: number) => void, margin = '150% 0px') {
  if (!el) return () => {}
  let raf = 0
  const loop = (now: number) => {
    frame(now)
    raf = requestAnimationFrame(loop)
  }
  const io = new IntersectionObserver(
    ([e]) => {
      cancelAnimationFrame(raf)
      raf = 0
      // one more frame either way, so a section settles into its off-screen state
      raf = requestAnimationFrame(e.isIntersecting ? loop : frame)
    },
    { rootMargin: margin },
  )
  io.observe(el)
  return () => {
    io.disconnect()
    cancelAnimationFrame(raf)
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
