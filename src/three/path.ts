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
 * One continuous camera journey — 26 keys, one per scene, in DOM order.
 *
 * The route is a tour rather than a corridor: it moves through the opening,
 * loops back through the identity and strategy cluster, works outward through
 * the creative zones, and returns to the mark for the closing frame. Two keys
 * (work, before/after) sit inside the light DOM sections where the canvas is
 * faded out, which is where the camera relocates back to the studio side.
 */
export const CAM_KEYS: Key[] = [
  /* 0  the mark                 */ { pos: [3.4, 0.9, 21.5], tgt: [-2.8, 0.2, 0], fov: 34 },
  /* 1  through the counter      */ { pos: [0, -4.4, -10], tgt: [0, 0.2, -30], fov: 56 },
  /* 2  the crowded category     */ { pos: [7, 2.2, -16], tgt: [-2, 1.4, -26], fov: 46 },
  /* 3  the turn                 */ { pos: [0, 2.0, -26], tgt: [0, 1.6, -38], fov: 44 },
  /* 4  position — monoliths     */ { pos: [10, 4.5, -30], tgt: [-1, 3.0, -38], fov: 50 },
  /* 5  identity anatomy         */ { pos: [12, 2.8, -54], tgt: [16, 2.4, -60], fov: 42 },
  /* 6  perception               */ { pos: [6, 2.4, -56], tgt: [14, 2.0, -64], fov: 46 },
  /* 7  personal                 */ { pos: [-4, 2.6, -34], tgt: [-12, 2.0, -42], fov: 44 },
  /* 8  the signature            */ { pos: [-14, 2.2, -48], tgt: [-6, 2.0, -56], fov: 46 },
  /* 9  services                 */ { pos: [2, 3.0, -46], tgt: [11, 1.0, -52], fov: 44 },
  /* 10 positioning              */ { pos: [4, 2.4, -62], tgt: [11, 1.2, -52], fov: 42 },
  /* 11 audience                 */ { pos: [-12, 2.4, -96], tgt: [-16, 1.6, -104], fov: 46 },
  /* 12 blueprint                */ { pos: [-4, 2.6, -92], tgt: [4, 2.0, -100], fov: 44 },
  /* 13 execution                */ { pos: [0, 2.4, -72], tgt: [0, 2.0, -78], fov: 44 },
  /* 14 art direction            */ { pos: [-6, 2.6, -56], tgt: [0, 2.4, -62], fov: 48 },
  /* 15 content production       */ { pos: [3, 2.2, -72], tgt: [0, 2.0, -78], fov: 46 },
  /* 16 digital                  */ { pos: [-9, 1.4, -88], tgt: [-13, 0, -92], fov: 44 },
  /* 17 social                   */ { pos: [7, 2.2, -112], tgt: [10, 1.5, -120], fov: 44 },
  /* 18 distribution             */ { pos: [0, 2.6, -124], tgt: [0, 2.0, -132], fov: 46 },
  /* 19 engagement               */ { pos: [-8, 2.4, -128], tgt: [0, 2.0, -136], fov: 44 },
  /* 20 growth                   */ { pos: [4, 2.6, -132], tgt: [0, 2.0, -140], fov: 46 },
  /* 21 ecosystem                */ { pos: [0, 3.0, -150], tgt: [0, 2.2, -140], fov: 40 },
  /* 22 work (canvas hidden)     */ { pos: [16, 3.5, -22], tgt: [0, 1, 2], fov: 44 },
  /* 23 before/after (hidden)    */ { pos: [16, 3.5, -20], tgt: [0, 1, 2], fov: 44 },
  /* 24 studio                   */ { pos: [13, 3.0, -14], tgt: [0, 1, 2], fov: 44 },
  /* 25 closing frame            */ { pos: [0, 0.7, 16], tgt: [0, 0.3, 0], fov: 40 },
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

/** Number of scenes in the journey. */
export const ACT_COUNT = CAM_KEYS.length

/** Index of the final key — the camera rig clamps to this. */
export const LAST_ACT = CAM_KEYS.length - 1
