/**
 * A single source of truth for scroll position.
 *
 * The DOM writes into this object; the WebGL camera reads it inside useFrame.
 * Nothing here triggers a React re-render, which is what keeps the render loop
 * at a stable frame rate while the page scrolls.
 */

export type ScrollState = {
  y: number
  max: number
  /** whole-page progress, 0..1 */
  p: number
  vh: number
  /** recent scroll velocity, used for a subtle camera tilt */
  vel: number
}

export const S: ScrollState = { y: 0, max: 1, p: 0, vh: 800, vel: 0 }

type Anchor = { id: string; top: number }

let anchors: Anchor[] = []
let observers: Array<(s: ScrollState) => void> = []
let rafId = 0
let lastY = 0
let lastT = 0
let cleanupFns: Array<() => void> = []

export function registerAnchor(id: string, el: HTMLElement | null) {
  anchors = anchors.filter((a) => a.id !== id)
  if (el) anchors.push({ id, top: 0 })
  measureAnchors()
}

export function measureAnchors() {
  // offsetTop is relative to the nearest positioned ancestor, which is wrong for
  // markers nested inside sections. Use document-absolute geometry instead.
  const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-act]'))
  anchors = nodes.map((el) => ({
    id: el.dataset.act ?? '',
    top: Math.round(el.getBoundingClientRect().top + window.scrollY),
  }))
  anchors.sort((a, b) => a.top - b.top)
  read()
}

function read() {
  const vh = window.innerHeight
  const max = Math.max(1, document.documentElement.scrollHeight - vh)
  const y = window.scrollY || window.pageYOffset || 0
  const now = performance.now()
  const dt = Math.max(8, now - lastT)
  S.vel = (y - lastY) / dt
  lastY = y
  lastT = now
  S.y = y
  S.vh = vh
  S.max = max
  S.p = Math.min(1, Math.max(0, y / max))
  observers.forEach((fn) => fn({ ...S }))
}

/**
 * Which act are we between, and how far through the transition?
 * Act indices follow the `[data-act]` elements in document order.
 */
export function actBlend(): { i: number; t: number } {
  if (anchors.length < 2) return { i: 0, t: 0 }
  const y = S.y + S.vh * 0.12
  if (y <= anchors[0].top) return { i: 0, t: 0 }

  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i].top
    const b = anchors[i + 1].top
    if (y >= a && y < b) {
      const t = b - a < 1 ? 1 : (y - a) / (b - a)
      return { i, t: Math.min(1, Math.max(0, t)) }
    }
  }
  return { i: anchors.length - 2, t: 1 }
}

export function actCount() {
  return anchors.length
}

export function onScroll(fn: (s: ScrollState) => void) {
  observers.push(fn)
  return () => {
    observers = observers.filter((o) => o !== fn)
  }
}

export function initScroll() {
  const onScrollEvent = () => {
    if (rafId) return
    rafId = requestAnimationFrame(() => {
      rafId = 0
      read()
    })
  }

  let resizeTimer = 0
  const onResize = () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      measureAnchors()
    }, 120)
  }

  window.addEventListener('scroll', onScrollEvent, { passive: true })
  window.addEventListener('resize', onResize)
  window.addEventListener('orientationchange', onResize)

  // Images/fonts landing late can shift section offsets.
  const ro = new ResizeObserver(onResize)
  ro.observe(document.body)

  measureAnchors()
  read()

  cleanupFns.push(() => {
    window.removeEventListener('scroll', onScrollEvent)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('orientationchange', onResize)
    ro.disconnect()
    if (rafId) cancelAnimationFrame(rafId)
  })

  return () => {
    cleanupFns.forEach((fn) => fn())
    cleanupFns = []
  }
}

export function scrollToId(id: string, offset = 0) {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: 'smooth' })
}

export const smoothstep = (t: number) => t * t * (3 - 2 * t)
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
