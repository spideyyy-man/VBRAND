import type { Project } from '../../content/site'

/**
 * Four deliberately different compositions.
 *
 * The portfolio is the commercial proof, so each project is presented through
 * its own visual language rather than the same card with a different colour.
 * Everything is built from type, rules and geometry — no stock imagery.
 */

const mono = 'font-mono text-[0.55rem] uppercase tracking-[0.18em]'

/* ---------------------------------------------------------------- */
/* NORTHBOUND — a range sheet: 14 SKUs built from one grid           */
/* ---------------------------------------------------------------- */
export function PackagingVisual({ project }: { project: Project }) {
  const { bg, fg, accent, muted } = project.palette
  const roasts = ['Light', 'Medium', 'Medium', 'Dark']
  return (
    <div className="relative w-full overflow-hidden" style={{ backgroundColor: bg, color: fg }}>
      <div className="grid grid-cols-2 gap-px sm:grid-cols-4" style={{ backgroundColor: `${fg}18` }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="relative aspect-[3/4] p-3 sm:p-4" style={{ backgroundColor: bg }}>
            <div className="flex h-full flex-col justify-between border p-2.5" style={{ borderColor: `${fg}22` }}>
              <span className={`${mono} opacity-50`} style={{ color: muted }}>
                {String(i + 1).padStart(2, '0')} / 14
              </span>
              <div>
                <p
                  className="font-display leading-[0.85]"
                  style={{ fontSize: 'clamp(0.7rem,1.6vw,1.05rem)', letterSpacing: '-0.03em' }}
                >
                  NORTH
                  <br />
                  BOUND
                </p>
                <div className="my-1.5 h-px w-full" style={{ backgroundColor: accent }} />
                <p className={mono} style={{ color: muted }}>
                  {roasts[i % 4]}
                </p>
              </div>
              <div className="flex items-end justify-between">
                <span className={mono} style={{ color: accent }}>
                  250g
                </span>
                {i % 3 === 0 && <span className="h-1.5 w-1.5" style={{ backgroundColor: accent }} />}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3" style={{ borderTop: `1px solid ${fg}18` }}>
        {project.visualNotes.map((n) => (
          <span key={n} className={mono} style={{ color: muted }}>
            {n}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* ATLAS/FOLD — a drawing set: rules, plans, negative space          */
/* ---------------------------------------------------------------- */
export function ArchitecturalVisual({ project }: { project: Project }) {
  const { bg, fg, accent, muted } = project.palette
  return (
    <div className="relative w-full overflow-hidden" style={{ backgroundColor: bg, color: fg }}>
      <div className="grid grid-cols-12">
        <div className="col-span-12 border-b p-5 sm:col-span-7 sm:border-r sm:p-7" style={{ borderColor: `${fg}1c` }}>
          <div className="flex items-baseline justify-between">
            <span className={mono} style={{ color: muted }}>
              Sheet A-01
            </span>
            <span className={mono} style={{ color: accent }}>
              Threshold
            </span>
          </div>
          {/* plan-like geometry */}
          <div className="relative mt-6 aspect-[16/10] w-full">
            <div className="absolute inset-0 border" style={{ borderColor: `${fg}22` }} />
            <div className="absolute left-[18%] top-0 h-full w-px" style={{ backgroundColor: accent }} />
            <div className="absolute left-0 top-[62%] h-px w-full" style={{ backgroundColor: `${fg}33` }} />
            <div className="absolute left-[18%] top-[62%] h-[38%] w-[37%] border border-dashed" style={{ borderColor: `${fg}3a` }} />
            <div className="absolute left-[61%] top-[22%] h-[26%] w-[24%]" style={{ backgroundColor: `${accent}22` }} />
            <span className={`${mono} absolute -left-1 top-1/2 -translate-y-1/2 -rotate-90`} style={{ color: muted }}>
              4.2 m
            </span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className={mono} style={{ color: muted }}>
              Negative space study
            </span>
            <span className={mono} style={{ color: muted }}>
              1:50
            </span>
          </div>
        </div>

        <div className="col-span-12 flex flex-col justify-between p-5 sm:col-span-5 sm:p-7">
          <div>
            <p className="font-display leading-[0.92]" style={{ fontSize: 'clamp(1.1rem,2.6vw,1.7rem)', letterSpacing: '-0.03em' }}>
              Three ideas.
              <br />
              One sentence.
            </p>
            <div className="mt-4 h-px w-full" style={{ backgroundColor: `${fg}22` }} />
            <ol className="mt-4 space-y-3">
              {['Threshold', 'Reveal', 'Interval'].map((t, i) => (
                <li key={t} className="flex items-baseline gap-3">
                  <span className={mono} style={{ color: accent }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[0.8rem]" style={{ color: muted }}>
                    {t}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1">
            {project.visualNotes.map((n) => (
              <span key={n} className={mono} style={{ color: `${fg}66` }}>
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* LUMA — an editorial spread: one light, one crop, one claim        */
/* ---------------------------------------------------------------- */
export function EditorialVisual({ project }: { project: Project }) {
  const { bg, fg, accent, muted } = project.palette
  return (
    <div className="relative w-full overflow-hidden" style={{ backgroundColor: bg, color: fg }}>
      <div className="grid grid-cols-12 gap-0">
        <div className="col-span-12 sm:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            {/* soft studio light falling across a surface */}
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(120% 90% at 26% 18%, #ffffff 0%, ${bg} 42%, ${fg}22 72%, ${fg}55 100%)`,
              }}
            />
            <div
              className="absolute inset-0 opacity-40"
              style={{ background: `linear-gradient(118deg, transparent 48%, ${accent}55 52%, transparent 62%)` }}
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <span className={mono} style={{ color: `${fg}99` }}>
                Setup 01 — 85 mm
              </span>
              <span className={mono} style={{ color: accent }}>
                f/2.0
              </span>
            </div>
          </div>
        </div>

        <div className="col-span-12 flex flex-col justify-between p-5 sm:col-span-5 sm:p-7">
          <span className={mono} style={{ color: muted }}>
            The claim
          </span>
          <p
            className="my-4 font-display leading-[0.95]"
            style={{ fontSize: 'clamp(1.3rem,3.4vw,2.15rem)', letterSpacing: '-0.035em' }}
          >
            Skin, not
            <br />
            makeup.
          </p>
          <div>
            <div className="h-px w-full" style={{ backgroundColor: `${fg}20` }} />
            <div className="mt-3 grid grid-cols-3 gap-2">
              {['Feed', 'Film', 'Shelf'].map((s) => (
                <div key={s} className="border p-1.5 text-center" style={{ borderColor: `${fg}1f` }}>
                  <span className={mono} style={{ color: muted }}>
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 px-5 py-3" style={{ borderTop: `1px solid ${fg}18` }}>
        {project.visualNotes.map((n) => (
          <span key={n} className={mono} style={{ color: muted }}>
            {n}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* SIGNAL — the product as the hero image                           */
/* ---------------------------------------------------------------- */
export function InterfaceVisual({ project }: { project: Project }) {
  const { bg, fg, accent, muted } = project.palette
  const rows = [
    ['Ingest', '18.2k', '+4.1%'],
    ['Normalise', '18.2k', 'ok'],
    ['Signal', '412', '+12'],
    ['Exposure', '0.82', '→'],
  ]
  return (
    <div className="relative w-full overflow-hidden" style={{ backgroundColor: bg, color: fg }}>
      <div className="grid grid-cols-12 gap-px" style={{ backgroundColor: `${fg}14` }}>
        <div className="col-span-12 p-5 sm:col-span-8 sm:p-6" style={{ backgroundColor: bg }}>
          <div className="flex items-center justify-between">
            <span className={mono} style={{ color: muted }}>
              signal / pipeline
            </span>
            <span className={`${mono} flex items-center gap-1.5`} style={{ color: accent }}>
              <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
              live
            </span>
          </div>
          <div className="mt-4 space-y-px">
            {rows.map((r) => (
              <div
                key={r[0]}
                className="grid grid-cols-3 items-center gap-2 py-2.5"
                style={{ borderTop: `1px solid ${fg}14` }}
              >
                <span className="text-[0.75rem]" style={{ color: muted }}>
                  {r[0]}
                </span>
                <span className={`${mono} tabular-nums`} style={{ color: fg }}>
                  {r[1]}
                </span>
                <span className={`${mono} text-right`} style={{ color: accent }}>
                  {r[2]}
                </span>
              </div>
            ))}
          </div>
          {/* sparkline drawn as bars */}
          <div className="mt-4 flex h-14 items-end gap-1">
            {[18, 26, 22, 34, 30, 44, 39, 52, 48, 61, 58, 72, 68, 84].map((h, i) => (
              <div
                key={i}
                className="flex-1"
                style={{ height: `${h}%`, backgroundColor: i > 9 ? accent : `${fg}2e` }}
              />
            ))}
          </div>
        </div>

        <div className="col-span-12 flex flex-col justify-between p-5 sm:col-span-4 sm:p-6" style={{ backgroundColor: `${fg}08` }}>
          <div>
            <span className={mono} style={{ color: muted }}>
              Four movements
            </span>
            <ol className="mt-4 space-y-4">
              {['Problem', 'Model', 'Proof', 'Invitation'].map((m, i) => (
                <li key={m}>
                  <div className="flex items-baseline gap-2">
                    <span className={mono} style={{ color: accent }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[0.8rem]" style={{ color: fg }}>
                      {m}
                    </span>
                  </div>
                  <div className="mt-2 h-px w-full" style={{ backgroundColor: `${fg}18` }} />
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
            {project.visualNotes.map((n) => (
              <span key={n} className={mono} style={{ color: `${fg}55` }}>
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProjectVisual({ project }: { project: Project }) {
  switch (project.layout) {
    case 'packaging':
      return <PackagingVisual project={project} />
    case 'architectural':
      return <ArchitecturalVisual project={project} />
    case 'editorial':
      return <EditorialVisual project={project} />
    case 'interface':
      return <InterfaceVisual project={project} />
  }
}
