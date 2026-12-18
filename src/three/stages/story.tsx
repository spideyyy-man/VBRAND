import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Bar, Plate, Stage, stageEase, useKit } from '../kit'
import { W } from '../path'
import { makeGradientTexture, makeRandom } from '../geometry'
import { PICKS } from '../picks'

/**
 * S02–S09: the scenes that carry the argument.
 *
 * Each stage is anchored to its camera key through `Stage` (see
 * `kit.anchorFor`), so the composition is framed by the camera rather than by
 * absolute world coordinates, and it is only visible while its act is on
 * screen. Those two rules are what stop one scene's geometry crossing another
 * scene's type.
 */

const LIME = '#c6ff3d'
const PAPER = '#f5f3ef'

/* ------------------------------------------------------------------ */
/* S02 — the crowded category: competing messages, held to the right    */
/* ------------------------------------------------------------------ */

export function ProblemStage() {
  const kit = useKit()
  const group = useRef<THREE.Group>(null)

  const cards = useMemo(() => {
    const rnd = makeRandom(17)
    return Array.from({ length: W.tier === 'high' ? 18 : 11 }, (_, i) => ({
      p: [
        (rnd() - 0.5) * 9.6,
        (rnd() - 0.5) * 7 + 1.2,
        (rnd() - 0.5) * 8,
      ] as [number, number, number],
      r: [(rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.9, (rnd() - 0.5) * 0.5] as [number, number, number],
      s: [0.9 + rnd() * 2.6, 0.55 + rnd() * 1.5] as [number, number],
      accent: i % 6 === 0,
      i,
    }))
  }, [])

  useFrame((state) => {
    const g = group.current
    if (!g || W.reduce) return
    const t = state.clock.elapsedTime
    const spread = 1 + stageEase(2, 1) * 0.06
    g.children.forEach((c, i) => {
      c.position.y = cards[i].p[1] + Math.sin(t * 0.2 + i) * 0.12
      c.rotation.z = cards[i].r[2] + Math.sin(t * 0.14 + i) * 0.02
      c.scale.setScalar(spread)
    })
  })

  return (
    <Stage act={2} right={8.2} forward={7.5} lift={1.4}>
      <group ref={group}>
        {cards.map((c) => (
          <group key={c.i} position={c.p} rotation={c.r}>
            <Plate
              w={c.s[0]}
              h={c.s[1]}
              mat={c.accent ? kit.mats.paper : kit.mats.graphite}
              rim={c.accent ? LIME : PAPER}
              rimOpacity={c.accent ? 0.22 : 0.07}
            />
          </group>
        ))}
      </group>
    </Stage>
  )
}

/* ------------------------------------------------------------------ */
/* S03 — transformation: scattered dots resolve into one grid          */
/* ------------------------------------------------------------------ */

export function TransformationStage() {
  const kit = useKit()
  const inst = useRef<THREE.InstancedMesh>(null)
  const N = W.tier === 'high' ? 220 : 110
  const COLS = 22
  const ROWS = 10

  const data = useMemo(() => {
    const rnd = makeRandom(41)
    const grid: [number, number, number][] = []
    const scatter: [number, number, number][] = []
    for (let i = 0; i < N; i++) {
      const col = i % COLS
      const row = Math.floor(i / COLS)
      grid.push([(col - (COLS - 1) / 2) * 0.62, ((ROWS - 1) / 2 - row) * 0.62, 0])
      const a = rnd() * Math.PI * 2
      const r = 1.2 + rnd() * 7.2
      scatter.push([Math.cos(a) * r, (rnd() - 0.5) * 7, (rnd() - 0.5) * 5])
    }
    return { grid, scatter }
  }, [N])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame(() => {
    const m = inst.current
    if (!m) return
    // Align as the visitor arrives at the turn, and keep it aligned through S04.
    const raw = THREE.MathUtils.clamp((W.f - 2.28) / 0.95, 0, 1)
    const p = W.reduce ? 1 : raw * raw * (3 - 2 * raw)
    for (let i = 0; i < N; i++) {
      const g = data.grid[i]
      const s = data.scatter[i]
      dummy.position.set(
        s[0] + (g[0] - s[0]) * p,
        s[1] + (g[1] - s[1]) * p,
        s[2] + (g[2] - s[2]) * p,
      )
      dummy.scale.setScalar(0.055 + p * 0.02)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    }
    m.instanceMatrix.needsUpdate = true
  })

  return (
    <Stage act={3} right={2.4} forward={4.5} lift={1.2}>
      <group position={[0, 0.6, 0]}>
        <instancedMesh ref={inst} args={[kit.sphere, kit.mats.paper, N]} frustumCulled={false} />
        {/* one lime rule through the settled grid */}
        <Bar w={13.2} h={0.03} d={0.03} mat={kit.mats.lime} position={[0, 0.02, 0.3]} />
        <Plate w={14.6} h={7.2} mat={kit.mats.ink} rim={LIME} rimOpacity={0.08} position={[0, 0, -0.6]} />
      </group>
    </Stage>
  )
}

/* ------------------------------------------------------------------ */
/* S04 — position: three monoliths, three decisions                    */
/* ------------------------------------------------------------------ */

export function PositionStage() {
  const kit = useKit()
  const group = useRef<THREE.Group>(null)

  const specs = useMemo(
    () => [
      // clustered in the gutter between the two text columns so no monolith crosses copy
      { x: 1.4, h: 9.5, w: 0.7, z: -4, r: 0.16 },
      { x: 2.5, h: 13.8, w: 1.0, z: 0.6, r: -0.06 },
      { x: 3.5, h: 6.4, w: 0.55, z: -6.5, r: 0.28 },
    ],
    [],
  )

  useFrame((state) => {
    const g = group.current
    if (!g || W.reduce) return
    const t = state.clock.elapsedTime
    g.children.forEach((c, i) => {
      c.position.y = specs[i].h / 2 - 4 + Math.sin(t * 0.22 + i * 1.4) * 0.1
    })
  })

  return (
    <Stage act={3} right={1.1} forward={10.5} lift={1.2}>
      <group ref={group}>
        {specs.map((s, i) => (
          <group key={i} position={[s.x, s.h / 2 - 4, s.z]} rotation={[0, s.r, 0]}>
            <Bar w={s.w} h={s.h} d={s.w * 0.62} mat={i === 1 ? kit.mats.steel : kit.mats.graphite} />
            {/* lit front edge — keeps the monolith legible against obsidian */}
            <Bar w={0.03} h={s.h} d={0.03} mat={i === 1 ? kit.mats.lime : kit.mats.paper} position={[-s.w / 2, 0, s.w * 0.32]} />
            <mesh position={[0, s.h / 2, 0]}>
              <boxGeometry args={[s.w * 1.004, 0.02, s.w * 0.63]} />
              <meshBasicMaterial color={i === 1 ? LIME : PAPER} transparent opacity={i === 1 ? 0.9 : 0.35} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
      {/* a horizon rule rather than a slab — the floor plate read as a hard
          black rectangle across the scene */}
      <Bar w={24} h={0.012} d={0.012} mat={kit.mats.glow} position={[0, -4.05, -1.2]} />
    </Stage>
  )
}

/* ------------------------------------------------------------------ */
/* S05 — anatomy: five specimen plates, one system                     */
/* ------------------------------------------------------------------ */

export function AnatomyStage() {
  const kit = useKit()
  const group = useRef<THREE.Group>(null)

  const layers = useMemo(
    () =>
      [0, 1, 2, 3, 4].map((i) => ({
        x: (i - 2) * 1.5,
        h: 4.3 + Math.sin((i / 4) * Math.PI) * 0.65,
        z: Math.abs(i - 2) * -0.28,
        lime: i === 2,
      })),
    [],
  )

  useFrame((state) => {
    const g = group.current
    if (!g || W.reduce) return
    const t = state.clock.elapsedTime
    g.children.forEach((c, i) => {
      c.rotation.y = Math.sin(t * 0.16 + i * 0.5) * 0.045
    })
  })

  return (
    <Stage act={5} right={5.4} forward={2.6} lift={1} up={-0.9}>
      <group ref={group} rotation={[0, 0, 0]}>
        {layers.map((l, i) => (
          <group key={i} position={[l.x, 0, l.z]}>
            <Plate w={1.22} h={l.h} mat={l.lime ? kit.mats.graphite : kit.mats.steel} rim={l.lime ? LIME : PAPER} rimOpacity={l.lime ? 0.7 : 0.14} />
            <Bar w={0.9} h={0.03} d={0.03} mat={l.lime ? kit.mats.lime : kit.mats.silver} position={[0, l.h * 0.18, 0.05]} />
          </group>
        ))}
      </group>
      <Bar w={8.4} h={0.02} d={0.02} mat={kit.mats.glow} position={[0, -3.45, 0.6]} />
      <Plate w={10} h={8} mat={kit.mats.ink} rim={PAPER} rimOpacity={0.06} position={[0, 0, -1.4]} />
    </Stage>
  )
}

/* ------------------------------------------------------------------ */
/* S06 — perception: one message, two treatments                       */
/* ------------------------------------------------------------------ */

export function PerceptionStage() {
  const kit = useKit()
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    const g = group.current
    if (!g || W.reduce) return
    const t = state.clock.elapsedTime
    g.children.forEach((c, i) => {
      c.position.y = (i === 0 ? 0.25 : -0.25) + Math.sin(t * 0.19 + i * 1.3) * 0.07
    })
  })

  return (
    <Stage act={6} right={3.4} forward={2.6} lift={1} up={-0.7}>
      <group ref={group}>
        <group position={[-1.85, 0.25, 0]} rotation={[0, 0.08, 0]}>
          <Plate w={2.7} h={4} mat={kit.mats.paper} rim={LIME} rimOpacity={0.75} />
          <Bar w={1.5} h={0.05} d={0.05} mat={kit.mats.ink} position={[-0.35, 0.9, 0.03]} />
          <Bar w={1.9} h={0.04} d={0.04} mat={kit.mats.ink} position={[-0.15, 0.55, 0.03]} />
          <Bar w={1.1} h={0.16} d={0.04} mat={kit.mats.lime} position={[-0.55, -1.3, 0.03]} />
        </group>
        <group position={[1.85, -0.25, 0.4]} rotation={[0, -0.12, 0.1]}>
          <Plate w={2.7} h={4} mat={kit.mats.graphite} rim={PAPER} rimOpacity={0.14} />
          <Bar w={1.5} h={0.05} d={0.05} mat={kit.mats.silver} position={[0.4, 0.9, 0.03]} rotation={[0, 0, 0.06]} />
          <Bar w={1.1} h={0.04} d={0.04} mat={kit.mats.silver} position={[0.1, 0.55, 0.03]} rotation={[0, 0, -0.02]} />
          <Bar w={1.9} h={0.04} d={0.04} mat={kit.mats.silver} position={[0.3, 0.2, 0.03]} rotation={[0, 0, 0.04]} />
          <Bar w={0.9} h={0.16} d={0.04} mat={kit.mats.silver} position={[0.6, -1.3, 0.03]} />
        </group>
      </group>
      <Bar w={8} h={0.015} d={0.015} mat={kit.mats.glow} position={[0, -2.3, 0.8]} />
    </Stage>
  )
}

/* ------------------------------------------------------------------ */
/* S07 — personal: an editorial portrait wall                          */
/* ------------------------------------------------------------------ */

export function PersonalStage() {
  const kit = useKit()
  const tex = useMemo(() => makeGradientTexture('#333333', '#0b0b0b'), [])
  const mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex,
        color: '#ffffff',
        metalness: 0.28,
        roughness: 0.62,
        side: THREE.DoubleSide,
      }),
    [tex],
  )
  useEffect(() => () => (mat.dispose(), tex?.dispose()), [mat, tex])

  const frames = [
    { p: [-3.5, 0.4, -0.6] as const, r: 0.22, s: 1 },
    { p: [0.4, 0.9, 0] as const, r: -0.06, s: 1.18 },
    { p: [4.1, -0.2, -0.9] as const, r: -0.28, s: 0.84 },
  ]

  return (
    <Stage act={7} right={1.6} forward={3} lift={1.1}>
      <group>
        {frames.map((f, i) => (
          <group key={i} position={f.p} rotation={[0, f.r, 0]} scale={f.s}>
            <Plate w={2.9} h={4.6} mat={mat} rim={i === 1 ? LIME : PAPER} rimOpacity={i === 1 ? 0.6 : 0.14} />
          </group>
        ))}
        <Bar w={13} h={0.02} d={0.02} mat={kit.mats.glow} position={[0, -2.6, 0.4]} />
      </group>
    </Stage>
  )
}

