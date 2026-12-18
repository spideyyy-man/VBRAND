import { GROWTH } from '../content/narrative'
import { MEASURES, NINETY_FIVE } from '../content/site'
import { Scene } from './Scene'

export function Growth() {
  return (
    <Scene
      act="growth"
      id="growth"
      label={GROWTH.label}
      title={GROWTH.claim}
      intro={GROWTH.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        {/* the split */}
        <div className="col-span-12 lg:col-span-5">
          <div className="rounded-sm border border-paper/12 p-6">
            <p className="label mb-4 text-paper/62">A starting point, not a rule</p>
            {GROWTH.split.map((s) => (
              <div key={s.name} className="border-t border-paper/10 py-4 first:border-t-0 first:pt-0">
                <div className="flex items-baseline justify-between">
                  <p className="font-display text-[1rem] tracking-editorial text-paper">{s.name}</p>
                  <p className="font-mono text-[0.70rem] tracking-[0.12em] text-lime">{s.share}%</p>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-paper/[0.07]">
                  <div className="h-full rounded-full bg-lime/50" style={{ width: `${s.share}%` }} />
                </div>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-paper/68">{s.body}</p>
              </div>
            ))}
            <p className="mt-4 border-t border-paper/10 pt-3 text-[0.84rem] leading-relaxed text-paper/62">
              {GROWTH.note}
            </p>
          </div>

          <figure className="mt-6 border-l border-lime pl-5">
            <p className="font-display text-[clamp(2rem,4vw,2.8rem)] leading-none tracking-tightest text-paper">
              {NINETY_FIVE.claim}
            </p>
            <figcaption className="mt-2 text-[0.82rem] leading-relaxed text-paper/65">
              {NINETY_FIVE.body}
            </figcaption>
            <p className="mt-2 font-mono text-[0.70rem] uppercase leading-relaxed tracking-[0.1em] text-paper/62">
              {NINETY_FIVE.source}. {NINETY_FIVE.caveat}{' '}
              <a
                href={NINETY_FIVE.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-[44px] items-center underline decoration-paper/45 underline-offset-2 hover:text-lime"
              >
                Source
              </a>
            </p>
          </figure>
        </div>

        {/* the loop + metrics */}
        <div className="col-span-12 lg:col-span-7">
          <div className="rounded-sm border border-paper/12 p-6">
            <p className="label mb-4 text-paper/62">The loop</p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
              {GROWTH.loop.map((n, i) => (
                <span key={n + i} className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-3 py-1.5 font-mono text-[0.70rem] uppercase tracking-[0.12em] ${
                      i === GROWTH.loop.length - 1
                        ? 'border-lime text-lime'
                        : 'border-paper/20 text-paper/65'
                    }`}
                  >
                    {n}
                  </span>
                  {i < GROWTH.loop.length - 1 && (
                    <span aria-hidden className="text-[0.70rem] text-paper/52">→</span>
                  )}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[0.82rem] leading-relaxed text-paper/68">
              The loop closes on itself: what you measure changes what you build next. Break it and
              the brand resets every quarter.
            </p>
          </div>

          <div className="mt-6 grid gap-px overflow-hidden rounded-sm bg-paper/10 sm:grid-cols-3">
            {MEASURES.slice(0, 6).map((m) => (
              <div key={m.n} className="bg-obsidian p-4">
                <p className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-lime">{m.n}</p>
                <p className="mt-2 font-display text-[0.92rem] tracking-editorial text-paper">{m.name}</p>
                <p className="mt-1.5 text-[0.84rem] leading-relaxed text-paper/64">{m.definition}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[0.84rem] leading-relaxed text-paper/62">
            Metric definitions, not results. VBRAND has no verified client performance to publish.
          </p>
        </div>
      </div>
    </Scene>
  )
}
