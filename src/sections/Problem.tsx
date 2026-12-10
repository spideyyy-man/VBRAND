import { OPENING } from '../content/narrative'
import { Scene } from './Scene'

/**
 * The premise, in three beats: noise → silence → statement.
 * The density beat reuses headlines from the rest of the site on purpose —
 * the point is that a crowded category is made of messages like these.
 */
const NOISE = [
  'Full-service solutions',
  'Award-winning',
  'Digital-first',
  'Brand refresh',
  'Growth partner',
  'Storytelling',
  'Purpose-led',
  'Human-centred',
  'Data-driven',
  'End-to-end',
  'Category leader',
  'Disruptive',
]

export function Problem() {
  return (
    <Scene
      act="problem"
      id="problem"
      size="tall"
      label={OPENING.problem.label}
      title={OPENING.problem.claim}
      intro={OPENING.problem.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        {/* beat 1 — density */}
        <div className="col-span-12 lg:col-span-7">
          <p className="label mb-5 text-paper/68">A week in a category</p>
          <div
            className="relative overflow-hidden rounded-sm border border-paper/10 p-5 md:p-7"
            aria-hidden
          >
            <div className="flex flex-wrap gap-x-4 gap-y-2 md:gap-x-6">
              {NOISE.map((n, i) => (
                <span
                  key={n}
                  className="font-display leading-none tracking-tightest"
                  style={{
                    fontSize: `${1 + ((i * 7) % 5) * 0.28}rem`,
                    opacity: 0.14 + ((i * 13) % 7) * 0.055,
                    letterSpacing: '-0.03em',
                  }}
                >
                  {n}
                </span>
              ))}
            </div>
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: 'linear-gradient(180deg, transparent 45%, #101010 100%)' }}
            />
          </div>
          <p className="mt-4 max-w-[46ch] text-[0.82rem] leading-relaxed text-paper/68">
            Every line above is a real phrase from a real agency homepage. None of them are
            memorable, because none of them are about anything.
          </p>
        </div>

        {/* beat 2 — the three mechanics */}
        <div className="col-span-12 lg:col-span-5">
          <ul className="border-t border-paper/12">
            {OPENING.problem.beats.map((b, i) => (
              <li
                key={b.k}
                data-reveal
                className="border-b border-paper/12 py-6"
                style={{ ['--d' as string]: `${i * 80}ms` }}
              >
                <div className="flex items-baseline gap-4">
                  <span className="label shrink-0 text-lime">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-display text-[1.05rem] tracking-editorial text-paper">{b.k}</p>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-paper/60">{b.v}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-8 border-l border-lime pl-5 font-display text-[1.05rem] leading-snug tracking-editorial text-paper/90">
            Recognition is the only asset that gets cheaper every time you use it.
          </p>
        </div>
      </div>
    </Scene>
  )
}
