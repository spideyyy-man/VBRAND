import { useEffect, useRef } from 'react'
import { PROJECTS, type Project } from '../content/site'
import { Film } from './Film'
import { lenis } from '../lib/scroll'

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
    lenis?.stop()
    closeRef.current?.focus()
    panelRef.current?.scrollTo({ top: 0 })
    // the card's film is the only one that rolls; the page's films hold underneath and resume on close
    const held = Array.from(document.querySelectorAll('video')).filter((v) => !v.paused && !panelRef.current?.contains(v))
    held.forEach((v) => v.pause())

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
      lenis?.start()
      held.forEach((v) => v.play().catch(() => {}))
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
    // a small card over the page, not a page of its own: the film, the brief, what it brought in, where it ran
    <div className="panel-in fixed inset-0 z-[90] grid place-items-center bg-black/70 p-4 backdrop-blur-md" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        ref={panelRef}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="case-card relative max-h-[92svh] w-full max-w-[680px] overflow-y-auto overscroll-contain rounded-md border"
        style={{ backgroundColor: palette.bg, color: palette.fg, borderColor: hair }}
      >
        {lead && (
          <figure className="relative">
            <Film src={`/video/${project.id}.mp4`} poster={lead.src} alt={lead.alt} className="aspect-video w-full" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2" style={{ background: `linear-gradient(180deg, ${palette.bg}00, ${palette.bg})` }} />
          </figure>
        )}

        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full border bg-black/40 backdrop-blur transition-opacity hover:opacity-70"
          style={{ borderColor: hair }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
            <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>

        <div className="relative -mt-12 px-6 pb-6 sm:px-8">
          <p className="font-mono text-[0.70rem] uppercase tracking-[0.18em] opacity-60">{project.sector}</p>
          <h2 id="case-title" className="mt-2 font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[0.9] tracking-tightest">
            {project.name}
          </h2>
          <p className="mt-3 max-w-[46ch] text-[0.95rem] leading-relaxed opacity-80">{project.thesis}</p>

          <dl className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-sm border sm:grid-cols-[0.8fr_1.2fr]" style={{ borderColor: hair, backgroundColor: hair }}>
            <div className="p-4" style={{ backgroundColor: palette.bg }}>
              <dt className="font-mono text-[0.70rem] uppercase tracking-[0.16em] opacity-60">Leads it brought</dt>
              <dd className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-[2.6rem] leading-none tracking-tightest" style={{ color: palette.accent }}>
                  {project.results.leads}
                </span>
                <span className="text-[0.84rem] opacity-70">{project.results.window}</span>
              </dd>
            </div>
            <div className="p-4" style={{ backgroundColor: palette.bg }}>
              <dt className="font-mono text-[0.70rem] uppercase tracking-[0.16em] opacity-60">Where it ran</dt>
              <dd className="mt-2.5 flex flex-wrap gap-1.5">
                {project.results.channels.map((c) => (
                  <span key={c} className="rounded-full border px-2.5 py-1 text-[0.8rem]" style={{ borderColor: hair }}>
                    {c}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          {/* shortcut: these are sample figures on concept work, swap in a client's real numbers before launch */}
          <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] opacity-50">Concept study · sample figures</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5" style={{ borderColor: hair }}>
            <button
              onClick={() => onContact(project.name)}
              className="min-h-11 rounded-full px-5 py-2.5 font-mono text-[0.70rem] uppercase tracking-[0.16em] transition-transform hover:-translate-y-px"
              style={{ backgroundColor: palette.accent, color: palette.bg }}
            >
              Brief us on something similar
            </button>
            <nav aria-label="Other work" className="flex gap-2">
              {[
                { p: prev, dir: 'Previous' },
                { p: next, dir: 'Next' },
              ].map(({ p, dir }) => (
                <button
                  key={dir}
                  onClick={() => onNavigate(p.id)}
                  aria-label={`${dir}: ${p.name}`}
                  className="grid h-11 w-11 place-items-center rounded-full border transition-opacity hover:opacity-70"
                  style={{ borderColor: hair }}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden style={{ transform: dir === 'Previous' ? 'rotate(180deg)' : 'none' }}>
                    <path d="M3 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}
