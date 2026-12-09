import { SERVICES } from '../../content/site'
import { ServiceCta } from './ServiceCta'

/**
 * Strategy surface — symmetric and architectural. The geometry here is a
 * deliberate contrast to the asymmetric branding panel above it.
 */
export function BrandStrategy() {
  const cap = SERVICES.find((s) => s.key === 'brand-strategy')!
  const pillars = [
    { k: 'Position', v: 'The one sentence a stranger repeats.' },
    { k: 'Audience', v: 'Who it is for, and who it is not.' },
    { k: 'Message', v: 'The proof behind the claim.' },
  ]

  return (
    <section
      id="service-brand-strategy"
      data-act="strategy"
      className="relative flex min-h-[100svh] items-center border-t border-paper/10 py-[12vh]"
      aria-labelledby="cap-strategy"
    >
      <div className="shell w-full">
        <div className="mx-auto max-w-4xl text-center">
          <p data-reveal className="label">
            {cap.label}
          </p>
          <h2 id="cap-strategy" data-reveal className="display-md mt-6">
            Clarity before creativity.
          </h2>
          <p data-reveal className="mx-auto mt-7 max-w-[54ch] text-[0.98rem] leading-relaxed text-paper/68">
            {cap.line} No aesthetic decision leaves this room before the position does.
          </p>
        </div>

        {/* connective geometry */}
        <div className="relative mx-auto mt-16 hidden max-w-3xl md:block" aria-hidden>
          <div className="h-px w-full bg-paper/12" />
          <div className="absolute inset-x-0 -top-[3px] flex justify-between">
            <span className="h-[7px] w-[7px] rounded-full bg-lime" />
            <span className="h-[7px] w-[7px] rounded-full bg-paper/25" />
            <span className="h-[7px] w-[7px] rounded-full bg-paper/25" />
          </div>
        </div>

        <div className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-px bg-paper/10 md:mt-10 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div
              key={p.k}
              data-reveal
              className="bg-obsidian px-6 py-8 text-left transition-colors duration-500 hover:bg-graphite/40"
              style={{ ['--d' as string]: `${i * 90}ms` }}
            >
              <p className="label mb-4 text-paper/58">{p.k}</p>
              <p className="font-display text-[1.12rem] leading-snug tracking-editorial text-paper">
                {p.v}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <ServiceCta service={cap.label} label={cap.cta} />
        </div>
      </div>
    </section>
  )
}
