import { DISTRIBUTION } from '../content/narrative'
import { Scene } from './Scene'

const WEIGHT = [1, 1, 1, 1]

export function Distribution() {
  return (
    <Scene
      act="distribution"
      id="distribution"
      label={DISTRIBUTION.label}
      title={DISTRIBUTION.claim}
      intro={DISTRIBUTION.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <div className="rounded-sm border border-paper/12 p-6">
            <p className="label text-paper/62">One asset</p>
            <div className="mt-4 flex h-14 items-center justify-center rounded-sm border border-lime/30 bg-lime/[0.06]">
              <span className="font-display text-[0.86rem] tracking-[0.22em] text-lime">THE IDEA</span>
            </div>
            <div className="relative mx-auto mt-2 h-10 w-px bg-paper/15" aria-hidden />
            <div className="grid grid-cols-2 gap-2">
              {DISTRIBUTION.routes.map((r) => (
                <div key={r.name} className="rounded-sm border border-paper/12 p-2.5 text-center">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper/64">{r.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <div className="grid gap-px overflow-hidden rounded-sm bg-paper/10 sm:grid-cols-2">
            {DISTRIBUTION.routes.map((r, i) => (
              <div key={r.name} className="bg-obsidian p-5 md:p-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-[1.1rem] tracking-editorial text-paper">{r.name}</h3>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/58">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-2.5 text-[0.85rem] leading-relaxed text-paper/62">{r.detail}</p>
                <div className="mt-5 flex gap-1" aria-hidden>
                  {Array.from({ length: 8 }).map((_, n) => (
                    <span
                      key={n}
                      className="h-[3px] flex-1 rounded-full"
                      style={{ background: n < WEIGHT[i] * 6 ? 'rgba(198,255,61,0.5)' : 'rgba(245,243,239,0.10)' }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-[58ch] text-[0.84rem] leading-relaxed text-paper/68">
            Owned compounds, earned is borrowed, paid is rented, shared borrows someone else’s
            credibility. A plan that funds only one route has a single point of failure.
          </p>
        </div>
      </div>
    </Scene>
  )
}
