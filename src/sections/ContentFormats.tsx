import { box, holdsCentre, whileNear } from '../lib/whileNear'
import { cue } from '../lib/sound'
import { Fragment, useEffect, useRef, useState } from 'react'
import { CONTENT } from '../content/narrative'
import { Typed } from './Typed'

/**
 * One shoot, every format, staged as a scroll film. A camera rolls one take
 * (the timecode runs to 01:30 with the scroll), the shutter fires and freezes
 * the frame, the frame splits into six slices, and each slice flies out into
 * its own post: a different 15 seconds, a different shape. Then the six posts
 * x four setups fill a quarter's calendar.
 *
 * Footage: one 4K master (media-masters/video/49650-2160.mp4) cut and reframed
 * per format with ffmpeg into public/video/quarter/.
 */
const Q = '/video/quarter'
const POSTS = [
  { a: '00:00', b: '00:15', name: 'The hook', fmt: '9:16 reel', ar: 9 / 16, src: `${Q}/hook.mp4`, line: 'Stops the thumb in one second.' },
  { a: '00:15', b: '00:30', name: 'The reveal', fmt: '1:1 feed', ar: 1, src: `${Q}/reveal.mp4`, line: 'Who it is, and why look.' },
  { a: '00:30', b: '00:45', name: 'The detail', fmt: '4:5 carousel', ar: 4 / 5, src: `${Q}/detail.mp4`, line: 'The craft, up close.' },
  { a: '00:45', b: '01:00', name: 'The story', fmt: '9:16 story', ar: 9 / 16, src: `${Q}/story.mp4`, line: 'The moment behind it.' },
  { a: '01:00', b: '01:15', name: 'The ad', fmt: '16:9 pre-roll', ar: 16 / 9, src: `${Q}/ad.mp4`, line: 'The whole world, wide.' },
  { a: '01:15', b: '01:30', name: 'The still', fmt: '3:2 print · OOH', ar: 3 / 2, src: `${Q}/still.jpg`, line: 'One frame that holds a wall.' },
]
const STEPS = ['One setup. One camera.', 'Rolling: one 90-second take.', 'Cut it six ways.', 'Six posts from one take.']
const WEEKS = 12 // four setups x six posts = 24 posts: two a week for a quarter

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const timecode = (s: number) => {
  const p = (n: number) => String(Math.floor(n)).padStart(2, '0')
  return `${p(s / 60)}:${p(s % 60)}:${p((s % 1) * 24)}`
}

