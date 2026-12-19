import { box, holdsCentre, whileNear } from '../lib/whileNear'
import { cue } from '../lib/sound'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { PROCESS_STEPS } from '../content/narrative'
import { requestInquiry } from '../lib/inquiry'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'
import '../styles/process.css'

/**
 * How we work: a dolly through the six stages.
 *
 * Each stage leaves an artefact on set (a brief card, the treatment, the call
 * sheet, the rushes, the edit, the delivery pack), hung one step deeper in a
 * dark stage. The scroll holds on each one while its words read, then dollies
 * to the next. At the end the six collapse into a closing edit: the stage
 * names cut fast, a line draws into a play mark, and the end card lands.
 *
 * No data-act: the 3D world's camera keys are counted per act, and this
 * section carries its own stage.
 */

const N = PROCESS_STEPS.length
const HUES = ['#c6ff3d', '#ffb15c', '#7fb2ff', '#ff6b5e', '#b48cff', '#5ee0c1']
const END = 0.8 // the last fifth of the pin belongs to the closing edit
const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return k * k * (3 - 2 * k)
}

const Line = ({ w = 100, o = 1 }: { w?: number; o?: number }) => <i className="hw-line" style={{ width: `${w}%`, opacity: o }} />

const ARTEFACTS: (() => ReactNode)[] = [
  // 01 brief: one index card, one line
  () => (
    <div className="hw-card hw-paper">
      <p className="hw-mono">Brief · card 01</p>
      <p className="hw-big">A film that makes first-time founders feel ready.</p>
      <div className="hw-row">
        <span>For: seed founders</span>
        <span>Plays: site · pitch · stage</span>
      </div>
    </div>
  ),
  // 02 treatment: three pages fanned, the look on top
  () => (
    <div className="hw-fan">
      {[2, 1, 0].map((k) => (
        <div key={k} className="hw-card hw-paper hw-page" style={{ ['--k' as string]: k }}>
          <p className="hw-mono">Treatment · p. {3 - k}</p>
          {k === 0 && <img src="/img/crafts/atlas-fold.jpg" alt="" className="hw-ref" />}
          <Line />
          <Line w={86} />
          <Line w={92} />
          <Line w={60} />
        </div>
      ))}
    </div>
  ),
  // 03 call sheet on a clipboard
  () => (
    <div className="hw-card hw-paper hw-sheet">
      <span className="hw-clip" />
      <p className="hw-mono">Call sheet · day 1 of 2</p>
      <table>
        <tbody>
          {[
            ['06:30', 'Crew call', 'Studio B'],
            ['07:15', '1A · Founder walk-in', '16:9 · 9:16'],
            ['09:00', '2C · Interview, A-cam', '16:9 · 1:1'],
            ['11:30', '3B · Product macro', '9:16'],
            ['13:00', 'Wrap', ''],
          ].map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
  // 04 shoot: the monitor on set, rolling
  () => (
    <div className="hw-monitor">
      <video src="/video/first-take.mp4" poster="/img/crafts/first-take.jpg" muted loop playsInline preload="none" />
      <p className="hw-rec"><i />REC · A-CAM · 4K 24p</p>
      <span className="hw-guide" />
    </div>
  ),
  // 05 post: viewer over a timeline, the playhead running
  () => (
    <div className="hw-edit">
      <div className="hw-viewer"><img src="/img/crafts/groundwork.jpg" alt="" /></div>
      <div className="hw-tracks">
        {[
          ['V2', [[8, 14], [52, 20]]],
          ['V1', [[0, 30], [31, 26], [58, 42]]],
          ['A1', [[0, 58], [59, 41]]],
          ['A2', [[12, 76]]],
        ].map(([n, clips]) => (
          <div key={n as string} className="hw-track">
            <b>{n as string}</b>
            <span>
              {(clips as number[][]).map(([x, w], i) => (
                <i key={i} style={{ left: `${x}%`, width: `${w}%` }} />
              ))}
            </span>
          </div>
        ))}
        <span className="hw-head" />
      </div>
    </div>
  ),
  // 06 delivery: the same film in every shape it ships in
  () => (
    <div className="hw-pack">
      {[
        ['16:9', 'YouTube · site'],
        ['9:16', 'Reels · TikTok'],
        ['1:1', 'Feed · LinkedIn'],
      ].map(([r, c], i) => (
        <figure key={r} className="hw-screen" data-r={r} style={{ ['--k' as string]: i }}>
          <img src="/img/crafts/hero.jpg" alt="" />
          <figcaption>
            <b>{r}</b> {c}
          </figcaption>
        </figure>
      ))}
    </div>
  ),
]

export function Process() {
  const reduce = usePrefersReducedMotion()
  const track = useRef<HTMLDivElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLDivElement | null)[]>([])
  const [k, setK] = useState(0)
  const [cut, setCut] = useState(-1)
  const [end, setEnd] = useState(false)

  useEffect(() => {
    const tr = track.current
    const pn = pin.current
    if (!tr || !pn || reduce) return
    let ck = -1, cc = -2, ce = false, rolling = false
    const tick = () => {
      const r = box(tr)
      const vh = innerHeight
      if (r.bottom > -vh && r.top < vh * 2) {
        const t = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)))
        // intro, then each stage holds while it reads and dollies in its last third
        const s = Math.min(1, Math.max(0, (t - 0.05) / (END - 0.05))) * N
        const i = Math.min(N - 1, Math.floor(s))
        const p = i + smooth(0.62, 1, s - i)
        const c = smooth(END, 0.995, t)
        const intro = smooth(0.0, 0.06, t)
        pn.style.setProperty('--intro', intro.toFixed(3))
        pn.style.setProperty('--c', c.toFixed(3))
        pn.style.setProperty('--hue', HUES[Math.min(N - 1, Math.round(p))])
        items.current.forEach((el, j) => {
          if (!el) return
          const d = j - p
          el.style.setProperty('--d', d.toFixed(3))
          el.style.opacity = String(Math.max(0, Math.min(1, d < 0 ? 1 + d * 2.2 : 1 - d * 0.42)) * Math.max(0, intro * 2 - 1) * (1 - smooth(0, 0.18, c)))
        })
        const nk = Math.min(N - 1, Math.round(p))
        if (nk !== ck) {
          if (ck >= 0) cue('tick')
          setK((ck = nk))
        }
        // the closing edit: six fast cuts, then the end card
        const nc = c <= 0 ? -1 : c < 0.42 ? Math.min(N - 1, Math.floor((c / 0.42) * N)) : N
        if (nc !== cc) setCut((cc = nc))
        const ne = c > 0.62
        if (ne !== ce) setEnd((ce = ne))
        const roll = Math.round(p) === 3 && c === 0 && holdsCentre(r)
        if (roll !== rolling) {
          rolling = roll
          const v = pn.querySelector('video')
          if (v) {
            if (roll) {
              if (!v.getAttribute('src')) v.src = '/video/first-take.mp4'
              v.play().catch(() => {})
            } else v.pause()
          }
        }
      }
    }
    return whileNear(tr, tick)
  }, [reduce])

  if (reduce) {
    return (
      <section id="how" aria-labelledby="how-title" className="relative z-10 bg-[#0a0a0a] py-[12vh]">
        <div className="shell">
          <p className="label mb-4 text-paper/80">Process</p>
          <h2 id="how-title" className="display-md">How we work</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((s) => (
              <li key={s.n}>
                <p className="label text-lime">{s.n} · {s.out}</p>
                <h3 className="mt-2 font-display text-[1.4rem] text-paper">{s.name}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-paper/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  const step = PROCESS_STEPS[k]

  return (
    <section id="how" data-zone="process" data-pinned aria-labelledby="how-title" className="relative z-10 bg-[#0a0a0a]">
      <div ref={track} className="relative h-[600svh]">
        <div ref={pin} data-end={end ? '1' : ''} className="hw-pin sticky top-0 h-[100svh] overflow-hidden">
          <div aria-hidden className="hw-room" />

          {/* the stage: six artefacts, one step deeper each */}
          <div aria-hidden className="hw-world">
            {ARTEFACTS.map((A, j) => (
              <div key={j} ref={(el) => void (items.current[j] = el)} className="hw-item" style={{ ['--s' as string]: j % 2 ? -1 : 1, ['--h' as string]: HUES[j] }}>
                <span className="hw-num">{PROCESS_STEPS[j].n}</span>
                <div className="hw-obj">
                  <A />
                </div>
              </div>
            ))}
          </div>

          {/* the words, in step with the artefact on stage */}
          <div className="hw-copy shell">
            <p className="label text-paper/70">How we work</p>
            <h2 id="how-title" className="hw-title font-display">How we work</h2>
            <div key={k} className="hw-step">
              <p className="hw-n">
                <span>{step.n}</span> / {String(N).padStart(2, '0')} · you get: {step.out}
              </p>
              <h3 className="font-display">{step.name}</h3>
              <p className="hw-body">{step.body}</p>
            </div>
            <ol aria-label="The six stages" className="hw-rail">
              {PROCESS_STEPS.map((s, j) => (
                <li key={s.n} data-on={j === k ? '1' : j < k ? 'past' : ''}>
                  <span>{s.n}</span> {s.name}
                </li>
              ))}
            </ol>
          </div>

          {/* the closing edit */}
          <div className="hw-close" aria-live="polite">
            <p aria-hidden className="hw-cut" data-on={cut >= 0 && cut < N ? '1' : ''} key={cut}>
              {cut >= 0 && cut < N ? PROCESS_STEPS[cut].name : ''}
            </p>
            <svg aria-hidden viewBox="0 0 200 200" className="hw-mark">
              <line x1="-400" y1="100" x2="600" y2="100" className="hw-sweep" />
              <circle cx="100" cy="100" r="62" pathLength={100} className="hw-ring" />
              <path d="M86 74 L130 100 L86 126 Z" className="hw-play" />
            </svg>
            <div className="hw-endcard">
              <p className="label text-paper/70">Six stages · one film you own</p>
              <p className="hw-endline font-display">
                One line in.
                <br />
                A film out, on every screen.
              </p>
              <button
                type="button"
                tabIndex={end ? 0 : -1}
                onClick={() => requestInquiry({})}
                className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-full bg-paper px-6 py-3 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-obsidian transition-transform hover:-translate-y-px"
              >
                Start with a brief <span aria-hidden>→</span>
              </button>
            </div>
            <p aria-hidden className="hw-slate">VBRAND · End of reel · 01:30:00:00</p>
          </div>
        </div>
      </div>
    </section>
  )
}
