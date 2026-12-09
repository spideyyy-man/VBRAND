import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SignatureMark } from '../brand/SignatureMark'
import { onScroll, scrollToId } from '../lib/scroll'

const LINKS = [
  { label: 'Work', id: 'work' },
  { label: 'Services', id: 'services' },
  { label: 'Studio', id: 'studio' },
]

export function Nav({ booted }: { booted: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const bar = useRef<HTMLDivElement>(null)
  const shell = useRef<HTMLElement>(null)

  /* progress bar + solid state, written straight to the DOM */
  useEffect(() => {
    return onScroll((s) => {
      if (bar.current) bar.current.style.transform = `scaleX(${s.p})`
      const next = s.y > 32
      setScrolled((prev) => (prev === next ? prev : next))
    })
  }, [])

  /* hide on scroll down, reveal on scroll up */
  useEffect(() => {
    let lastY = window.scrollY
    const unsub = onScroll((s) => {
      const el = shell.current
      if (!el) return
      const down = s.y > lastY + 4
      const up = s.y < lastY - 4
      if (down && s.y > 320) gsap.to(el, { yPercent: -110, duration: 0.5, ease: 'power2.out' })
      else if (up) gsap.to(el, { yPercent: 0, duration: 0.5, ease: 'power2.out' })
      if (Math.abs(s.y - lastY) > 3) lastY = s.y
    })
    return unsub
  }, [])

  useEffect(() => {
    if (!booted) return
    const el = shell.current
    if (!el) return
    gsap.fromTo(
      el,
      { yPercent: -100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out', delay: 0.1 },
    )
  }, [booted])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    requestAnimationFrame(() => scrollToId(id, 72))
  }

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-paper/10">
        <div
          ref={bar}
          className="h-full w-full origin-left bg-lime"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <header
        ref={shell}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? 'border-b border-paper/10 bg-obsidian/80 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
        style={{ opacity: 0 }}
      >
        <nav className="shell flex h-[68px] items-center justify-between gap-6" aria-label="Primary">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="group flex items-center gap-3"
          >
            <SignatureMark className="h-[26px] w-[26px] transition-transform duration-500 group-hover:rotate-[-6deg]" />
            <span className="font-display text-[15px] font-medium tracking-[0.14em]">
              VBR<span className="text-lime">A</span>ND
            </span>
          </a>

          <div className="hidden items-center gap-9 md:flex">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="label link-sweep py-2 text-paper/80 transition-colors hover:text-paper"
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => go('contact')} className="btn btn-primary hidden sm:inline-flex">
              Start a project
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span className="relative block h-[10px] w-6">
                <span
                  className={`absolute left-0 block h-px w-6 bg-paper transition-all duration-300 ${
                    open ? 'top-1/2 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-6 bg-paper transition-all duration-300 ${
                    open ? 'top-1/2 -rotate-45' : 'top-full'
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-obsidian transition-[opacity,visibility] duration-500 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="shell flex h-full flex-col justify-between pb-10 pt-28">
          <ul className="space-y-2">
            {[...LINKS, { label: 'Contact', id: 'contact' }].map((l, i) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className="display-md block py-2 text-left text-paper transition-transform duration-500"
                  style={{
                    transform: open ? 'translateY(0)' : 'translateY(18px)',
                    opacity: open ? 1 : 0,
                    transitionDelay: `${100 + i * 55}ms`,
                  }}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="space-y-4">
            <div className="rule" />
            <p className="label">Studio · remote worldwide</p>
            <button onClick={() => go('contact')} className="btn btn-primary w-full justify-center">
              Start a project
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
