import { useState } from 'react'
import { PROJECTS } from '../content/site'

export function Work({ onOpen }: { onOpen: (id: string) => void }) {
  const [active, setActive] = useState(0)
  const project = PROJECTS[active]
  const lead = project.images[0]

  return (
    <section
      id="work"
      data-act="work"
      className="relative z-10 bg-paper py-[12vh] text-obsidian"
      aria-labelledby="work-title"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-ink/15 pb-8">
          <div>
            <p data-reveal className="label mb-5 text-ink/62">
              Selected work
            </p>
            <h2 id="work-title" data-reveal="mask" className="display-md max-w-[20ch] text-obsidian">
              Four problems,
              <br />{' '}
              four positions.
            </h2>
          </div>
          <p data-reveal className="max-w-[42ch] text-[0.84rem] leading-relaxed text-ink/65">
            <span className="font-mono uppercase tracking-[0.16em] text-ink/80">
              Concept portfolio.
            </span>{' '}
            Original speculative directions, written and designed here to show how the work is
            argued. No client, no brief, no verified result — and no other studio&rsquo;s work
            presented as ours.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-x-8 gap-y-10">
          {/* the image that belongs to the selected project */}
          <div className="col-span-12 lg:col-span-5">
            <figure className="lg:sticky lg:top-24">
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-ink/12 sm:aspect-[4/5]">
                {lead && (
                  <img
                    key={lead.src}
                    src={lead.src}
                    alt={lead.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ filter: 'saturate(0.92)' }}
                  />
                )}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, ${project.palette.bg}00 55%, ${project.palette.bg}99 100%)`,
                  }}
                  aria-hidden
                />
                <figcaption
                  className="absolute inset-x-0 bottom-0 p-5 sm:p-6"
                  style={{ color: project.palette.fg, backgroundColor: project.palette.bg }}
                >
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="block h-[2px] w-6" style={{ backgroundColor: project.palette.accent }} />
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] opacity-75">
                      {project.kind}
                    </span>
                  </div>
                  <p className="mt-3 max-w-[26ch] font-display text-[1.15rem] leading-snug tracking-editorial">
                    {project.thesis}
                  </p>
                </figcaption>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden>
                  {[project.palette.bg, project.palette.accent, project.palette.fg].map((c) => (
                    <span key={c} className="block h-3 w-3 rounded-full border border-ink/20" style={{ backgroundColor: c }} />
                  ))}
                </div>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink/68">
                  Photo · Unsplash License
                </span>
              </div>
            </figure>
          </div>

          {/* the index */}
          <div className="col-span-12 lg:col-span-7">
            <ul className="border-t border-ink/15">
              {PROJECTS.map((p, i) => (
                <li key={p.id} className="border-b border-ink/15">
                  <a
                    href={`#work/${p.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      onOpen(p.id)
                    }}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group flex items-start gap-4 py-6 sm:gap-6"
                  >
                    <span className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink/65">
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-display text-[clamp(1.4rem,3vw,2.1rem)] leading-none tracking-tightest text-obsidian transition-opacity duration-300 group-hover:opacity-60">
                          {p.name}
                        </span>
                        <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink/65">
                          {p.sector}
                        </span>
                      </span>
                      <span className="mt-2 block max-w-[44ch] text-[0.90rem] leading-relaxed text-ink/70">
                        {p.thesis}
                      </span>
                      <span className="mt-3 inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink/70 transition-colors group-hover:text-obsidian">
                        Read the concept
                        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </span>
                    </span>

                    <span
                      aria-hidden
                      className="mt-1 hidden h-10 w-1 shrink-0 sm:block"
                      style={{ backgroundColor: active === i ? p.palette.accent : 'transparent' }}
                    />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-[46ch] text-[0.84rem] leading-relaxed text-ink/70">
              Each study shows the objective, the position taken, the system that followed and what
              was produced. Photography is licensed stock used to stand in for a shoot that would be
              commissioned on a real engagement.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
