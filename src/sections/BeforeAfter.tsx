import { useState } from 'react'
import { BEFORE_AFTER } from '../content/narrative'
import { Scene } from './Scene'

/* Two compositions of the same brand, not two different products. */
function PackComposition({ after }: { after: boolean }) {
  const bg = after ? '#E8DCC8' : '#EDE7DB'
  const fg = '#1F1B16'
  const accent = '#B4552D'
  return (
    <div className="h-full w-full p-5" style={{ background: bg, color: fg }}>
      <div className="flex items-start justify-between">
        <span
          className="font-display"
          style={{
            fontSize: after ? '0.72rem' : '1rem',
            letterSpacing: after ? '0.22em' : '0.02em',
            fontFamily: after ? undefined : 'Georgia, serif',
            color: after ? fg : accent,
          }}
        >
          {after ? 'NORTHBOUND' : 'Northbound Coffee Co.'}
        </span>
        <span className="font-mono text-[0.70rem] uppercase tracking-[0.12em] opacity-50">
          {after ? 'Ethiopia · 1,950m' : 'ETHIOPIA!! NEW!!'}
        </span>
      </div>

      <div className="mt-6">
        <p
          className="font-display leading-[0.95]"
          style={{
            fontSize: after ? '1.5rem' : '1.1rem',
            letterSpacing: after ? '-0.04em' : '0',
            fontFamily: after ? undefined : 'Georgia, serif',
            color: after ? fg : '#7a3b8f',
          }}
        >
          {after ? (
            <>
              Washed.
              <br />
              1,950m.
            </>
          ) : (
            <>
              Delicious
              <br />
              coffee!!
            </>
          )}
        </p>
      </div>

      <div className="mt-6 grid gap-1.5" aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => (
          <span
            key={i}
            className="block"
            style={{
              height: after ? 2 : 3,
              width: after ? `${58 + ((i * 13) % 30)}%` : `${40 + ((i * 29) % 55)}%`,
              background: after ? 'rgba(31,27,22,0.25)' : 'rgba(122,59,143,0.4)',
            }}
          />
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2">
        <span
          className="font-mono text-[0.70rem] uppercase tracking-[0.12em]"
          style={{
            background: after ? accent : '#7a3b8f',
            color: '#fff',
            padding: '4px 8px',
            borderRadius: after ? 999 : 2,
            letterSpacing: after ? '0.16em' : '0.04em',
          }}
        >
          {after ? 'Shop the range' : 'BUY NOW!!!'}
        </span>
      </div>
    </div>
  )
}

export function BeforeAfter() {
  const [v, setV] = useState(52)
  const p = BEFORE_AFTER.pairs[0]

  return (
    <Scene
      act="beforeafter"
      id="transformation-work"
      tone="light"
      label={BEFORE_AFTER.label}
      title={BEFORE_AFTER.claim}
      intro={
        <span className="text-ink/60">
          The product did not change. What changed is whether someone could recognise it twice.
        </span>
      }
    >
      <div className="grid grid-cols-12 gap-x-8 gap-y-10">
        <div className="col-span-12 lg:col-span-7">
          <div className="relative overflow-hidden rounded-sm border border-ink/15">
            <div className="relative h-[320px] md:h-[420px]">
              <div className="absolute inset-0">
                <PackComposition after={false} />
              </div>
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 0 0 ${v}%)` }}
              >
                <PackComposition after />
              </div>
              <div
                className="pointer-events-none absolute inset-y-0 w-px bg-obsidian/60"
                style={{ left: `${v}%` }}
                aria-hidden
              />
            </div>

            <div className="flex items-center gap-3 border-t border-ink/15 bg-paper px-4 py-3">
              <span className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-ink/68">Before</span>
              <input
                type="range"
                min={0}
                max={100}
                value={v}
                onChange={(e) => setV(Number(e.target.value))}
                aria-label="Compare the before and after packaging composition"
                className="h-11 flex-1 cursor-ew-resize appearance-none bg-transparent accent-[#1F1B16] [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-ink/20 [&::-webkit-slider-thumb]:mt-[-7px] [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-ink"
              />
              <span className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-ink/68">After</span>
            </div>
          </div>
          <p className="mt-3 font-mono text-[0.70rem] uppercase tracking-[0.14em] text-ink/65">
            {BEFORE_AFTER.note}
          </p>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <p className="font-display text-[clamp(1.15rem,2vw,1.5rem)] leading-snug tracking-editorial text-obsidian">
            {p.title}
          </p>

          <div className="mt-8 grid gap-px overflow-hidden rounded-sm bg-ink/15 sm:grid-cols-2">
            <div className="bg-paper p-5">
              <p className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-ink/65">Before</p>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-ink/70">{p.before}</p>
            </div>
            <div className="bg-paper p-5">
              <p className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-ink/65">After</p>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-ink/70">{p.after}</p>
            </div>
          </div>

          <div className="mt-8 border-t border-ink/15 pt-5">
            <p className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-ink/65">
              What actually changed
            </p>
            <ul className="mt-3 space-y-2">
              {['A fixed grid instead of a new layout per SKU', 'Proof (altitude, process) in one place', 'One typeface, one stock, one accent'].map(
                (t) => (
                  <li key={t} className="flex items-baseline gap-2.5 text-[0.86rem] text-ink/70">
                    <span aria-hidden className="text-[#B4552D]">+</span>
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>
    </Scene>
  )
}
