import { useEffect, useRef, type RefObject } from 'react'
import { drawIris } from '../lib/iris'

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/**
 * The cut between two pinned scenes, the same one the hero makes into the
 * premise: the outgoing scene pushes in while a six-blade iris shuts on it,
 * the incoming scene appears behind the shut iris, and the iris opens on it.
 *
 * The incoming section must be pulled up a screen (-mt-[100svh]) so it lies
 * over the end of the outgoing pin; `track` starts at that section's top.
 */
export function LensCut({ track, pin, prev }: { track: RefObject<HTMLElement | null>; pin: RefObject<HTMLElement | null>; prev: string }) {
  const svg = useRef<SVGSVGElement>(null)
  const iris = useRef<SVGPathElement>(null)
  const blades = useRef<SVGPathElement>(null)
  const ring = useRef<SVGPathElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const parts = { svg: svg.current, iris: iris.current, blades: blades.current, ring: ring.current }
    const out = document.querySelector<HTMLElement>(prev)
    // write only on change: neighbouring cuts touch the same pins at other scroll ranges
    const last: Record<string, string> = {}
    const put = (el: HTMLElement | null | undefined, k: 'opacity' | 'transform' | 'visibility', v: string) => {
      if (!el || last[k + (el === out ? 'o' : 'i')] === v) return
      last[k + (el === out ? 'o' : 'i')] = v
      el.style[k] = v
    }
    let raf = 0
    const tick = () => {
      const tr = track.current
      const vh = innerHeight
      const top = tr ? tr.getBoundingClientRect().top : 1e9
      if (top < vh * 1.5 && top > -vh * 1.5) {
        const q = 1 - top / vh
        const open = reduce || q <= 0.8 || q >= 1.4 ? -1 : q < 1 ? 1 - smooth(0.8, 1, q) : smooth(1, 1.4, q)
        drawIris(parts, open, q * 1.8)
        // the incoming scene waits behind the outgoing one, the outgoing one leaves with the shut iris
        put(pin.current, 'opacity', q < 1 ? '0' : '1')
        put(out, 'visibility', q < 1 ? '' : 'hidden')
        if (!reduce) {
          put(out, 'transform', q > 0.6 && q < 1.05 ? `scale(${(1 + 0.14 * smooth(0.6, 1, q)).toFixed(4)})` : '')
          put(pin.current, 'transform', q > 1 && q < 1.4 ? `scale(${(1.08 - 0.08 * smooth(1, 1.4, q)).toFixed(4)})` : '')
        }
      } else {
        // a fast jump can skip the frames in between
        if (parts.svg) parts.svg.style.visibility = 'hidden'
        put(out, 'visibility', '')
        put(out, 'transform', '')
        put(pin.current, 'transform', '')
        put(pin.current, 'opacity', top >= vh * 1.5 ? '0' : '1')
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [track, pin, prev])

  return (
    <svg ref={svg} aria-hidden className="pointer-events-none fixed inset-0 z-20 h-full w-full" style={{ visibility: 'hidden' }}>
      <path ref={iris} fill="#050505" fillRule="evenodd" />
      <path ref={blades} fill="none" stroke="rgba(245,243,239,0.16)" strokeWidth="1" />
      <path ref={ring} fill="none" stroke="#c6ff3d" strokeWidth="1.5" />
    </svg>
  )
}
