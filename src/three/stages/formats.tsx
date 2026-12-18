import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Bar, Plate, Screen, Stage, stageEase, useKit } from '../kit'
import { W } from '../path'

/**
 * S15–S21: production and reach.
 *
 * The formats are the one part of the world that is genuinely repetitive, so
 * these stages are built out of the same plate language on purpose: a visitor
 * moving from content to social should feel the same system being applied,
 * not a new visual idiom per section.
 */

const LIME = '#c6ff3d'
const PAPER = '#f5f3ef'

/* ------------------------------------------------------------------ */
/* S15 — content: one idea, eight formats                              */
/* ------------------------------------------------------------------ */

export function ContentStage() {
  const kit = useKit()
  const group = useRef<THREE.Group>(null)

  const formats = useMemo(
    () => [
      { x: -5.2, y: 1.5, w: 2.3, h: 1.3, r: 0.2 },
      { x: -2.7, y: 2.6, w: 1.1, h: 1.95, r: 0.08 },
      { x: -0.2, y: 2.9, w: 1.8, h: 1.8, r: 0 },
      { x: 2.5, y: 2.6, w: 1.9, h: 1.2, r: -0.08 },
      { x: 5.0, y: 1.6, w: 2.4, h: 1.25, r: -0.2 },
      { x: -4.0, y: -1.6, w: 1.6, h: 2.0, r: 0.12 },
      { x: -1.2, y: -2.4, w: 2.0, h: 1.13, r: 0.04 },
      { x: 1.8, y: -2.5, w: 1.5, h: 2.0, r: -0.05 },
    ],
    [],
  )

  useFrame(() => {
    const g = group.current
    if (!g) return
    const e = W.reduce ? 1 : stageEase(6, 1.15)
    g.children.forEach((c, i) => {
      const f = formats[i]
      c.position.x = f.x * (0.55 + 0.45 * e)
      c.position.y = f.y * (0.55 + 0.45 * e)
      c.position.z = (1 - e) * -0.8
      c.rotation.z = W.reduce ? 0 : Math.sin(performance.now() * 0.00025 + i) * 0.012
    })
  })

  return (
    <Stage act={6} right={3.9} up={0.3} forward={3.4} lift={1}>
      <group scale={0.5}>
      <group ref={group}>
        {formats.map((f, i) => (
          <group key={i} position={[f.x, f.y, 0]} rotation={[0, f.r, 0]}>
            {/* the same footage in every frame: one shoot, cut to each format */}
            <Screen src="/video/hero.mp4" act={6} w={f.w} h={f.h} rim={i === 6 ? LIME : PAPER} rimOpacity={0.18} />
          </group>
        ))}
      </group>
      <group position={[0, -0.1, 1.2]}>
        <Screen src="/video/hero.mp4" act={6} w={3.4} h={1.9125} rim={LIME} rimOpacity={0.8} />
      </group>
      <Bar w={14} h={0.012} d={0.012} mat={kit.mats.glow} position={[0, -3.4, 0.4]} />
      </group>
    </Stage>
  )
}


/* ------------------------------------------------------------------ */
/* S16 — digital: the surface where claims are tested                  */
/* ------------------------------------------------------------------ */

