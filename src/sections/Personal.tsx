import { PERSONAL } from '../content/narrative'
import { Scene } from './Scene'

/**
 * Portrait-led editorial.
 *
 * The person is the subject; the four concepts sit in an editorial column beside
 * the image rather than in floating interface panels. No 3D geometry behind the
 * portrait — the photograph carries the section.
 */
export function Personal() {
  return (
    <Scene
      act="personal"
      id="personal"
      size="tall"
      label={PERSONAL.label}
      title={PERSONAL.claim}
      intro={PERSONAL.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-10">
        {/* the subject */}
        <figure className="relative col-span-12 lg:col-span-7">
          <div className="relative overflow-hidden rounded-sm border border-paper/12">
            <img
              src="/img/portrait-founder.webp"
              alt="Editorial portrait of a founder, lit from one side against a dark background"
              loading="lazy"
              decoding="async"
              className="h-[440px] w-full object-cover object-[50%_46%] md:h-[620px]"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: 'linear-gradient(180deg, rgba(16,16,16,0) 45%, rgba(16,16,16,0.94) 100%)' }}
              aria-hidden
            />

            {/* the quote sits inside the image, not in a floating card */}
            <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-8">
              <p className="max-w-[26ch] font-display text-[clamp(1.2rem,2.4vw,1.9rem)] leading-[1.1] tracking-tightest text-paper">
                “I was being introduced by the company I left.”
              </p>
              <p className="mt-3 font-mono text-[0.70rem] uppercase tracking-[0.16em] text-paper/60">
                The problem personal branding actually solves
              </p>
            </figcaption>
          </div>
          <p className="mt-2.5 font-mono text-[0.70rem] uppercase tracking-[0.14em] text-paper/60">
            Photography: Unsplash License · not a client portrait
          </p>
        </figure>

        {/* the editorial column */}
        <div className="col-span-12 lg:col-span-5">
          <div className="border-t border-paper/15">
            {PERSONAL.pillars.map((p) => (
              <div key={p.n} className="grid grid-cols-[auto_1fr] gap-x-4 border-b border-paper/15 py-5 first:pt-5">
                <span className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-lime">{p.n}</span>
                <div>
                  <h3 className="font-display text-[1.12rem] tracking-editorial text-paper">{p.name}</h3>
                  <p className="mt-1.5 max-w-[34ch] text-[0.86rem] leading-relaxed text-paper/62">{p.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <p className="label mb-3 text-paper/60">Who this is for</p>
            <ul className="space-y-2.5">
              {PERSONAL.who.map((w) => (
                <li key={w} className="flex gap-3 text-[0.86rem] leading-relaxed text-paper/72">
                  <span aria-hidden className="mt-[9px] block h-[3px] w-[3px] shrink-0 rounded-full bg-lime" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Scene>
  )
}