/* ------------------------------------------------------------------ */
/* S08 — signature: four surfaces, no logo                             */
/* ------------------------------------------------------------------ */

export function SignatureStage() {
  const kit = useKit()
  const panels = [
    { p: [-4.2, 0.3, 0.2] as const, r: 0.18, w: 2.4, h: 1.9, mat: kit.mats.paper },
    { p: [-1.4, -0.2, -0.4] as const, r: 0.06, w: 2.2, h: 2.6, mat: kit.mats.steel },
    { p: [1.4, 0.25, 0.1] as const, r: -0.1, w: 2.6, h: 1.7, mat: kit.mats.graphite },
    { p: [4.2, -0.1, -0.5] as const, r: -0.22, w: 2.3, h: 2.2, mat: kit.mats.paper },
  ] as const

  return (
    <Stage act={8} right={2.4} forward={3.2} lift={1.1} up={0.7}>
      <group>
        {panels.map((p, i) => (
          <group key={i} position={p.p as unknown as [number, number, number]} rotation={[0, p.r, 0]}>
            <Plate w={p.w} h={p.h} mat={i === 0 || i === 3 ? kit.mats.steel : p.mat} rim={i === 0 || i === 3 ? PAPER : LIME} rimOpacity={0.18} />
            <Bar w={0.9} h={0.05} d={0.03} mat={kit.mats.glow} position={[0, p.h / 2 - 0.24, 0.04]} />
          </group>
        ))}
      </group>
      <Bar w={14} h={0.015} d={0.015} mat={kit.mats.glow} position={[0, -2.2, 0.4]} />
    </Stage>
  )
}

