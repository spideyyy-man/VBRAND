import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Bar, Plate, Stage, useKit } from '../kit'
import { W } from '../path'

/**
 * S10–S14: the scenes that argue the position and the craft.
 *
 * Same rules as `stages/story`: anchored to the camera key, visible only for
 * their own act. `stageEase` is still imported here because the execution and
 * content stages build their entrance from it.
 */

const LIME = '#c6ff3d'
const PAPER = '#f5f3ef'


function mapTexture() {
  const s = 512
  const c = document.createElement('canvas')
  c.width = s
  c.height = s * 0.72
  const ctx = c.getContext('2d')
  if (!ctx) return null
  ctx.fillStyle = '#121212'
  ctx.fillRect(0, 0, c.width, c.height)
  ctx.strokeStyle = 'rgba(245,243,239,0.10)'
  ctx.lineWidth = 1
  for (let i = 1; i < 8; i++) {
    const x = (c.width / 8) * i
    const y = (c.height / 6) * i
    ctx.beginPath()
    ctx.moveTo(x + 0.5, 0)
    ctx.lineTo(x + 0.5, c.height)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, y + 0.5)
    ctx.lineTo(c.width, y + 0.5)
    ctx.stroke()
  }
  ctx.strokeStyle = 'rgba(245,243,239,0.26)'
  ctx.beginPath()
  ctx.moveTo(c.width / 2 + 0.5, 0)
  ctx.lineTo(c.width / 2 + 0.5, c.height)
  ctx.moveTo(0, c.height / 2 + 0.5)
  ctx.lineTo(c.width, c.height / 2 + 0.5)
  ctx.stroke()
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.minFilter = THREE.LinearFilter
  tex.generateMipmaps = false
  return tex
}

export function DifferenceStage() {
  const tex = useMemo(() => mapTexture(), [])
  const mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex,
        color: '#ffffff',
        metalness: 0.2,
        roughness: 0.72,
      }),
    [tex],
  )
  useEffect(() => () => (mat.dispose(), tex?.dispose()), [mat, tex])

  const pins = [
    { x: -3.6, y: 0.9, self: false },
    { x: -1.4, y: 2.2, self: false },
    { x: 2.4, y: -0.7, self: false },
    { x: 3.2, y: 2.6, self: true },
  ]
  const pinMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: LIME,
        emissive: new THREE.Color(LIME),
        emissiveIntensity: 0.8,
        toneMapped: false,
        roughness: 0.5,
      }),
    [],
  )
  useEffect(() => () => pinMat.dispose(), [pinMat])

  return (
    <Stage act={10} right={3} forward={5} lift={1.1}>
      <group position={[0, 0.4, 0]}>
        <Plate w={11} h={7.6} mat={mat} rim={PAPER} rimOpacity={0.12} />
        {pins.map((p, i) => (
          <group key={i} position={[p.x, p.y, 0.2]}>
            <mesh position={[0, 0.5, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 1, 8]} />
              <meshBasicMaterial color={p.self ? LIME : PAPER} transparent opacity={p.self ? 0.9 : 0.3} toneMapped={false} />
            </mesh>
            <mesh position={[0, 1.02, 0]}>
              <sphereGeometry args={[p.self ? 0.16 : 0.09, 12, 10]} />
              {p.self ? <primitive object={pinMat} attach="material" /> : <meshBasicMaterial color={PAPER} transparent opacity={0.4} />}
            </mesh>
            {p.self && (
              <mesh position={[0, 1.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.34, 0.4, 40]} />
                <meshBasicMaterial color={LIME} transparent opacity={0.35} toneMapped={false} side={THREE.DoubleSide} />
              </mesh>
            )}
          </group>
        ))}
      </group>
    </Stage>
  )
}


/* ------------------------------------------------------------------ */
/* S11 — audience: four apertures, four situations                     */
/* ------------------------------------------------------------------ */

export function AudienceStage() {
  const kit = useKit()
  const group = useRef<THREE.Group>(null)

  const frames = [
    { x: -5.6, y: 0.4, w: 2.6, h: 3.5, z: -0.4 },
    { x: -1.9, y: -0.2, w: 2.2, h: 3.8, z: 0.3 },
    { x: 1.8, y: 0.6, w: 3.2, h: 2.2, z: -0.2 },
    { x: 5.4, y: -0.3, w: 2.8, h: 1.8, z: 0.5 },
  ]

  useFrame((state) => {
    const g = group.current
    if (!g || W.reduce) return
    const t = state.clock.elapsedTime
    g.children.forEach((c, i) => {
      c.position.y = frames[i].y + Math.sin(t * 0.18 + i * 1.2) * 0.08
    })
  })

  return (
    <Stage act={11} right={2.6} forward={2.8} lift={1.2}>
      <group ref={group}>
        {frames.map((f, i) => (
          <group key={i} position={[f.x, f.y, f.z]}>
            <Plate w={f.w} h={f.h} mat={kit.mats.ink} rim={i === 1 ? LIME : PAPER} rimOpacity={i === 1 ? 0.6 : 0.12} />
            <Bar w={f.w * 0.62} h={0.03} d={0.03} mat={kit.mats.silver} position={[-f.w * 0.14, f.h * 0.26, 0.03]} />
            <Bar w={f.w * 0.44} h={0.03} d={0.03} mat={kit.mats.silver} position={[-f.w * 0.23, f.h * 0.16, 0.03]} />
            <Bar w={0.03} h={f.h} d={0.03} mat={i === 1 ? kit.mats.lime : kit.mats.glow} position={[-f.w / 2, 0, 0.02]} />
          </group>
        ))}
      </group>
      <Bar w={16} h={0.012} d={0.012} mat={kit.mats.glow} position={[0, -2.5, 0.6]} />
    </Stage>
  )
}


