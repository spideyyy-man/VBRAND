import { useEffect, useRef, type ReactNode } from 'react'

/**
 * One real shot per craft, with the overlay a crew would actually see on set.
 *
 * Overlays read `--bp` (0 → 1 across the craft's stretch of the pin), so they
 * play as you scroll and rewind when you scroll back. Only the craft on screen
 * plays its footage; the rest hold their poster frame.
 */

const Chips = ({ items, cls = '' }: { items: string[]; cls?: string }) => (
  <div className={`sv-chips ${cls}`}>
    {items.map((c, i) => (
      <span key={c} style={{ ['--i' as string]: i, ['--n' as string]: items.length }}>{c}</span>
    ))}
  </div>
)

const OVERLAY: Record<string, () => ReactNode> = {
  'brand-film': () => <Chips cls="sv-acts" items={['Act I · Setup', 'Act II · Turn', 'Act III · Payoff']} />,
  commercials: () => <Chips cls="sv-cuts" items={[':60', ':30', ':15', ':06']} />,
  social: () => (
    <>
      <span className="sv-916"><i>9:16 · Hook 0–3 s</i></span>
    </>
  ),
  documentary: () => (
    <p className="sv-lower">
      <b>The founder</b>
      <span>in their own words</span>
    </p>
  ),
  product: () => (
    <>
      <span className="sv-focus" />
      <p className="sv-note">Macro · 100 mm · f/2.8</p>
    </>
  ),
  motion: () => <Chips cls="sv-keys" items={['In', 'Ease', 'Hold', 'Out']} />,
  post: () => null,
  retainer: () => <Chips cls="sv-weeks" items={['W1', 'W2', 'W3', 'W4']} />,
}

export const SCENES: Record<string, { src: string; poster: string; label: string }> = {
  'brand-film': { src: '/video/hero.mp4', poster: '/img/crafts/hero.jpg', label: 'A brand film playing, its three acts marked as the scroll moves through them' },
  commercials: { src: '/video/crafts/watch.mp4', poster: '/img/crafts/watch.jpg', label: 'A watch commercial, cut from sixty seconds down to six' },
  social: { src: '/video/crafts/viewfinder.mp4', poster: '/img/crafts/viewfinder.jpg', label: 'A shot framed for a vertical feed, the first three seconds marked as the hook' },
  documentary: { src: '/video/signal.mp4', poster: '/img/crafts/signal.jpg', label: 'An interview subject at work, a name title sliding in' },
  product: { src: '/video/northbound.mp4', poster: '/img/crafts/northbound.jpg', label: 'A macro product shot of coffee being poured, focus brackets locking on' },
  motion: { src: '/video/luma.mp4', poster: '/img/crafts/luma.jpg', label: 'A design studio, keyframes lighting up along a motion track' },
  post: { src: '/video/groundwork.mp4', poster: '/img/crafts/groundwork.jpg', label: 'A landscape shot wiping from flat log footage to the finished grade' },
  retainer: { src: '/video/first-take.mp4', poster: '/img/crafts/first-take.jpg', label: 'A clapperboard on set, the weeks of a month filling with shoot days' },
}

export function ServiceScene({ id, on }: { id: string; on: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const s = SCENES[id]

  useEffect(() => {
    const vids = root.current?.querySelectorAll('video') ?? []
    const run = on && !matchMedia('(prefers-reduced-motion: reduce)').matches
    vids.forEach((el) => {
      if (!run) return el.pause()
      if (!el.getAttribute('src')) el.src = s.src
      el.currentTime = 0
      el.play().catch(() => {})
    })
  }, [on, s.src])

  return (
    <div ref={root} className="sv" data-k={id}>
      <div className="sv-frame">
        <video poster={s.poster} muted loop playsInline preload="none" className="sv-video" />
        {/* post: the same frame, flat as shot, wiped away by the scroll */}
        {/* the flat log side is a grade over the same footage: a second decoder halved the frame rate */}
        {id === 'post' && <i aria-hidden className="sv-log" />}
        {id === 'post' && <span className="sv-wipe"><i>Log</i><i>Graded</i></span>}
        <span className="sv-c sv-c--tl" />
        <span className="sv-c sv-c--tr" />
        <span className="sv-c sv-c--bl" />
        <span className="sv-c sv-c--br" />
        <p className="sv-rec"><i />REC <span>4K · 24p</span></p>
        {OVERLAY[id]()}
      </div>
    </div>
  )
}
