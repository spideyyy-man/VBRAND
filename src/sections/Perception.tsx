import { useState } from 'react'
import { PERCEPTION } from '../content/narrative'
import { Scene } from './Scene'

const WORDS = ['Same company.', 'Same offer.', 'Different treatment.']

/**
 * The comparison is the argument: identical copy, two treatments.
 * "Inconsistent" is deliberately rendered badly — four typefaces, ad-hoc colour.
 */
export function Perception() {
  const [on, setOn] = useState(true)

  return (
    <Scene
      act="perception"
      id="perception"
      label={PERCEPTION.label}
      title={PERCEPTION.claim}
      intro={PERCEPTION.body}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-8">
        <div className="col-span-12 flex flex-wrap items-center justify-between gap-4">
          <div
            className="inline-flex rounded-full border border-paper/20 p-1"
            role="group"
            aria-label="Compare consistent and inconsistent identity"
          >
            {[
              { id: true, label: 'Consistent' },
              { id: false, label: 'Inconsistent' },
            ].map((o) => (
              <button
                key={String(o.id)}
                type="button"
                aria-pressed={on === o.id}
                onClick={() => setOn(o.id)}
                className={`inline-flex min-h-[44px] items-center rounded-full px-4 py-2 font-mono text-[0.70rem] uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
                  on === o.id ? 'bg-paper text-obsidian' : 'text-paper/60 hover:text-paper'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
          <p className="label text-paper/62">{PERCEPTION.note}</p>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <div
            className="rounded-sm border p-6 transition-all duration-500 md:p-9"
            style={{
              borderColor: on ? 'rgba(198,255,61,0.35)' : 'rgba(245,243,239,0.12)',
              background: on ? '#141414' : '#121212',
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <span
                className="font-display tracking-[0.22em]"
                style={{
                  fontSize: '0.9rem',
                  fontFamily: on ? undefined : 'Georgia, serif',
                  letterSpacing: on ? '0.22em' : '0.02em',
                  color: on ? 'var(--lime)' : '#d98cff',
                }}
              >
                NORTHBOUND
              </span>
              <span
                className="label"
                style={{ fontFamily: on ? undefined : '"Comic Sans MS", cursive', color: on ? undefined : '#ff9b6b' }}
              >
                Est. 2013
              </span>
            </div>

            <p
              className="mt-7 font-display leading-[1.05] tracking-tightest"
              style={{
                fontSize: 'clamp(1.6rem,3.4vw,2.5rem)',
                fontFamily: on ? undefined : 'Georgia, serif',
                letterSpacing: on ? '-0.04em' : '0',
                color: on ? '#F5F3EF' : '#ffe14d',
              }}
            >
              Coffee that tells you
              <br />
              where it came from.
            </p>

            <p
              className="mt-5 max-w-[40ch] text-[0.90rem] leading-relaxed"
              style={{
                color: on ? 'rgba(245,243,239,0.72)' : 'rgba(120,255,214,0.9)',
                fontFamily: on ? undefined : '"Courier New", monospace',
              }}
            >
              Single origin, roasted weekly, shipped with the altitude and process on the bag. Fourteen
              origins, one grid.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span
                className="rounded-full px-4 py-2 font-mono text-[0.70rem] uppercase tracking-[0.16em]"
                style={{
                  background: on ? 'var(--lime)' : '#ff4d6d',
                  color: '#101010',
                  borderRadius: on ? '999px' : '2px',
                }}
              >
                Shop the range
              </span>
              <span
                className="font-mono text-[0.70rem] uppercase tracking-[0.14em]"
                style={{ color: on ? 'rgba(245,243,239,0.45)' : '#7cf7ff' }}
              >
                {on ? 'Lot 04 · Ethiopia' : 'ETHIOPIA!!'}
              </span>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <ul className="border-t border-paper/12">
            {(on ? PERCEPTION.consistent : PERCEPTION.inconsistent).map((t, i) => (
              <li
                key={t}
                className="flex items-center gap-3 border-b border-paper/12 py-3.5 text-[0.86rem] text-paper/70"
              >
                <span
                  aria-hidden
                  className="font-mono text-[0.70rem]"
                  style={{ color: on ? 'var(--lime)' : '#ff4d6d' }}
                >
                  {on ? '+' : '×'}
                </span>
                {t}
                <span className="ml-auto font-mono text-[0.70rem] uppercase tracking-[0.12em] text-paper/58">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[34ch] font-display text-[1rem] leading-snug tracking-editorial text-paper/85">
            {WORDS.join(' ')}
          </p>
        </div>
      </div>
    </Scene>
  )
}
