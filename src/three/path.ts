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
  /** the opening work light, 0 (dark) to 1 (caught); Post drives exposure from it */
  light: 0,
  /** premise pin progress (0..1 over its beats, <0 before), its board's screen rect [left, top, w, h] in px, and the storm's zoom blur */
  premise: -1,
  board: [0, 0, 0, 0] as [number, number, number, number],
  zoom: 0,
  /** a rack focus a stage can pull: distance to hold focus at, and how much it overrides the cursor (0..1) */
  hold: 0,
  /** a whip pan in progress (0..1): Post smears the world sideways */
  whip: 0,
  /** position pin progress, its pass and pass progress, and its board's screen rect */
  pos: { t: -1, step: -1, bp: 0 },
  pf: [0, 0, 0, 0] as [number, number, number, number],
  /** services pin progress (raw, <0 before), where the camera is along the eight sets (2.4 = craning from set 2 to 3), whether the pin holds the screen; and its frame's screen rect */
  svc: { t: -1, c: 0, live: false },
  sf: [0, 0, 0, 0] as [number, number, number, number],
  holdK: 0,
  tier: 'low' as 'low' | 'high',
}

type Key = {
  pos: [number, number, number]
  tgt: [number, number, number]
  fov: number
}

/**
 * The full 26-key route the world was authored against. Stages keep their
 * framing relative to these keys; KEEP picks the scenes the page still has.
 *
 * The route is a tour rather than a corridor: it moves through the opening,
 * loops back through the identity and strategy cluster, works outward through
 * the creative zones, and returns to the mark for the closing frame. Two keys
 * (work, before/after) sit inside the light DOM sections where the canvas is
 * faded out, which is where the camera relocates back to the studio side.
 */
const ALL_KEYS: Key[] = [
  /* 0  the stage, from the floor */ { pos: [0, -1.5, 34], tgt: [0, 1.2, 0], fov: 30 },
  /* 1  at the glass             */ { pos: [0, 0, 5.4], tgt: [0, 0, -30], fov: 52 }, // just ahead of the front element (z 4.5)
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
  /* 24 studio                   */ { pos: [13, 3.0, -14], tgt: [4.3, 1, 5.5], fov: 44 }, // mark sits right of the copy
  /* 25 closing frame            */ { pos: [0, 0.7, 16], tgt: [0, 0.3, 0], fov: 40 },
]

/** Original key per DOM act, in DOM order: hero, enter, premise, position, services, craft, formats, work, studio, closing. */
const KEEP = [0, 1, 2, 4, 9, 14, 15, 22, 24, 25]

/** One continuous camera journey — one key per scene still on the page. */
export const CAM_KEYS: Key[] = KEEP.map((i) => ALL_KEYS[i])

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
