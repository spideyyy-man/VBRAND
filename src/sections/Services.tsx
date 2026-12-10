import { useRef, useState } from 'react'
import { SERVICES } from '../content/site'
import { PRICING } from '../content/pricing'
import { requestInquiry } from '../lib/inquiry'

/* Every service gets a visual. Photography where the work is visible in it,
   a built composition where a photograph would be decorative. */
const IMAGERY: Record<string, { src: string; alt: string }> = {
  'personal-branding': { src: '/img/portrait-exec.webp', alt: 'Studio portrait of a man in a dark shirt' },
  'brand-strategy': { src: '/img/team.webp', alt: 'Two people reviewing printed work at a table' },
  'creative-direction': { src: '/img/magazine.webp', alt: 'An open magazine spread on a table' },
  'content-production': { src: '/img/film-set.webp', alt: 'Film crew working on a soundstage under lighting rigs' },
  'social-media': { src: '/img/stage-silhouette.webp', alt: 'Silhouettes of an audience facing a lit stage' },
  'digital-presence': { src: '/img/device-desk.webp', alt: 'Laptop open on a dark desk' },
  campaigns: { src: '/img/billboard.webp', alt: 'A passer-by walking beneath a large street poster' },
}

/* The problem each service answers, and what the client ends up with. */
const SPEC: Record<string, { problem: string; outcome: string }> = {
  'personal-branding': {
    problem: 'The company is known; the person behind it is not.',
    outcome: 'A claim, the proof behind it, and a presence that survives a busy quarter.',
  },
  'brand-strategy': {
    problem: 'Good product, vague story, and a team that cannot agree what the brand is for.',
    outcome: 'One position, argued and written down — so later decisions get cheaper.',
  },
  'creative-direction': {
    problem: 'Output from five different companies, briefed by whoever is free.',
    outcome: 'A direction a second person can apply without asking.',
  },
  'content-production': {
    problem: 'A strategy with nothing in the folder, and a launch needing forty assets.',
    outcome: 'A library that feeds the calendar, not one hero image.',
  },
  'social-media': {
    problem: 'Posts in bursts, silence for a month, no next step for the audience.',
    outcome: 'A cadence and a system that does not depend on someone remembering.',
  },
  'digital-presence': {
    problem: 'A site that undersells a strong business, and a claim it cannot prove.',
    outcome: 'A surface where the first screen answers the buyer’s first question.',
  },
  campaigns: {
    problem: 'Paid media technically running, creatively flat, nothing remembered.',
    outcome: 'One idea built to travel, with the measurement agreed before launch.',
  },
  growth: {
    problem: 'Everything justified on last-click, nothing building recognition.',
    outcome: 'A defensible split between building memory and capturing demand.',
  },
}

/**
 * Eight services, one at a time.
 *
 * Eight identical stacked sections would be the thing this rebuild is trying to
 * kill, so the index is a list and the spec lives in one panel that changes as
 * you move — a real tablist, keyboard operable.
 */
