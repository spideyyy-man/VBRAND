import { useState } from 'react'
import { AUDIENCE } from '../content/narrative'
import { Scene } from './Scene'

/** How the same offer is re-written for four different situations. */
const MESSAGING: Record<string, { line: string; implication: string }> = {
  'The re-platformer': {
    line: '“You do not need a new website. You need to decide what it is for.”',
    implication: 'Lead with diagnosis and governance, not craft. Sell the decision, then the build.',
  },
  'The newly visible founder': {
    line: '“You are being introduced by work you no longer do.”',
    implication: 'Lead with the personal claim. Proof before personality; cadence before launch.',
  },
  'The quiet expert': {
    line: '“Your competitors are not better. They are clearer.”',
    implication: 'Lead with language. Show the work translated, not decorated.',
  },
  'The scaling operator': {
    line: '“Five markets, five brands, no canonical version.”',
    implication: 'Lead with system and templates. Sell reduced cost of inconsistency.',
  },
}

export function Audience() {
  const [active, setActive] = useState(0)
  const p = AUDIENCE.personas[active]
  const m = MESSAGING[p.name] ?? { line: '', implication: '' }

  return (
    <Scene
      act="audience"
      id="audience"
      size="tall"
      label={AUDIENCE.label}
      title={AUDIENCE.claim}
      intro={AUDIENCE.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-8">
        <div className="col-span-12 lg:col-span-4">
          <div role="tablist" aria-label="Audience situations" className="border-t border-paper/15">
            {AUDIENCE.personas.map((x, i) => {
              const on = i === active
              return (
                <button
                  key={x.name}
                  role="tab"
                  aria-selected={on}
                  aria-controls="audience-panel"
                  onClick={() => setActive(i)}
                  className={`group flex w-full items-center gap-3 border-b border-paper/15 py-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime ${
                    on ? 'text-paper' : 'text-paper/65 hover:text-paper/90'
                  }`}
                >
                  <span aria-hidden className={`h-[6px] w-[6px] shrink-0 rounded-full transition-colors ${on ? 'bg-lime' : 'bg-paper/25'}`} />
                  <span className="font-display text-[0.98rem] leading-tight tracking-editorial">{x.name}</span>
                </button>
              )
            })}
          </div>
          <p className="mt-4 font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.12em] text-paper/62">
            {AUDIENCE.note}
          </p>
        </div>

        <div id="audience-panel" role="tabpanel" aria-live="polite" className="col-span-12 lg:col-span-7 lg:col-start-6">
          <div className="grid gap-px overflow-hidden rounded-sm bg-paper/10">
            <div className="bg-obsidian p-5">
              <p className="label text-lime">The situation</p>
              <p className="mt-2 max-w-[52ch] font-display text-[clamp(1.05rem,1.7vw,1.35rem)] leading-snug tracking-editorial text-paper">
                {p.situation}
              </p>
              <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper/62">
                Trigger · {p.trigger}
              </p>
            </div>

            <div className="grid gap-px bg-paper/10 sm:grid-cols-2">
              <div className="bg-obsidian p-5">
                <p className="label mb-3 text-paper/68">What they need</p>
                <ul className="space-y-2">
                  {p.needs.map((n) => (
                    <li key={n} className="flex gap-2.5 text-[0.86rem] leading-relaxed text-paper/78">
                      <span aria-hidden className="text-lime">→</span>
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-obsidian p-5">
                <p className="label mb-3 text-paper/68">How the message changes</p>
                <p className="text-[0.90rem] leading-snug text-paper/88">{m.line}</p>
                <p className="mt-3 border-t border-paper/12 pt-3 text-[0.86rem] leading-relaxed text-paper/62">
                  {m.implication}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 text-[0.86rem] leading-relaxed text-paper/55">
            Same agency, same offer. Different first sentence — because the situation is different.
          </p>
        </div>
      </div>
    </Scene>
  )
}
