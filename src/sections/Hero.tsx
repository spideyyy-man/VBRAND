import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { scrollToId } from '../lib/scroll'

export function Hero({ booted }: { booted: boolean }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!booted || !root.current) return
    const lines = root.current.querySelectorAll<HTMLElement>('[data-hero-line]')
    const fade = root.current.querySelectorAll<HTMLElement>('[data-hero-fade]')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      gsap.set([lines, fade], { opacity: 1, y: 0, clipPath: 'inset(0 0 0 0)' })
      return
    }

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.fromTo(
      lines,
      { yPercent: 24 },
      { yPercent: 0, duration: 0.62, stagger: 0.05 },
    ).fromTo(fade, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06 }, '-=0.62')
    return () => {
      tl.kill()
    }
  }, [booted])

  return (
    <section id="top" data-act="identity" className="relative">
      {/* Guarantees the headline reads regardless of what the 3D is doing behind it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 md:hidden"
        style={{ background: 'linear-gradient(180deg, rgba(16,16,16,0.94) 0%, rgba(16,16,16,0.75) 55%, rgba(16,16,16,0.15) 100%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 hidden md:block"
        style={{ background: 'linear-gradient(90deg, rgba(16,16,16,0.95) 0%, rgba(16,16,16,0.72) 42%, rgba(16,16,16,0) 68%)' }}
      />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-between pb-8 pt-[104px]">
        {/* eyebrow row */}
        <div ref={root} className="shell">
          <div className="flex items-start justify-between gap-6">
            <p data-hero-fade className="label max-w-[16ch] leading-relaxed">
              VBRAND — brand &amp; creative studio <span className="text-paper/55">/</span> identity,
              strategy, content, presence
            </p>
            <p data-hero-fade className="label flex items-center gap-2 whitespace-nowrap">
              <span
                className="inline-block h-[6px] w-[6px] rounded-full bg-lime"
                style={{ animation: 'pulseDot 2.6s ease-in-out infinite' }}
              />
              Accepting projects
            </p>
          </div>

          {/* headline */}
          <h1 className="mt-[9vh] select-none">
            <span className="block overflow-hidden">
              <span
                data-hero-line
                className="display block text-paper"
               
              >
                Be the brand{' '}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                data-hero-line
                className="display text-outline block"
               
              >
                people{' '}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-line className="display block text-paper">
                choose<span className="text-lime">.</span>
              </span>
            </span>
          </h1>

          {/* supporting row */}
          <div className="mt-[6vh] grid grid-cols-12 items-end gap-x-6 gap-y-8">
            <div className="col-span-12 lg:col-span-6">
              <p data-hero-fade className="lede text-[1.02rem] leading-relaxed text-paper/80">
                A brand and creative studio for founders, executives and teams whose reputation has
                outgrown how they are seen. Strategy, identity, content and presence — built as one
                system, not four projects.
              </p>
            </div>
            <div data-hero-fade className="col-span-12 flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end">
              <button onClick={() => scrollToId('contact', 60)} className="btn btn-primary">
                Start a project
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
              <button onClick={() => scrollToId('work', 60)} className="btn btn-ghost">
                Explore our work
              </button>
            </div>
          </div>
        </div>

        {/* footer meta */}
        <div className="shell mt-10">
          <div className="grid grid-cols-2 gap-y-3 border-t border-paper/10 pt-5 sm:grid-cols-4">
            <p className="label">Personal branding</p>
            <p className="label">Brand strategy</p>
            <p className="label">Creative direction</p>
            <p className="label flex items-center gap-2 text-paper/74">
              Scroll to enter
              <svg width="10" height="14" viewBox="0 0 10 14" fill="none" aria-hidden>
                <path d="M5 0v12M1 8.5 5 12.5 9 8.5" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </p>
          </div>
        </div>
      </div>

      {/* Transition space: the camera dives through the mark across this band. */}
      <div className="relative h-[100svh]">
        <div data-act="enter" className="absolute left-0 top-0 h-px w-px" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center">
          <span className="label text-paper/55">Enter the work</span>
        </div>
      </div>
    </section>
  )
}
