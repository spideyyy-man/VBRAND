import * as THREE from 'three'

/**
 * The VBRAND signature A.
 *
 * A geometric letterform traced as a single closed outline: two tapering legs
 * converging at the apex with a deep inner V. Extruded with a small bevel so
 * the object catches light along its edges.
 */
export function makeAShape() {
  const s = new THREE.Shape()
  s.moveTo(-4.7, -7)
  s.lineTo(0, 7)
  s.lineTo(4.7, -7)
  s.lineTo(2.2, -7)
  s.lineTo(0, 0.4)
  s.lineTo(-2.2, -7)
  s.closePath()
  return s
}

export const A_DEPTH = 1.0
export const A_BEVEL = 0.06

export function makeAFrameGeometry() {
  const geo = new THREE.ExtrudeGeometry(makeAShape(), {
    depth: A_DEPTH,
    bevelEnabled: true,
    bevelThickness: A_BEVEL,
    bevelSize: A_BEVEL * 1.15,
    bevelSegments: 2,
    curveSegments: 1,
    steps: 1,
  })
  geo.center()
  geo.computeVertexNormals()
  return geo
}

/** Crossbar: sits inside the counter, recessed so it reads as inlaid. */
export function makeACrossbarGeometry() {
  const geo = new THREE.BoxGeometry(4.75, 1.24, A_DEPTH - 0.14, 1, 1, 1)
  geo.translate(0, -2.8, 0)
  return geo
}

/** Thin vertical gradient, generated once on the CPU. Keeps the bundle textural. */
export function makeGradientTexture(top: string, bottom: string, height = 256) {
  const canvas = document.createElement('canvas')
  canvas.width = 8
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const grad = ctx.createLinearGradient(0, 0, 0, height)
  grad.addColorStop(0, top)
  grad.addColorStop(1, bottom)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 8, height)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.minFilter = THREE.LinearFilter
  tex.magFilter = THREE.LinearFilter
  tex.generateMipmaps = false
  return tex
}

/** Deterministic pseudo-random so every reload composes the same scene. */
export function makeRandom(seed = 1) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
