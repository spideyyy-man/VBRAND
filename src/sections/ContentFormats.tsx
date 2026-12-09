import { CONTENT } from '../content/narrative'
import { Scene } from './Scene'

/** One idea, drawn outward into the formats a calendar actually needs. */
export function ContentFormats() {
  return (
    <Scene
      act="content"
      id="content"
      label={CONTENT.label}
      title={CONTENT.claim}
      intro={CONTENT.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <div className="sticky top-24 rounded-sm border border-lime/30 p-6 md:p-7">
            <p className="label text-lime">The source</p>
            <p className="mt-4 font-display text-[clamp(1.5rem,3vw,2.2rem)] leading-[0.95] tracking-tightest text-paper">
              {CONTENT.source}
            </p>
            <p className="mt-4 text-[0.84rem] leading-relaxed text-paper/60">
              One proposition, one shoot, one argument. Everything to the right is a different cut of
              the same decision — not a new idea invented to fill a calendar.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <span aria-hidden className="h-px flex-1 bg-lime/40" />
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/62">
                8 outputs
              </span>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <div className="grid gap-px overflow-hidden rounded-sm bg-paper/10 sm:grid-cols-2 xl:grid-cols-4">
            {CONTENT.outputs.map((o, i) => (
              <div
                key={o.name}
                data-reveal
                className="group bg-obsidian p-4 transition-colors duration-500 hover:bg-[#151515]"
                style={{ ['--d' as string]: `${i * 45}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-paper/58">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden className="h-1 w-1 rounded-full bg-lime/0 transition-colors duration-500 group-hover:bg-lime" />
                </div>
                <p className="mt-6 font-display text-[0.95rem] leading-tight tracking-editorial text-paper">
                  {o.name}
                </p>
                <p className="mt-1.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-paper/62">
                  {o.spec}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 max-w-[54ch] text-[0.84rem] leading-relaxed text-paper/55">
            Agreeing this list before production is the difference between a shoot that feeds a
            quarter and a shoot that produces one good image and a folder nobody opens.
          </p>
        </div>
      </div>
    </Scene>
  )
}
