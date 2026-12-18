import { ECOSYSTEM } from '../content/narrative'
import { Scene } from './Scene'

/**
 * An operating model with a reading order, not a decorative web.
 * Five stages, each with a job and an output — read top to bottom on mobile,
 * left to right on desktop.
 */
const STAGES = [
  { n: '01', name: 'Positioning', job: 'Decide what you are for, and what you refuse.', out: 'Claim + trade-offs' },
  { n: '02', name: 'Identity', job: 'Make that decision visible on every surface.', out: 'Mark, type, colour, voice' },
  { n: '03', name: 'Distribution', job: 'Route it to the people it is for.', out: 'Owned, earned, paid, shared' },
  { n: '04', name: 'Measurement', job: 'Define what success means before you start.', out: 'Baselines + definitions' },
  { n: '05', name: 'Optimisation', job: 'Change the next quarter from evidence.', out: 'Revised plan' },
]

export function Ecosystem() {
  return (
    <Scene
      act="ecosystem"
      id="ecosystem"
      label={ECOSYSTEM.label}
      title={ECOSYSTEM.claim}
      intro={ECOSYSTEM.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-8">
          <ol className="grid gap-px overflow-hidden rounded-sm bg-paper/10 md:grid-cols-5">
            {STAGES.map((s, i) => (
              <li key={s.n} className="relative bg-obsidian p-4 md:p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.70rem] tracking-[0.14em] text-lime">{s.n}</span>
                  {i < STAGES.length - 1 && (
                    <span aria-hidden className="hidden font-mono text-[0.70rem] text-paper/25 md:inline">
                      →
                    </span>
                  )}
                  {i < STAGES.length - 1 && (
                    <span aria-hidden className="font-mono text-[0.70rem] text-paper/25 md:hidden">
                      ↓
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-[0.98rem] leading-tight tracking-editorial text-paper">
                  {s.name}
                </h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-paper/58">{s.job}</p>
                <p className="mt-4 border-t border-paper/10 pt-2 font-mono text-[0.70rem] uppercase leading-relaxed tracking-[0.1em] text-paper/62">
                  {s.out}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[0.70rem] uppercase tracking-[0.12em] text-paper/62">
            <span aria-hidden className="text-lime">↺</span>
            Stage five changes stage one — the loop is the system
          </p>
        </div>

        <div className="col-span-12 lg:col-span-4">
          <div className="space-y-5">
            {[
              ['Identity without distribution', 'A beautiful secret. The work is right and nobody meets it.'],
              ['Distribution without identity', 'Expensive noise. Every impression has to be bought again.'],
              ['Content without measurement', 'A calendar run on taste, defended with anecdotes.'],
            ].map(([t, b]) => (
              <div key={t} className="border-l border-paper/20 pl-4">
                <p className="font-display text-[0.92rem] tracking-editorial text-paper">{t}</p>
                <p className="mt-1 text-[0.86rem] leading-relaxed text-paper/68">{b}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 border-t border-paper/12 pt-4 font-display text-[1.05rem] leading-snug tracking-editorial text-paper/90">
            The system is the product. Everything else is a deliverable.
          </p>
        </div>
      </div>
    </Scene>
  )
}
