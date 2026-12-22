import { whileNear } from '../lib/whileNear'
import { cue } from '../lib/sound'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { S, scrollToId } from '../lib/scroll'
import { drawIris } from '../lib/iris'

/** The page as a film: one clip per scene, sized by how long it plays. */
const REELS: [string, string][] = [
  ['top', 'Open'],
  ['problem', 'Premise'],
  ['position', 'Position'],
  ['services', 'Services'],
  ['art', 'Craft'],
  ['content', 'Formats'],
  ['work', 'Work'],
  ['studio', 'Studio'],
  ['contact', 'Contact'],
]

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export function Hero({ booted }: { booted: boolean }) {
  const sec = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const tc = useRef<HTMLSpanElement>(null)
  const head = useRef<HTMLSpanElement>(null)
  const reel = useRef<HTMLDivElement>(null)
  const dock = useRef<HTMLDivElement>(null)
  const irisSvg = useRef<SVGSVGElement>(null)
  const iris = useRef<SVGPathElement>(null)
  const blades = useRef<SVGPathElement>(null)
  const ring = useRef<SVGPathElement>(null)

  /* The labels wait for the work light to catch (stages/opening.tsx). */
  useEffect(() => {
    const el = sec.current
    if (!booted || !el) return
    document.documentElement.dataset.booted = '1'
    const q = gsap.utils.selector(el)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(q('[data-hero-fade]'), { opacity: 1 })
      return
    }
    const tl = gsap.fromTo(q('[data-hero-fade]'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.09, delay: 2.4 })
    return () => {
      tl.kill()
    }
  }, [booted])

  /*
   * The timecode, the reel bar, the dock and the iris ride the scroll; the shot
   * itself is the world (three/stages/opening.tsx). One loop, idle off screen.
   */
  useEffect(() => {
    const el = sec.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lastTc = ''
    // the reel bar never moves sideways: measure once, not per frame
    let rbX = { left: 0, width: 0 }, kidX: { left: number; right: number }[] = []
    const place = () => {
      const rb = reel.current
      if (!rb) return
      const r = rb.getBoundingClientRect()
      rbX = { left: r.left, width: r.width }
      kidX = Array.from(rb.children).map((k) => {
        const kr = k.getBoundingClientRect()
        return { left: kr.left, right: kr.right }
      })
    }
    place()
    document.fonts?.ready.then(place).catch(() => {})
    addEventListener('resize', place)

    let onReel = -1
    let shut = false
    const tick = () => {
      const vh = innerHeight
      const y = S.y
      if (y < vh * 2.6) {
        // the playhead runs the whole page
        const max = S.max
        if (head.current) head.current.style.left = `${((y / max) * 100).toFixed(2)}%`
        const f = Math.floor((y / max) * 180 * 24)
        const code = `00:${String(Math.floor(f / 1440)).padStart(2, '0')}:${String(Math.floor(f / 24) % 60).padStart(2, '0')}:${String(f % 24).padStart(2, '0')}`
        if (code !== lastTc && tc.current) tc.current.textContent = lastTc = code

        // the reel under the playhead lights up: Open, then Premise as we come through the lens
        const rb = reel.current
        if (rb) {
          const box = rbX
          const hx = box.left + (y / max) * box.width
          const kids = Array.from(rb.children) as HTMLElement[]
          const at = kidX.findIndex((r) => hx >= r.left && hx <= r.right + 3)
          if (at !== onReel) {
            kids.forEach((k, i) => (k.dataset.on = i === at ? '1' : ''))
            onReel = at
          }
        }

        // the timeline stays on screen through the dive, then sinks behind the premise
        const q = y / vh
        const dk = dock.current
        if (dk) {
          // phones have no room beside the premise copy, so it clears out instead of dimming
          const a = innerWidth < 768
            ? 1 - smooth(1.15, 1.45, q)
            : q < 1.3 ? 1 : q < 1.7 ? 1 - 0.55 * smooth(1.3, 1.7, q) : 0.45 * (1 - smooth(1.95, 2.35, q))
          dk.style.opacity = a.toFixed(3)
          dk.style.visibility = a < 0.02 ? 'hidden' : 'visible'
        }

        // the aperture: closes on the lens glass, reopens on the premise
        const open = reduce || q <= 0.8 || q >= 1.4 ? -1 : q < 1 ? 1 - smooth(0.8, 1, q) : smooth(1, 1.4, q)
        drawIris({ svg: irisSvg.current, iris: iris.current, blades: blades.current, ring: ring.current }, open, q * 1.8)
        if (q >= 1 !== shut) {
          shut = q >= 1
          if (q > 0.8 && q < 1.4) cue('cut') // the blades meet
        }
      } else {
        // a fast jump (nav link, fling) can skip the fade-out frames above
        if (dock.current) dock.current.style.visibility = 'hidden'
        if (irisSvg.current) irisSvg.current.style.visibility = 'hidden'
      }
    }
    const stop = whileNear(el, tick)
    return () => {
      removeEventListener('resize', place)
      stop()
    }
  }, [])

  /* Size each reel by its scene's real length, once layout settles. */
  useEffect(() => {
    const size = () => {
      const box = reel.current
      if (!box) return
      const tops = REELS.map(([id]) => document.getElementById(id)?.getBoundingClientRect().top ?? 0)
      const end = document.documentElement.scrollHeight - scrollY
      Array.from(box.children).forEach((c, i) => {
        const len = (tops[i + 1] ?? end) - tops[i]
        ;(c as HTMLElement).style.flexGrow = String(Math.max(1, len))
      })
    }
    size()
    const t = window.setTimeout(size, 1600)
    addEventListener('resize', size)
    return () => {
      window.clearTimeout(t)
      removeEventListener('resize', size)
    }
  }, [])

  return (
    <section ref={sec} id="top" data-act="identity" className="relative h-[200svh]">
      <div ref={stage} className="sticky top-0 isolate h-[100svh] overflow-hidden">
        {/* the shot is the world behind; the words are projected there, and here for everyone else */}
        <h1 className="sr-only">Films people remember.</h1>
        <div className="shell absolute inset-x-0 top-0 flex items-start justify-between gap-6 pt-[104px]">
          <p data-hero-fade className="label opacity-0">
            VBRAND<span className="hidden sm:inline"> <span className="text-paper/45">—</span> video production studio</span>
          </p>
          <p data-hero-fade className="label flex items-center gap-2 whitespace-nowrap opacity-0">
            <span
              className="inline-block h-[6px] w-[6px] rounded-full bg-lime"
              style={{ animation: 'pulseDot 2.6s ease-in-out infinite' }}
            />
            Accepting projects
          </p>
        </div>

      </div>

      {/* the iris: blades close on the lens glass and open again on the premise */}
      <svg ref={irisSvg} aria-hidden className="pointer-events-none fixed inset-0 z-[5] h-full w-full" style={{ visibility: 'hidden' }}>
        <path ref={iris} fill="#050505" fillRule="evenodd" />
        <path ref={blades} fill="none" stroke="rgba(245,243,239,0.16)" strokeWidth="1" />
        <path ref={ring} fill="none" stroke="#c6ff3d" strokeWidth="1.5" />
      </svg>

      {/* the timeline: the whole page as one film; it rides behind the content through the dive */}
      <div ref={dock} className="pointer-events-none fixed inset-x-0 bottom-0 z-[5]">
        <div data-hero-fade className="shell pointer-events-auto pb-7 opacity-0">
          <div className="mb-3 flex items-end justify-between gap-6">
            <p className="label text-paper/60">
              <span ref={tc} className="tabular-nums text-paper/90">00:00:00:00</span>
              <span className="hidden sm:inline"> &nbsp;/&nbsp; 00:03:00:00</span>
            </p>
            <button onClick={() => scrollToId('problem', 0)} className="label group flex min-h-[44px] items-center gap-3 text-paper">
              Scroll to play
              <span className="hero-play grid h-9 w-9 place-items-center rounded-full border border-lime/60 text-lime transition-colors group-hover:bg-lime group-hover:text-obsidian">
                <svg width="9" height="10" viewBox="0 0 9 10" aria-hidden>
                  <path d="M0 0l9 5-9 5z" fill="currentColor" />
                </svg>
              </span>
            </button>
          </div>
          <div className="relative">
            <div ref={reel} className="flex h-8 gap-[3px]">
              {/* a pointer shortcut to each scene; the nav carries the same jumps for keyboard and touch */}
              {REELS.map(([id, name], i) => (
                <div
                  key={id}
                  aria-hidden
                  onClick={() => scrollToId(id, id === 'top' ? 0 : 60)}
                  data-on={i === 0 ? '1' : ''}
                  className="group relative min-w-0 flex-1 cursor-pointer overflow-hidden rounded-[3px] border border-paper/12 bg-paper/[0.04] transition-colors duration-500 hover:border-paper/40 data-[on='1']:border-lime/60 data-[on='1']:bg-lime/15"
                >
                  <span className="label absolute left-2 top-1/2 hidden -translate-y-1/2 truncate text-[0.6rem] text-paper/55 group-hover:text-paper group-data-[on='1']:text-paper md:block">
                    {name}
                  </span>
                </div>
              ))}
            </div>
            <span ref={head} className="pointer-events-none absolute -bottom-1.5 -top-1.5 left-0 w-px bg-lime">
              <span className="absolute -left-[5px] -top-1 h-2.5 w-[11px] bg-lime [clip-path:polygon(0_0,100%_0,50%_100%)]" />
            </span>
          </div>
        </div>
      </div>

      {/* where the dive into the world begins */}
      <div data-act="enter" className="absolute left-0 top-[100svh] h-px w-px" aria-hidden />
    </section>
  )
}
