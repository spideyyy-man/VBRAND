import { whileNear } from '../lib/whileNear'
import { cue } from '../lib/sound'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { S, scrollToId } from '../lib/scroll'
import { drawIris } from '../lib/iris'

/** Three words, cut like footage: each letter is a loose clip until the edit assembles it. */
const LINES = [
  { word: 'Films', className: 'text-paper', align: 'justify-start' },
  { word: 'people', className: 'text-lime', align: 'justify-end' },
  { word: 'remember.', className: 'text-paper', align: 'justify-start' },
]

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

/** Stable pseudo-random per letter, so the scatter never reshuffles between renders. */
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453
  return x - Math.floor(x)
}

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export function Hero({ booted }: { booted: boolean }) {
  const sec = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const knock = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const tc = useRef<HTMLSpanElement>(null)
  const head = useRef<HTMLSpanElement>(null)
  const reel = useRef<HTMLDivElement>(null)
  const dock = useRef<HTMLDivElement>(null)
  const irisSvg = useRef<SVGSVGElement>(null)
  const iris = useRef<SVGPathElement>(null)
  const blades = useRef<SVGPathElement>(null)
  const ring = useRef<SVGPathElement>(null)

  /* The edit: letters fly in from the bin and snap onto their line. */
  useEffect(() => {
    const el = sec.current
    if (!booted || !el) return
    const q = gsap.utils.selector(el)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(q('[data-glyph], [data-hero-fade], [data-cutline]'), { opacity: 1, scaleX: 1 })
      return
    }
    const tl = gsap.timeline()
    tl.fromTo(
      q('[data-glyph]'),
      {
        x: (i: number) => (rnd(i, 1) - 0.5) * innerWidth * 0.9,
        y: (i: number) => (rnd(i, 2) - 0.5) * innerHeight * 0.8,
        rotation: (i: number) => (rnd(i, 3) - 0.5) * 100,
        scale: (i: number) => 0.3 + rnd(i, 4) * 0.9,
        opacity: 0,
      },
      {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: 1.25,
        ease: 'expo.inOut',
        stagger: { each: 0.022, from: 'random' },
      },
    )
      .fromTo(q('[data-cutline]'), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'expo.out', stagger: 0.12 }, '-=0.45')
      .fromTo(q('[data-hero-fade]'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.07 }, '-=0.6')
    return () => {
      tl.kill()
    }
  }, [booted])

  /*
   * Scroll pulls the headline apart toward the viewer while the stage behind
   * it lights up; the pointer nudges letters out of its way. One rAF loop,
   * transforms only, and it idles once the hero is off screen.
   */
  useEffect(() => {
    const el = sec.current
    const st = knock.current
    const v = film.current
    const h1 = title.current
    if (!el || !st || !h1) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const glyphs = Array.from(h1.querySelectorAll<HTMLElement>('[data-glyph-o]'))
    const cuts = Array.from(h1.querySelectorAll<HTMLElement>('[data-cutline]'))
    const push = glyphs.map(() => ({ x: 0, y: 0 }))
    let mx = -1e4, my = -1e4, lastTc = ''
    // each letter's centre inside the h1, from layout offsets only
    let offs: { x: number; y: number }[] = []
    const measure = () => {
      offs = glyphs.map((g) => {
        let x = g.offsetWidth / 2, y = g.offsetHeight / 2
        let n: HTMLElement | null = g
        while (n && n !== h1) {
          x += n.offsetLeft
          y += n.offsetTop
          n = n.offsetParent as HTMLElement | null
        }
        return { x, y }
      })
    }
    // the headline sits in the sticky stage and the reel bar never moves sideways: measure once, not per frame
    let h1L = 0, h1T = 0, rbX = { left: 0, width: 0 }, kidX: { left: number; right: number }[] = []
    const place = () => {
      const b = h1.getBoundingClientRect()
      h1L = b.left
      h1T = b.top + Math.max(0, scrollY - innerHeight)
      const rb = reel.current
      if (rb) {
        const r = rb.getBoundingClientRect()
        rbX = { left: r.left, width: r.width }
        kidX = Array.from(rb.children).map((k) => {
          const kr = k.getBoundingClientRect()
          return { left: kr.left, right: kr.right }
        })
      }
    }
    const remeasure = () => {
      measure()
      place()
    }
    remeasure()
    document.fonts?.ready.then(remeasure).catch(() => {})
    addEventListener('resize', remeasure)

    const move = (e: PointerEvent) => {
      mx = e.clientX
      my = e.clientY
    }
    let onReel = -1
    let shut = false
    const tick = () => {
      const vh = innerHeight
      const y = S.y
      if (y < vh * 2.6) {
        const p = Math.min(1, Math.max(0, y / vh))
        const e = reduce ? 0 : p * p
        const base = { left: h1L, top: h1T - Math.max(0, y - vh) }
        const cx = innerWidth / 2, cy = vh / 2
        glyphs.forEach((g, i) => {
          // offsets are layout-only, so a letter's own transform never feeds back
          const bx = base.left + offs[i].x
          const by = base.top + offs[i].y
          let tx = 0, ty = 0
          if (fine && !reduce && p < 0.2) {
            const dx = bx - mx, dy = by - my
            const d = Math.hypot(dx, dy)
            if (d < 190) {
              const f = (1 - d / 190) * 34
              tx = (dx / (d || 1)) * f
              ty = (dy / (d || 1)) * f
            }
          }
          push[i].x += (tx - push[i].x) * 0.14
          push[i].y += (ty - push[i].y) * 0.14
          const fx = (bx - cx) * e * 2.4 + push[i].x
          const fy = (by - cy) * e * 2.4 + push[i].y
          const rot = (rnd(i, 5) - 0.5) * 70 * e
          g.style.transform = `translate3d(${fx.toFixed(1)}px, ${fy.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${(1 + e * 2.6).toFixed(3)})`
          g.style.opacity = String(1 - smooth(0.45, 0.95, p))
        })
        // the splice marks belong to the assembled cut, so they go first
        const cutAlpha = String(1 - smooth(0, 0.18, p))
        cuts.forEach((c) => (c.style.opacity = cutAlpha))
        // the black falls away as the letters clear and the film fills the frame; the film then hands over to the world
        st.style.backgroundColor = `rgba(5,5,5,${(1 - smooth(0.2, 0.6, p)).toFixed(3)})`
        if (v) {
          v.style.opacity = (1 - smooth(0.75, 1, y / vh)).toFixed(3)
          const roll = !reduce && y < vh // one film at a time: it stops as the premise takes the centre
          if (roll && v.paused) v.play().catch(() => {})
          else if (!roll && !v.paused) v.pause()
        }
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
        if (v && !v.paused) v.pause()
      }
    }
    addEventListener('pointermove', move, { passive: true })
    const stop = whileNear(sec.current, tick)
    return () => {
      removeEventListener('pointermove', move)
      removeEventListener('resize', remeasure)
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

  let n = 0
  return (
    <section ref={sec} id="top" data-act="identity" className="relative h-[200svh]">
      <div ref={stage} className="sticky top-0 isolate h-[100svh] overflow-hidden">
        {/* the film plays inside the letters: white type on a black multiply layer knocks out to the footage beneath */}
        <video ref={film} aria-hidden className="absolute inset-0 h-full w-full object-cover" src="/video/hero-knock.mp4" poster="/video/hero-knock.jpg" muted loop playsInline preload="auto" />
        {/* keeps the labels and the timeline readable once the film fills the frame */}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,5,5,.6),transparent_22%,transparent_68%,rgba(5,5,5,.75))]" />
        <div ref={knock} className="hero-knock absolute inset-0 flex flex-col bg-[#050505] pb-[124px] pt-[104px]">
          <div aria-hidden className="h-4" />
          <div className="shell flex flex-1 items-center">
            <h1 ref={title} aria-label="Films people remember." className="hero-kinetic relative w-full select-none">
              {LINES.map((line) => (
                <span key={line.word} aria-hidden className={`relative flex ${line.align}`}>
                  <span className={`relative inline-flex ${line.className}`}>
                    {Array.from(line.word).map((ch) => {
                      const i = n++
                      return (
                        <span key={i} data-glyph-o className="inline-block will-change-transform">
                          <span data-glyph className="inline-block opacity-0">
                            {ch}
                          </span>
                        </span>
                      )
                    })}
                    <span data-cutline className="absolute -bottom-[0.04em] left-0 h-[2px] w-full origin-left scale-x-0 bg-lime/60" />
                  </span>
                </span>
              ))}
            </h1>
          </div>
        </div>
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
