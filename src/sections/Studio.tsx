import { COLLABORATION, PROCESS_STEPS, STUDIO_PHILOSOPHY } from '../content/narrative'
import { ENGAGEMENTS, STUDIO } from '../content/site'

export function Studio() {
  return (
    <section
      id="studio"
      data-act="studio"
      aria-labelledby="studio-title"
      className="relative z-10 border-t border-paper/10 py-[10vh] md:py-[14vh]"
    >
      <div className="shell">
        {/* philosophy */}
        <div className="grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 lg:col-span-6">
            <p data-reveal className="label mb-5">
              {STUDIO_PHILOSOPHY.label}
            </p>
            <h2 id="studio-title" data-reveal="mask" className="display-md max-w-[16ch]">
              {STUDIO_PHILOSOPHY.claim.split('. ')[0]}.
              <br />{' '}
              {STUDIO_PHILOSOPHY.claim.split('. ')[1]}
            </h2>
            <p data-reveal className="mt-8 max-w-[40ch] font-display text-[clamp(1.05rem,1.7vw,1.35rem)] leading-snug tracking-editorial text-paper/90">
              {STUDIO_PHILOSOPHY.body}
            </p>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p data-reveal className="text-[0.92rem] leading-relaxed text-paper/72">
              {STUDIO.body}
            </p>

            <div className="mt-8 border-t border-paper/10 pt-5">
              <h3 className="label mb-4 text-paper/68">What we do not do</h3>
              <ul className="space-y-2.5">
                {STUDIO.not.map((n) => (
                  <li key={n} className="flex items-baseline gap-3 text-[0.86rem] leading-relaxed text-paper/62">
                    <span aria-hidden className="font-mono text-[0.70rem] text-lime">×</span>
                    {n}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 border-t border-paper/10 pt-4 font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.12em] text-paper/58">
              No team page, no office photographs, no founding myth. Collaborators are named in the
              proposal, not on a website.
            </p>
          </div>
        </div>

        {/* the process — six stages, each with an artefact */}
        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-paper/10 pb-4">
            <p data-reveal className="label">
              How the work runs
            </p>
            <p data-reveal className="label text-paper/64">
              Every stage ends in something you own
            </p>
          </div>

          <ol className="grid gap-px overflow-hidden rounded-sm bg-paper/10 sm:grid-cols-2 xl:grid-cols-3">
            {PROCESS_STEPS.map((s, i) => (
              <li
                key={s.n}
                data-reveal
                className="group bg-obsidian p-6 transition-colors duration-500 hover:bg-[#151515]"
                style={{ ['--d' as string]: `${i * 55}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="label text-lime">{s.n}</span>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/58">
                    {s.out}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[1.15rem] uppercase tracking-[0.02em] text-paper">
                  {s.name}
                </h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-paper/58">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* collaboration */}
        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-10 border-t border-paper/10 pt-10">
          <div className="col-span-12 lg:col-span-5">
            <p className="label mb-4">{COLLABORATION.label}</p>
            <h3 className="font-display text-[clamp(1.3rem,2.4vw,1.9rem)] leading-tight tracking-editorial text-paper">
              {COLLABORATION.claim}
            </h3>
            <p className="mt-4 max-w-[40ch] text-[0.88rem] leading-relaxed text-paper/62">
              {COLLABORATION.body}
            </p>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <dl className="border-t border-paper/12">
              {COLLABORATION.terms.map((t) => (
                <div key={t.k} className="grid grid-cols-3 gap-4 border-b border-paper/12 py-3.5">
                  <dt className="label col-span-1 text-paper/62">{t.k}</dt>
                  <dd className="col-span-2 text-[0.86rem] leading-relaxed text-paper/70">{t.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid gap-px overflow-hidden rounded-sm bg-paper/10 md:grid-cols-3">
              {ENGAGEMENTS.map((e) => (
                <div key={e.name} className="bg-obsidian px-4 py-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-display text-[1.05rem] tracking-editorial text-paper">{e.name}</p>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-lime">{e.length}</p>
                  </div>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-paper/68">{e.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
