import { ENGAGEMENTS, PROCESS } from '../content/site'

export function Studio() {
  return (
    <section
      id="studio"
      data-act="studio"
      className="relative z-10 border-t border-paper/10 bg-obsidian py-[12vh]"
      aria-labelledby="studio-title"
    >
      <div className="shell">
        <div className="grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <p data-reveal className="label mb-5">
              The studio
            </p>
            <h2 id="studio-title" data-reveal className="display-md max-w-[18ch]">
              Small studio.
              <br />
              Long horizon.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p data-reveal className="text-[0.94rem] leading-relaxed text-paper/74">
              VBRAND is a brand studio working with founders and teams who would rather be remembered
              than noticed.
            </p>
            <p data-reveal className="mt-4 text-[0.94rem] leading-relaxed text-paper/55">
              We keep the core small and assemble specialists per engagement — strategy, design, film
              and development — so the team is exactly as large as the problem.
            </p>
            <div className="mt-6 border-t border-paper/10 pt-4">
              <p className="label text-paper/55">
                No invented team page. Collaborators are named in proposals, per project.
              </p>
            </div>
          </div>
        </div>

        {/* process */}
        <div className="mt-20">
          <div className="flex items-end justify-between border-b border-paper/10 pb-4">
            <p data-reveal className="label">
              Process
            </p>
            <p data-reveal className="label text-paper/55">
              Four movements
            </p>
          </div>
          <ul>
            {PROCESS.map((p, i) => (
              <li
                key={p.step}
                data-reveal
                className="group grid grid-cols-12 items-baseline gap-4 border-b border-paper/10 py-7 transition-colors duration-500 hover:bg-paper/[0.03]"
                style={{ ['--d' as string]: `${i * 70}ms` }}
              >
                <div className="col-span-12 sm:col-span-4 lg:col-span-3">
                  <p className="font-display text-[clamp(1.3rem,2.2vw,1.8rem)] tracking-editorial text-paper">
                    <span className="mr-3 inline-block h-[7px] w-[7px] rounded-full bg-paper/20 align-middle transition-colors duration-500 group-hover:bg-lime" />
                    {p.step}
                  </p>
                </div>
                <div className="col-span-12 sm:col-span-6 lg:col-span-6">
                  <p className="max-w-[46ch] text-[0.9rem] leading-relaxed text-paper/68">{p.body}</p>
                </div>
                <div className="col-span-12 sm:col-span-2 lg:col-span-3">
                  <p className="label text-paper/55 sm:text-right">{p.meta}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* engagements */}
        <div className="mt-20">
          <div className="flex items-end justify-between border-b border-paper/10 pb-4">
            <p data-reveal className="label">
              How to work together
            </p>
          </div>
          <div className="grid grid-cols-1 gap-px bg-paper/10 md:grid-cols-3">
            {ENGAGEMENTS.map((e, i) => (
              <div
                key={e.name}
                data-reveal
                className="group flex flex-col justify-between bg-obsidian px-2 py-8 transition-colors duration-500 hover:bg-graphite/40 sm:px-6"
                style={{ ['--d' as string]: `${i * 80}ms` }}
              >
                <div>
                  <div className="flex items-baseline justify-between">
                    <p className="font-display text-[1.35rem] tracking-editorial">{e.name}</p>
                    <p className="label text-lime">{e.price}</p>
                  </div>
                  <p className="mt-4 max-w-[30ch] text-[0.88rem] leading-relaxed text-paper/62">{e.body}</p>
                </div>
                <ul className="mt-8 space-y-2 border-t border-paper/10 pt-4">
                  {e.items.map((it) => (
                    <li key={it} className="label flex items-center gap-2 text-paper/55">
                      <span className="h-px w-3 bg-paper/30" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
