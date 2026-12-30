import { box, holdsCentre, whileNear } from '../lib/whileNear'
import { cue } from '../lib/sound'
import { useEffect, useRef, useState } from 'react'
import { SERVICES } from '../content/site'
import { PRICING } from '../content/pricing'
import { requestInquiry } from '../lib/inquiry'
import { PICKS } from '../three/picks'
import { W } from '../three/path'
import { lenis } from '../lib/scroll'
import { LensCut } from './LensCut'
import { SCENES, ServiceScene } from './ServiceScenes'
import { Typed } from './Typed'

/* What the client ends up with, per service. */
const SPEC: Record<string, { outcome: string }> = {
  'brand-film': {
    outcome: 'One film that tells it for you — on the site, in the pitch, on stage.',
  },
  commercials: {
    outcome: 'A spot with one idea, cut to work from 60 seconds down to 6.',
  },
  social: {
    outcome: 'A format system and a monthly batch that holds attention past the hook.',
  },
  documentary: {
    outcome: 'Credible stories, told by the people who lived them.',
  },
  product: {
    outcome: 'A film that answers the buyer’s first question in ten seconds.',
  },
  motion: {
    outcome: 'A motion system the next editor can apply without asking.',
  },
  post: {
    outcome: 'Edited, graded and mixed to a standard that reads as expensive.',
  },
  retainer: {
    outcome: 'A standing crew producing to a calendar — video as a habit, not an event.',
  },
}

/**
 * Eight services, one at a time — told like the premise and the position.
 *
 * We come in through the same lens cut, then the section pins: heading on
 * top, the eight crafts on the left lighting up in turn as you scroll, and on
 * the right one stage that wipes from one motion piece to the next with what each craft
 * answers. The list is still a real tablist: picking a craft scrolls to it.
 */
const N = SERVICES.length
/* one colour per band, taken from the dusk grade the site already uses: tungsten, dusk rose, blue hour */
const HUES = ['#ff9a52', '#d0637f', '#5b84d6']
const LEAD = 0.1

