import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ActGroup, Bar, Plate, useKit } from '../kit'
import { W } from '../path'

/**
 * S24–S25: the studio room and the closing frame — the two stages that are not
 * anchored to a camera key. Both sit at the origin in world space so the
 * camera can look back at the mark from the studio side and again from the
 * front at the close.
 */

const LIME = '#c6ff3d'
const PAPER = '#f5f3ef'

export function StudioStage() {
  const kit = useKit()

  const slabs = [
    { p: [-15, 0, -4], s: [0.4, 22, 9], r: 0.1 },
    { p: [15.5, 0, -6], s: [0.4, 26, 10], r: -0.12 },
    { p: [-9, 0, 12], s: [7, 18, 0.4], r: 0 },
    { p: [10.5, 0, 13], s: [6, 14, 0.4], r: 0 },
    { p: [0.5, 0, -16], s: [13, 9, 0.35], r: 0 },
    { p: [-19, 0, -14], s: [0.3, 15, 6], r: 0.3 },
  ] as const

  return (
    <ActGroup act={8} span={0.6} lift={0.8}>
      {slabs.map((s, i) => (
        <group key={i} position={s.p as unknown as [number, number, number]} rotation={[0, s.r, 0]}>
          <Bar w={s.s[0]} h={s.s[1]} d={s.s[2]} mat={kit.mats.steel} />
          {i % 2 === 0 && (
            <Bar w={0.02} h={s.s[1]} d={0.02} mat={kit.mats.glow} position={[s.s[0] / 2, 0, s.s[2] / 2]} />
          )}
        </group>
      ))}

      {/* the desk: three working surfaces, one direction */}
      <group position={[0, -3.4, 2.5]}>
        <Bar w={9} h={0.18} d={3.4} mat={kit.mats.graphite} />
        {[-2.6, 0, 2.6].map((x, i) => (
          <Plate key={x} w={2.2} h={1.5} mat={i === 1 ? kit.mats.paper : kit.mats.ink} rim={i === 1 ? LIME : PAPER} rimOpacity={0.14} position={[x, 0.11, 0]} rotation={[-Math.PI / 2, 0, i === 1 ? 0.1 : -0.06 * (i + 1)]} />
        ))}
      </group>
    </ActGroup>
  )
}

/* ------------------------------------------------------------------ */
/* S25 — closing: the mark, held in a halo                             */
/* ------------------------------------------------------------------ */

export function ClosingStage() {
  const kit = useKit()
  const halo = useRef<THREE.Mesh>(null)
  const outer = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (W.reduce) return
    const t = state.clock.elapsedTime
    if (halo.current) {
      halo.current.rotation.z = t * 0.03
      halo.current.scale.setScalar(1 + Math.sin(t * 0.3) * 0.006)
    }
    if (outer.current) outer.current.rotation.z = -t * 0.014
  })

  return (
    <ActGroup act={9} span={0.55} lift={0.4}>
      <mesh ref={halo} position={[0, 0.2, -3.4]}>
        <ringGeometry args={[5.5, 5.62, 120]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.16} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={outer} position={[0, 0.2, -6]}>
        <ringGeometry args={[8.4, 8.48, 120]} />
        <meshBasicMaterial color={PAPER} transparent opacity={0.06} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <Bar w={44} h={0.012} d={0.012} mat={kit.mats.glow} position={[0, -7.4, -12]} />
    </ActGroup>
  )
}
