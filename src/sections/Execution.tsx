import { EXECUTION } from '../content/narrative'
import { Scene } from './Scene'

/**
 * One strategy, four places it has to survive.
 *
 * The diagram is real: a single source on the left, a spine, four channels
 * branching off it. Each channel states its own craft problem and the one test
 * it has to pass — so the section argues rather than lists.
 */
export function Execution() {
  return (
    <Scene
      act="execution"
      id="execution"
      label={EXECUTION.label}
      title={EXECUTION.claim}
      intro={EXECUTION.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        {/* the single decision */}
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <div className="rounded-sm border border-lime/35 p-6 md:p-7">
              <p className="label text-lime">The one decision</p>
              <p className="mt-4 font-display text-[clamp(1.35rem,2.6vw,1.9rem)] leading-[1.06] tracking-tightest text-paper">
                Distinct, or invisible.
              </p>
              <p className="mt-4 text-[0.86rem] leading-relaxed text-paper/68">
                Every channel below is the same sentence in a different grammar. If one of them says
                something else, the position is not finished.
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-paper/12 pt-4">
                <span aria-hidden className="h-px w-8 bg-lime" />
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-paper/62">
                  4 channels · 1 argument
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* the four channels, each a craft problem with the same test */}
        <div className="col-span-12 lg:col-span-8">
          <ol className="relative border-l border-paper/15 pl-6 md:pl-8">
            {EXECUTION.channels.map((c, i) => (
              <li
                key={c.name}
                data-reveal
                className="relative border-b border-paper/12 py-7 first:pt-0 last:border-b-0"
                style={{ ['--d' as string]: `${i * 80}ms` }}
              >
                {/* the branch off the spine */}
                <span
                  aria-hidden
                  className="absolute -left-6 top-[2.15rem] h-px w-4 bg-lime/50 md:-left-8 md:w-6"
                />
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-lime">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-[clamp(1.2rem,2.2vw,1.65rem)] tracking-editorial text-paper">
                    {c.name}
                  </h3>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper/62">
                    {c.craft}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-baseline gap-3 border-l border-paper/15 pl-4">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/62">
                    The test
                  </span>
                  <p className="max-w-[46ch] text-[0.88rem] leading-relaxed text-paper/78">{c.test}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-6 max-w-[58ch] text-[0.86rem] leading-relaxed text-paper/62">
            Four channels, one argument. The work is in making them agree — not in making each one
            louder.
          </p>
        </div>
      </div>
    </Scene>
  )
}