export function ContentFormats() {
  const track = useRef<HTMLDivElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const take = useRef<HTMLVideoElement>(null)
  const tc = useRef<HTMLSpanElement>(null)
  const cards = useRef<(HTMLLIElement | null)[]>([])
  const posts = useRef<(HTMLVideoElement | null)[]>([])
  const [step, setStep] = useState(-1)
  const [filled, setFilled] = useState(0)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const tr = track.current
    const pn = pin.current
    const fr = frame.current
    if (!tr || !pn || !fr) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lastStep = -2
    let lastFill = -1
    let snapped = false
    let shot = ''

    // the shutter: freeze whatever frame the take is on, so the slices are that exact moment
    const snap = () => {
      const v = take.current
      if (!v || v.readyState < 2) return
      try {
        const c = document.createElement('canvas')
        c.width = 1280
        c.height = 720
        c.getContext('2d')!.drawImage(v, 0, 0, c.width, c.height)
        // encoded off the main thread: a synchronous toDataURL stalled the shutter frame by up to a second
        c.toBlob((b) => {
          if (!b) return
          if (shot) URL.revokeObjectURL(shot)
          shot = URL.createObjectURL(b)
          pn.style.setProperty('--snap', `url(${shot})`)
        }, 'image/jpeg', 0.82)
      } catch {
        /* keep the poster */
      }
    }

    const tick = () => {
      const r = box(tr)
      const vw = innerWidth
      const vh = innerHeight
      const near = r.bottom > -vh * 0.2 && r.top < vh * 1.2
      if (near) {
        const t = reduce ? 1 : Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)))

        // beats: intro → frame powers on → rolling → shutter → split → posts → the quarter
        const intro = smooth(0.04, 0.12, t)
        const on = smooth(0.1, 0.2, t)
        const rec = smooth(0.22, 0.5, t)
        const flash = smooth(0.495, 0.505, t) * (1 - smooth(0.51, 0.56, t))
        const split = smooth(0.52, 0.58, t)
        const done = smooth(0.84, 0.97, t)
        pn.style.setProperty('--intro', intro.toFixed(4))
        pn.style.setProperty('--on', on.toFixed(4))
        pn.style.setProperty('--rec', rec.toFixed(4))
        pn.style.setProperty('--flash', flash.toFixed(4))
        pn.style.setProperty('--done', done.toFixed(4))
        if (tc.current) tc.current.textContent = timecode(rec * 90)

        // the frame: centred; slices are cut from exactly this rectangle
        const fw = Math.min(vw * 0.7, vh * 0.62 * (16 / 9))
        const fh = fw * (9 / 16)
        const fx = (vw - fw) / 2
        const fy = vh * 0.5 - fh / 2
        fr.style.width = `${fw}px`
        fr.style.height = `${fh}px`
        fr.style.left = `${fx}px`
        fr.style.top = `${fy}px`
        fr.style.opacity = reduce || t >= 0.5 ? '0' : String(on)

        // the posts: one row, same height, each its own shape
        const gap = 30
        const sumAr = POSTS.reduce((s, p) => s + p.ar, 0)
        const ch = Math.min(vh * 0.34, (vw * 0.9 - gap * (POSTS.length - 1)) / sumAr)
        let cx = (vw - (ch * sumAr + gap * (POSTS.length - 1))) / 2
        const cy = vh * 0.45 - ch / 2
        const sw = fw / POSTS.length

        POSTS.forEach((p, i) => {
          const el = cards.current[i]
          const cw = ch * p.ar
          // slices first part, then fly to their slot one after another
          const fly = smooth(0.58 + i * 0.03, 0.72 + i * 0.03, t)
          const spread = (i - 2.5) * 14 * split * (1 - fly)
          const x = lerp(fx + i * sw + spread, cx, fly)
          const y = lerp(fy, cy, fly)
          const w = lerp(sw, cw, fly)
          const h = lerp(fh, ch, fly)
          if (el) {
            el.style.width = `${w}px`
            el.style.height = `${h}px`
            el.style.transform = `translate3d(${x}px, ${y}px, 0) rotateY(${(Math.sin(fly * Math.PI) * (i - 2.5) * 9).toFixed(2)}deg)`
            // the slices take over from the frame at the shutter; fading them in left a dark gap
            el.style.opacity = reduce || t >= 0.5 ? '1' : '0'
            el.style.setProperty('--fly', fly.toFixed(4))
            el.style.setProperty('--bw', `${fw}px`)
            el.style.setProperty('--bh', `${fh}px`)
            el.style.setProperty('--bx', `${-i * sw}px`)
          }
          cx += cw + gap
        })

        // the landed posts play in turn, one at a time: five decoders at once dropped every other frame
        const landed = posts.current.filter((v, i) => v && smooth(0.58 + i * 0.03, 0.72 + i * 0.03, t) > 0.6)
        const turn = landed.length && !reduce && holdsCentre(r) ? landed[Math.floor(performance.now() / 2400) % landed.length] : null
        posts.current.forEach((v, i) => {
          if (!v) return
          if (v === turn && v.paused) v.play().catch(() => {})
          else if (v !== turn && !v.paused) v.pause()
          const live = v === turn ? '1' : turn ? '0' : ''
          const card = cards.current[i]
          if (card && card.dataset.live !== live) card.dataset.live = live
        })

        // the take plays while it is rolling, freezes at the shutter
        const v = take.current
        if (v) {
          const rolling = on > 0.2 && t < 0.5 && !reduce
          if (rolling && v.paused) v.play().catch(() => {})
          else if (!rolling && !v.paused) v.pause()
        }
        if (t >= 0.49 && !snapped) {
          snapped = true
          snap()
          cue('cut')
        } else if (t < 0.45) snapped = false

        const s = reduce ? 3 : t < 0.1 ? -1 : t < 0.22 ? 0 : t < 0.5 ? 1 : t < 0.8 ? 2 : 3
        if (s !== lastStep) setStep((lastStep = s))
        const f = Math.round(done * WEEKS * 2)
        if (f !== lastFill) setFilled((lastFill = f))
      } else {
        if (take.current && !take.current.paused) take.current.pause()
        posts.current.forEach((v) => v && !v.paused && v.pause())
      }
    }
    const stop = whileNear(tr, tick)
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.25 })
    io.observe(pn)
    return () => {
      stop()
      io.disconnect()
      if (shot) URL.revokeObjectURL(shot)
    }
  }, [])

  const words = CONTENT.claim.split(' ')

  return (
    <section data-act="content" data-cut="whip" data-pinned id="content" aria-labelledby="content-title" className="relative z-10">
      <div ref={track} className="qf-track relative">
        <div ref={pin} data-in={inView ? '1' : ''} className="qf-pin sticky top-0 h-[100svh] overflow-hidden">
          {/* the claim first, in the centre */}
          <div className="qf-intro shell pointer-events-none absolute inset-0 z-[3] flex flex-col items-center justify-center text-center">
            <p className="label mb-5 text-paper/80">{CONTENT.label}</p>
            <h2 id="content-title" className="display-md mx-auto max-w-[16ch] text-[clamp(2.6rem,min(5.4vw,10vh),5.6rem)]">
              {words.map((w, i) => (
                <Fragment key={i}>
                  <span className="art-word" style={{ ['--i' as string]: i }}>
                    {w}
                  </span>{' '}
                </Fragment>
              ))}
            </h2>
            <p className="mx-auto mt-6 max-w-[50ch] text-[0.95rem] leading-relaxed text-paper/78">{CONTENT.body}</p>
            <p className="mt-7 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-paper/62">Scroll to roll the camera</p>
          </div>

          {/* what is happening, one line at a time */}
          <ol aria-hidden className="qf-steps pointer-events-none absolute inset-x-0 top-[7vh] z-[3] text-center">
            {STEPS.map((s, i) => (
              <li key={s} data-on={step === i ? '1' : ''}>
                <span className="qf-step-n">{String(i + 1).padStart(2, '0')}</span> {s}
              </li>
            ))}
          </ol>

          {/* the camera: one take rolling */}
          <div ref={frame} aria-hidden className="qf-frame absolute z-[1]">
            <video ref={take} src={`${Q}/take.mp4`} poster={`${Q}/take.jpg`} muted loop playsInline preload="metadata" />
            <div className="qf-vf">
              <span className="qf-rec">
                <i /> REC
              </span>
              <span className="qf-meta">4K · 24p · ISO 200</span>
              <span ref={tc} className="qf-tc">
                00:00:00
              </span>
              <span className="qf-bar">
                {POSTS.map((p, k) => (
                  <i key={p.a} style={{ ['--k' as string]: k }}>
                    <em>{p.a}</em>
                  </i>
                ))}
              </span>
            </div>
            <i className="qf-flash" />
          </div>

          {/* the cut: six slices of that frame, each flying out into its own post */}
          <ol className="qf-cards absolute inset-0 z-[2] m-0 list-none p-0" aria-label="One take, six posts">
            {POSTS.map((p, i) => (
              <li key={p.a} ref={(el) => void (cards.current[i] = el)} className="qf-card">
                <span aria-hidden className="qf-snap" />
                {p.src.endsWith('.mp4') ? (
                  <video ref={(el) => void (posts.current[i] = el)} src={p.src} poster={p.src.replace('.mp4', '.jpg')} muted loop playsInline preload="none" aria-hidden className="qf-post" />
                ) : (
                  <img src={p.src} alt="" loading="lazy" className="qf-post" />
                )}
                <span className="qf-t">
                  {p.a}–{p.b}
                </span>
                <span className="qf-n">
                  <b>{p.name}</b>
                  <span className="qf-f">{p.fmt}</span>
                  <span className="qf-l">{p.line}</span>
                </span>
              </li>
            ))}
          </ol>

          {/* the payoff: the posts from four setups, laid out as a quarter */}
          <div className="qf-quarter shell absolute inset-x-0 bottom-[6vh] z-[3]">
            <p className="qf-sum font-display">
              <Typed text="One take, six posts. Four setups, a full quarter." speed={34} play={step === 3} />
            </p>
            <ol aria-label={`${WEEKS} weeks, two posts a week`} className="qf-weeks">
              {Array.from({ length: WEEKS }, (_, w) => (
                <li key={w}>
                  <span>W{w + 1}</span>
                  <i data-on={filled > w * 2 ? '1' : ''} />
                  <i data-on={filled > w * 2 + 1 ? '1' : ''} />
                </li>
              ))}
            </ol>
            <p className="qf-math">4 setups × 6 posts = 24 posts · two a week for 12 weeks</p>
          </div>
        </div>
      </div>
    </section>
  )
}
