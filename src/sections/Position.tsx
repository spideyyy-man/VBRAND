import { POSITION, PRINCIPLES } from '../content/site'

export function Position() {
  return (
    <section
      data-act="position"
      aria-labelledby="position-title"
      className="relative border-t border-paper/10 py-[12vh] md:py-[16vh]"
    >
      <div className="shell">
        <div className="grid grid-cols-12 gap-x-6 gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <p data-reveal className="label mb-8">
              The position
            </p>
            <h2 id="position-title" className="display-md">
              <span data-reveal="mask" className="block">
                {POSITION.claim}
              </span>
            </h2>

            <p data-reveal className="mt-10 max-w-[34ch] font-display text-[clamp(1.15rem,2vw,1.6rem)] leading-[1.35] tracking-editorial text-paper">
              {POSITION.lede}
            </p>

            <div className="mt-10 flex items-start gap-5">
              <span className="mt-2 block h-[54px] w-px shrink-0 bg-lime" aria-hidden />
              <p data-reveal className="max-w-[46ch] text-[0.95rem] leading-relaxed text-paper/72">
                {POSITION.body}
              </p>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:pl-8">
            <ul className="space-y-0">
              {PRINCIPLES.map((p, i) => (
                <li
                  key={p.n}
                  data-reveal
                  className="border-t border-paper/10 py-6 first:border-t-0 first:pt-0"
                  style={{ ['--d' as string]: `${i * 80}ms` }}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="label shrink-0 text-lime">{p.n}</span>
                    <h3 className="font-display text-[1.02rem] tracking-editorial text-paper">{p.title}</h3>
                  </div>
                  <p className="mt-2 pl-[calc(2ch+1rem)] text-[0.86rem] leading-relaxed text-paper/60">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
