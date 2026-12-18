import { SOCIAL } from '../content/narrative'
import { Scene } from './Scene'

/** Each platform's real aspect ratio, shown as an actual frame. */
export function Social() {
  return (
    <Scene
      act="social"
      id="social"
      label={SOCIAL.label}
      title={SOCIAL.claim}
      intro={SOCIAL.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-7">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {SOCIAL.platforms.map((p) => (
              <div key={p.name} className="flex flex-col">
                <div
                  className="relative flex items-center justify-center rounded-sm border border-paper/15 bg-[#0e0e0e] p-2"
                  style={{ aspectRatio: p.ratio.replace(':', '/') }}
                >
                  <div className="text-center">
                    <p className="font-display text-[clamp(0.70rem,1.1vw,0.8rem)] leading-none tracking-[0.18em] text-lime">
                      NB
                    </p>
                    <span aria-hidden className="mx-auto mt-1.5 block h-px w-5 bg-paper/25" />
                  </div>
                  <span className="absolute bottom-1.5 right-1.5 font-mono text-[0.70rem] uppercase tracking-[0.1em] text-paper/52">
                    {p.ratio}
                  </span>
                </div>
                <p className="mt-2.5 font-mono text-[0.70rem] uppercase tracking-[0.12em] text-paper/70">{p.name}</p>
                <p className="mt-1 font-mono text-[0.70rem] tracking-[0.08em] text-paper/62">{p.size}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 font-mono text-[0.70rem] uppercase tracking-[0.14em] text-paper/58">
            {SOCIAL.note}
          </p>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <ul className="border-t border-paper/12">
            {SOCIAL.platforms.map((p, i) => (
              <li key={p.name} className="border-b border-paper/12 py-4">
                <div className="flex items-baseline gap-3">
                  <span className="label shrink-0 text-lime">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="font-display text-[0.98rem] tracking-editorial text-paper">{p.name}</p>
                    <p className="mt-1 text-[0.82rem] leading-relaxed text-paper/58">{p.note}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.84rem] leading-relaxed text-paper/68">
            A brand that only works in one crop is not a system. Test the identity at the smallest
            frame on the worst screen before approving it.
          </p>
        </div>
      </div>
    </Scene>
  )
}
