export type IrisParts = {
  svg: SVGSVGElement | null
  iris: SVGPathElement | null
  blades: SVGPathElement | null
  ring: SVGPathElement | null
}

/**
 * A six-blade aperture over the viewport, shared by the scene cuts.
 * open: 0 shut … 1 clear (anything outside 0–0.985 hides it); rot turns the blades.
 */
export function drawIris({ svg, iris, blades, ring }: IrisParts, open: number, rot: number) {
  if (!svg || !iris || !blades || !ring) return
  if (open < 0 || open > 0.985) {
    svg.style.visibility = 'hidden'
    return
  }
  svg.style.visibility = 'visible'
  const w = innerWidth, vh = innerHeight, cx = w / 2, cy = vh / 2
  const r = (open * Math.hypot(w, vh)) / 2 / 0.866
  const v = Array.from({ length: 6 }, (_, k) => {
    const a = rot + (k * Math.PI) / 3
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]
  })
  const hex = `M${v.map((pt) => pt.map((c) => c.toFixed(1)).join(' ')).join('L')}Z`
  iris.setAttribute('d', `M0 0H${w}V${vh}H0Z${hex}`)
  ring.setAttribute('d', hex)
  ring.style.opacity = String(0.8 * (1 - open))
  // blade edges run on past each corner, like the leaves of a real iris
  const len = r * 0.9 + 60
  blades.setAttribute(
    'd',
    v
      .map((pt, k) => {
        const pr = v[(k + 5) % 6]
        const dx = pt[0] - pr[0], dy = pt[1] - pr[1]
        const dl = Math.hypot(dx, dy) || 1
        return `M${pt[0].toFixed(1)} ${pt[1].toFixed(1)}L${(pt[0] + (dx / dl) * len).toFixed(1)} ${(pt[1] + (dy / dl) * len).toFixed(1)}`
      })
      .join(''),
  )
}

/**
 * The other cut: a focal-plane shutter. Two curtains close from top and bottom, meet in a
 * thin lit seam, and part again. Same parts and contract as drawIris, so a cut can swap.
 */
export function drawShutter({ svg, iris, blades, ring }: IrisParts, open: number) {
  if (!svg || !iris || !blades || !ring) return
  if (open < 0 || open > 0.985) {
    svg.style.visibility = 'hidden'
    return
  }
  svg.style.visibility = 'visible'
  const w = innerWidth, vh = innerHeight
  const h = ((1 - open) * vh) / 2 // each curtain's depth
  const a = h.toFixed(1), b = (vh - h).toFixed(1)
  iris.setAttribute('d', `M0 0H${w}V${a}H0Z M0 ${b}H${w}V${vh}H0Z`)
  blades.setAttribute('d', `M0 ${a}H${w}M0 ${b}H${w}`)
  ring.setAttribute('d', `M0 ${(vh / 2).toFixed(1)}H${w}`) // the seam lights as the curtains meet
  ring.style.opacity = String(0.8 * (1 - open) ** 3)
}
