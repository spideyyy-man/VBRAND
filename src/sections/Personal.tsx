import { PERSONAL } from '../content/narrative'
import { Scene } from './Scene'

export function Personal() {
  return (
    <Scene
      act="personal"
      id="personal"
      size="tall"
      label={PERSONAL.label}
      title={PERSONAL.claim}
      intro={PERSONAL.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        {/* the portrait beat */}
        <div className="col-span-12 lg:col-span-6">
          <figure className="relative overflow-hidden rounded-sm border border-paper/12">
            <img
              src="/img/portrait-exec.webp"
              alt="Studio portrait of a man in a dark shirt, lit from one side"
              loading="lazy"
              decoding="async"
              className="h-[420px] w-full object-cover object-top md:h-[560px]"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(16,16,16,0.92) 100%)' }}
              aria-hidden
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-6">
              <p className="font-display text-[1.05rem] leading-snug tracking-editorial text-paper">
                “I was being introduced by the company I left.”
              </p>
              <p className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-paper/64">
                The problem personal branding actually solves
              </p>
            </figcaption>
          </figure>
          <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-paper/58">
            Photography: Unsplash License · not a client portrait
          </p>
        </div>

        {/* the four pillars */}
        <div className="col-span-12 lg:col-span-6">
          <div className="grid gap-px overflow-hidden rounded-sm bg-paper/10 sm:grid-cols-2">
            {PERSONAL.pillars.map((p) => (
              <div key={p.n} className="bg-obsidian p-5 md:p-6">
                <div className="flex items-baseline justify-between">
                  <p className="label text-lime">{p.n}</p>
                  <span aria-hidden className="h-px w-6 bg-paper/20" />
                </div>
                <h3 className="mt-4 font-display text-[1.1rem] tracking-editorial text-paper">{p.name}</h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-paper/62">{p.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-paper/12 pt-5">
            <p className="label mb-4 text-paper/64">Who this is for</p>
            <ul className="space-y-3">
              {PERSONAL.who.map((w) => (
                <li key={w} className="flex gap-3 text-[0.88rem] leading-relaxed text-paper/72">
                  <span aria-hidden className="mt-[8px] block h-[3px] w-[3px] shrink-0 rounded-full bg-lime" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Scene>
  )
}
