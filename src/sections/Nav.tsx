import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SignatureMark } from '../brand/SignatureMark'
import { lenis, onScroll, scrollToId } from '../lib/scroll'
import { setSound } from '../lib/sound'

const LINKS = [
  { label: 'Work', id: 'work' },
  { label: 'Services', id: 'services' },
  { label: 'Studio', id: 'studio' },
]

export function Nav({ booted }: { booted: boolean }) {
  const [open, setOpen] = useState(false)
  const [sound, setSoundOn] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [nearEnd, setNearEnd] = useState(false)
  const [active, setActive] = useState<string>('top')
  const bar = useRef<HTMLDivElement>(null)
  const shell = useRef<HTMLElement>(null)
  const pill = useRef<HTMLButtonElement>(null)

  /* progress bar + solid state, written straight to the DOM */
  useEffect(() => {
    return onScroll((s) => {
      if (bar.current) bar.current.style.transform = `scaleX(${s.p})`
      const nextScrolled = s.y > 32
      const nextPast = s.y > s.vh * 1.15
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled))
      setPastHero((prev) => (prev === nextPast ? prev : nextPast))
      const nextEnd = s.p > 0.93
      setNearEnd((prev) => (prev === nextEnd ? prev : nextEnd))
    })
  }, [])

  /* which section is on screen — used for aria-current, not for layout */
  useEffect(() => {
    const ids = ['top', 'work', 'services', 'studio', 'contact']
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (els.length === 0) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: [0, 0.2, 0.5] },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  /* out of the way: shown only at the top of the page, when the pointer reaches the top edge, or when focus is inside it */
  useEffect(() => {
    const el = shell.current
    if (!el) return
    let atTop = window.scrollY < 80
    let near = false
    let shown = true
    const apply = () => {
      const want = atTop || near || el.contains(document.activeElement)
      if (want === shown) return
      shown = want
      gsap.to(el, { yPercent: want ? 0 : -110, duration: 0.45, ease: 'power2.out', overwrite: 'auto' })
    }
    const unsub = onScroll((s) => {
      atTop = s.y < 80
      apply()
    })
    const onMove = (e: PointerEvent) => {
      const next = e.clientY < (near ? 96 : 28)
      if (next !== near) {
        near = next
        apply()
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('focusin', apply)
    el.addEventListener('focusout', () => requestAnimationFrame(apply))
    return () => {
      unsub()
      window.removeEventListener('pointermove', onMove)
    }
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

  /* the compact CTA fades in once the hero is behind you */
  useEffect(() => {
    const el = pill.current
    if (!el) return
    const show = pastHero && !open && !nearEnd
    gsap.to(el, {
      autoAlpha: show ? 1 : 0,
      y: show ? 0 : 14,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: true,
    })
  }, [pastHero, open, nearEnd])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) lenis?.stop()
    else lenis?.start()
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
        <div ref={bar} className="h-full w-full origin-left bg-lime" style={{ transform: 'scaleX(0)' }} />
      </div>

      <header
        ref={shell}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? 'border-b border-paper/10 bg-obsidian/80 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
        style={{ opacity: 0 }}
      >
        <nav className="shell flex h-[84px] items-center justify-between gap-6" aria-label="Primary">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('top')
            }}
            className="group flex min-h-[44px] items-center gap-3"
            aria-current={active === 'top' ? 'true' : undefined}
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
                aria-current={active === l.id ? 'true' : undefined}
                className={`link-sweep inline-flex min-h-[44px] items-center font-mono text-[0.84rem] uppercase tracking-[0.16em] py-2 transition-colors ${
                  active === l.id ? 'text-lime' : 'text-paper/74 hover:text-paper'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setSound(!sound)
                setSoundOn(!sound)
              }}
              aria-pressed={sound}
              aria-label="Ambient sound"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 font-mono text-[0.70rem] uppercase tracking-[0.16em] text-paper/74 transition-colors hover:text-paper"
            >
              <span aria-hidden className="flex h-3 items-end gap-[2px]">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="block w-[2px] bg-current"
                    style={{
                      height: '12px',
                      transformOrigin: '50% 100%',
                      transform: sound ? undefined : 'scaleY(.17)',
                      animation: sound ? `soundBar 1s ${i * 0.15}s ease-in-out infinite alternate` : undefined,
                    }}
                  />
                ))}
              </span>
              <span className="hidden lg:inline">Sound {sound ? 'on' : 'off'}</span>
            </button>
            <button onClick={() => go('contact')} className="btn btn-primary hidden min-h-[44px] px-4 py-2 sm:inline-flex">
              Start a project
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center md:hidden"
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

      {/* persistent CTA: the conversion path never scrolls away */}
      <button
        ref={pill}
        onClick={() => go('contact')}
        className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border border-lime/40 bg-obsidian/90 px-5 py-3 font-mono text-[0.70rem] uppercase tracking-[0.16em] text-lime shadow-[0_14px_40px_-12px_rgba(0,0,0,0.6)] transition-colors hover:bg-lime hover:text-obsidian sm:inline-flex"
        style={{ visibility: 'hidden', opacity: 0 }}
      >
        Start a project
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden>
          <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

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
                  className="display-md block py-2 text-left text-paper"
                  style={{
                    transform: open ? 'translateY(0)' : 'translateY(18px)',
                    opacity: open ? 1 : 0,
                    transition: 'transform .5s cubic-bezier(.22,1,.36,1), opacity .5s',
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
