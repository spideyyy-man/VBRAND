import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { CAM_KEYS, W } from './path'

/**
 * Shared stage kit.
 *
 * Every scene environment is a `Stage`: it is anchored relative to the camera
 * key for its act (so re-framing a camera key re-frames its environment) and it
 * is only rendered while the act is nearby. That keeps the world meaningful at
 * each scene without paying for 26 environments at once.
 *
 * Nothing here uses React state for continuous motion — all per-frame values
 * come from `W.f`, which the scroll store writes and `CameraRig` damps.
 */

const V = new THREE.Vector3()
const T = new THREE.Vector3()
const RIGHT = new THREE.Vector3()
const UP = new THREE.Vector3(0, 1, 0)
const FWD = new THREE.Vector3()

/**
 * Anchor for a stage: the camera key's target plus an offset expressed in the
 * camera's own frame. `right` is screen-right, `up` is screen-up, `forward`
 * pushes the stage away from the camera (a wall behind the subject).
 */
export function anchorFor(act: number, right = 0, up = 0, forward = 0) {
  const key = CAM_KEYS[Math.max(0, Math.min(CAM_KEYS.length - 1, act))]
  V.set(key.pos[0], key.pos[1], key.pos[2])
  T.set(key.tgt[0], key.tgt[1], key.tgt[2])
  FWD.copy(T).sub(V).normalize()
  RIGHT.copy(FWD).cross(UP).normalize()
  const pos = T.clone()
    .addScaledVector(RIGHT, right)
    .addScaledVector(UP, up)
    .addScaledVector(FWD, forward)
  // Face the camera so plates, frames and panels read as surfaces.
  const yaw = Math.atan2(V.x - pos.x, V.z - pos.z)
  return { pos, yaw, key }
}

/** Distance of the current damped act from a scene index, 0..1 inside `span`. */
export function stageEase(act: number, span: number) {
  const d = Math.abs(W.f - act)
  if (d >= span) return 0
  const t = 1 - d / span
  return t * t * (3 - 2 * t)
}

export function useStageEase(act: number, span = 1) {
  return () => stageEase(act, span)
}

type StageProps = {
  act: number
  /**
   * How far either side of the act the stage stays mounted. The default is
   * deliberately tight: an environment must be gone before the camera is
   * halfway to the next scene, or it bleeds into that scene's content —
   * exactly the "geometry crossing the copy" failure the reconstruction
   * exists to remove. Widen only for stages that own two adjacent acts.
   */
  span?: number
  right?: number
  up?: number
  forward?: number
  /** entrance lift in world units, applied while the stage is off-centre */
  lift?: number
  children: ReactNode
  /** extra yaw in radians, applied on top of the camera-facing yaw */
  yaw?: number
}

export function Stage({
  act,
  span = 0.55,
  right = 0,
  up = 0,
  forward = 0,
  lift = 1.1,
  yaw = 0,
  children,
}: StageProps) {
  const anchor = useMemo(() => anchorFor(act, right, up, forward), [act, right, up, forward])
  const outer = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Group>(null)

  useFrame(() => {
    const g = outer.current
    const m = inner.current
    if (!g || !m) return
    const e = stageEase(act, span)
    g.visible = e > 0.001
    if (!g.visible) return
    const off = 1 - e
    m.position.y = off * lift
    m.scale.setScalar(0.93 + 0.07 * e)
    if (!W.reduce) {
      const t = performance.now() * 0.001
      m.rotation.z = Math.sin(t * 0.09 + act) * 0.004 * e
    } else {
      m.rotation.z = 0
    }
  })

  return (
    <group ref={outer} name={`stage-${act}`} position={anchor.pos} rotation={[0, anchor.yaw + yaw, 0]}>
      <group ref={inner}>{children}</group>
    </group>
  )
}

