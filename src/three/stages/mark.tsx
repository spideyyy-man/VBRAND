import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGLTF } from '@react-three/drei'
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

export function MarkStage() {
  const kit = useKit()

  /* The passage the camera flies through in S01 is part of the mark's
     architecture: nested frames receding behind the A. They read as a
     portal at the hero and become the corridor during the dive. */
  const passage = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const t = i / 6
        return {
          z: -13 - i * 4.6,
          w: 9 + t * 16,
          h: 6.5 + t * 11,
          o: 0.26 - t * 0.16,
        }
      }),
    [],
  )

  return (
    <ActGroup act={0} span={1.5} lift={0.5}>
      {/* two pylons holding the space open */}
      {/* one pylon: the left one cut through the hero headline */}
      {[13.5].map((x, i) => (
        <group key={x} position={[x, 1.5, -20 - i * 3]} rotation={[0, i ? -0.16 : 0.16, 0]}>
          <Bar w={0.34} h={22} d={0.34} mat={kit.mats.steel} />
          <Bar w={0.02} h={22} d={0.02} mat={kit.mats.glow} position={[0.2, 0, 0.2]} />
        </group>
      ))}

      {/* the passage: nested frames the camera dives through in S01 */}
      {passage.map((f, i) => (
        <group key={f.z} position={[0, 0.2, f.z]}>
          {[
            [0, f.h / 2, f.w, 0.05],
            [0, -f.h / 2, f.w, 0.05],
            [-f.w / 2, 0, 0.05, f.h],
            [f.w / 2, 0, 0.05, f.h],
          ].map(([x, y, w, h], n) => (
            <Bar key={n} w={w} h={h} d={0.06} mat={kit.mats.glow} position={[x, y, 0]} />
          ))}
          <mesh position={[0, 0, -0.04]}>
            <planeGeometry args={[f.w, f.h]} />
            <meshBasicMaterial
              color={LIME}
              transparent
              opacity={f.o * 0.12}
              toneMapped={false}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
          {i === 6 && <Bar w={0.03} h={f.h} d={0.03} mat={kit.mats.lime} position={[0, 0, 0.1]} />}
        </group>
      ))}


      {/* horizon rule */}
      <Bar w={64} h={0.012} d={0.012} mat={kit.mats.glow} position={[0, -7.3, -34]} />
    </ActGroup>
  )
}


/**
 * The studio's camera (scripts/blender/camera.py, lens faces +Z), dead centre
 * and looking back at the visitor. The opening shot dollies into its lens; the
 * page behind it is reached through the glass. Model-space lens axis sits at
 * (0.13, -0.08) and the front element 1.125 forward of the model centre.
 */
const LENS_SCALE = 4
export const LENS_FRONT_Z = 1.125 * LENS_SCALE

export function LensCamera() {
  const { scene } = useGLTF('/models/camera.glb')
  const ref = useRef<THREE.Group>(null)
  const key = useRef<THREE.PointLight>(null)
  const rim = useRef<THREE.PointLight>(null)
  useFrame((state) => {
    const g = ref.current
    if (!g) return
    // its own key and lime rim, so a black camera reads on a black stage; intensity, not
    // visibility, so the light count never changes and no shader recompiles mid-dive
    const lit = W.f < 1.02 ? 1 : 0
    if (key.current) key.current.intensity = 260 * lit
    if (rim.current) rim.current.intensity = 180 * lit
    // gone once the iris has closed on the glass
    g.visible = W.f < 1.02
    if (!g.visible || W.reduce) return
    // an operator's slight drift that settles as the dolly reaches the lens
    const settle = 1 - THREE.MathUtils.smoothstep(W.f, 0.55, 0.9)
    const t = state.clock.elapsedTime
    g.rotation.y = Math.sin(t * 0.22) * 0.16 * settle
    g.rotation.x = Math.sin(t * 0.17) * 0.04 * settle
  })
  return (
    <>
    <pointLight ref={key} position={[6, 7, 16]} distance={40} decay={1.6} color="#fff4e2" />
    <pointLight ref={rim} position={[-7, 5, -6]} distance={30} decay={1.6} color="#c6ff3d" />
    <group ref={ref} name="lens-camera">
      <group position={[-0.13 * LENS_SCALE, 0.08 * LENS_SCALE, 0]} scale={LENS_SCALE}>
        <primitive object={scene} />
      </group>
    </group>
    </>
  )
}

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