export function Services() {
  const track = useRef<HTMLDivElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const slot = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const [hot, setHot] = useState<number | null>(null)
  const active = SERVICES[idx]

  useEffect(() => {
    const tr = track.current
    const pn = pin.current
    if (!tr || !pn) return
    let cur = -1
    // progress goes only on the three things that show it: set on the pin, every element inside restyled each frame
    const scenes = pn.querySelectorAll<HTMLElement>('.svc-scene')
    const tabs = pn.querySelectorAll<HTMLElement>('.svc-tab')
    const prog = pn.querySelector<HTMLElement>('.svc-prog')
    const tick = () => {
      const r = box(tr)
      const vh = innerHeight
      // footage rolls only while the pin holds the screen
      W.svc.live = holdsCentre(r)
      if (r.bottom > -vh && r.top < vh * 2) {
        const raw = -r.top / Math.max(1, r.height - vh)
        // the first tenth of the pin belongs to the iris opening, so craft 01 gets a full stretch after it
        const t = Math.min(0.9999, Math.max(0, (raw - LEAD) / (1 - LEAD)))
        const k = Math.floor(t * N)
        if (k !== cur) {
          if (cur >= 0) cue('tick')
          scenes[cur]?.style.removeProperty('--bp')
          tabs[cur]?.style.removeProperty('--bp')
          cur = k
          setIdx(k)
          // the lime crown on the 3D register follows the craft on screen
          PICKS.services = k
        }
        const bp = (t * N - k).toFixed(3)
        for (const el of [scenes[k], tabs[k], prog]) el?.style.setProperty('--bp', bp)
        // the 3D sets (three/stages/services): the camera holds on a craft, then cranes to the next over the last stretch of it
        const go = k < N - 1 && !W.reduce ? Math.min(1, Math.max(0, (t * N - k - 0.72) / 0.28)) : 0
        const tr = go * go * (3 - 2 * go)
        W.svc.t = raw
        W.svc.c = k + tr
        // the crew's overlays leave with the camera and come back with the next set
        pn.style.setProperty('--tr', Math.sin(Math.PI * tr).toFixed(3))
        const q = scenes[k]?.querySelector('.sv-frame')?.getBoundingClientRect()
        if (q) {
          W.sf[0] = q.left
          W.sf[1] = q.top
          W.sf[2] = q.width
          W.sf[3] = q.height
        }
      } else W.svc.t = -1
    }
    return whileNear(tr, tick)
  }, [])

  /* the full-bleed motion is framed by the grid slot it replaced, so it stays level with the list */
  useEffect(() => {
    const sl = slot.current
    const pn = pin.current
    if (!sl || !pn) return
    const fit = () => {
      const a = sl.getBoundingClientRect()
      const b = pn.getBoundingClientRect()
      pn.style.setProperty('--sl', `${a.left}px`)
      pn.style.setProperty('--st', `${a.top - b.top}px`)
      pn.style.setProperty('--sh', `${a.height}px`)
    }
    const ro = new ResizeObserver(fit)
    ro.observe(sl)
    fit()
    return () => ro.disconnect()
  }, [])

  /* picking a craft scrolls to the middle of its stretch of the pin */
  const goTo = (k: number) => {
    const tr = track.current
    if (!tr) return
    const y = tr.getBoundingClientRect().top + scrollY + (LEAD + ((k + 0.5) / N) * (1 - LEAD)) * (tr.offsetHeight - innerHeight)
    if (lenis) lenis.scrollTo(y, { duration: 1.1 })
    else window.scrollTo({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    // step from the tab that has focus, which can differ from the one scrolled to
    const tabs = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? [])
    const from = tabs.indexOf(document.activeElement as HTMLButtonElement)
    const i = from >= 0 ? from : idx
    let next = i
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % N
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + N) % N
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = N - 1
    else return
    e.preventDefault()
    goTo(next)
    tabs[next]?.focus()
  }

  return (
    // pulled up a screen so it lies over the end of the position: the lens shuts there, opens here
    <section data-act="services" data-act-offset="0.8" data-pinned aria-labelledby="services-title" className="relative z-10 -mt-[100svh]">
      {/* nav jumps land once the iris is open; also what the nav watches for "you are here" */}
      <span id="services" aria-hidden className="pointer-events-none absolute bottom-0 left-0 top-[50svh] w-px" />
      <LensCut track={track} pin={pin} prev=".pframe-pin" cut="shutter" />

      <div ref={track} className="relative h-[360svh]">
        <div ref={pin} data-i={idx} className="svc-pin shell sticky top-0 isolate flex h-[100svh] flex-col pb-[5vh] pt-[7vh] opacity-0">
          <div aria-hidden className="pin-scrim pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2" />

          {/* no card: one motion piece per craft is the page itself, wiped in and scrubbed by the scroll */}
          <div className="svc-stage pointer-events-none absolute inset-y-0 left-1/2 -z-[5] w-screen -translate-x-1/2 overflow-hidden">
            {/* the room and the shots themselves are the 3D sets behind the page (three/stages/services) */}
            {SERVICES.map((s, i) => (
              <div
                key={s.id}
                role="img"
                aria-label={SCENES[s.id].label}
                aria-hidden={i !== idx}
                data-s={i === idx ? 'on' : i < idx ? 'past' : ''}
                className="svc-scene"
              >
                <ServiceScene id={s.id} />
              </div>
            ))}
            <span aria-hidden className="svc-prog" />
          </div>

          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <p className="label mb-2 text-paper/80">Services</p>
              <h2 id="services-title" className="display-sm max-w-[24ch]">
                Eight crafts. One small crew.
              </h2>
            </div>
          </div>

          {/* words on the left (the craft on screen big, the other seven quiet); the shot owns everything to the right */}
          <div className="mt-[3vh] grid min-h-0 w-full flex-1 grid-cols-12 gap-y-3 lg:gap-x-10">
            <div className="order-2 col-span-12 flex min-h-0 min-w-0 flex-col lg:order-none lg:col-span-4 lg:justify-center">
              <div
                ref={listRef}
                role="tablist"
                aria-orientation="vertical"
                aria-label="Services"
                onKeyDown={onKeyDown}
                className="hidden flex-col lg:flex"
              >
                {SERVICES.map((s, i) => {
                  const on = i === idx
                  return (
                    <button
                      key={s.id}
                      role="tab"
                      id={`tab-${s.id}`}
                      aria-selected={on}
                      aria-controls="services-panel"
                      tabIndex={on ? 0 : -1}
                      onClick={() => goTo(i)}
                      data-s={on ? 'on' : i < idx ? 'past' : ''}
                      className="svc-tab relative flex w-full items-center gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                    >
                      <span className="svc-n label shrink-0">{s.n}</span>
                      <span className="svc-name font-display tracking-editorial">{s.name}</span>
                      <span aria-hidden className="svc-bar" />
                    </button>
                  )
                })}
              </div>

              {/* phones: a reel of eight, the craft on screen named */}
              <div className="lg:hidden">
                <div aria-hidden className="flex gap-1">
                  {SERVICES.map((s, i) => (
                    <span key={s.id} data-s={i === idx ? 'on' : i < idx ? 'past' : ''} className="svc-seg h-1 flex-1 rounded-full" />
                  ))}
                </div>
                <p className="mt-2 flex items-baseline justify-between">
                  <span className="font-display text-[1.05rem] tracking-editorial text-paper">{active.name}</span>
                  <span className="label tabular-nums text-paper/60">
                    {active.n} / {String(N).padStart(2, '0')}
                  </span>
                </p>
              </div>

              {/* the words: what this craft answers */}
              <div role="tabpanel" id="services-panel" aria-labelledby={`tab-${active.id}`} key={active.id} className="svc-panel flex flex-col items-start gap-[2vh] pt-[4vh]">
                <p className="font-display text-[clamp(1.05rem,1.45vw,1.35rem)] leading-[1.25] tracking-editorial text-paper">{active.thesis}</p>
                <p className="max-w-[40ch] border-l border-paper/30 pl-3 text-[0.86rem] leading-relaxed text-paper/74">{SPEC[active.id]?.outcome}</p>
                <button
                  type="button"
                  onClick={() => requestInquiry({ service: active.name })}
                  className="inline-flex min-h-11 items-center gap-3 rounded-full border border-paper/25 px-5 py-2.5 text-left font-mono text-[0.70rem] uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                >
                  Start with {active.name}
                  <span aria-hidden>→</span>
                </button>
              </div>
            </div>

            {/* keeps the stage's place in the grid; the motion itself plays full-bleed behind the page */}
            <div ref={slot} aria-hidden className="order-1 col-span-12 min-h-[28vh] lg:order-none lg:col-span-8 lg:min-h-0" />
          </div>
        </div>
      </div>

      <div className="shell pb-[10vh] md:pb-[14vh]">
        {/* What it costs — market benchmarks, then our own bands */}
        {/* Opaque full-bleed band: the services stage holds until the section ends, so tables need a solid ground. */}
        <div
          className="relative z-10 mt-24 border-t border-paper/10 bg-[#101010] pb-10 pt-10"
          style={{ boxShadow: '0 0 0 100vmax #101010', clipPath: 'inset(0 -100vmax)' }}
        >
          <div className="grid grid-cols-12 gap-x-6 gap-y-6">
            <div className="col-span-12 lg:col-span-6">
              <h3 className="display-sm max-w-[18ch]">
                <Typed text="What it costs." speed={85} />
              </h3>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <p className="max-w-[42ch] text-[0.86rem] leading-relaxed text-paper/62">{PRICING.note}</p>
            </div>
          </div>

          <p className="mt-6 border-l border-paper/25 pl-4 font-mono text-[0.70rem] uppercase leading-relaxed tracking-[0.1em] text-paper/62">
            <Typed text={PRICING.placeholder} speed={18} delay={900} />
          </p>

          {/* the room takes the colour of the band you're looking at; that band comes forward, the others fall back */}
          <div className="price-wrap mt-12" data-hot={hot ?? ''} onMouseLeave={() => setHot(null)}>
            <div aria-hidden className="price-aura">
              {PRICING.bands.map((b, bi) => (
                <span key={b.name} style={{ ['--hue' as string]: HUES[bi % HUES.length], ['--x' as string]: `${(bi * 2 + 1) * (100 / 6)}%` }} data-on={hot === bi ? '1' : ''} />
              ))}
            </div>
            <div className="relative grid gap-12 md:grid-cols-3 md:gap-10">
              {PRICING.bands.map((b, bi) => (
                <article
                  key={b.name}
                  data-reveal
                  data-on={hot === bi ? '1' : ''}
                  onMouseEnter={() => setHot(bi)}
                  className="price-card flex flex-col"
                  style={{ ['--hue' as string]: HUES[bi % HUES.length] }}
                >
                  <div className="price-rule" />
                  <div className="mt-5 flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-[1.35rem] tracking-editorial text-paper">{b.name}</h4>
                    <p className="price-len font-mono text-[0.70rem] uppercase tracking-[0.16em]">{b.length}</p>
                  </div>
                  <p className="mt-6 flex items-baseline gap-3">
                    <span className="price-num font-display leading-none text-paper">
                      <Typed text={b.from} speed={90} delay={300 + bi * 350} />
                    </span>
                    {!b.from.includes('/') && <span className="font-mono text-[0.70rem] uppercase tracking-[0.16em] text-paper/55">from</span>}
                  </p>
                  <p className="mt-6 max-w-[34ch] text-[0.95rem] leading-relaxed text-paper/74">{b.body}</p>
                  <dl className="mt-7 space-y-4">
                    <div>
                      <dt className="label text-paper/55">Ideal for</dt>
                      <dd className="mt-1 text-[0.9rem] leading-relaxed text-paper/82">{b.ideal}</dd>
                    </div>
                    <div>
                      <dt className="label price-len">You end up with</dt>
                      <dd className="mt-1 text-[0.9rem] leading-relaxed text-paper/82">{b.outcome}</dd>
                    </div>
                  </dl>
                  <ul className="mt-7 space-y-2">
                    {b.includes.map((i) => (
                      <li key={i} className="flex items-baseline gap-3 text-[0.88rem] leading-relaxed text-paper/68">
                        <span aria-hidden className="price-dot" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
