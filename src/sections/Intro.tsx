import { useEffect, useState } from 'react'
import { SignatureMark } from '../brand/SignatureMark'

/**
 * Short opening curtain. It never blocks the site for longer than a moment,
 * and any click or key press skips it.
 */
export function Intro({ onBoot, onFinish }: { onBoot: () => void; onFinish: () => void }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hold = reduce ? 100 : 380
    const exit = reduce ? 160 : 320

    let bootTimer = window.setTimeout(() => {
      setLeaving(true)
      document.body.style.overflow = prev
      onBoot()
    }, hold)
    const finishTimer = window.setTimeout(onFinish, hold + exit)

    const skip = () => {
      window.clearTimeout(bootTimer)
      window.clearTimeout(finishTimer)
      setLeaving(true)
      document.body.style.overflow = prev
      onBoot()
      window.setTimeout(onFinish, 260)
    }

    window.addEventListener('pointerdown', skip, { once: true })
    window.addEventListener('keydown', skip, { once: true })

    return () => {
      window.clearTimeout(bootTimer)
      window.clearTimeout(finishTimer)
      window.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
      document.body.style.overflow = prev
    }
  }, [onBoot, onFinish])

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian transition-[clip-path,opacity] duration-[320ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
      style={{
        clipPath: leaving ? 'inset(0 0 100% 0)' : 'inset(0 0 0 0)',
        opacity: leaving ? 0.4 : 1,
      }}
    >
      <div className="flex flex-col items-center gap-6">
        <SignatureMark className="h-12 w-12" />
        <div className="h-px w-[180px] overflow-hidden bg-paper/15">
          <div
            className="h-full bg-lime"
            style={{
              width: '100%',
              transformOrigin: 'left',
              animation: 'introLine 1.1s cubic-bezier(0.65,0,0.35,1) forwards',
            }}
          />
        </div>
        <p className="label text-paper/55">VBRAND — creative studio</p>
      </div>
      <style>{`@keyframes introLine { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </div>
  )
}
