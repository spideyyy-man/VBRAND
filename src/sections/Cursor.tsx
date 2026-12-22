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
    let mag: HTMLElement | null = null, mx = 0, my = 0
    // let go of a magnetic control with a short spring back instead of a snap
    const release = (m: HTMLElement) => {
      const from = m.style.translate
      m.style.translate = ''
      if (from) m.animate([{ translate: from }, { translate: '0px 0px' }], { duration: 450, easing: 'cubic-bezier(.16,1,.3,1)' })
    }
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
      const hotEl = next ? null : t?.closest<HTMLElement>('a, button, [role="tab"], input, textarea, select, label')
      el.dataset.hot = hotEl ? '1' : ''
      // magnetic: small controls pull the ring toward their centre and lean toward the pointer
      if (mag && mag !== hotEl) release(mag)
      mag = hotEl && hotEl.offsetWidth < 320 && !hotEl.matches('input, textarea, select') ? hotEl : null
      if (mag) {
        const b = mag.getBoundingClientRect()
        mx = b.left + b.width / 2
        my = b.top + b.height / 2
        mag.style.translate = `${((x - mx) * 0.18).toFixed(1)}px ${((y - my) * 0.18).toFixed(1)}px`
      }
      const zone = t?.closest<HTMLElement>('[data-zone], [data-act]')
      el.dataset.over = zone?.dataset.zone ?? zone?.dataset.act ?? ''
      el.style.opacity = '1'
      if (dot.current) {
        dot.current.style.opacity = '1'
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
    }
    const leave = () => {
      if (mag) release(mag)
      mag = null
      el.style.opacity = '0'
      if (dot.current) dot.current.style.opacity = '0'
    }
    const tick = () => {
      // critically damped trail: the ring settles on the pointer without overshooting
      const tx = mag ? x + (mx - x) * 0.5 : x
      const ty = mag ? y + (my - y) * 0.5 : y
      cx += (tx - cx) * 0.14
      cy += (ty - cy) * 0.14
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(tick)
    return () => {
      if (mag) mag.style.translate = ''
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
