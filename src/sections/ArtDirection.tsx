import { box, holdsCentre, whileNear } from '../lib/whileNear'
import { cue } from '../lib/sound'
import { Fragment, useEffect, useRef, useState, type PointerEvent as RPE } from 'react'
import { ART_DIRECTION } from '../content/narrative'
import { Typed } from './Typed'

/**
 * Craft, staged as a walk. The claim holds the centre and says what this is
 * about (what a budget actually buys), then the camera travels forward past four
 * frames hung left, right, left, right. Hover a frame and a wipe follows the
 * pointer: the same shot without that decision, and what the decision cost.
 */
const PLATES = [
  { k: 'Light', src: '/img/film-set.webp', video: '/video/northbound.mp4', without: 'Lit from everywhere', cost: 'One lamp moved. Ten minutes.' },
  { k: 'Framing', src: '/img/magazine.webp', video: '/video/luma.mp4', without: 'Centred and crowded', cost: 'One step back. Nothing.' },
  { k: 'Restraint', src: '/img/arch-concrete.webp', video: '/video/atlas-fold.mp4', without: 'Moving for the sake of it', cost: 'A tripod. Nothing.' },
  { k: 'Surface', src: '/img/signage.webp', video: '/video/signal.mp4', without: 'Smoothed flat', cost: 'A texture pass in the grade. An hour.' },
]
// Restraint borrows the movement rule; Surface has no rule in the content, so it gets its own line
const RULE: Record<string, string> = {
  ...Object.fromEntries(ART_DIRECTION.rules.map((r) => [r.k, r.v])),
  Restraint: 'The camera moves only when the story does.',
  Surface: 'Texture you can almost touch. Nothing on the wall by accident.',
}

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/**
 * One frame. On hover a canvas mirrors the running film with the decision taken
 * away (flat light, a centred crop, a shaky camera, a smoothed surface) and the
 * pointer wipes between the two. One decoder; the canvas just copies its frames.
 */
