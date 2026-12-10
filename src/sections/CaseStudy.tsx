import { useEffect, useRef } from 'react'
import { CONTACT_EMAIL, PROJECTS, type Project } from '../content/site'
import { ProjectVisual } from './caseStudy/Visuals'

export function CaseStudy({
  project,
  onClose,
  onNavigate,
  onContact,
}: {
  project: Project | null
  onClose: () => void
  onNavigate: (id: string) => void
  onContact: (projectName: string) => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<Element | null>(null)

  useEffect(() => {
    if (!project) return
    returnFocus.current = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    panelRef.current?.scrollTo({ top: 0 })

    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.offsetParent !== null)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const items = focusables()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      ;(returnFocus.current as HTMLElement | null)?.focus?.()
    }
  }, [project, onClose])

  if (!project) return null

  const { palette } = project
  const hair = `${palette.fg}26`
  const index = PROJECTS.findIndex((p) => p.id === project.id)
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  const lead = project.images[0]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      ref={panelRef}
      className="panel-in fixed inset-0 z-[90] overflow-y-auto overscroll-contain"
      style={{ backgroundColor: palette.bg, color: palette.fg }}
    >
      <div
        className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b px-5 py-3.5 sm:px-8"
        style={{ borderColor: hair, backgroundColor: `${palette.bg}f0`, backdropFilter: 'blur(12px)' }}
      >
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="truncate font-display text-[0.90rem] tracking-[0.18em]">{project.name}</span>
          <span className="hidden font-mono text-[0.68rem] uppercase tracking-[0.18em] opacity-50 sm:inline">
            {project.kind}
          </span>
        </div>
        <button
          ref={closeRef}
          onClick={onClose}
          className="flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] transition-opacity hover:opacity-70"
          style={{ borderColor: hair }}
        >
          Close
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
            <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 pb-20 pt-10 sm:px-8">
        {/* claim */}
        <div className="grid grid-cols-12 gap-x-8 gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <h2
              id="case-title"
              className="font-display leading-[0.85]"
              style={{ fontSize: 'clamp(2.4rem,7vw,6rem)', letterSpacing: '-0.05em' }}
            >
              {project.name}
            </h2>
            <p
              className="mt-5 max-w-[40ch] font-display leading-snug"
              style={{ fontSize: 'clamp(1.05rem,1.7vw,1.45rem)', letterSpacing: '-0.02em' }}
            >
              {project.thesis}
            </p>
          </div>
          <div className="col-span-12 self-end lg:col-span-4">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 font-mono text-[0.68rem] uppercase tracking-[0.16em]">
              {[
                ['Sector', project.sector],
                ['Year', project.year],
                ['Nature', project.kind],
                ['Discipline', project.deliverables[0]],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="opacity-45">{k}</dt>
                  <dd className="mt-1 opacity-85">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* the photograph */}
        {lead && (
          <figure className="mt-10 overflow-hidden border" style={{ borderColor: hair }}>
            <img
              src={lead.src}
              alt={lead.alt}
              className="h-[240px] w-full object-cover sm:h-[360px] lg:h-[440px]"
              loading="lazy"
              decoding="async"
            />
          </figure>
        )}

        {/* the objective */}
        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-8">
          <div className="col-span-12 md:col-span-4">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] opacity-45">Objective</p>
          </div>
          <div className="col-span-12 md:col-span-8">
            <p className="max-w-[58ch] text-[1rem] leading-relaxed opacity-85">{project.objective}</p>
          </div>
        </div>

        {/* the approach */}
        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-8 border-t pt-8" style={{ borderColor: hair }}>
          <div className="col-span-12 md:col-span-4">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] opacity-45">Approach</p>
          </div>
          <div className="col-span-12 grid gap-8 md:col-span-8 sm:grid-cols-3">
            {project.approach.map((a) => (
              <div key={a.label}>
                <div className="flex items-center gap-2">
                  <span className="h-px w-4" style={{ backgroundColor: palette.accent }} />
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] opacity-60">{a.label}</p>
                </div>
                <p className="mt-2.5 text-[0.86rem] leading-relaxed opacity-75">{a.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* the system */}
        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] opacity-45">
              The system, applied
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {project.visualNotes.map((n) => (
                <li key={n} className="font-mono text-[0.68rem] uppercase tracking-[0.14em] opacity-40">
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 border" style={{ borderColor: hair }}>
            <ProjectVisual project={project} />
          </div>
        </div>

        {/* direction */}
        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-8 border-t pt-8" style={{ borderColor: hair }}>
          <div className="col-span-12 md:col-span-4">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] opacity-45">Creative direction</p>
          </div>
          <div className="col-span-12 md:col-span-8">
            <p className="max-w-[58ch] text-[0.95rem] leading-relaxed opacity-80">{project.direction}</p>
          </div>
        </div>

        {/* deliverables + honesty */}
        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-10 border-t pt-8" style={{ borderColor: hair }}>
          <div className="col-span-12 md:col-span-6">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] opacity-45">Deliverables</p>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-[0.86rem] opacity-75">
                  <span className="mt-[9px] h-px w-3 shrink-0" style={{ backgroundColor: `${palette.fg}55` }} />
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] opacity-45">Status</p>
              <span
                className="rounded-full border px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em]"
                style={{ borderColor: `${palette.accent}66`, color: palette.accent }}
              >
                Concept — not a client engagement
              </span>
            </div>
            <p className="mt-3 max-w-[52ch] text-[0.88rem] leading-relaxed opacity-70">
              This is an original speculative direction made to show how VBRAND works: the
              positioning, the system and the writing are ours; there is no client, no brief and no
              verified result behind it.
            </p>
            <p
              className="mt-4 border-t pt-3 font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.16em] opacity-40"
              style={{ borderColor: hair }}
            >
              Photography: Unsplash License. Not commissioned for this project.
            </p>
          </div>
        </div>

        {/* actions */}
        <div className="mt-12 flex flex-wrap items-center gap-3 border-t pt-8" style={{ borderColor: hair }}>
          <button
            onClick={() => onContact(project.name)}
            className="rounded-full px-6 py-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] transition-transform hover:-translate-y-px"
            style={{ backgroundColor: palette.accent, color: palette.bg }}
          >
            Brief us on something similar
          </button>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Project enquiry — ${project.name}`)}`}
            className="px-1 py-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] underline underline-offset-4 opacity-70 hover:opacity-100"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        {/* navigation */}
        <nav
          aria-label="Other concept studies"
          className="mt-12 grid grid-cols-1 gap-px border-t sm:grid-cols-2"
          style={{ borderColor: hair, backgroundColor: hair }}
        >
          {[
            { p: prev, dir: 'Previous' },
            { p: next, dir: 'Next' },
          ].map(({ p, dir }) => (
            <button
              key={dir}
              onClick={() => onNavigate(p.id)}
              className="group flex items-center justify-between gap-4 py-5 text-left transition-opacity hover:opacity-70"
              style={{ backgroundColor: palette.bg }}
            >
              <span className="px-1">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] opacity-45">{dir}</span>
                <span className="mt-1 block font-display text-[1.05rem] tracking-[0.1em]">{p.name}</span>
                <span className="mt-1 block max-w-[30ch] text-[0.84rem] leading-snug opacity-50">{p.thesis}</span>
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden
                className="mr-1 transition-transform group-hover:translate-x-0.5"
                style={{ transform: dir === 'Previous' ? 'rotate(180deg)' : 'none' }}
              >
                <path d="M3 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}
