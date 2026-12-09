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
 * One continuous camera journey, one key per scene (13 total).
 *
 * The hero frame is deliberately off-axis: the mark sits in the right half so
 * the headline has clean space, then the camera recentres as it dives through
 * the counter. Keys 9–10 are covered by the light portfolio section, which is
 * where the cut back to the studio happens.
 */
export const CAM_KEYS: Key[] = [
  /* 0  the A                     */ { pos: [3.4, 0.9, 21.5], tgt: [-2.8, 0.2, 0], fov: 34 },
  /* 1  through the counter       */ { pos: [0, -4.4, -10], tgt: [0, 0.2, -30], fov: 56 },
  /* 2  philosophy                */ { pos: [10, 4.5, -22], tgt: [-1, 3.0, -31], fov: 50 },
  /* 3  personal branding         */ { pos: [0, 2.0, -32], tgt: [-12, 1.5, -40], fov: 46 },
  /* 4  brand strategy            */ { pos: [2, 3.0, -44], tgt: [11, 1.0, -52], fov: 44 },
  /* 5  creative direction        */ { pos: [-6, 2.9, -55], tgt: [0, 2.4, -62], fov: 48 },
  /* 6  content production        */ { pos: [0, 2.2, -72], tgt: [0, 2.0, -84], fov: 48 },
  /* 7  digital presence          */ { pos: [3, 1.0, -88], tgt: [-13, 0, -96], fov: 44 },
  /* 8  marketing & growth        */ { pos: [1, 1.5, -102], tgt: [9, 0, -112], fov: 46 },
  /* 9  work (canvas covered)     */ { pos: [16, 3.5, -22], tgt: [0, 1, 2], fov: 44 },
  /* 10 transformation (covered)  */ { pos: [16, 3.5, -20], tgt: [0, 1, 2], fov: 44 },
  /* 11 studio                    */ { pos: [16, 3.5, -17], tgt: [0, 1, 2], fov: 46 },
  /* 12 closing frame             */ { pos: [0, 0.7, 16], tgt: [0, 0.3, 0], fov: 40 },
]

const V = (a: [number, number, number]) => new THREE.Vector3(a[0], a[1], a[2])

function toCurve(list: [number, number, number][]) {
  return new THREE.CatmullRomCurve3(list.map(V), false, 'catmullrom', 0.35)
}

export const POS_CURVE = toCurve(CAM_KEYS.map((k) => k.pos))
export const TGT_CURVE = toCurve(CAM_KEYS.map((k) => k.tgt))

/** Smooth C1 fov interpolation so zooms never snap. */
export function fovAt(f: number) {
  const i = Math.max(0, Math.min(CAM_KEYS.length - 2, Math.floor(f)))
  const t = THREE.MathUtils.clamp(f - i, 0, 1)
  const s = t * t * (3 - 2 * t)
  return THREE.MathUtils.lerp(CAM_KEYS[i].fov, CAM_KEYS[i + 1].fov, s)
}

export const LAST_ACT = CAM_KEYS.length - 1
