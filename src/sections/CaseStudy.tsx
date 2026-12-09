import { useEffect, useRef } from 'react'
import { CONTACT_EMAIL, type Project } from '../content/site'

export function CaseStudy({
  project,
  onClose,
  onContact,
}: {
  project: Project | null
  onClose: () => void
  onContact: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<Element | null>(null)

  useEffect(() => {
    if (!project) return
    returnFocus.current = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      className="panel-in fixed inset-0 z-[90] overflow-y-auto overscroll-contain"
      style={{ backgroundColor: palette.bg, color: palette.fg }}
    >
      <div
        className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b px-5 py-4 sm:px-8"
        style={{ borderColor: hair, backgroundColor: `${palette.bg}f0`, backdropFilter: 'blur(12px)' }}
      >
        <div className="flex items-baseline gap-3">
          <span className="font-display text-[0.9rem] tracking-[0.18em]">{project.name}</span>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] opacity-50">
            Concept study
          </span>
        </div>
        <button
          ref={closeRef}
          onClick={onClose}
          className="flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] transition-opacity hover:opacity-70"
          style={{ borderColor: hair }}
        >
          Close
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
            <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-12 sm:px-8">
        <div className="grid grid-cols-12 gap-x-8 gap-y-6">
          <div className="col-span-12 lg:col-span-8">
            <h2 id="case-title" className="display-md max-w-[18ch]">
              {project.name}
            </h2>
          </div>
          <div className="col-span-12 self-end lg:col-span-4">
            <div className="grid grid-cols-2 gap-4 font-mono text-[0.6rem] uppercase tracking-[0.16em] opacity-60">
              <div>
                <p className="opacity-50">Discipline</p>
                <p className="mt-1">{project.discipline}</p>
              </div>
              <div>
                <p className="opacity-50">Sector</p>
                <p className="mt-1">{project.sector}</p>
              </div>
              <div>
                <p className="opacity-50">Year</p>
                <p className="mt-1">{project.year}</p>
              </div>
              <div>
                <p className="opacity-50">Role</p>
                <p className="mt-1">Studio</p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 max-w-[46ch] font-display text-[clamp(1.15rem,1.9vw,1.6rem)] leading-snug tracking-editorial">
          {project.summary}
        </p>

        {/* composed poster */}
        <div
          className="relative mt-12 aspect-[16/9] w-full overflow-hidden border"
          style={{ borderColor: hair, backgroundColor: palette.fg }}
        >
          <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10" style={{ color: palette.bg }}>
            <div className="flex items-start justify-between">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] opacity-60">
                {project.discipline}
              </span>
              <span className="font-mono text-[0.6rem] tracking-[0.2em] opacity-60">{project.year}</span>
            </div>
            <div className="flex items-end justify-between gap-6">
              <div>
                <div
                  className="font-display leading-[0.78]"
                  style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', letterSpacing: '-0.06em' }}
                >
                  {project.name}
                </div>
                <div className="mt-4 h-px w-24" style={{ backgroundColor: palette.accent }} />
              </div>
              <div
                className="hidden font-display leading-none sm:block"
                style={{ fontSize: 'clamp(4rem, 14vw, 11rem)', color: palette.accent, letterSpacing: '-0.08em' }}
              >
                {project.mark}
              </div>
            </div>
          </div>
        </div>

        {/* the argument */}
        <div className="mt-16 grid grid-cols-12 gap-x-8 gap-y-12">
          {[
            ['The problem', project.challenge],
            ['The decision', project.approach],
            ['What it produced', project.outcome],
          ].map(([label, body]) => (
            <div key={label} className="col-span-12 md:col-span-4">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] opacity-45">{label}</p>
              <div className="my-4 h-px w-full" style={{ backgroundColor: hair }} />
              <p className="text-[0.94rem] leading-relaxed opacity-80">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-12 gap-x-8 gap-y-10 border-t pt-10" style={{ borderColor: hair }}>
          <div className="col-span-12 md:col-span-6">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] opacity-45">Services</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.services.map((s) => (
                <li
                  key={s}
                  className="rounded-full border px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] opacity-70"
                  style={{ borderColor: hair }}
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-6">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] opacity-45">Status</p>
            <p className="mt-4 max-w-[42ch] text-[0.86rem] leading-relaxed opacity-70">{project.note}</p>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-4 border-t pt-10" style={{ borderColor: hair }}>
          <button
            onClick={onContact}
            className="rounded-full px-6 py-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] transition-transform hover:-translate-y-px"
            style={{ backgroundColor: palette.accent, color: palette.bg }}
          >
            Start something like this
          </button>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Project enquiry — ${project.name}`)}`}
            className="font-mono text-[0.68rem] uppercase tracking-[0.16em] underline underline-offset-4 opacity-70 hover:opacity-100"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </div>
  )
}
