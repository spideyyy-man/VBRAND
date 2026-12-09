import { SERVICES } from '../../content/site'
import { ServiceCta } from './ServiceCta'

const MARQUEE = ['Campaign', 'Editorial', 'Film', 'Art direction', 'Social system', 'Packaging']

function Frame({
  ratio,
  caption,
  meta,
  variant,
  offset,
}: {
  ratio: string
  caption: string
  meta: string
  variant: 'film' | 'still' | 'square'
  offset?: string
}) {
  return (
    <figure data-reveal className={offset}>
      <div
        className={`relative overflow-hidden border border-paper/12 bg-[#151515] ${ratio}`}
      >
        {variant === 'film' && (
          <>
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(120% 90% at 70% 18%, rgba(198,255,61,0.20), transparent 58%), linear-gradient(160deg, #232323, #0b0b0b 72%)',
              }}
            />
            <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/60" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
              <span className="label text-paper/74">REC</span>
              <span className="label text-lime">00:38</span>
            </div>
          </>
        )}
        {variant === 'still' && (
          <>
            <div className="absolute inset-0 grid grid-cols-3">
              <div className="bg-[#1c1c1c]" />
              <div
                style={{
                  background: 'linear-gradient(180deg, #2a2a2a, #101010)',
                }}
              />
              <div className="bg-[#0f0f0f]" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-[clamp(2rem,5vw,3.4rem)] tracking-tightest text-paper/92">
                A<span className="text-lime">.</span>
              </span>
            </div>
            <div className="absolute left-4 top-4 h-px w-16 bg-lime/70" />
          </>
        )}
        {variant === 'square' && (
          <>
            <div className="absolute inset-0 bg-[#0d0d0d]" />
            <div className="absolute inset-6 border border-paper/12" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <span className="label text-paper/55">Brand film</span>
              <span className="font-display text-[clamp(1.4rem,3vw,2rem)] tracking-editorial">
                One idea,
              </span>
              <span className="font-display text-[clamp(1.4rem,3vw,2rem)] tracking-editorial text-lime">
                thirty surfaces.
              </span>
            </div>
          </>
        )}
      </div>
      <figcaption className="mt-3 flex items-center justify-between">
        <span className="label text-paper/68">{caption}</span>
        <span className="label text-paper/55">{meta}</span>
      </figcaption>
    </figure>
  )
}

/**
 * Production surface — a running typographic band that turns the page
 * sideways for a moment, then three framed outputs beneath it.
 */
export function ContentProduction() {
  const cap = SERVICES.find((s) => s.key === 'content-production')!
  const band = [...MARQUEE, ...MARQUEE]

  return (
    <section
      id="service-content-production"
      data-act="content"
      className="relative flex min-h-[100svh] flex-col justify-center border-t border-paper/10 py-[10vh]"
      aria-labelledby="cap-content"
    >
      <div className="mb-[6vh]">
        <div className="shell mb-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p data-reveal className="label mb-4">
                {cap.label}
              </p>
              <h2 id="cap-content" data-reveal className="display-sm max-w-[22ch]">
                {cap.headline}
              </h2>
            </div>
            <div>
              <p data-reveal className="lede max-w-[34ch] text-[0.95rem]">
                {cap.line}
              </p>
              <div className="mt-3">
                <ServiceCta service={cap.label} label={cap.cta} />
              </div>
            </div>
          </div>
        </div>

        <div className="marquee-pause overflow-hidden border-y border-paper/10 py-3">
          <div className="marquee marquee-slow items-center gap-10">
            {band.map((word, i) => (
              <span key={`${word}-${i}`} className="flex shrink-0 items-center gap-10">
                <span className="font-display text-[clamp(1.6rem,3.4vw,2.9rem)] tracking-tightest text-paper/90">
                  {word}
                </span>
                <span className="text-lime">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="shell">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 sm:col-span-6 lg:col-span-4">
            <Frame ratio="aspect-[4/5]" caption="Launch film" meta="Direction" variant="film" />
          </div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-4 lg:mt-12">
            <Frame ratio="aspect-[16/11]" caption="Campaign still" meta="Art direction" variant="still" />
          </div>
          <div className="col-span-12 sm:col-span-8 lg:col-span-4 lg:mt-4">
            <Frame ratio="aspect-square" caption="Brand film" meta="Concept" variant="square" />
          </div>
        </div>
      </div>
    </section>
  )
}
