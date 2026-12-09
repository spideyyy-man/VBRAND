import { SERVICES } from '../../content/site'
import { ServiceCta } from './ServiceCta'

/**
 * Creative direction — the one full-bleed composition in the services run.
 * A gallery band of art-directed plates, so the section reads as a different
 * kind of room from the split and centred panels around it.
 */
export function CreativeDirection() {
  const cap = SERVICES.find((s) => s.key === 'creative-direction')!

  const plates = [
    { tone: '#151515', rule: 'rgba(245,243,239,0.55)', label: 'Light' },
    { tone: 'linear-gradient(160deg,#2a2a2a,#0d0d0d)', rule: 'rgba(198,255,61,0.85)', label: 'Texture' },
    { tone: 'linear-gradient(20deg,#111,#262626)', rule: 'rgba(245,243,239,0.25)', label: 'Crop' },
    { tone: '#0d0d0d', rule: 'rgba(198,255,61,0.6)', label: 'Type' },
    { tone: 'linear-gradient(200deg,#232323,#0b0b0b)', rule: 'rgba(245,243,239,0.4)', label: 'Colour' },
  ]

  return (
    <section
      id="service-creative-direction"
      data-act="direction"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-t border-paper/10 py-[10vh]"
      aria-labelledby="cap-direction"
    >
      {/* the gallery band */}
      <div className="relative w-full">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] pb-1 sm:gap-4 sm:overflow-visible">
          {plates.map((p, i) => (
            <div
              key={p.label}
              data-reveal="scale"
              className="relative w-[62vw] shrink-0 snap-start overflow-hidden border border-paper/12 sm:w-auto sm:flex-1 sm:shrink"
              style={{
                background: p.tone,
                aspectRatio: i === 2 ? '3 / 4' : '4 / 5',
                ['--d' as string]: `${i * 70}ms`,
              }}
            >
              {/* each plate holds one art-direction decision */}
              <div className="absolute inset-0 flex flex-col justify-between p-3 sm:p-4">
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-paper/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="h-px w-full" style={{ backgroundColor: p.rule }} />
                  <p className="mt-2 font-display text-[0.72rem] uppercase tracking-[0.16em] text-paper/75">
                    {p.label}
                  </p>
                </div>
              </div>
              {i === 3 && (
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[clamp(1.6rem,4vw,3rem)] leading-none tracking-tightest text-paper/90">
                  A<span className="text-lime">.</span>
                </span>
              )}
              {i === 1 && (
                <span
                  className="absolute inset-x-0 top-0 h-full opacity-50"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(115deg, rgba(255,255,255,0.10) 0 1px, transparent 1px 9px)',
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="shell mt-[7vh]">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <p data-reveal className="label mb-5">
              {cap.label}
            </p>
            <h2 id="cap-direction" data-reveal className="display-md">
              One eye,
              <br />
              every surface.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p data-reveal className="max-w-[38ch] text-[0.95rem] leading-relaxed text-paper/68">
              {cap.line}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-paper/10 pt-4">
              {cap.outputs.map((o) => (
                <span key={o} data-reveal className="label text-paper/55">
                  {o}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <ServiceCta service={cap.label} label={cap.cta} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
