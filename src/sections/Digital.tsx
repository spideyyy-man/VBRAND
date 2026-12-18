import { useState } from 'react'
import { DIGITAL } from '../content/narrative'
import { Scene } from './Scene'

/** A browser composition that answers the three questions buyers arrive with. */
export function Digital() {
  const [q, setQ] = useState(0)

  return (
    <Scene
      act="digital"
      id="digital"
      label={DIGITAL.label}
      title={DIGITAL.claim}
      intro={DIGITAL.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-8">
          {/* browser chrome */}
          <div className="overflow-hidden rounded-sm border border-paper/15">
            <div className="flex items-center gap-3 border-b border-paper/10 bg-[#161616] px-4 py-2.5">
              <div className="flex gap-1.5" aria-hidden>
                {['#4a4a4a', '#4a4a4a', '#4a4a4a'].map((c, i) => (
                  <span key={i} className="block h-2 w-2 rounded-full" style={{ background: c }} />
                ))}
              </div>
              <span className="mx-auto rounded bg-[#0f0f0f] px-3 py-1 font-mono text-[0.70rem] tracking-[0.08em] text-paper/62">
                northbound.coffee
              </span>
            </div>

            <div className="bg-[#0f0f0f] p-5 md:p-8">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-[0.84rem] tracking-[0.22em] text-lime">NORTHBOUND</span>
                <span className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-paper/58">
                  Shop · Origins · Subscribe
                </span>
              </div>

              <p className="mt-10 font-display text-[clamp(1.4rem,3.4vw,2.4rem)] leading-[0.95] tracking-tightest text-paper">
                {q === 0 && <>Coffee that tells you<br />where it came from.</>}
                {q === 1 && <>Fourteen origins.<br />Roast dates on every bag.</>}
                {q === 2 && <>Start with a<br />three-bag flight.</>}
              </p>

              <p className="mt-4 max-w-[42ch] text-[0.82rem] leading-relaxed text-paper/60">
                {q === 0 && 'Single origin, roasted weekly. The altitude, the process and the farm are printed, not implied.'}
                {q === 1 && 'Every lot is traceable to a farm and a roast date. We publish the numbers because they change what it tastes like.'}
                {q === 2 && 'Pick a roast level, we choose three origins. Cancel after the first delivery — no email required.'}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-lime px-4 py-2 font-mono text-[0.70rem] uppercase tracking-[0.14em] text-obsidian">
                  {q === 2 ? 'Start the flight' : 'Shop the range'}
                </span>
                <span className="rounded-full border border-paper/25 px-4 py-2 font-mono text-[0.70rem] uppercase tracking-[0.14em] text-paper/70">
                  How we roast
                </span>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-paper/10 pt-4">
                {['Altitude 1,950m', 'Washed process', 'Roasted Tuesday'].map((m) => (
                  <span key={m} className="font-mono text-[0.70rem] uppercase tracking-[0.1em] text-paper/58">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-3 font-mono text-[0.70rem] uppercase tracking-[0.14em] text-paper/58">
            Interface composition for the NORTHBOUND concept study.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-4">
          <p className="label mb-4 text-paper/64">Three questions, in order</p>
          <div className="border-t border-paper/12">
            {DIGITAL.questions.map((item, i) => (
              <button
                key={item.q}
                onClick={() => setQ(i)}
                aria-pressed={i === q}
                className={`block w-full border-b border-paper/12 py-4 text-left transition-colors ${
                  i === q ? 'text-paper' : 'text-paper/64 hover:text-paper/80'
                }`}
              >
                <span className="flex items-baseline gap-3">
                  <span className={`label shrink-0 ${i === q ? 'text-lime' : 'text-paper/58'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-[0.98rem] tracking-editorial">{item.q}</span>
                </span>
                {i === q && <span className="mt-2 block pl-8 text-[0.82rem] leading-relaxed text-paper/65">{item.a}</span>}
              </button>
            ))}
          </div>

          <ul className="mt-7 space-y-2">
            {DIGITAL.principles.map((p) => (
              <li key={p} className="flex items-baseline gap-2.5 font-mono text-[0.70rem] uppercase tracking-[0.12em] text-paper/64">
                <span aria-hidden className="text-lime">+</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Scene>
  )
}
