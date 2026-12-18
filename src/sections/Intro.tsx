import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Opening titles: a short film rendered with HyperFrames (motion/loader). The
 * edit assembles in a viewfinder, the playhead runs the cut, and the whole
 * timeline collapses into six clips that become the wordmark. Then the screen
 * splits on a cut to reveal the site. Any click or key press jumps to that cut.
 */
export function Intro({ onBoot, onFinish }: { onBoot: () => void; onFinish: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = root.current
    const v = film.current
    if (!el) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const q = gsap.utils.selector(el)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let out: gsap.core.Timeline | null = null
    const exit = () => {
      if (out) return
      document.body.style.overflow = prev
      onBoot()
      out = gsap.timeline({ onComplete: onFinish })
      if (reduce) {
        out.to(el, { autoAlpha: 0, duration: 0.3 })
      } else {
        out
          .to(q('[data-content]'), { autoAlpha: 0, scale: 0.96, duration: 0.35, ease: 'power2.in' })
          .to(q('[data-half="top"]'), { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, 0.1)
          .to(q('[data-half="bottom"]'), { yPercent: 100, duration: 0.7, ease: 'expo.inOut' }, '<')
      }
    }

    const timers: number[] = []
    if (reduce || !v) {
      timers.push(window.setTimeout(exit, 650))
    } else {
      v.addEventListener('ended', exit)
      v.addEventListener('error', exit)
      // autoplay refused (data saver, low-power mode) or a slow network: never hold the site hostage
      v.play().catch(exit)
      timers.push(window.setTimeout(() => v.currentTime < 0.1 && exit(), 2500))
      timers.push(window.setTimeout(exit, 9000))
    }

    window.addEventListener('pointerdown', exit, { once: true })
    window.addEventListener('keydown', exit, { once: true })

    return () => {
      out?.kill()
      timers.forEach(clearTimeout)
      v?.removeEventListener('ended', exit)
      v?.removeEventListener('error', exit)
      window.removeEventListener('pointerdown', exit)
      window.removeEventListener('keydown', exit)
      document.body.style.overflow = prev
    }
  }, [onBoot, onFinish])

  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div ref={root} aria-hidden className="fixed inset-0 z-[100] overflow-hidden">
      <div data-half="top" className="absolute inset-x-0 top-0 h-1/2 bg-[#050505]" />
      <div data-half="bottom" className="absolute inset-x-0 bottom-0 h-1/2 bg-[#050505]" />

      <div data-content className="absolute inset-0 flex items-center justify-center overflow-hidden">
        {reduce ? (
          <p className="font-display text-[clamp(3.2rem,12vw,8.5rem)] font-medium leading-none tracking-[-0.03em] text-paper">
            VBR<span className="text-lime">A</span>ND
          </p>
        ) : (
          // phones crop the viewfinder edges so the wordmark keeps its size
          <video
            ref={film}
            src="/video/loader.mp4"
            muted
            playsInline
            preload="auto"
            className="h-full w-full max-w-none object-contain portrait:h-auto portrait:w-[150vw]"
          />
        )}
      </div>
    </div>
  )
}