export function DigitalStage() {
  const kit = useKit()

  const screens = [
    { x: -3.6, y: 0.6, w: 4.2, h: 2.7, r: 0.14 },
    { x: 1.5, y: -0.2, w: 2.5, h: 3.2, r: -0.04 },
    { x: 5.2, y: 0.9, w: 1.3, h: 2.4, r: -0.2 },
  ]

  return (
    <Stage act={16} right={1.4} forward={2.6} lift={1.1}>
      {screens.map((s, i) => (
        <group key={i} position={[s.x, s.y, 0]} rotation={[0, s.r, 0]}>
          <Plate w={s.w} h={s.h} mat={kit.mats.ink} rim={i === 0 ? LIME : PAPER} rimOpacity={i === 0 ? 0.55 : 0.14} />
          <Bar w={s.w} h={0.14} d={0.02} mat={kit.mats.steel} position={[0, s.h / 2 - 0.07, 0.02]} />
          <Bar w={0.5} h={0.035} d={0.02} mat={kit.mats.lime} position={[-s.w * 0.3, s.h / 2 - 0.07, 0.04]} />
          <Bar w={s.w * 0.66} h={0.06} d={0.02} mat={kit.mats.paper} position={[-s.w * 0.12, s.h * 0.22, 0.03]} />
          <Bar w={s.w * 0.44} h={0.035} d={0.02} mat={kit.mats.silver} position={[-s.w * 0.23, s.h * 0.09, 0.03]} />
          <Bar w={s.w * 0.3} h={0.14} d={0.02} mat={kit.mats.lime} position={[-s.w * 0.29, -s.h * 0.22, 0.03]} />
        </group>
      ))}
      <Bar w={13} h={0.012} d={0.012} mat={kit.mats.glow} position={[0, -2.1, 0.4]} />
    </Stage>
  )
}


/* ------------------------------------------------------------------ */
/* S17 — social: four true crops                                       */
/* ------------------------------------------------------------------ */

export function SocialStage() {
  const kit = useKit()
  const group = useRef<THREE.Group>(null)

  const frames = useMemo(
    () => [
      { x: -5.1, y: 0.3, w: 2.0, h: 2.5 },
      { x: -2.6, y: 0.5, w: 1.6, h: 2.85 },
      { x: 0.8, y: 0.2, w: 3.2, h: 1.8 },
      { x: 4.4, y: 0.4, w: 3.4, h: 1.78 },
    ],
    [],
  )

  useFrame((state) => {
    const g = group.current
    if (!g || W.reduce) return
    const t = state.clock.elapsedTime
    g.children.forEach((c, i) => {
      c.position.y = frames[i].y + Math.sin(t * 0.16 + i * 1.4) * 0.06
    })
  })

  return (
    <Stage act={17} right={0.8} forward={1.6} lift={1}>
      <group ref={group}>
        {frames.map((f, i) => (
          <group key={i} position={[f.x, f.y, 0]}>
            <Plate w={f.w} h={f.h} mat={i === 1 ? kit.mats.steel : kit.mats.graphite} rim={i === 1 ? LIME : PAPER} rimOpacity={i === 1 ? 0.55 : 0.12} />
            <Bar w={f.w * 0.4} h={0.04} d={0.02} mat={kit.mats.lime} position={[-f.w * 0.2, f.h * 0.3, 0.02]} />
            <Bar w={f.w * 0.62} h={0.03} d={0.02} mat={kit.mats.silver} position={[-f.w * 0.1, f.h * 0.18, 0.02]} />
            <Bar w={f.w * 0.34} h={0.03} d={0.02} mat={kit.mats.silver} position={[-f.w * 0.24, f.h * 0.08, 0.02]} />
          </group>
        ))}
      </group>
      <Bar w={14} h={0.012} d={0.012} mat={kit.mats.glow} position={[0, -2.1, 0.4]} />
    </Stage>
  )
}


/* ------------------------------------------------------------------ */
/* S18 — distribution: one idea, four routes                           */
/* ------------------------------------------------------------------ */

