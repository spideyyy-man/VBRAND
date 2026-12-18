import { useState, type ReactElement } from 'react'
import { ANATOMY } from '../content/narrative'
import { SignatureMark } from '../brand/SignatureMark'
import { Scene } from './Scene'

/* ------------------------------------------------------------------ */
/* Specimens — one real demonstration per part of the identity system.  */
/* ------------------------------------------------------------------ */

function SpecimenMark() {
  return (
    <div className="grid gap-px bg-paper/10 sm:grid-cols-3">
      <div className="flex flex-col items-center justify-center gap-3 bg-obsidian p-6">
        <SignatureMark className="h-14 w-14 text-lime" />
        <span className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-paper/62">On obsidian</span>
      </div>
      <div className="flex flex-col items-center justify-center gap-3 bg-paper p-6">
        <SignatureMark className="h-14 w-14 text-obsidian" />
        <span className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-ink/50">On paper</span>
      </div>
      <div className="flex flex-col items-center justify-center gap-3 bg-lime p-6">
        <SignatureMark className="h-14 w-14 text-obsidian" />
        <span className="font-mono text-[0.70rem] uppercase tracking-[0.14em] text-ink/60">On lime</span>
      </div>

      {/* clear space */}
      <div className="col-span-full bg-obsidian p-5">
        <div className="relative mx-auto flex h-24 w-40 items-center justify-center border border-dashed border-lime/40">
          <SignatureMark className="h-10 w-10 text-paper" />
          <span className="absolute -left-1 top-1/2 -translate-y-1/2 font-mono text-[0.70rem] uppercase tracking-[0.1em] text-lime/70">
            ×
          </span>
          <span className="absolute -right-1 top-1/2 -translate-y-1/2 font-mono text-[0.70rem] uppercase tracking-[0.1em] text-lime/70">
            ×
          </span>
        </div>
        <p className="mt-3 text-center font-mono text-[0.70rem] uppercase tracking-[0.14em] text-paper/62">
          Clear space = 1 cap height on all sides
        </p>
      </div>
    </div>
  )
}

function SpecimenType() {
  return (
    <div className="bg-obsidian p-5 md:p-6">
      <div className="border-b border-paper/10 pb-4">
        <p className="label text-paper/68">Space Grotesk · display</p>
        <p className="mt-2 font-display text-[clamp(1.6rem,3.6vw,2.6rem)] leading-[0.9] tracking-tightest text-paper">
          Make the film
        </p>
        <p className="mt-1 font-mono text-[0.70rem] uppercase tracking-[0.12em] text-paper/62">
          64/56 · −0.04em · Medium
        </p>
      </div>

      <div className="border-b border-paper/10 py-4">
        <p className="label text-paper/68">Inter · body</p>
        <p className="mt-2 max-w-[46ch] text-[0.95rem] leading-relaxed text-paper/85">
          A brand is not a logo. It is the same decision made again at every scale — from a business
          card to the first five seconds of a homepage.
        </p>
        <p className="mt-1 font-mono text-[0.70rem] uppercase tracking-[0.12em] text-paper/62">
          16/26 · 400
        </p>
      </div>

      <div className="pt-4">
        <p className="label text-paper/68">IBM Plex Mono · label</p>
        <p className="mt-2 font-mono text-[0.70rem] uppercase tracking-[0.2em] text-lime">
          Position · Proof · Distinction
        </p>
        <p className="mt-1 font-mono text-[0.70rem] uppercase tracking-[0.12em] text-paper/62">
          11/16 · 0.2em · uppercase
        </p>
      </div>
    </div>
  )
}

