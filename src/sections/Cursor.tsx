import { useEffect, useRef } from 'react'

/**
 * Cursor follower: a dot that sits on the pointer and a hairline ring that
 * trails it, both inverting whatever is under them. The ring takes the shape of
 * the section (a viewfinder over the film sections), swells over anything
 * clickable and opens into a label over films ("Play") or data-cursor="…".
 * The native cursor stays visible, so nothing is lost for precision or
 * accessibility. Fine pointers only; skipped under reduced motion.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0, text = ''
    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      const t = e.target as Element | null
      const tagged = t?.closest<HTMLElement>('[data-cursor]')
      const next = tagged?.dataset.cursor ?? (t?.closest('video') ? 'Play' : '')
      if (next !== text && label.current) {
        text = next
        label.current.textContent = next
        el.dataset.open = next ? '1' : ''
      }
      el.dataset.hot = !next && t?.closest('a, button, [role="tab"], input, textarea, select, label') ? '1' : ''
      const zone = t?.closest<HTMLElement>('[data-zone], [data-act]')
      el.dataset.act = zone?.dataset.zone ?? zone?.dataset.act ?? ''
      el.style.opacity = '1'
      if (dot.current) {
        dot.current.style.opacity = '1'
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
    }
    const leave = () => {
      el.style.opacity = '0'
      if (dot.current) dot.current.style.opacity = '0'
    }
    const tick = () => {
      // critically damped trail: the ring settles on the pointer without overshooting
      cx += (x - cx) * 0.14
      cy += (y - cy) * 0.14
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(tick)
    return () => {
      removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={ref} aria-hidden className="cursor-follow" style={{ opacity: 0 }}>
        <span ref={label} className="cursor-follow__label" />
      </div>
      <div ref={dot} aria-hidden className="cursor-dot" style={{ opacity: 0 }} />
    </>
  )
}