/* ------------------------------------------------------------------ */
/* S09 — services: an ordered register, not a random network           */
/* ------------------------------------------------------------------ */

export function ServicesStage() {
  const kit = useKit()
  const crowns = useRef<THREE.Group>(null)

  // eight monitors on stands, one per service, each in the aspect ratio that service ships in
  const columns = useMemo(
    () =>
      [
        [1.2, 0.68], [1.26, 0.53], [0.62, 1.1], [0.86, 1.07],
        [0.98, 0.98], [1.2, 0.68], [1.1, 0.74], [0.62, 1.1],
      ].map(([w, h], i) => ({
        x: (i - 3.5) * 1.42,
        w,
        h,
        post: 1.5 + ((i * 7) % 5) * 0.38,
        z: -Math.abs(i - 3.5) * 0.14,
      })),
    [],
  )

  useFrame(() => {
    const g = crowns.current
    if (!g) return
    g.children.forEach((c, i) => {
      c.visible = i === PICKS.services
    })
  })

  return (
    <Stage act={4} right={6.5} up={2.8} forward={9} lift={1.2} span={0.6}>
      {/* base */}
      <Bar w={13.4} h={0.16} d={2.2} mat={kit.mats.steel} position={[0, -2.3, -0.2]} />
      <Bar w={13.4} h={0.012} d={0.012} mat={kit.mats.glow} position={[0, -2.2, 0.92]} />

      {columns.map((c, i) => (
        <group key={i} position={[c.x, -2.22, c.z]}>
          <Bar w={0.035} h={c.post} d={0.035} mat={kit.mats.silver} position={[0, c.post / 2, 0]} />
          <Bar w={0.34} h={0.03} d={0.34} mat={kit.mats.graphite} position={[0, 0.02, 0]} />
          <Plate
            w={c.w}
            h={c.h}
            mat={kit.mats.graphite}
            rim={PAPER}
            rimOpacity={0.14}
            position={[0, c.post + c.h / 2, 0.03]}
          />
        </group>
      ))}

      {/* the selected service is marked, never labelled in 3D */}
      <group ref={crowns}>
        {columns.map((c, i) => (
          <group key={i} position={[c.x, c.post - 2.22 + c.h + 0.1, c.z + 0.04]}>
            <Bar w={c.w} h={0.05} d={0.05} mat={kit.mats.lime} />
            <mesh position={[0, -c.h / 2 - 0.1, -0.02]}>
              <planeGeometry args={[c.w * 1.3, c.h * 1.3]} />
              <meshBasicMaterial color={LIME} transparent opacity={0.12} toneMapped={false} depthWrite={false} />
            </mesh>
          </group>
        ))}
      </group>

    </Stage>
  )
}