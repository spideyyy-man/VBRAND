import { useEffect, useRef } from 'react'
import { onScroll } from '../lib/scroll'

/**
 * The operator's monitor: frame lines at the edges of the screen, the REC
 * light, a timecode that runs with the scroll (the page is a three-minute film
 * at 24 fps) and the camera's settings. Decorative: hidden from assistive tech,
 * never takes a click.
 */
export function Viewfinder() {
  const tc = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let last = ''
    return onScroll((s) => {
      const f = Math.floor(s.p * 180 * 24)
      const code = `${String(Math.floor(f / 86400)).padStart(2, '0')}:${String(Math.floor(f / 1440) % 60).padStart(2, '0')}:${String(Math.floor(f / 24) % 60).padStart(2, '0')}:${String(f % 24).padStart(2, '0')}`
      if (code !== last && tc.current) tc.current.textContent = last = code
    })
  }, [])

  const corner = 'absolute h-7 w-7 border-paper/45'
  return (
    <div aria-hidden className="viewfinder pointer-events-none fixed inset-0 z-[40] hidden md:block">
      <span className={`${corner} left-4 top-4 border-l border-t`} />
      <span className={`${corner} right-4 top-4 border-r border-t`} />
      <span className={`${corner} bottom-4 left-4 border-b border-l`} />
      <span className={`${corner} bottom-4 right-4 border-b border-r`} />
      {/* centre mark */}
      <span className="absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-paper/25" />
      <span className="absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-paper/25" />

      <p className="label absolute right-[18px] top-1/2 origin-center -translate-y-1/2 translate-x-1/2 rotate-90 whitespace-nowrap text-[0.58rem] text-paper/45">
        24 FPS &nbsp;·&nbsp; 180° &nbsp;·&nbsp; ISO 800 &nbsp;·&nbsp; T2.1 &nbsp;·&nbsp; 35MM &nbsp;·&nbsp; 2.39:1
      </p>
      {/* the edges are the one place no section puts copy */}
      <p className="label absolute left-[18px] top-1/2 flex origin-center -translate-x-1/2 -translate-y-1/2 -rotate-90 items-center gap-3 whitespace-nowrap text-[0.58rem] text-paper/45">
        <span className="vf-rec inline-block h-[6px] w-[6px] rounded-full bg-[#ff3b2f]" />
        <span className="text-paper/75">REC</span>
        <span ref={tc} className="tabular-nums text-paper/90">00:00:00:00</span>
        &nbsp;·&nbsp; A-CAM &nbsp;·&nbsp; FOCUS FOLLOWS CURSOR
      </p>
    </div>
  )
}
