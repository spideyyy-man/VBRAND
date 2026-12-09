import { useState } from 'react'

/**
 * Before / after reveal.
 *
 * A single native range input drives the split, so the interaction works with
 * a mouse, a finger and a keyboard without custom drag bookkeeping.
 */
export function Transformation() {
  const [pos, setPos] = useState(54)

  return (
    <section
      data-act="transformation"
      className="relative z-10 border-t border-paper/10 bg-obsidian py-[12vh]"
      aria-labelledby="transform-title"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-paper/10 pb-8">
          <div>
            <p data-reveal className="label mb-5">
              The transformation
            </p>
            <h2 id="transform-title" data-reveal className="display-md max-w-[20ch]">
              The same brand. Twice.
            </h2>
          </div>
          <p data-reveal className="max-w-[36ch] text-[0.8rem] leading-relaxed text-paper/58">
            Nothing was added except a decision. Drag to compare — the difference is position, not
            decoration.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-x-8 gap-y-6">
          <div className="col-span-12 lg:col-span-9">
            <div className="relative aspect-[4/5] w-full select-none overflow-hidden border border-paper/12 sm:aspect-[16/10]">
              {/* AFTER (base) */}
              <div className="absolute inset-0 bg-[#0c0c0c] text-paper">
                <div className="flex h-full flex-col justify-between p-6 sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[0.72rem] tracking-[0.24em]">NORTHBOUND</span>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-paper/55">
                      Est. 2019
                    </span>
                  </div>
                  <div>
                    <p className="mb-5 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-lime">
                      Single origin · Roasted weekly
                    </p>
                    <h3 className="max-w-[16ch] font-display text-[clamp(1.5rem,4vw,3.1rem)] leading-[0.92] tracking-tightest">
                      Coffee with a postal code.
                    </h3>
                    <div className="mt-7 flex items-center gap-5">
                      <span className="rounded-full bg-lime px-4 py-2 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-obsidian">
                        Shop the roast
                      </span>
                      <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-paper/62">
                        Our farms
                      </span>
                    </div>
                  </div>
                  <div className="flex items-end justify-between">
                    <div className="h-px w-24 bg-paper/20" />
                    <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-paper/55">
                      01 / 04
                    </span>
                  </div>
                </div>
              </div>

              {/* BEFORE (clipped overlay) */}
              <div
                className="absolute inset-0 bg-[#e9e9ea] text-[#1a1a1a]"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
                aria-hidden
              >
                <div className="flex h-full flex-col p-6 sm:p-10">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[0.85rem] font-bold text-[#c0271f]">NorthboundCoffee</span>
                    <span className="rounded bg-[#c0271f] px-2 py-1 text-[0.55rem] font-bold uppercase text-white">
                      Sale
                    </span>
                  </div>
                  <div className="mt-4 flex gap-3 text-[0.6rem] text-[#3a3a3a]">
                    <span>Home</span>
                    <span>Shop</span>
                    <span>About Us</span>
                    <span>Blog</span>
                    <span>Contact</span>
                  </div>
                  <div className="mt-6 h-16 w-full rounded bg-[linear-gradient(90deg,#7c3aed,#f59e0b,#ef4444)]" />
                  <h3 className="mt-5 max-w-[24ch] font-sans text-[clamp(1.1rem,2.4vw,1.6rem)] font-extrabold leading-tight text-[#1a1a1a]">
                    WELCOME TO OUR WEBSITE! Best Coffee In Town Since 2019!!
                  </h3>
                  <p className="mt-2 max-w-[30ch] font-serif text-[0.6rem] leading-relaxed text-[#4b4b4b]">
                    We are a family owned business that prides itself on quality, service excellence
                    and community values. Click below to learn more!
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded bg-[#1d4ed8] px-3 py-1.5 text-[0.55rem] font-bold uppercase text-white">
                      Shop Now
                    </span>
                    <span className="rounded bg-[#16a34a] px-3 py-1.5 text-[0.55rem] font-bold uppercase text-white">
                      Read More
                    </span>
                    <span className="rounded border border-[#999] px-3 py-1.5 text-[0.55rem] font-bold uppercase text-[#333]">
                      Newsletter
                    </span>
                  </div>
                  <div className="mt-auto grid grid-cols-3 gap-2">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="h-10 rounded bg-[#d4d4d6]" />
                    ))}
                  </div>
                </div>
              </div>

              {/* handle */}
              <div
                className="pointer-events-none absolute inset-y-0 z-10 w-px bg-lime"
                style={{ left: `${pos}%` }}
              >
                <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-lime bg-obsidian text-lime">
                  <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden>
                    <path d="M5 1 1 6l4 5M11 1l4 5-4 5" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </span>
              </div>

              <input
                type="range"
                min={2}
                max={98}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                aria-label="Reveal before and after"
                aria-valuetext={`${pos} percent before, ${100 - pos} percent after`}
              />

              <span className="pointer-events-none absolute bottom-3 left-3 z-10 font-mono text-[0.52rem] uppercase tracking-[0.18em] text-paper/62">
                Before
              </span>
              <span className="pointer-events-none absolute bottom-3 right-3 z-10 font-mono text-[0.52rem] uppercase tracking-[0.18em] text-paper/62">
                After
              </span>
            </div>
            <p className="mt-3 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.16em] text-paper/55">
              Concept demonstration of a positioning rebuild. Not a client transformation.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-3">
            <ul className="space-y-6">
              {[
                ['Before', 'Four typefaces, five colours, no single sentence.'],
                ['Direction', 'One statement, one accent, one rhythm of spacing.'],
                ['After', 'A brand that can be repeated by anyone on the team.'],
              ].map(([k, v], i) => (
                <li key={k} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
                  <p className="label mb-2 text-paper/55">{k}</p>
                  <p className="text-[0.86rem] leading-relaxed text-paper/80">{v}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