export function Services() {
  const [activeId, setActiveId] = useState(SERVICES[0].id)
  const listRef = useRef<HTMLDivElement>(null)
  const active = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0]
  const image = IMAGERY[active.id]

  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = SERVICES.findIndex((s) => s.id === activeId)
    let next = i
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % SERVICES.length
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + SERVICES.length) % SERVICES.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = SERVICES.length - 1
    else return
    e.preventDefault()
    setActiveId(SERVICES[next].id)
    const btns = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
    btns?.[next]?.focus()
  }

  return (
    <section
      data-act="services"
      id="services"
      aria-labelledby="services-title"
      className="relative border-t border-paper/10 py-[10vh] md:py-[14vh]"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p data-reveal className="label mb-6">
              Services
            </p>
            <h2 id="services-title" data-reveal="mask" className="display-md max-w-[24ch]">
              Eight ways to become the obvious choice.
            </h2>
          </div>
          <p data-reveal className="max-w-[34ch] text-[0.88rem] leading-relaxed text-paper/62">
            Most projects use two or three of these, not all eight. Select one to see what it actually
            involves.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-10">
          {/* index */}
          <div className="col-span-12 lg:col-span-5">
            <div
              ref={listRef}
              role="tablist"
              aria-orientation="vertical"
              aria-label="Services"
              onKeyDown={onKeyDown}
              className="border-t border-paper/12"
            >
              {SERVICES.map((s) => {
                const on = s.id === activeId
                return (
                  <button
                    key={s.id}
                    role="tab"
                    id={`tab-${s.id}`}
                    aria-selected={on}
                    aria-controls={`panel-${s.id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActiveId(s.id)}
                    className={`group flex w-full items-baseline gap-4 border-b border-paper/12 py-4 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime ${
                      on ? 'text-paper' : 'text-paper/62 hover:text-paper/90'
                    }`}
                  >
                    <span className={`label shrink-0 transition-colors ${on ? 'text-lime' : 'text-paper/64'}`}>{s.n}</span>
                    <span className="font-display text-[clamp(1.05rem,1.7vw,1.45rem)] tracking-editorial">{s.name}</span>
                    <span
                      aria-hidden
                      className={`ml-auto block h-px shrink-0 bg-lime transition-all duration-500 ${on ? 'w-8 opacity-100' : 'w-0 opacity-0'}`}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* spec */}
          <div className="col-span-12 lg:col-span-7 lg:pl-4">
            <div
              role="tabpanel"
              id={`panel-${active.id}`}
              aria-labelledby={`tab-${active.id}`}
              tabIndex={0}
              className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
            >
              <p className="font-display text-[clamp(1.4rem,3vw,2.2rem)] leading-[1.15] tracking-editorial text-paper">
                {active.thesis}
              </p>

              {image ? (
                <figure data-reveal className="mt-8 overflow-hidden rounded-sm border border-paper/10">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-[230px] w-full object-cover md:h-[300px]"
                  />
                </figure>
              ) : (
                /* growth: the loop, built rather than photographed */
                <div data-reveal className="mt-8 overflow-hidden rounded-sm border border-paper/10 bg-[#0e0e0e] p-5">
                  <p className="label mb-4 text-paper/68">The loop</p>
                  <div className="flex flex-wrap items-center gap-2">
                    {['Position', 'System', 'Content', 'Distribution', 'Measurement'].map((n, i, a) => (
                      <span key={n} className="flex items-center gap-2">
                        <span className="rounded-full border border-paper/25 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper/75">
                          {n}
                        </span>
                        <span aria-hidden className="text-[0.68rem] text-lime">{i === a.length - 1 ? '↺' : '→'}</span>
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-[0.84rem] leading-relaxed text-paper/65">
                    Recognition makes the next acquisition cheaper. Capture converts the people already looking.
                  </p>
                </div>
              )}

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div className="border-l border-paper/20 pl-4">
                  <p className="label mb-1.5 text-paper/68">The problem</p>
                  <p className="text-[0.86rem] leading-relaxed text-paper/72">{SPEC[active.id]?.problem}</p>
                </div>
                <div className="border-l border-lime pl-4">
                  <p className="label mb-1.5 text-lime">What you end up with</p>
                  <p className="text-[0.86rem] leading-relaxed text-paper/72">{SPEC[active.id]?.outcome}</p>
                </div>
              </div>

              <p className="mt-7 max-w-[52ch] text-[0.95rem] leading-relaxed text-paper/78">{active.what}</p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="label mb-4 text-paper/68">Who it is for</h3>
                  <ul className="space-y-3">
                    {active.who.map((w) => (
                      <li key={w} className="flex gap-3 text-[0.86rem] leading-relaxed text-paper/70">
                        <span aria-hidden className="mt-[7px] block h-[3px] w-[3px] shrink-0 rounded-full bg-lime" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="label mb-4 text-paper/68">What you get</h3>
                  <ul className="space-y-2">
                    {active.delivers.map((d) => (
                      <li key={d} className="border-b border-paper/10 pb-2 text-[0.86rem] leading-relaxed text-paper/70">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10">
                <h3 className="label mb-4 text-paper/68">How it runs</h3>
                <ol className="grid gap-px overflow-hidden rounded-sm bg-paper/10 sm:grid-cols-3">
                  {active.process.map((p, i) => (
                    <li key={p.step} className="bg-obsidian p-5">
                      <span className="label text-lime">{String(i + 1).padStart(2, '0')}</span>
                      <p className="mt-2 font-display text-[0.98rem] tracking-editorial text-paper">{p.step}</p>
                      <p className="mt-1.5 text-[0.86rem] leading-relaxed text-paper/58">{p.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <button
                type="button"
                onClick={() => requestInquiry({ service: active.name })}
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-paper/25 px-5 py-3 font-mono text-[0.70rem] uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:border-lime hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
              >
                Start with {active.name}
                <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        </div>

        {/* What it costs — market benchmarks, then our own bands */}
        <div className="mt-24 border-t border-paper/10 pt-10">
          <div className="grid grid-cols-12 gap-x-6 gap-y-6">
            <div className="col-span-12 lg:col-span-6">
              <h3 className="display-sm max-w-[18ch]">What it costs.</h3>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <p className="max-w-[42ch] text-[0.86rem] leading-relaxed text-paper/62">{PRICING.note}</p>
            </div>
          </div>

          <p className="mt-6 border-l border-lime/50 pl-4 font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.1em] text-paper/62">
            {PRICING.placeholder}
          </p>

          <div className="mt-8 grid gap-px overflow-hidden rounded-sm bg-paper/10 md:grid-cols-3">
            {PRICING.bands.map((b) => (
              <div
                key={b.name}
                className={`flex flex-col justify-between p-6 md:p-7 ${
                  b.featured ? 'bg-[#151515]' : 'bg-obsidian'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-display text-[1.2rem] tracking-editorial text-paper">{b.name}</p>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-lime">{b.length}</p>
                  </div>
                  <p className="mt-4 font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-none tracking-tightest text-paper">
                    {b.from}
                    <span className="ml-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/62">
                      {b.from.includes('/') ? '' : 'from'}
                    </span>
                  </p>
                  <p className="mt-4 text-[0.84rem] leading-relaxed text-paper/60">{b.body}</p>

                  <dl className="mt-4 space-y-2 border-t border-paper/10 pt-3">
                    <div>
                      <dt className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper/62">Ideal for</dt>
                      <dd className="mt-0.5 text-[0.84rem] leading-relaxed text-paper/72">{b.ideal}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-lime">You end up with</dt>
                      <dd className="mt-0.5 text-[0.84rem] leading-relaxed text-paper/72">{b.outcome}</dd>
                    </div>
                  </dl>
                </div>
                <ul className="mt-6 space-y-1.5 border-t border-paper/10 pt-4">
                  {b.includes.map((i) => (
                    <li key={i} className="flex items-baseline gap-2 text-[0.84rem] leading-relaxed text-paper/62">
                      <span aria-hidden className="text-lime">+</span>
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-paper/10 pt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="label text-paper/62">Not our prices — the market we sit in</p>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper/62">
                Third-party benchmarks · cited
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-12 gap-x-6 gap-y-6">
            <div className="col-span-12 lg:col-span-5">
              <p className="label mb-4 text-paper/62">Published market ranges</p>
              <ul className="border-t border-paper/12">
                {PRICING.market.map((m) => (
                  <li key={m.label} className="flex items-baseline justify-between gap-4 border-b border-paper/12 py-3">
                    <span className="text-[0.82rem] text-paper/65">{m.label}</span>
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[0.68rem] tracking-[0.06em] text-paper/85">{m.range}</span>
                      <a
                        href={m.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-[44px] items-center px-1 font-mono text-[0.68rem] uppercase leading-none tracking-[0.1em] text-paper/62 underline decoration-paper/25 underline-offset-2 hover:text-lime"
                      >
                        {m.source}
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              <p className="label mb-4 text-paper/62">What moves the number</p>
              <dl className="border-t border-paper/12">
                {PRICING.drivers.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-3 gap-4 border-b border-paper/12 py-3">
                    <dt className="text-[0.86rem] text-paper/85">{k}</dt>
                    <dd className="col-span-2 text-[0.84rem] leading-relaxed text-paper/58">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