/* ------------------------------------------------------------------ */
/* S12 — blueprint: six decisions, wired                               */
/* ------------------------------------------------------------------ */

export function BlueprintStage() {
  const kit = useKit()
  const lineMat = useMemo(() => kit.line(LIME, 0.18), [kit])
  useEffect(() => () => lineMat.dispose(), [lineMat])

  const { nodes, lineGeo } = useMemo(() => {
    const n: [number, number, number][] = [
      [-3.9, 1.9, 0],
      [-1.3, 3.1, -0.4],
      [1.3, 3.1, 0.3],
      [3.9, 1.9, -0.2],
      [-1.6, -1.4, 0.2],
      [1.6, -1.4, -0.3],
    ]
    const e: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [0, 4], [1, 4], [2, 5], [3, 5], [4, 5], [0, 2], [2, 5],
    ]
    const verts: number[] = []
    e.forEach(([a, b]) => verts.push(...n[a], ...n[b]))
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts), 3))
    return { nodes: n, lineGeo: g }
  }, [])

  useEffect(() => () => lineGeo.dispose(), [lineGeo])


  return (
    <Stage act={12} right={3.6} forward={6.4} lift={1.1} up={-0.8}>
      <lineSegments geometry={lineGeo} material={lineMat} />
      {nodes.map((p, i) => (
        <group key={i} position={p}>
          <mesh>
            <sphereGeometry args={[i === 1 ? 0.2 : 0.12, 12, 10]} />
            {i === 1 ? (
              <primitive object={kit.mats.lime} attach="material" />
            ) : (
              <primitive object={kit.mats.paper} attach="material" />
            )}
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
            <ringGeometry args={[0.26, 0.3, 28]} />
            <meshBasicMaterial color={PAPER} transparent opacity={0.12} toneMapped={false} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
      <Bar w={11} h={0.01} d={0.01} mat={kit.mats.glow} position={[0, -2.9, 0]} />
    </Stage>
  )
}


/* ------------------------------------------------------------------ */
/* S13 — execution: four channels, four tests                          */
/* ------------------------------------------------------------------ */

export function ExecutionStage() {
  const kit = useKit()
  const group = useRef<THREE.Group>(null)

  const panels = [
    { x: -5.4, y: 0.2, w: 3.4, h: 2.4, r: 0.16 },
    { x: -1.8, y: 0.9, w: 2.6, h: 3.1, r: 0.05 },
    { x: 1.6, y: -0.1, w: 2.4, h: 2.1, r: -0.08 },
    { x: 4.9, y: 0.5, w: 3.1, h: 2.7, r: -0.2 },
  ]

  useFrame((state) => {
    const g = group.current
    if (!g || W.reduce) return
    const t = state.clock.elapsedTime
    g.children.forEach((c, i) => {
      c.position.y = panels[i].y + Math.sin(t * 0.17 + i) * 0.06
    })
  })

  return (
    <Stage act={13} right={0.8} forward={3.6} lift={1.1}>
      <group ref={group}>
        {panels.map((p, i) => (
          <group key={i} position={[p.x, p.y, 0]} rotation={[0, p.r, 0]}>
            <Plate w={p.w} h={p.h} mat={kit.mats.graphite} rim={i === 0 ? LIME : PAPER} rimOpacity={i === 0 ? 0.55 : 0.12} />
            <Bar w={p.w * 0.2} h={0.05} d={0.03} mat={kit.mats.lime} position={[-p.w * 0.36, p.h * 0.36, 0.02]} />
            <Bar w={p.w * 0.6} h={0.035} d={0.03} mat={kit.mats.silver} position={[-p.w * 0.16, p.h * 0.2, 0.02]} />
            <Bar w={p.w * 0.46} h={0.035} d={0.03} mat={kit.mats.silver} position={[-p.w * 0.23, p.h * 0.1, 0.02]} />
          </group>
        ))}
      </group>
      <Bar w={15} h={0.012} d={0.012} mat={kit.mats.glow} position={[0, -2.2, 0.6]} />
    </Stage>
  )
}
