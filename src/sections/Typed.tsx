import { useEffect, useRef, useState } from 'react'

/**
 * Types its text out once it scrolls into view. The full text holds the space
 * (no layout shift) and is what screen readers get; the typing is decoration.
 */
export function Typed({ text, speed = 55, delay = 0, className = '', play }: { text: string; speed?: number; delay?: number; className?: string; /** when given, types on true and clears on false instead of waiting to be seen */ play?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(text.length)
    let raf = 0
    const type = () => {
      const t0 = performance.now() + delay
      const step = () => {
        const k = Math.min(text.length, Math.max(0, Math.floor((performance.now() - t0) / speed)))
        setN(k)
        if (k < text.length) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }
    if (play !== undefined) {
      if (play) type()
      else setN(0)
      return () => cancelAnimationFrame(raf)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        type()
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [text, speed, delay, play])

  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible">{text}</span>
      <span aria-hidden className="absolute inset-0">
        {text.slice(0, n)}
        <span className="type-caret" data-done={n >= text.length ? '1' : n === 0 ? 'wait' : ''} />
      </span>
    </span>
  )
}