export function DistributionStage() {
  const kit = useKit()
  const group = useRef<THREE.Group>(null)

  const lanes = [
    { x: -1, y: 1, angle: Math.PI * 0.78, color: LIME },
    { x: 1, y: 1, angle: Math.PI * 0.22, color: PAPER },
    { x: -1, y: -1, angle: Math.PI * 1.22, color: PAPER },
    { x: 1, y: -1, angle: Math.PI * 1.78, color: PAPER },
  ]

  useFrame(() => {
    const g = group.current
    if (!g) return
    const e = W.reduce ? 1 : stageEase(18, 1.15)
    g.children.forEach((c) => {
      c.scale.x = 0.4 + 0.6 * e
    })
  })

  return (
    <Stage act={18} right={1.2} forward={4.2} lift={1.1}>
      <group position={[0, 0.2, 0]}>
        <Plate w={2.6} h={1.4} mat={kit.mats.paper} rim={LIME} rimOpacity={0.85} />
        <Bar w={1.4} h={0.05} d={0.04} mat={kit.mats.ink} position={[-0.2, 0.2, 0.03]} />
        <Bar w={0.8} h={0.03} d={0.04} mat={kit.mats.ink} position={[-0.5, 0.02, 0.03]} />
      </group>

      <group ref={group}>
        {lanes.map((l, i) => (
          <group
            key={i}
            position={[0, 0.2, 0]}
            rotation={[0, 0, l.angle]}
          >
            <Bar
              w={5.4}
              h={i === 0 ? 0.055 : 0.03}
              d={0.03}
              mat={i === 0 ? kit.mats.lime : kit.mats.silver}
              position={[2.7, 0, 0]}
            />
            <mesh position={[5.4, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <coneGeometry args={[0.16, 0.5, 10]} />
              <meshBasicMaterial color={i === 0 ? LIME : PAPER} transparent opacity={i === 0 ? 0.9 : 0.45} toneMapped={false} />
            </mesh>
            <mesh position={[5.1, 0, 0]}>
              <sphereGeometry args={[0.1, 10, 8]} />
              {i === 0 ? (
                <primitive object={kit.mats.lime} attach="material" />
              ) : (
                <primitive object={kit.mats.paper} attach="material" />
              )}
            </mesh>
          </group>
        ))}
      </group>
      <Bar w={14} h={0.012} d={0.012} mat={kit.mats.glow} position={[0, -2.4, 0.4]} />
    </Stage>
  )
}


/* ------------------------------------------------------------------ */
/* S19 — engagement: the funnel, held as an object                     */
/* ------------------------------------------------------------------ */

export function EngagementStage() {
  const kit = useKit()
  const group = useRef<THREE.Group>(null)

  const rings = useMemo(
    () => [
      { r: 3.4, y: 2.0, o: 0.3 },
      { r: 2.6, y: 1.0, o: 0.34 },
      { r: 1.8, y: 0.0, o: 0.4 },
      { r: 1.0, y: -1.0, o: 0.9 },
    ],
    [],
  )

  useFrame(() => {
    const g = group.current
    if (!g) return
    const e = W.reduce ? 1 : stageEase(19, 1.15)
    g.children.forEach((c, i) => {
      const ring = rings[i]
      if (ring) c.position.y = ring.y * e
    })
  })

  return (
    <Stage act={19} right={1.2} forward={4} lift={1.1}>
      <group ref={group}>
        {rings.map((r, i) => (
          <mesh key={i} position={[0, r.y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[r.r - 0.035, r.r, 72]} />
            <meshBasicMaterial
              color={i === 3 ? LIME : PAPER}
              transparent
              opacity={i === 3 ? 0.9 : r.o}
              toneMapped={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
        <Bar w={0.02} h={4.4} d={0.02} mat={kit.mats.glow} position={[0, 0.4, 0]} />
        {rings.map((r, i) => (
          <mesh key={`d${i}`} position={[0, r.y, 0]}>
            <sphereGeometry args={[i === 3 ? 0.14 : 0.07, 10, 8]} />
            {i === 3 ? (
              <primitive object={kit.mats.lime} attach="material" />
            ) : (
              <primitive object={kit.mats.paper} attach="material" />
            )}
          </mesh>
        ))}
      </group>
    </Stage>
  )
}


/* ------------------------------------------------------------------ */
/* S20 — growth: brand and demand as one budget                        */
/* ------------------------------------------------------------------ */

export function GrowthStage() {
  const kit = useKit()
  const brand = useRef<THREE.Group>(null)
  const demand = useRef<THREE.Group>(null)
  const loop = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const e = W.reduce ? 1 : stageEase(20, 1.15)
    if (brand.current) brand.current.scale.y = 0.2 + 0.8 * e
    if (demand.current) demand.current.scale.y = 0.2 + 0.8 * e
    if (loop.current) {
      loop.current.rotation.z = W.reduce ? 0 : state.clock.elapsedTime * 0.12
    }
  })

  return (
    <Stage act={20} right={1.2} forward={4} lift={1.1}>
      <group position={[0, -1.8, 0]}>
        {/* brand = 60 */}
        <group ref={brand} position={[-1.4, 0, 0]}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Bar key={i} w={1.3} h={0.62} d={0.6} mat={i === 5 ? kit.mats.lime : kit.mats.steel} position={[0, 0.34 + i * 0.68, 0]} />
          ))}
        </group>
        {/* demand = 40 */}
        <group ref={demand} position={[1.4, 0, 0]}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Bar key={i} w={1.3} h={0.62} d={0.6} mat={i === 3 ? kit.mats.paper : kit.mats.graphite} position={[0, 0.34 + i * 0.68, 0]} />
          ))}
        </group>
        <Bar w={6.4} h={0.05} d={2.2} mat={kit.mats.ink} position={[0, -0.05, 0]} />
      </group>

      <mesh ref={loop} position={[0, 1.1, -1.6]} rotation={[0.2, 0, 0]}>
        <torusGeometry args={[2.1, 0.012, 8, 90]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.3} toneMapped={false} />
      </mesh>
    </Stage>
  )
}


