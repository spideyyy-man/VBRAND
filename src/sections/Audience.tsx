import { useState } from 'react'
import { AUDIENCE } from '../content/narrative'
import { Scene } from './Scene'

export function Audience() {
  const [i, setI] = useState(0)
  const p = AUDIENCE.personas[i]

  return (
    <Scene
      act="audience"
      id="audience"
      label={AUDIENCE.label}
      title={AUDIENCE.claim}
      intro={AUDIENCE.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-8">
        <div className="col-span-12 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Audience segments">
            {AUDIENCE.personas.map((x, n) => (
              <button
                key={x.name}
                role="tab"
                aria-selected={n === i}
                onClick={() => setI(n)}
                className={`rounded-full border px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
                  n === i
                    ? 'border-lime bg-lime text-obsidian'
                    : 'border-paper/20 text-paper/60 hover:border-paper/40 hover:text-paper'
                }`}
              >
                {x.name}
              </button>
            ))}
          </div>
          <p className="label text-paper/62">{AUDIENCE.note}</p>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <div className="rounded-sm border border-paper/12 p-6 md:p-8" aria-live="polite">
            <p className="label text-lime">{p.name}</p>
            <p className="mt-4 font-display text-[clamp(1.2rem,2.4vw,1.75rem)] leading-snug tracking-editorial text-paper">
              {p.situation}
            </p>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="label mb-3 text-paper/62">What they need</p>
                <ul className="space-y-2">
                  {p.needs.map((n) => (
                    <li key={n} className="flex gap-2.5 text-[0.86rem] leading-relaxed text-paper/72">
                      <span aria-hidden className="mt-[8px] h-[3px] w-[3px] shrink-0 rounded-full bg-lime" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label mb-3 text-paper/62">What starts it</p>
                <p className="text-[0.86rem] leading-relaxed text-paper/72">{p.trigger}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <div className="border-t border-paper/12">
            {AUDIENCE.personas.map((x, n) => (
              <button
                key={x.name}
                onClick={() => setI(n)}
                className={`flex w-full items-baseline gap-3 border-b border-paper/12 py-3.5 text-left transition-colors ${
                  n === i ? 'text-paper' : 'text-paper/64 hover:text-paper/80'
                }`}
              >
                <span className={`label shrink-0 ${n === i ? 'text-lime' : 'text-paper/58'}`}>
                  {String(n + 1).padStart(2, '0')}
                </span>
                <span className="text-[0.85rem]">{x.name}</span>
              </button>
            ))}
          </div>
          <p className="mt-6 text-[0.82rem] leading-relaxed text-paper/64">
            A segment is a situation, not an age bracket. Two people in the same job can need
            completely different work.
          </p>
        </div>
      </div>
    </Scene>
  )
}
