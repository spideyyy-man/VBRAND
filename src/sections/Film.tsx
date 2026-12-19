import { useEffect, useRef, useState } from 'react'
import { lenis } from '../lib/scroll'

/**
 * Footage slots.
 *
 * Drop MP4s into public/video/ and they play; a missing file falls back to the still
 * with a "pending" label. Current files are placeholder stock — see public/video/README.txt.
 */

type FilmProps = { src: string; poster?: string; alt: string; className?: string }

/** Inline film: muted loop when the file exists, the still + a "pending" label when it does not. */
export function Film({ src, poster, alt, className = '' }: FilmProps) {
  const [missing, setMissing] = useState(false)
  const ref = useRef<HTMLVideoElement>(null)

  /* nothing downloads until the film is near the screen, and it pauses once it leaves */
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // loads a little ahead, but only rolls while it holds the centre (two films rolling at once halve the frame rate)
    const load = new IntersectionObserver(([e]) => e.isIntersecting && !v.getAttribute('src') && (v.src = src), { rootMargin: '300px 0px' })
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return v.pause()
      if (!v.getAttribute('src')) v.src = src
      if (!still) v.play().catch(() => {})
    }, { rootMargin: '-50% 0px -50% 0px' }) // rolls only while it holds the centre line, like the pinned sections' footage
    load.observe(v)
    io.observe(v)
    return () => {
      load.disconnect()
      io.disconnect()
    }
  }, [src])
  if (missing) {
    return (
      <div className={`relative overflow-hidden bg-ink ${className}`}>
        {poster && <img src={poster} alt={alt} className="h-full w-full object-cover opacity-70" loading="lazy" decoding="async" />}
        <p className="label absolute bottom-4 left-4 bg-ink/80 px-2 py-1 text-paper/82">Film pending — still shown</p>
      </div>
    )
  }
  return (
    <video
      ref={ref}
      className={`bg-ink object-cover ${className}`}
      poster={poster}
      aria-label={alt}
      muted
      loop
      playsInline
      preload="none"
      onError={() => setMissing(true)}
    />
  )
}

/** "Play reel" button + modal player. Native <dialog> gives focus trap and Esc for free. */
export function ReelButton({ className = '' }: { className?: string }) {
  const dlg = useRef<HTMLDialogElement>(null)
  const vid = useRef<HTMLVideoElement>(null)
  const [missing, setMissing] = useState(false)

  const close = () => {
    vid.current?.pause()
    dlg.current?.close()
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          dlg.current?.showModal()
          lenis?.stop()
          vid.current?.play().catch(() => {})
        }}
        className={className}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
          <path d="M2 1l9 5-9 5z" fill="currentColor" />
        </svg>
        Play showreel
      </button>
      <dialog
        ref={dlg}
        data-lenis-prevent
        aria-label="VBRAND showreel"
        onClose={() => {
          vid.current?.pause()
          lenis?.start()
        }}
        onClick={(e) => e.target === dlg.current && close()}
        className="w-[min(92vw,1280px)] bg-transparent p-0 backdrop:bg-ink/90"
      >
        <div className="relative aspect-video w-full bg-ink">
          {missing ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
              <p className="display-sm text-paper">Showreel in the edit.</p>
              <p className="max-w-[44ch] text-[0.92rem] leading-relaxed text-paper/68">
                We will not fill this with stock footage and call it ours. Ask for recent cuts and we will send them directly.
              </p>
            </div>
          ) : (
            <video
              ref={vid}
              className="h-full w-full"
              src="/video/reel.mp4"
              controls
              playsInline
              preload="metadata"
              onError={() => setMissing(true)}
            />
          )}
          <button type="button" onClick={close} className="label absolute right-3 top-3 bg-ink/80 px-3 py-2 text-paper">
            Close
          </button>
        </div>
      </dialog>
    </>
  )
}
