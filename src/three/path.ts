import * as THREE from 'three'

/**
 * Shared, mutable world state written by the scroll system and read inside
 * useFrame. Deliberately not React state: this updates every frame and must
 * never trigger a render.
 */
export const W = {
  /** continuous act position, e.g. 2.47 = between act 2 and act 3 */
  f: 0,
  /** pointer in normalised device coords, for slight camera parallax */
  px: 0,
  py: 0,
  reduce: false,
  tier: 'low' as 'low' | 'high',
}

type Key = {
  pos: [number, number, number]
  tgt: [number, number, number]
  fov: number
}

/**
 * One continuous camera journey. Keys are laid out so the path reads as a
 * single travelling shot: into the A, through its counter, out into the world,
 * along the capabilities, then back around to the mark for the closing frame.
 */
export const CAM_KEYS: Key[] = [
  /* the A                    */ { pos: [0, 0.8, 12.4], tgt: [0, 0.1, 0], fov: 38 },
  /* through the mark         */ { pos: [0, -4.6, -14], tgt: [0, -4.6, -44], fov: 56 },
  /* philosophy               */ { pos: [10, 4.5, -22], tgt: [-1, 3.0, -31], fov: 50 },
  /* personal branding        */ { pos: [0, 2.0, -32], tgt: [-12, 1.5, -40], fov: 46 },
  /* strategy                 */ { pos: [2, 3.0, -44], tgt: [11, 1.0, -52], fov: 44 },
  /* content                  */ { pos: [0, 2.2, -56], tgt: [0, 2.0, -66], fov: 48 },
  /* digital presence         */ { pos: [3, 1.0, -68], tgt: [-13, 0, -78], fov: 44 },
  /* growth                   */ { pos: [1, 1.5, -82], tgt: [9, 0, -92], fov: 46 },
  /* work (canvas covered)    */ { pos: [16, 3.5, -22], tgt: [0, 1, 2], fov: 44 },
  /* transformation (dimmed)  */ { pos: [16, 3.5, -20], tgt: [0, 1, 2], fov: 44 },
  /* studio                   */ { pos: [16, 3.5, -17], tgt: [0, 1, 2], fov: 46 },
  /* closing frame            */ { pos: [0, 0.6, 13.5], tgt: [0, 0.3, 0], fov: 40 },
]

const V = (a: [number, number, number]) => new THREE.Vector3(a[0], a[1], a[2])

function toCurve(list: [number, number, number][]) {
  return new THREE.CatmullRomCurve3(list.map(V), false, 'catmullrom', 0.35)
}

export const POS_CURVE = toCurve(CAM_KEYS.map((k) => k.pos))
export const TGT_CURVE = toCurve(CAM_KEYS.map((k) => k.tgt))

export function fovAt(f: number) {
  const i = Math.max(0, Math.min(CAM_KEYS.length - 2, Math.floor(f)))
  const t = THREE.MathUtils.clamp(f - i, 0, 1)
  return THREE.MathUtils.lerp(CAM_KEYS[i].fov, CAM_KEYS[i + 1].fov, t * t * (3 - 2 * t))
}