function Take({ p, on, videoRef }: { p: (typeof PLATES)[number]; on: boolean; videoRef: (el: HTMLVideoElement | null) => void }) {
  // the active frame always shows the comparison: a hover-only reveal was missed as the frames switch sides
  const open = on
  const [hover, setHover] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLVideoElement | null>(null)
  const cv = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!on) setHover(false)
  }, [on])

  useEffect(() => {
    const c = cv.current
    const ctx = c?.getContext('2d')
    if (!open || !c || !ctx) return
    let raf = 0
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const t0 = performance.now()
    if (!hover) root.current?.style.setProperty('--x', '0.5') // reduced motion holds the seam mid-frame
    const draw = (now: number) => {
      const v = film.current
      if (v && v.readyState >= 2) ctx.drawImage(v, 0, 0, c.width, c.height)
      // left alone, the seam sweeps on its own; the pointer takes it over
      if (!hover && !reduce) root.current?.style.setProperty('--x', (0.5 + 0.36 * Math.sin((now - t0) / 1400)).toFixed(4))
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [open, hover])

  const move = (e: RPE) => {
    const r = root.current?.getBoundingClientRect()
    if (r) root.current!.style.setProperty('--x', Math.min(0.96, Math.max(0.04, (e.clientX - r.left) / r.width)).toFixed(4))
  }
  const enter = () => on && setHover(true)
  const leave = () => setHover(false)

  return (
    <div
      ref={root}
      data-open={open ? '1' : ''}
      data-k={p.k}
      data-cursor={hover ? '' : 'Compare'}
      tabIndex={on ? 0 : -1}
      aria-label={`${p.k}. Without it: ${p.without.toLowerCase()}. What it cost: ${p.cost}`}
      onPointerEnter={enter}
      onPointerMove={move}
      onPointerLeave={leave}
      onFocus={enter}
      onBlur={leave}
      className="art-take"
    >
      <div className="art-film">
        <video
          ref={(el) => {
            film.current = el
            videoRef(el)
          }}
          src={p.video}
          poster={p.src}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        />
        {/* the same shot, without the decision; the wipe follows the pointer */}
        <div aria-hidden className="art-without">
          <canvas ref={cv} width={960} height={540} />
        </div>
        <i aria-hidden className="art-seam" />
      </div>

      <div aria-hidden className="art-vf">
        <span className="art-tag art-tag-l">
          <b>Without</b> {p.without}
        </span>
        <span className="art-tag art-tag-r">
          <b>With</b> {p.k.toLowerCase()}
        </span>
        <span className="art-roll">Hover to take it away</span>
      </div>
      <p className="art-cost">
        <span>What it cost</span> {p.cost}
      </p>
    </div>
  )
}

export function ArtDirection() {
  const track = useRef<HTMLDivElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const stops = useRef<(HTMLDivElement | null)[]>([])
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const [active, setActive] = useState(-1)
  const [end, setEnd] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const tr = track.current
    const pn = pin.current
    if (!tr || !pn) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let last = -2
    let lastEnd = false
    const tick = () => {
      const r = box(tr)
      const vh = innerHeight
      const near = r.bottom > -vh * 0.2 && r.top < vh * 1.2
      if (near) {
        const t = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)))
        // the camera: starts a step short of frame 1, travels and dwells at each frame, then walks on past the last
        let cam = -1 + 0.7 * smooth(0.88, 0.96, t)
        for (let j = 0; j < PLATES.length; j++) cam += smooth(0.1 + j * 0.2, 0.18 + j * 0.2, t)
        pn.style.setProperty('--w', smooth(0.08, 0.17, t).toFixed(4))
        // the closing line holds, then clears before the pin lets go (it rode up under the nav)
        pn.style.setProperty('--c', (smooth(0.9, 0.96, t) * (1 - smooth(0.975, 0.999, t))).toFixed(4))
        let on = -1
        PLATES.forEach((_, i) => {
          const rel = cam - i
          const a = smooth(-2, -1.2, rel) * (0.22 + 0.78 * smooth(-0.9, -0.1, rel)) * (1 - smooth(0.25, 0.6, rel))
          const s = stops.current[i]
          if (s) {
            s.style.setProperty('--r', rel.toFixed(4))
            s.style.setProperty('--a', a.toFixed(4))
            // depth: frames still down the corridor sit darker (a per-frame blur re-rasterised four playing videos)
            s.style.setProperty('--dim', rel < -0.05 && !reduce ? Math.min(0.55, -rel * 0.45).toFixed(3) : '0')
          }
          if (Math.abs(rel) < 0.3) on = i
        })
        // one frame rolls at a time, the one being walked to; the rest hold a still (two decoders at once halve the frame rate)
        const roll = Math.round(cam)
        videos.current.forEach((v, i) => {
          if (!v) return
          const want = i === roll && holdsCentre(r) && !reduce
          if (want && v.paused) v.play().catch(() => {})
          else if (!want && !v.paused) v.pause()
        })
        if (on !== last) {
          if (on >= 0) cue('tick')
          setActive((last = on))
        }
        const e = t > 0.9
        if (e !== lastEnd) setEnd((lastEnd = e))
      } else videos.current.forEach((v) => v && !v.paused && v.pause())
    }
    const stop = whileNear(tr, tick)

    // the corridor leans a few degrees toward the pointer, so it reads as a space
    const onMove = (e: PointerEvent) => {
      pn.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3))
      pn.style.setProperty('--my', (e.clientY / innerHeight - 0.5).toFixed(3))
    }
    if (!reduce) window.addEventListener('pointermove', onMove, { passive: true })
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.25 })
    io.observe(pn)
    return () => {
      stop()
      window.removeEventListener('pointermove', onMove)
      io.disconnect()
    }
  }, [])

  const words = ART_DIRECTION.claim.split(' ')

  return (
    <section data-act="art" data-cut="rack" data-pinned id="art" aria-labelledby="art-title" className="relative z-10">
      <div ref={track} className="relative h-[420svh]">
        <div ref={pin} data-in={inView ? '1' : ''} className="art-pin sticky top-0 h-[100svh] overflow-hidden">
          {/* the point first, in the centre: what a budget actually buys */}
          <div className="art-intro shell pointer-events-none absolute inset-0 z-[2] flex flex-col items-center justify-center text-center">
            <p className="label mb-5 text-paper/80">{ART_DIRECTION.label} · where the budget goes</p>
            <h2 id="art-title" className="display-md mx-auto max-w-[15ch] text-[clamp(2.6rem,min(5.4vw,10vh),5.6rem)]">
              {words.map((w, i) => (
                <Fragment key={i}>
                  <span className="art-word" style={{ ['--i' as string]: i }}>
                    <span className="art-word-i">{w}</span>
                  </span>{' '}
                </Fragment>
              ))}
            </h2>
            <p className="art-sub mx-auto mt-6 max-w-[48ch] text-[0.95rem] leading-relaxed text-paper/78">
              A bigger budget doesn’t make a film look expensive. Four decisions on set do, and most of them cost
              almost nothing.
            </p>
            <p className="art-sub mt-7 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-paper/62">
              Scroll to walk through · hover a frame to take its decision away
            </p>
          </div>

          {/* the corridor: four frames, left, right, left, right */}
          <div className="art-world absolute inset-0 z-[1]">
            {PLATES.map((p, i) => (
              <div
                key={p.k}
                ref={(el) => void (stops.current[i] = el)}
                className="art-stop"
                data-side={i % 2 ? 'r' : 'l'}
                data-on={active === i ? '1' : ''}
                style={{ ['--s' as string]: i % 2 ? 1 : -1 }}
              >
                <Take p={p} on={active === i} videoRef={(el) => void (videos.current[i] = el)} />
                <div className="art-text">
                  <p className="art-n">
                    {String(i + 1).padStart(2, '0')} / {String(PLATES.length).padStart(2, '0')}
                  </p>
                  <h3 className="art-k font-display">{p.k}</h3>
                  <p className="art-rule">
                    <Typed text={RULE[p.k]} speed={26} delay={350} play={active === i} />
                  </p>
                  <p className="art-hint">Hover the frame: drag across to see it without this.</p>
                </div>
              </div>
            ))}
          </div>

          {/* where you are on the walk */}
          <ol aria-hidden className="art-map shell absolute inset-x-0 bottom-[4vh] z-[2] flex gap-12">
            {PLATES.map((p, i) => (
              <li key={p.k} data-on={active === i ? '1' : ''}>
                {String(i + 1).padStart(2, '0')} {p.k}
              </li>
            ))}
          </ol>

          <p className="art-end pointer-events-none absolute inset-0 z-[2] grid place-items-center text-center font-display text-[clamp(1.8rem,min(4vw,8vh),3.6rem)] leading-[1.05] tracking-tightest">
            <Typed text="Four decisions. Almost none of it was budget." speed={45} play={end} />
          </p>
        </div>
      </div>
    </section>
  )
}