/** A stage fixed in world space (used for the mark, studio and closing). */
export function ActGroup({
  act,
  span = 0.55,
  lift = 0.9,
  children,
  position = [0, 0, 0],
}: {
  act: number
  span?: number
  lift?: number
  children: ReactNode
  position?: [number, number, number]
}) {
  const outer = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Group>(null)

  useFrame(() => {
    const g = outer.current
    const m = inner.current
    if (!g || !m) return
    const e = stageEase(act, span)
    g.visible = e > 0.001
    if (!g.visible) return
    const off = 1 - e
    m.position.y = off * lift
    m.scale.setScalar(0.94 + 0.06 * e)
    m.rotation.z = W.reduce ? 0 : Math.sin(performance.now() * 0.0003 + act) * 0.003
  })

  return (
    <group ref={outer} position={position}>
      <group ref={inner}>{children}</group>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Shared geometries and materials                                     */
/* ------------------------------------------------------------------ */

type Kit = ReturnType<typeof buildKit>

function buildKit() {
  return {
    plane: new THREE.PlaneGeometry(1, 1),
    box: new THREE.BoxGeometry(1, 1, 1),
    sphere: new THREE.SphereGeometry(1, 14, 10),
    ring: new THREE.RingGeometry(0.86, 1, 64),
    mats: {
      steel: new THREE.MeshStandardMaterial({
        color: '#1b1b1b',
        metalness: 0.72,
        roughness: 0.42,
      }),
      graphite: new THREE.MeshStandardMaterial({
        color: '#2a2a2a',
        metalness: 0.35,
        roughness: 0.66,
      }),
      paper: new THREE.MeshStandardMaterial({
        color: '#f5f3ef',
        metalness: 0.08,
        roughness: 0.72,
      }),
      silver: new THREE.MeshStandardMaterial({
        color: '#a8a8a8',
        metalness: 0.5,
        roughness: 0.5,
      }),
      lime: new THREE.MeshStandardMaterial({
        color: '#c6ff3d',
        emissive: new THREE.Color('#c6ff3d'),
        emissiveIntensity: 0.7,
        toneMapped: false,
        roughness: 0.5,
      }),
      glow: new THREE.MeshBasicMaterial({
        color: '#c6ff3d',
        transparent: true,
        opacity: 0.35,
        toneMapped: false,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      ink: new THREE.MeshStandardMaterial({
        color: '#101010',
        metalness: 0.4,
        roughness: 0.7,
      }),
    },
    line: (color: string, opacity: number) =>
      new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
  }
}

let cachedKit: Kit | null = null

/** One shared kit for the whole world — geometry and materials are reused. */
export function useKit() {
  return useMemo(() => (cachedKit ??= buildKit()), [])
}

/** Dispose the shared kit on hot reload / unmount of the whole world. */
export function useKitDispose() {
  useEffect(() => {
    return () => {
      if (!cachedKit) return
      Object.values(cachedKit.mats).forEach((m) => m.dispose())
      cachedKit.plane.dispose()
      cachedKit.box.dispose()
      cachedKit.sphere.dispose()
      cachedKit.ring.dispose()
      cachedKit = null
    }
  }, [])
}

/** A plate in the XY plane, scaled to width/height, with an optional rim. */
export function Plate({
  w,
  h,
  mat,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  rim,
  rimOpacity = 0.35,
  children,
}: {
  w: number
  h: number
  mat: THREE.Material
  position?: [number, number, number]
  rotation?: [number, number, number]
  rim?: string
  rimOpacity?: number
  children?: ReactNode
}) {
  const kit = useKit()
  const edge = useMemo(() => {
    const g = new THREE.PlaneGeometry(w, h)
    const e = new THREE.EdgesGeometry(g)
    g.dispose()
    return e
  }, [w, h])
  const line = useMemo(() => kit.line(rim ?? '#c6ff3d', rimOpacity), [kit, rim, rimOpacity])
  useEffect(() => () => (edge.dispose(), line.dispose()), [edge, line])

  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={kit.plane} material={mat} scale={[w, h, 1]} />
      {rim && <lineSegments geometry={edge} material={line} />}
      {children}
    </group>
  )
}

/** A thin box used as a bar, rail or rule. */
export function Bar({
  w,
  h,
  d,
  mat,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: {
  w: number
  h: number
  d: number
  mat: THREE.Material
  position?: [number, number, number]
  rotation?: [number, number, number]
}) {
  const kit = useKit()
  return (
    <mesh
      geometry={kit.box}
      material={mat}
      position={position}
      rotation={rotation}
      scale={[w, h, d]}
    />
  )
}

/**
 * A slow drifting group — the only ambient motion shared by environments.
 * Gated by reduced motion so the resolved state is completely still.
 */
export function useDrift(amount = 0.06, speed = 0.14, seed = 0) {
  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    const g = group.current
    if (!g) return
    if (W.reduce) {
      g.position.y = 0
      g.rotation.z = 0
      return
    }
    const t = state.clock.elapsedTime * speed + seed
    g.position.y = Math.sin(t) * amount
    g.rotation.z = Math.sin(t * 0.61) * amount * 0.05
  })
  return group
}

/* ------------------------------------------------------------------ */
/* Film screens: footage playing inside the world                       */
/* ------------------------------------------------------------------ */

type Film = { video: HTMLVideoElement; tex: THREE.VideoTexture; seen: number }
const films = new Map<string, Film>()

/** One <video> and one texture per file, however many screens show it. */
function film(src: string): Film {
  let f = films.get(src)
  if (!f) {
    const video = document.createElement('video')
    Object.assign(video, { src, muted: true, loop: true, playsInline: true, preload: 'auto', crossOrigin: 'anonymous' })
    const tex = new THREE.VideoTexture(video)
    tex.colorSpace = THREE.SRGBColorSpace
    f = { video, tex, seen: 0 }
    films.set(src, f)
  }
  return f
}

/**
 * A plane that plays a muted 16:9 loop, cropped to fill w×h like object-fit: cover.
 * It decodes only while its act is on screen; under reduced motion it stays a plain plate.
 */
export function Screen({
  src,
  act,
  span = 1.15,
  w,
  h,
  position = [0, 0, 0],
  rim,
  rimOpacity = 0.35,
  dim = 0.7,
}: {
  src: string
  act: number
  span?: number
  w: number
  h: number
  position?: [number, number, number]
  rim?: string
  rimOpacity?: number
  /** footage brightness: it sits behind copy, so it never plays at full level */
  dim?: number
}) {
  const kit = useKit()
  const f = useMemo(() => film(src), [src])
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(w, h)
    const a = w / h / (16 / 9)
    // shrink the sampled UV window on the long axis so the footage covers without stretching
    const su = a > 1 ? 1 : a
    const sv = a > 1 ? 1 / a : 1
    const uv = g.attributes.uv as THREE.BufferAttribute
    for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + (uv.getX(i) - 0.5) * su, 0.5 + (uv.getY(i) - 0.5) * sv)
    return g
  }, [w, h])
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: f.tex, toneMapped: false, color: new THREE.Color().setScalar(dim) }), [f, dim])
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat])

  useFrame(() => {
    if (W.reduce) return
    const now = performance.now()
    if (stageEase(act, span) > 0) {
      f.seen = now
      if (f.video.paused) f.video.play().catch(() => {})
    } else if (!f.video.paused && now - f.seen > 400) {
      f.video.pause()
    }
  })

  if (W.reduce) return <Plate w={w} h={h} mat={kit.mats.graphite} position={position} rim={rim} rimOpacity={rimOpacity} />
  return (
    <group position={position}>
      <mesh geometry={geo} material={mat} />
      {rim && <Plate w={w} h={h} mat={kit.mats.ink} position={[0, 0, -0.02]} rim={rim} rimOpacity={rimOpacity} />}
    </group>
  )
}
