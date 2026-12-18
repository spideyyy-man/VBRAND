import { box, whileNear } from '../lib/whileNear'
import { useEffect, useRef, useState } from 'react'
import { POSITION, PRINCIPLES } from '../content/site'
import { LensCut } from './LensCut'

/**
 * The position, told on one frame.
 *
 * We arrive the way we left the hero: through the lens. Then the section pins
 * like the premise, words on the left, while the three principles light up in
 * turn beside the frame on the right, which goes from an empty screen with a one-line brief
 * (idea before camera), to a flat log shot under 9:16 / 1:1 guides (framed for
 * every screen), to the graded, mixed and titled picture (finished, not just edited).
 */
export function Position() {
  const track = useRef<HTMLDivElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(-1)

  useEffect(() => {
    const tr = track.current
    const pn = pin.current
    if (!tr || !pn) return
    let cur = -2, rolling = 0
    const tick = () => {
      const r = box(tr)
      const vh = innerHeight
      if (r.bottom > -vh && r.top < vh * 2) {
        const t = -r.top / Math.max(1, r.height - vh)
        const b = t < 0 ? -1 : t < 0.33 ? 0 : t < 0.66 ? 1 : 2
        if (b !== cur) {
          cur = b
          setStep(b)
        }
        const bp = Math.min(1, Math.max(0, (t - Math.max(0, b) * 0.33) / 0.33))
        pn.style.setProperty('--bp', bp.toFixed(3))
        // the footage only rolls once the brief is written, and only while the pin is on screen
        // pass 2 rolls the flat copy; the graded copy only decodes in pass 3, where it is seen
        const roll = r.top < vh && r.bottom > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches ? Math.max(0, b) : 0
        if (roll !== rolling) {
          rolling = roll
          const [log, graded] = Array.from(pn.querySelectorAll('video'))
          const run = (v: HTMLVideoElement | undefined, on: boolean, t = 0) => {
            if (!v) return
            if (!on) return v.pause()
            if (v.paused) {
              v.currentTime = t
              v.play().catch(() => {})
            }
          }
          run(log, roll >= 1)
          run(graded, roll >= 2, log?.currentTime ?? 0)
        }
      }
    }
    return whileNear(tr, tick)
  }, [])

  return (
    // pulled up a screen so it lies over the end of the premise: the lens shuts on the premise, opens here
    <section data-act="position" data-pinned aria-labelledby="position-title" className="relative z-10 -mt-[100svh]">
      {/* the reel link lands once the iris is open */}
      <span id="position" aria-hidden className="absolute left-0 top-[50svh] h-px w-px" />
      <LensCut track={track} pin={pin} prev="#problem .premise" />

      <div ref={track} className="relative h-[260svh]">
        <div
          ref={pin}
          data-p={step}
          className="pframe-pin shell sticky top-0 isolate grid h-[100svh] grid-cols-12 grid-rows-[auto_minmax(0,1fr)] gap-y-5 lg:gap-x-10 pb-[5vh] pt-[7vh] opacity-0 lg:grid-rows-1"
        >
          <div aria-hidden className="pin-scrim pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2" />

          {/* the words hold the left */}
          <div className="col-span-12 flex min-w-0 flex-col justify-center lg:col-span-5">
            <p className="label mb-3 text-paper/80">The position</p>
            <h2 id="position-title" className="display-md max-w-[24ch] text-[clamp(2.4rem,min(5vw,9vh),5rem)]">
              {POSITION.claim}
            </h2>
            <p className="mt-3 max-w-[44ch] text-[0.92rem] leading-relaxed text-paper/75">{POSITION.lede}</p>
            <ol className="mt-[3vh] flex flex-col gap-1">
              {PRINCIPLES.map((p, i) => (
                <li key={p.n} className="beat" data-on={step === i ? '1' : step > i ? 'done' : ''}>
                  <div className="flex items-start gap-5">
                    <span className="beat-n label">{p.n}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="beat-k">{p.title}</h3>
                      <p className="beat-v">{p.body}</p>
                      <span className="beat-bar" />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* the frame holds the right */}
          <div className="col-span-12 flex min-h-0 min-w-0 flex-col justify-center lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <p className="label text-paper/80">One frame, three passes</p>
              <p className="label tabular-nums text-paper/60">Pass {String(Math.max(0, step) + 1).padStart(2, '0')} / 03</p>
            </div>
            <div aria-hidden className="pf">
              <div className="pf-screen">
                {/* the same real shot twice: flat as it comes off the camera, and graded */}
                <video className="pf-shot pf-shot--log" src="/video/atlas-fold.mp4" poster="/img/crafts/atlas-fold.jpg" muted loop playsInline preload="none" />
                <video className="pf-shot pf-shot--graded" src="/video/atlas-fold.mp4" poster="/img/crafts/atlas-fold.jpg" muted loop playsInline preload="none" />
                {/* 01: page one of the treatment, before any camera is booked */}
                <div className="pf-brief">
                  <div className="pf-page">
                    <p className="pf-page-h">
                      <span>Treatment · p. 1</span>
                      <span>Draft 01</span>
                    </p>
                    <p className="pf-page-k">The film, in one line</p>
                    <p className="pf-page-l">
                      <span>First-time founders, made to feel ready.</span>
                    </p>
                    <p className="pf-page-f">For: founders at seed · Plays: site, pitch, stage</p>
                  </div>
                </div>
                <span className="pf-guide pf-guide--v"><i>9:16</i></span>
                <span className="pf-guide pf-guide--s"><i>1:1</i></span>
                <span className="pf-ratio">16:9</span>
                <p className="pf-title">
                  VBRAND <span>· Brand film</span>
                </p>
                <span className="pf-corner pf-corner--tl" />
                <span className="pf-corner pf-corner--tr" />
                <span className="pf-corner pf-corner--bl" />
                <span className="pf-corner pf-corner--br" />
              </div>
              <div className="pf-foot">
                <span className="pf-tag pf-tag--0">Brief · one sentence</span>
                <span className="pf-tag pf-tag--1">Log · framed ×3</span>
                <span className="pf-tag pf-tag--2">Graded · mixed · titled</span>
                <span className="pf-meters">
                  <i /><i /><i /><i /><i /><i />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