/* ------------------------------------------------------------------ */
/* S21 — ecosystem: five nodes, one loop                               */
/* ------------------------------------------------------------------ */

export function EcosystemStage() {
  const kit = useKit()
  const group = useRef<THREE.Group>(null)

  const { nodes, lineGeo } = useMemo(() => {
    const n = Array.from({ length: 5 }, (_, i) => {
      const a = -Math.PI / 2 + (i / 5) * Math.PI * 2
      return new THREE.Vector3(Math.cos(a) * 4.4, Math.sin(a) * 4.4 + 0.6, 0)
    })
    const seg: number[] = []
    n.forEach((v, i) => {
      const next = n[(i + 1) % 5]
      seg.push(v.x, v.y, v.z, next.x, next.y, next.z)
      seg.push(v.x, v.y, v.z, 0, 0.6, 0)
    })
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(seg), 3))
    return { nodes: n, lineGeo: g }
  }, [])
  useEffect(() => () => lineGeo.dispose(), [lineGeo])

  const lineMat = useMemo(() => kit.line(LIME, 0.12), [kit])
  useEffect(() => () => lineMat.dispose(), [lineMat])

  useFrame((state) => {
    const g = group.current
    if (!g || W.reduce) return
    g.rotation.z = Math.sin(state.clock.elapsedTime * 0.08) * 0.05
  })

  return (
    <Stage act={21} right={2.6} forward={2.2} lift={1.2}>
      <group ref={group} position={[0, 0.6, 0]}>
        <lineSegments geometry={lineGeo} material={lineMat} />
        <mesh>
          <torusGeometry args={[4.4, 0.012, 8, 96]} />
          <meshBasicMaterial color={LIME} transparent opacity={0.08} toneMapped={false} />
        </mesh>
        {nodes.map((n, i) => (
          <mesh key={i} position={n}>
            <sphereGeometry args={[i === 0 ? 0.2 : 0.13, 12, 10]} />
            {i === 0 ? (
              <primitive object={kit.mats.lime} attach="material" />
            ) : (
              <primitive object={kit.mats.paper} attach="material" />
            )}
          </mesh>
        ))}
        <mesh position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.28, 16, 12]} />
          <primitive object={kit.mats.paper} attach="material" />
        </mesh>
      </group>
    </Stage>
  )
}

