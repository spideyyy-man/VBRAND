import { box, whileNear } from '../lib/whileNear'
import { useEffect, useRef, useState } from 'react'
import { OPENING } from '../content/narrative'
import { S } from '../lib/scroll'
import { W } from '../three/path'

/**
 * The premise, told on the feed itself.
 *
 * The feed itself is the 3D storm behind the copy (three/stages/premise). The
 * section pins while the three beats play out on it in turn: the feed races
 * (the scroll), the sound dies (the mute), and every shot turns into the same
 * grey clip (the sameness). On the verdict one frame lands in the board, which
 * is why this writes its pin progress and the board's screen rect to W.
 */
function Speaker({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`spk ${className}`} aria-hidden>
      <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
      <path className="spk-wave" d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path className="spk-slash" d="M15 8l7 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

/** The little motion each beat carries in the list. */
function BeatIcon({ i }: { i: number }) {
  if (i === 0)
    return (
      <span className="beat-icon beat-icon--scroll" aria-hidden>
        <span />
        <span />
        <span />
      </span>
    )
  if (i === 1) return <Speaker className="beat-icon" />
  return (
    <span className="beat-icon beat-icon--same" aria-hidden>
      <span style={{ ['--c' as string]: '#e0703a' }} />
      <span style={{ ['--c' as string]: '#3a9ae0' }} />
      <span style={{ ['--c' as string]: '#c6ff3d' }} />
    </span>
  )
}

export function Problem() {
  const track = useRef<HTMLDivElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const board = useRef<HTMLDivElement>(null)
  const speedOut = useRef<HTMLSpanElement>(null)
  const [beat, setBeat] = useState(-1)

  useEffect(() => {
    const tr = track.current
    const pn = pin.current
    if (!tr || !pn) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let last = performance.now(), speed = 28, cur = -2, lastOut = ''
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const r = box(tr)
      const vh = innerHeight
      if (r.bottom > -vh && r.top < vh * 2) {
        const t = (-r.top) / Math.max(1, r.height - vh)
        const b = t < 0 ? -1 : t < 0.3 ? 0 : t < 0.6 ? 1 : t < 0.88 ? 2 : 3
        if (b !== cur) {
          cur = b
          setBeat(b)
        }
        pn.style.setProperty('--bp', String(Math.min(1, Math.max(0, ((t % 0.3) / 0.3)))))
        // the feed: idles, races on the scroll beat (and with the visitor's own flick), slows after
        const goal = reduce ? 0 : b === 0 ? 300 + Math.min(600, Math.abs(S.vel) * 900) : b >= 3 ? 10 : 30
        speed += (goal - speed) * Math.min(1, dt * 3)
        W.premise = t
        // where the landing frame goes; read live, as the lens cut scales the board on the way out. Only near the verdict: it costs a style flush
        if (t > 0.6 && board.current) {
          const q = board.current.getBoundingClientRect()
          W.board[0] = q.left
          W.board[1] = q.top
          W.board[2] = q.width
          W.board[3] = q.height
        }
        // its last screen sits under position's iris: the hidden feed's loops stop there (see section[data-off] in index.css)
        const idle = r.bottom < vh
        if (idle !== pn.hasAttribute('data-off')) pn.toggleAttribute('data-off', idle)
        const out = `${(speed / 110).toFixed(1)}`
        if (out !== lastOut && speedOut.current) speedOut.current.textContent = lastOut = out
      }
    }
    return whileNear(tr, tick)
  }, [])

  const beats = OPENING.problem.beats

  return (
    <section data-act="problem" data-pinned id="problem" aria-labelledby="problem-title" className="relative z-10 border-t border-paper/10">
      <div aria-hidden className="pin-scrim pointer-events-none absolute inset-0" />
      <div ref={track} className="relative h-[280svh]">
        <div
          ref={pin}
          data-beat={beat}
          data-mute={beat >= 1 ? '1' : ''}
          data-same={beat >= 2 ? '1' : ''}
          className="premise shell sticky top-0 flex h-[100svh] flex-col pb-[5vh] pt-[7vh]"
        >
          {/* the heading rides with the board, so the scroll plays right under it */}
          <p className="label mb-3 text-paper/80">{OPENING.problem.label}</p>
          <h2 id="problem-title" className="display-md max-w-[24ch]">
            {OPENING.problem.claim}
          </h2>
          <div className="mt-[2.5vh] grid min-h-0 w-full flex-1 grid-cols-12 grid-rows-[minmax(0,1fr)_auto] gap-x-8 gap-y-4 lg:grid-rows-1">
            {/* the feed */}
            <div className="col-span-12 flex min-h-0 flex-col lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <p className="label text-paper/80">A week in a feed</p>
                <p className="label flex items-center gap-2 text-paper/60">
                  <span className="inline-block h-[6px] w-[6px] rounded-full bg-[#ff4d3d]" style={{ animation: 'pulseDot 1.4s ease-in-out infinite' }} />
                  Live · 12 shots
                </p>
              </div>
              <div ref={board} aria-hidden className="feed relative min-h-0 flex-1 overflow-hidden rounded-[6px] border border-paper/12">
                {/* what each beat does to the feed */}
                <span className="feed-chip feed-chip--scroll">
                  ▲ <span ref={speedOut}>0.3</span> posts / sec
                </span>
                <span className="feed-bigmute">
                  <Speaker />
                </span>
                <span className="feed-chip feed-chip--same">12 shots · 0 remembered</span>
                <p className="feed-verdict">
                  A film has to earn the next second, <span className="text-lime">or it loses the viewer.</span>
                </p>
              </div>
            </div>

            {/* the three beats, lit one at a time */}
            <ol className="col-span-12 flex flex-col justify-center gap-2 lg:col-span-5 lg:justify-center">
              {beats.map((b, i) => (
                <li key={b.k} className="beat" data-on={beat === i ? '1' : beat > i ? 'done' : ''}>
                  <div className="flex items-start gap-5">
                    <span className="beat-n label">{String(i + 1).padStart(2, '0')}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="beat-k">{b.k}</h3>
                        <BeatIcon i={i} />
                      </div>
                      <p className="beat-v">{b.v}</p>
                      <span className="beat-bar" />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
