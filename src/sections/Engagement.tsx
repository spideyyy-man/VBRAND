import { useState } from 'react'
import { ENGAGEMENT } from '../content/narrative'
import { Scene } from './Scene'

/**
 * A funnel you can inspect. Every proportion here is an illustrative model and
 * is labelled as such in the UI — it is not VBRAND performance data.
 */
export function Engagement() {
  const [hover, setHover] = useState<number | null>(null)
  const stage = hover === null ? null : ENGAGEMENT.stages[hover]

  return (
    <Scene
      act="engagement"
      id="engagement"
      label={ENGAGEMENT.label}
      title={ENGAGEMENT.claim}
      intro={ENGAGEMENT.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-7">
          <div className="rounded-sm border border-paper/12 p-5 md:p-7">
            <div className="flex items-baseline justify-between border-b border-paper/10 pb-3">
              <p className="label text-paper/62">Model</p>
              <p className="label text-paper/58">relative share</p>
            </div>

            <ul className="mt-5 space-y-3">
              {ENGAGEMENT.stages.map((s, i) => (
                <li key={s.name}>
                  <button
                    type="button"
                    onMouseEnter={() => setHover(i)}
                    onFocus={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    onBlur={() => setHover(null)}
                    className="group block min-h-[44px] w-full text-left"
                    aria-describedby="funnel-note"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className={`font-mono text-[0.70rem] uppercase tracking-[0.14em] transition-colors ${hover === i ? 'text-lime' : 'text-paper/68'}`}>
                        {s.name}
                      </span>
                      <span className="font-mono text-[0.70rem] tracking-[0.1em] text-paper/62">{s.share}%</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-paper/[0.06]">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${s.share}%`,
                          background: hover === i ? 'var(--lime)' : 'rgba(198,255,61,0.38)',
                        }}
                      />
                    </div>
                  </button>
                </li>
              ))}
            </ul>

            <p id="funnel-note" className="mt-5 border-t border-paper/10 pt-3 text-[0.86rem] leading-relaxed text-paper/64">
              {stage ? stage.note : ENGAGEMENT.note}
            </p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <div className="space-y-6">
            <div className="border-l border-lime pl-5">
              <p className="font-display text-[clamp(1.3rem,2.4vw,1.8rem)] leading-snug tracking-editorial text-paper">
                Most of the loss is not creative failure. It is the wrong message reaching the wrong
                person, or the right person finding nothing to do next.
              </p>
            </div>

            <ul className="border-t border-paper/12">
              {[
                ['Distinctive assets', 'Lift the pause rate before anything else happens.'],
                ['One clear claim', 'Raises “understood” — the cheapest stage to fix.'],
                ['Proof on arrival', 'Raises “considered” without more spend.'],
                ['An obvious next step', 'Raises “acted” more than any redesign.'],
              ].map(([k, v]) => (
                <li key={k} className="border-b border-paper/12 py-3.5">
                  <p className="font-display text-[0.92rem] tracking-editorial text-paper">{k}</p>
                  <p className="mt-1 text-[0.86rem] leading-relaxed text-paper/68">{v}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Scene>
  )
}
