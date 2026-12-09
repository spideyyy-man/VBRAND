import { SERVICES } from '../../content/site'
import { ServiceCta } from './ServiceCta'

function BrowserCard({
  url,
  className,
  variant,
}: {
  url: string
  className?: string
  variant: 'hero' | 'grid' | 'editorial'
}) {
  return (
    <div
      data-reveal="scale"
      className={`overflow-hidden border border-paper/12 bg-[#131313] shadow-[0_30px_70px_-40px_rgba(0,0,0,0.95)] ${className ?? ''}`}
    >
      <div className="flex items-center gap-2 border-b border-paper/10 bg-[#171717] px-3 py-2">
        <span className="flex gap-1" aria-hidden>
          <span className="h-[5px] w-[5px] rounded-full bg-paper/25" />
          <span className="h-[5px] w-[5px] rounded-full bg-paper/25" />
          <span className="h-[5px] w-[5px] rounded-full bg-lime/70" />
        </span>
        <span className="label truncate text-[0.55rem] text-paper/55">{url}</span>
      </div>

      <div className="p-4">
        {variant === 'hero' && (
          <>
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-[0.62rem] tracking-[0.2em] text-paper/80">STUDIO</span>
              <span className="h-px w-6 bg-lime" />
            </div>
            <div className="space-y-[6px]">
              <div className="h-[9px] w-4/5 bg-paper/70" />
              <div className="h-[9px] w-3/5 bg-paper/35" />
            </div>
            <div className="mt-4 h-[52px] w-full bg-[linear-gradient(120deg,#1f1f1f,#0e0e0e)]" />
            <div className="mt-4 flex gap-2">
              <span className="h-[14px] w-[46px] rounded-full bg-lime" />
              <span className="h-[14px] w-[46px] rounded-full border border-paper/20" />
            </div>
          </>
        )}

        {variant === 'grid' && (
          <>
            <div className="mb-3 flex items-end justify-between">
              <div className="h-[7px] w-2/5 bg-paper/60" />
              <div className="h-[5px] w-[18%] bg-paper/20" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`aspect-square ${i === 1 ? 'bg-lime/25' : 'bg-paper/10'}`}
                />
              ))}
            </div>
            <div className="mt-3 h-[5px] w-1/2 bg-paper/15" />
          </>
        )}

        {variant === 'editorial' && (
          <>
            <div className="mb-3 h-[10px] w-1/2 bg-paper/60" />
            <div className="space-y-[10px]">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-3 border-t border-paper/10 pt-2">
                  <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-lime/70" />
                  <div className="h-[4px] flex-1 bg-paper/25" />
                  <div className="h-[4px] w-6 bg-paper/10" />
                </div>
              ))}
            </div>
            <div className="mt-4 h-px w-full bg-paper/10" />
            <div className="mt-3 h-[28px] w-full bg-[linear-gradient(90deg,#1c1c1c,#111)]" />
          </>
        )}
      </div>
    </div>
  )
}

export function DigitalPresence() {
  const cap = SERVICES.find((s) => s.key === 'digital-presence')!

  return (
    <section
      id="service-digital-presence"
      data-act="digital"
      className="relative flex min-h-[100svh] items-center border-t border-paper/10 py-[12vh]"
      aria-labelledby="cap-digital"
    >
      <div className="shell w-full">
        <div className="grid grid-cols-12 items-center gap-x-8 gap-y-14">
          <div className="col-span-12 md:col-span-5 lg:col-span-4">
            <p data-reveal className="label">
              {cap.label}
            </p>
            <h2 id="cap-digital" data-reveal className="display-md mt-6">
              Built to be
              <br />
              experienced.
            </h2>
            <p data-reveal className="mt-7 max-w-[36ch] text-[0.95rem] leading-relaxed text-paper/68">
              {cap.line}
            </p>
            <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-2">
              {cap.outputs.map((o) => (
                <li key={o} data-reveal className="label text-paper/55">
                  {o}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <ServiceCta service={cap.label} label={cap.cta} />
            </div>
          </div>

          <div className="col-span-12 md:col-span-7 lg:col-span-7 lg:col-start-6">
            <div className="relative">
              <BrowserCard
                url="vbrand.design/studio"
                variant="hero"
                className="-rotate-[1.4deg] w-[86%]"
              />
              <BrowserCard
                url="vbrand.design/work"
                variant="grid"
                className="ml-auto mt-5 w-[78%] rotate-[1.1deg]"
              />
              <BrowserCard
                url="vbrand.design/journal"
                variant="editorial"
                className="mt-5 w-[64%] -rotate-[0.8deg]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
