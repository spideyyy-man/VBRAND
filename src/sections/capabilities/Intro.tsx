import { SERVICES } from '../../content/site'
import { scrollToId } from '../../lib/scroll'

export function CapabilitiesIntro() {
  return (
    <div id="services" className="shell border-t border-paper/10 pb-4 pt-[10vh]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p data-reveal className="label mb-5">
            What we create
          </p>
          <h2 data-reveal className="display-sm max-w-[20ch]">
            Six capabilities, one system.
          </h2>
        </div>
        <p data-reveal className="label max-w-[26ch] leading-relaxed text-paper/55 lg:text-left">
          Engaged separately or as a single build.
        </p>
      </div>

      {/* A plain-language index so the offer is understood before the scenes. */}
      <nav aria-label="Services" className="mt-10 border-t border-paper/10">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li key={s.key} className="border-b border-paper/10 sm:border-r">
              <button
                onClick={() => scrollToId(`service-${s.key}`, 60)}
                className="group flex w-full items-baseline justify-between gap-3 py-3.5 pr-4 text-left"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.55rem] tracking-[0.16em] text-paper/55">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[0.88rem] text-paper/80 transition-colors group-hover:text-paper">
                    {s.label}
                  </span>
                </span>
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden
                  className="shrink-0 text-paper/40 transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  <path d="M7 1v11M2.5 8 7 12.5 11.5 8" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