function SpecimenColour() {
  const sw = [
    { name: 'Obsidian', hex: '#101010', pct: 'Ground', cls: 'bg-obsidian', text: 'text-paper' },
    { name: 'Warm white', hex: '#F5F3EF', pct: 'Type', cls: 'bg-paper', text: 'text-obsidian' },
    { name: 'Electric lime', hex: '#C6FF3D', pct: 'Accent only', cls: 'bg-lime', text: 'text-obsidian' },
    { name: 'Graphite', hex: '#292929', pct: 'Surfaces', cls: 'bg-graphite', text: 'text-paper' },
  ]
  return (
    <div>
      <div className="grid grid-cols-2 gap-px bg-paper/10 sm:grid-cols-4">
        {sw.map((c) => (
          <div key={c.name} className={`flex h-32 flex-col justify-between p-3 ${c.cls} ${c.text}`}>
            <span className="font-mono text-[0.70rem] uppercase tracking-[0.12em] opacity-70">{c.pct}</span>
            <span>
              <span className="block font-display text-[0.86rem] tracking-[0.02em]">{c.name}</span>
              <span className="font-mono text-[0.70rem] tracking-[0.08em] opacity-70">{c.hex}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="font-mono text-[0.70rem] uppercase tracking-[0.12em] text-paper/62">Ratio</span>
        <div className="flex h-2 flex-1 overflow-hidden rounded-full" aria-hidden>
          <span className="w-[62%] bg-obsidian ring-1 ring-inset ring-paper/20" />
          <span className="w-[26%] bg-paper/85" />
          <span className="w-[8%] bg-graphite" />
          <span className="w-[4%] bg-lime" />
        </div>
        <span className="font-mono text-[0.70rem] tracking-[0.08em] text-paper/60">≤ 8% lime</span>
      </div>
    </div>
  )
}

function SpecimenVoice() {
  const rows = [
    ['Says', 'We build the one thing — then make every surface agree with it.', true],
    ['Never says', 'Full-service creative solutions for ambitious brands.', false],
    ['Says', 'Northbound tells you the altitude, the process and the roast date.', true],
    ['Never says', 'Handcrafted with passion by coffee lovers.', false],
  ] as const
  return (
    <div className="bg-obsidian p-5 md:p-6">
      <ul>
        {rows.map(([tag, line, good], i) => (
          <li key={i} className="flex gap-4 border-b border-paper/10 py-4 last:border-b-0">
            <span
              className={`mt-1 w-14 shrink-0 font-mono text-[0.70rem] uppercase tracking-[0.12em] ${
                good ? 'text-lime' : 'text-paper/60'
              }`}
            >
              {tag}
            </span>
            <span className={`text-[0.95rem] leading-snug ${good ? 'text-paper/90' : 'text-paper/65 line-through decoration-paper/30'}`}>
              {line}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 font-mono text-[0.70rem] uppercase tracking-[0.12em] text-paper/62">
        Rules a writer can follow on a deadline
      </p>
    </div>
  )
}

function SpecimenPosition() {
  return (
    <div className="grid gap-px bg-paper/10 sm:grid-cols-2">
      {[
        ['Claim', 'Distinct or invisible.'],
        ['Proof', 'One system, applied to every surface the buyer meets.'],
        ['Audience', 'Founders and teams whose reputation has outgrown how they are seen.'],
        ['Trade-off', 'We do not take work that needs decoration rather than a decision.'],
      ].map(([k, v]) => (
        <div key={k} className="bg-obsidian p-5">
          <p className="label text-lime">{k}</p>
          <p className="mt-2 font-display text-[0.98rem] leading-snug tracking-editorial text-paper/90">{v}</p>
        </div>
      ))}
    </div>
  )
}

const SPECIMENS: Record<string, () => ReactElement> = {
  logo: SpecimenMark,
  type: SpecimenType,
  colour: SpecimenColour,
  voice: SpecimenVoice,
  position: SpecimenPosition,
}

export function Anatomy() {
  const [active, setActive] = useState(ANATOMY[0].id)
  const item = ANATOMY.find((a) => a.id === active) ?? ANATOMY[0]
  const Specimen = SPECIMENS[item.id] ?? SpecimenMark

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
      intro="Identity is five decisions that have to agree. Select one to see the actual specification — not a description of it."
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-8">
        <div className="col-span-12 lg:col-span-4">
          <div className="border-t border-paper/12" role="tablist" aria-orientation="vertical" aria-label="Identity parts">
            {ANATOMY.map((a, i) => {
              const on = a.id === active
              return (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls={`spec-${a.id}`}
                  onClick={() => setActive(a.id)}
                  className={`group flex w-full items-baseline gap-3 border-b border-paper/12 py-4 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime ${
                    on ? 'text-paper' : 'text-paper/68 hover:text-paper/85'
                  }`}
                >
                  <span className={`label shrink-0 ${on ? 'text-lime' : 'text-paper/60'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-[clamp(1.05rem,1.7vw,1.35rem)] tracking-editorial">
                    {a.name}
                  </span>
                  <span
                    aria-hidden
                    className={`ml-auto h-px shrink-0 bg-lime transition-all duration-500 ${on ? 'w-6 opacity-100' : 'w-0 opacity-0'}`}
                  />
                </button>
              )
            })}
          </div>

          <p className="mt-6 text-[0.84rem] leading-relaxed text-paper/60">{item.role}</p>
        </div>

        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <div
            id={`spec-${item.id}`}
            role="tabpanel"
            aria-live="polite"
            className="rounded-sm border border-paper/12 p-4 md:p-5"
          >
            <div className="mb-4 flex items-baseline justify-between">
              <p className="label text-lime">{item.name} — specification</p>
              <p className="font-mono text-[0.70rem] uppercase tracking-[0.12em] text-paper/60">VBRAND</p>
            </div>
            <Specimen />
            <p className="mt-4 border-t border-paper/12 pt-3 text-[0.82rem] leading-relaxed text-paper/60">
              {item.detail}
            </p>
          </div>
        </div>
      </div>
    </Scene>
  )
}
