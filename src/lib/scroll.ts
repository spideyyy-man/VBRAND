import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'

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

/**
 * Smooth scroll. The DOM and the camera read the same eased scroll value each frame,
 * which is what keeps the copy and the 3D moving as one. Null under reduced motion.
 */
export let lenis: Lenis | null = null

type Anchor = { id: string; top: number }

let anchors: Anchor[] = []
let observers: Array<(s: ScrollState) => void> = []
let rafId = 0
let lastY = 0
let lastT = 0
let cleanupFns: Array<() => void> = []

/** Document offset from layout alone: sections are scaled in flight (useFlythrough), and a rect read then would be off. */
export function docTop(el: Element) {
  let top = 0
  for (let n = el as HTMLElement | null; n; n = n.offsetParent as HTMLElement | null) top += n.offsetTop
  return top
}

export function measureAnchors() {
  pageH = 0
  // offsetTop is relative to the nearest positioned ancestor, which is wrong for
  // markers nested inside sections. Use document-absolute geometry instead.
  // inside main only: an act marker anywhere else (an overlay, a follower) would shift every camera key
  const nodes = Array.from(document.querySelectorAll<HTMLElement>('main [data-act]'))
  // data-act-offset (in screens) moves a scene's mark down its section: a scene cut in behind an iris is marked where the iris shuts
  anchors = nodes.map((el) => ({
    id: el.dataset.act ?? '',
    top: Math.round(docTop(el) + Number(el.dataset.actOffset ?? 0) * window.innerHeight),
  }))
  anchors.sort((a, b) => a.top - b.top)
  read()
}

/* page height only changes on resize / late content; measuring it per scroll tick forced a layout every frame */
let pageH = 0
function read() {
  const vh = window.innerHeight
  if (!pageH) pageH = document.documentElement.scrollHeight
  const max = Math.max(1, pageH - vh)
  const y = lenis ? lenis.animatedScroll : window.scrollY || window.pageYOffset || 0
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

/*
 * Hold, then travel. The camera holds on a scene while its copy is being read and
 * only moves while the boundary to the next section crosses the screen: travel
 * starts when that boundary is LEAVE of the way down the viewport and lands when it
 * reaches ARRIVE — so the next scene is framed exactly as its heading arrives.
 * (A linear map across the whole section had the camera half-way to the next
 * scene, and the current stage faded out, while its copy was still mid-screen.)
 */
const LEAVE = 0.8
const ARRIVE = 0.15

/**
 * Which act are we between, and how far through the transition?
 * Act indices follow the `[data-act]` elements in document order.
 */
export function actBlend(): { i: number; t: number } {
  if (anchors.length < 2) return { i: 0, t: 0 }
  const y = S.y
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i].top
    const b = anchors[i + 1].top
    const end = b - ARRIVE * S.vh
    // short sections: travel may not start before the camera has arrived here
    const start = Math.min(end - 1, Math.max(b - LEAVE * S.vh, a - ARRIVE * S.vh))
    if (y < start) return { i, t: 0 }
    if (y < end) return { i, t: (y - start) / (end - start) }
  }
  return { i: anchors.length - 2, t: 1 }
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

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new Lenis({ autoRaf: false, lerp: 0.085 })
    // read on Lenis's own tick so the camera never trails the copy by a frame
    lenis.on('scroll', read)
    const tick = (time: number) => lenis?.raf(time * 1000)
    gsap.ticker.add(tick, false, true) // first in the frame: section loops write their styles after the scroll lands
    gsap.ticker.lagSmoothing(0)
    cleanupFns.push(() => {
      gsap.ticker.remove(tick)
      lenis?.destroy()
      lenis = null
    })
  }

  // Lenis already reads on its own tick; a native listener too ran every observer twice a frame
  if (!lenis) window.addEventListener('scroll', onScrollEvent, { passive: true })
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
  if (lenis) lenis.scrollTo(top, { duration: 1.6 })
  else window.scrollTo({ top, behavior: 'smooth' })
}

export const smoothstep = (t: number) => t * t * (3 - 2 * t)
