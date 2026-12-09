import { useState } from 'react'
import { ANATOMY } from '../content/narrative'
import { Scene } from './Scene'

/**
 * "Beyond a logo" — five parts of an identity, selectable, with the consequence
 * of each one missing. A logo-only brand is the most common failure mode, so
 * the panel always shows what the missing part costs.
 */
export function Anatomy() {
  const [active, setActive] = useState(ANATOMY[0].id)
  const item = ANATOMY.find((a) => a.id === active) ?? ANATOMY[0]

  return (
    <Scene
      act="anatomy"
      id="anatomy"
      label="Identity — beyond a logo"
      title={
        <>
          A logo is the smallest part
          <br />{' '}
          of what people recognise.
        </>
      }
      intro="Identity is five decisions that have to agree. Most brands make one of them — the mark — and leave the other four to whoever is free that week."
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-5">
          <div className="border-t border-paper/12">
            {ANATOMY.map((a, i) => {
              const on = a.id === active
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(a.id)}
                  className={`group flex w-full items-baseline gap-4 border-b border-paper/12 py-5 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime ${
                    on ? 'text-paper' : 'text-paper/60 hover:text-paper/85'
                  }`}
                >
                  <span className={`label shrink-0 ${on ? 'text-lime' : 'text-paper/62'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1">
                    <span className="font-display text-[clamp(1.15rem,2vw,1.55rem)] tracking-editorial">
                      {a.name}
                    </span>
                    <span className="mt-1 block text-[0.82rem] leading-relaxed text-paper/55">
                      {a.role}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={`h-px shrink-0 bg-lime transition-all duration-500 ${on ? 'w-6 opacity-100' : 'w-0 opacity-0'}`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <div className="rounded-sm border border-paper/12 p-6 md:p-8" aria-live="polite">
            <p className="label text-lime">{item.name}</p>
            <p className="mt-4 font-display text-[clamp(1.15rem,1.9vw,1.5rem)] leading-snug tracking-editorial text-paper">
              {item.detail}
            </p>
            <div className="mt-8 border-t border-paper/12 pt-5">
              <p className="label mb-2 text-paper/62">If it is missing</p>
              <p className="text-[0.9rem] leading-relaxed text-paper/72">{item.without}</p>
            </div>
          </div>

          <p className="mt-6 max-w-[46ch] text-[0.82rem] leading-relaxed text-paper/64">
            Every part is a rule someone can follow. If it only exists in a designer’s head, it is
            not an identity — it is a preference.
          </p>
        </div>
      </div>
    </Scene>
  )
}
