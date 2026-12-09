import { useState } from 'react'
import { PROJECTS } from '../content/site'

export function Work({ onOpen }: { onOpen: (id: string) => void }) {
  const [active, setActive] = useState(0)
  const project = PROJECTS[active]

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
            <h2 id="work-title" data-reveal className="display-md max-w-[22ch] text-obsidian">
              Four brands,
              <br />
              four different problems.
            </h2>
          </div>
          <p data-reveal className="max-w-[40ch] text-[0.72rem] leading-relaxed text-ink/62">
            <span className="font-mono uppercase tracking-[0.16em] text-ink/80">
              Demonstration portfolio.
            </span>{' '}
            Original concept projects created to show how the work is built. They are not client
            engagements and no performance figure here is a result.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-x-8 gap-y-10">
          {/* preview */}
          <div className="col-span-12 lg:col-span-5">
            <div
              className="relative aspect-[16/11] w-full overflow-hidden border border-ink/10 sm:aspect-[4/5] transition-colors duration-500 lg:sticky lg:top-24"
              style={{ backgroundColor: project.palette.bg, color: project.palette.fg }}
            >
              <div
                className="absolute inset-0 opacity-[0.14]"
                style={{
                  backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px)',
                  backgroundSize: '25% 100%',
                }}
                aria-hidden
              />
              <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] opacity-70">
                    {project.sector}
                  </span>
                  <span className="font-mono text-[0.6rem] tracking-[0.2em] opacity-60">
                    {project.year}
                  </span>
                </div>

                <div className="pointer-events-none select-none">
                  <div
                    className="font-display leading-[0.8]"
                    style={{
                      fontSize: 'clamp(3.5rem, 9vw, 7rem)',
                      letterSpacing: '-0.06em',
                      color: project.palette.accent,
                    }}
                  >
                    {project.mark}
                  </div>
                </div>

                <div>
                  <div className="mb-4 h-px w-full" style={{ backgroundColor: project.palette.accent }} />
                  <p className="font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-[0.95] tracking-editorial">
                    {project.name}
                  </p>
                  <p className="mt-3 max-w-[32ch] text-[0.78rem] leading-relaxed opacity-75">
                    {project.summary}
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink/65">
              Concept direction · {project.name}
            </p>
          </div>

          {/* list — real links, so case studies are addressable and openable in a new tab */}
          <div className="col-span-12 lg:col-span-7">
            <ul className="border-t border-ink/15">
              {PROJECTS.map((p, i) => (
                <li key={p.id}>
                  <a
                    href={`#work/${p.id}`}
                    className="work-row group border-b border-ink/15"
                    style={
                      {
                        '--bg': p.palette.bg,
                        '--fg': p.palette.fg,
                      } as React.CSSProperties
                    }
                    data-active={i === active ? 'true' : undefined}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={(e) => {
                      e.preventDefault()
                      onOpen(p.id)
                    }}
                  >
                    <div className="grid grid-cols-12 items-center gap-4 px-2 py-7 sm:px-4">
                      <div className="col-span-9 sm:col-span-6">
                        <p className="font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-none tracking-editorial">
                          {p.name}
                        </p>
                        <p className="work-row__meta mt-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] sm:hidden">
                          {p.discipline}
                        </p>
                      </div>
                      <div className="col-span-3 hidden sm:block">
                        <p className="work-row__meta font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.14em]">
                          {p.discipline}
                        </p>
                      </div>
                      <div className="col-span-3 hidden lg:block">
                        <p className="work-row__meta font-mono text-[0.62rem] uppercase tracking-[0.14em]">
                          {p.sector}
                        </p>
                      </div>
                      <div className="col-span-2 hidden sm:block">
                        <p className="work-row__meta font-mono text-[0.62rem] tracking-[0.14em]">{p.year}</p>
                      </div>
                      <div className="col-span-3 flex justify-end sm:col-span-1">
                        <svg
                          className="work-row__arrow"
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden
                        >
                          <path d="M3 13 13 3M5.5 3H13v7.5" stroke="currentColor" strokeWidth="1.3" />
                        </svg>
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            <p data-reveal className="mt-8 max-w-[46ch] text-[0.82rem] leading-relaxed text-ink/62">
              Each case study is a design argument: the problem, the strategy, the direction, the
              execution and the deliverables.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
