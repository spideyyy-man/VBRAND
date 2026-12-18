import { OPENING } from '../content/narrative'
import { Scene } from './Scene'

/* Scattered → aligned → one. The dot grid is the argument, not a decoration. */
const DIAGRAMS = [
  { label: 'Scattered', note: 'twelve decisions, all different', ordered: false },
  { label: 'Aligned', note: 'one decision, repeated', ordered: true },
  { label: 'Recognised', note: 'one decision, remembered', ordered: true, single: true },
]

export function Transformation() {
  return (
    <Scene
      act="transformation"
      id="transformation"
      label={OPENING.transformation.label}
      title={OPENING.transformation.claim}
      intro={OPENING.transformation.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-8">
          <div className="grid gap-px overflow-hidden rounded-sm bg-paper/10 sm:grid-cols-3">
            {DIAGRAMS.map((d, i) => (
              <div key={d.label} className="bg-obsidian p-5 md:p-6">
                <div className="flex items-center justify-between">
                  <p className="label text-paper/68">{d.label}</p>
                  <span className="label text-lime">{String(i + 1).padStart(2, '0')}</span>
                </div>

                <div className="mt-6 grid grid-cols-4 gap-1.5" aria-hidden>
                  {Array.from({ length: 12 }).map((_, n) => (
                    <span
                      key={n}
                      className="block h-2.5 rounded-[1px] transition-all duration-700"
                      style={{
                        background: d.single
                          ? n === 5
                            ? 'var(--lime)'
                            : 'rgba(245,243,239,0.10)'
                          : d.ordered
                            ? 'rgba(198,255,61,0.55)'
                            : `rgba(245,243,239,${0.10 + ((n * 7) % 5) * 0.07})`,
                        transform: d.ordered ? 'none' : `translateY(${((n * 5) % 7) - 3}px) rotate(${((n * 11) % 9) - 4}deg)`,
                      }}
                    />
                  ))}
                </div>

                <p className="mt-5 text-[0.86rem] leading-relaxed text-paper/68">{d.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-3 lg:col-start-10">
          <ol className="border-t border-paper/12">
            {OPENING.transformation.steps.map((s, i) => (
              <li key={s.to} className="border-b border-paper/12 py-4">
                <p className="font-mono text-[0.70rem] uppercase tracking-[0.16em] text-paper/62">
                  {s.from}
                </p>
                <p className="mt-1 flex items-center gap-2 font-display text-[0.98rem] tracking-editorial text-paper">
                  <span aria-hidden className="text-lime">→</span>
                  {s.to}
                </p>
                {i === 2 && (
                  <p className="mt-3 font-mono text-[0.70rem] uppercase leading-relaxed tracking-[0.14em] text-paper/62">
                    each step is cheaper than the last
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Scene>
  )
}
