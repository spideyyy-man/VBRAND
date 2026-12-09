import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { makeGradientTexture, makeRandom } from './geometry'
import { W } from './path'
import { PERF } from '../lib/device'

function useDispose(
  ...items: Array<THREE.BufferGeometry | THREE.Material | THREE.Texture | null>
) {
  useEffect(() => {
    return () => {
      items.forEach((i) => i?.dispose())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/* ------------------------------------------------------------------ */
/* Philosophy — tall monoliths receding into the dark                  */
/* ------------------------------------------------------------------ */

export function Pillars() {
  const group = useRef<THREE.Group>(null)
  const box = useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])
  const mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#141414', metalness: 0.7, roughness: 0.42 }),
    [],
  )
  const edgeMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#C6FF3D', transparent: true, opacity: 0.5 }),
    [],
  )
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(box), [box])
  useDispose(box, mat, edgeMat, edgeGeo)

  const specs = useMemo(
    () => [
      { p: [-7.2, 4, -25] as const, s: [1.1, 17, 0.6] as const, a: 0.18 },
      { p: [6.4, 3, -29] as const, s: [0.8, 13, 0.5] as const, a: -0.14 },
      { p: [-1.6, 2, -33] as const, s: [0.55, 9, 0.4] as const, a: 0.3 },
      { p: [2.9, 5.5, -22] as const, s: [0.34, 6.5, 0.3] as const, a: 0.05 },
    ],
    [],
  )

  useFrame((state) => {
    if (!group.current || W.reduce) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((child, i) => {
      child.position.y = specs[i].p[1] + Math.sin(t * 0.28 + i) * 0.18
    })
  })

  return (
    <group ref={group}>
      {specs.map((s, i) => (
        <group key={i} position={s.p as unknown as THREE.Vector3Tuple} rotation={[0, s.a, 0]}>
          <mesh geometry={box} material={mat} scale={s.s as unknown as THREE.Vector3Tuple} />
          <lineSegments geometry={edgeGeo} material={edgeMat} scale={s.s as unknown as THREE.Vector3Tuple} />
        </group>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Personal branding — editorial portrait panels                       */
/* ------------------------------------------------------------------ */

export function PortraitFrames() {
  const tex = useMemo(() => makeGradientTexture('#2b2b2b', '#0b0b0b'), [])
  const geo = useMemo(() => new THREE.PlaneGeometry(5.2, 8.4), [])
  const mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex,
        color: '#ffffff',
        metalness: 0.35,
        roughness: 0.55,
        side: THREE.DoubleSide,
      }),
    [tex],
  )
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(geo), [geo])
  const edgeMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#C6FF3D', transparent: true, opacity: 0.55 }),
    [],
  )
  useDispose(geo, mat, edgeGeo, edgeMat, tex)

  const specs = [
    { p: [-14.5, 1.6, -40] as const, r: 0.28, s: 1 },
    { p: [-11.0, 2.4, -42.4] as const, r: -0.12, s: 0.82 },
    { p: [-8.6, 0.8, -38.6] as const, r: 0.44, s: 0.64 },
  ]

  return (
    <group>
      {specs.map((s, i) => (
        <group key={i} position={s.p as unknown as THREE.Vector3Tuple} rotation={[0, s.r, 0]} scale={s.s}>
          <mesh geometry={geo} material={mat} />
          <lineSegments geometry={edgeGeo} material={edgeMat} />
        </group>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Content + digital presence — floating work surfaces                  */
/* ------------------------------------------------------------------ */

type Panel = { p: [number, number, number]; r: [number, number, number]; s: [number, number] }

function ScreenField({
  center,
  panels,
}: {
  center: [number, number, number]
  panels: Panel[]
}) {
  const panelGeo = useMemo(() => new THREE.PlaneGeometry(1, 1), [])
  const panelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1d1d1d',
        metalness: 0.62,
        roughness: 0.34,
        emissive: new THREE.Color('#0a0a0a'),
        side: THREE.DoubleSide,
      }),
    [],
  )
  const insetGeo = useMemo(() => new THREE.PlaneGeometry(1, 1), [])
  const insetMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#C6FF3D',
        emissive: new THREE.Color('#C6FF3D'),
        emissiveIntensity: 0.55,
        toneMapped: false,
        roughness: 0.6,
      }),
    [],
  )
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(panelGeo), [panelGeo])
  const edgeMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#8f8f8f', transparent: true, opacity: 0.4 }),
    [],
  )
  useDispose(panelGeo, panelMat, insetGeo, insetMat, edgeGeo, edgeMat)

  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!group.current || W.reduce) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((c, i) => {
      c.position.z = panels[i].p[2] + Math.sin(t * 0.35 + i * 1.7) * 0.22
      c.rotation.z = panels[i].r[2] + Math.sin(t * 0.22 + i) * 0.012
    })
  })

  return (
    <group ref={group} position={center}>
      {panels.map((s, i) => (
        <group key={i} position={s.p} rotation={s.r} scale={[s.s[0], s.s[1], 1]}>
          <mesh geometry={panelGeo} material={panelMat} />
          <lineSegments geometry={edgeGeo} material={edgeMat} />
          {(i % 2 === 0) && (
            <mesh
              geometry={insetGeo}
              material={insetMat}
              position={[0.16, -0.18, 0.012]}
              scale={[0.27, 0.085, 1]}
            />
          )}
        </group>
      ))}
    </group>
  )
}

export function ContentScreens() {
  const n = PERF[W.tier].screens
  const panels = useMemo<Panel[]>(() => {
    const rand = makeRandom(31)
    const list: Panel[] = []
    for (let i = 0; i < n; i++) {
      const col = i % 3
      const row = Math.floor(i / 3)
      list.push({
        p: [(col - 1) * 5.1 + (rand() - 0.5) * 1.1, 3.4 - row * 3.1 + (rand() - 0.5) * 0.8, -i * 0.9],
        r: [-0.04 + rand() * 0.08, (rand() - 0.5) * 0.5, (rand() - 0.5) * 0.09],
        s: [4.4, 2.5],
      })
    }
    return list
  }, [n])

  return <ScreenField center={[0, 2, -78]} panels={panels} />
}

export function DigitalPanels() {
  const panels = useMemo<Panel[]>(
    () => [
      { p: [-2.6, 1.4, 0], r: [0, 0.32, -0.02], s: [2.4, 4.3] },
      { p: [1.9, 0.4, -1.6], r: [0, -0.26, 0.03], s: [2.2, 3.9] },
      { p: [5.3, 2.1, -3.4], r: [0, -0.44, -0.02], s: [1.9, 3.4] },
      { p: [-6.2, 0.2, -4.6], r: [0, 0.42, 0.04], s: [1.7, 3.0] },
    ],
    [],
  )
  return <ScreenField center={[-13, 0, -92]} panels={panels} />
}

/* ------------------------------------------------------------------ */
/* Strategy + growth — connected geometry                              */
/* ------------------------------------------------------------------ */

function buildGraph(count: number, seed: number) {
  const rand = makeRandom(seed)
  const pts: THREE.Vector3[] = []
  for (let i = 0; i < count; i++) {
    const theta = rand() * Math.PI * 2
    const phi = Math.acos(2 * rand() - 1)
    const r = 4.2 + rand() * 3.4
    pts.push(
      new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * r,
        Math.cos(phi) * r * 0.62,
        Math.sin(phi) * Math.sin(theta) * r,
      ),
    )
  }
  const pairVerts: number[] = []
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      if (pts[i].distanceTo(pts[j]) < 5.4) {
        pairVerts.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z)
      }
    }
  }
  return { pts, pairVerts }
}

export function StrategyNetwork() {
  const count = PERF[W.tier].networkNodes
  const { pts, pairVerts } = useMemo(() => buildGraph(count, 13), [count])

  const nodeGeo = useMemo(() => new THREE.SphereGeometry(0.135, 10, 8), [])
  const nodeMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#efece6', roughness: 0.5, metalness: 0.2 }),
    [],
  )
  const accentGeo = useMemo(() => new THREE.SphereGeometry(0.24, 12, 10), [])
  const accentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#C6FF3D',
        emissive: new THREE.Color('#C6FF3D'),
        emissiveIntensity: 1.1,
        toneMapped: false,
        roughness: 0.5,
      }),
    [],
  )
  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pairVerts), 3))
    return g
  }, [pairVerts])
  const lineMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#C6FF3D', transparent: true, opacity: 0.3 }),
    [],
  )
  const inst = useRef<THREE.InstancedMesh>(null)
  const group = useRef<THREE.Group>(null)
  useDispose(nodeGeo, nodeMat, lineGeo, lineMat, accentGeo, accentMat)

  useEffect(() => {
    const m = new THREE.Matrix4()
    pts.forEach((p, i) => {
      m.makeTranslation(p.x, p.y, p.z)
      inst.current?.setMatrixAt(i, m)
    })
    if (inst.current) inst.current.instanceMatrix.needsUpdate = true
  }, [pts])

  useFrame((state) => {
    if (!group.current || W.reduce) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = t * 0.055
    group.current.rotation.x = Math.sin(t * 0.1) * 0.08
  })

  return (
    <group ref={group} position={[11, 1, -52]}>
      <instancedMesh ref={inst} args={[nodeGeo, nodeMat, pts.length]} frustumCulled={false} />
      <lineSegments geometry={lineGeo} material={lineMat} />
      {pts
        .filter((_, i) => i % 7 === 0)
        .slice(0, 4)
        .map((p, i) => (
          <mesh key={i} geometry={accentGeo} material={accentMat} position={p} />
        ))}
    </group>
  )
}

export function GrowthRings() {
  const geo = useMemo(() => {
    const verts: number[] = []
    const rings = 6
    const seg = 72
    for (let r = 1; r <= rings; r++) {
      const rad = r * 1.45
      for (let i = 0; i < seg; i++) {
        const a0 = (i / seg) * Math.PI * 2
        const a1 = ((i + 1) / seg) * Math.PI * 2
        verts.push(Math.cos(a0) * rad, Math.sin(a0) * rad, 0, Math.cos(a1) * rad, Math.sin(a1) * rad, 0)
      }
    }
    const spokes = 18
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2
      verts.push(
        Math.cos(a) * 1.5,
        Math.sin(a) * 1.5,
        0,
        Math.cos(a) * rings * 1.45,
        Math.sin(a) * rings * 1.45,
        0,
      )
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts), 3))
    return g
  }, [])
  const mat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#C6FF3D', transparent: true, opacity: 0.36 }),
    [],
  )
  useDispose(geo, mat)
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!group.current || W.reduce) return
    const t = state.clock.elapsedTime
    const pulse = 0.94 + Math.sin(t * 0.6) * 0.06
    group.current.scale.setScalar(pulse)
    group.current.rotation.z = t * 0.045
  })

  return (
    <group ref={group} position={[9, 0, -108]} rotation={[-0.24, 0.28, 0]}>
      <lineSegments geometry={geo} material={mat} />
      <mesh>
        <circleGeometry args={[0.7, 24]} />
        <meshBasicMaterial color="#C6FF3D" toneMapped={false} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Creative direction — a mounted gallery of art-direction plates       */
/* ------------------------------------------------------------------ */

export function GalleryWall() {
  const tex = useMemo(() => makeGradientTexture('#555555', '#1a1a1a'), [])
  const panelGeo = useMemo(() => new THREE.PlaneGeometry(2.3, 3.0), [])
  const panelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex,
        color: '#ffffff',
        metalness: 0.15,
        roughness: 0.55,
        side: THREE.DoubleSide,
      }),
    [tex],
  )
  const rimGeo = useMemo(() => new THREE.PlaneGeometry(2.42, 3.12), [])
  const rimMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#C6FF3D',
        transparent: true,
        opacity: 0.62,
        toneMapped: false,
      }),
    [],
  )
  const slabGeo = useMemo(() => new THREE.BoxGeometry(15.8, 4.6, 0.4), [])
  const slabMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#101010', metalness: 0.5, roughness: 0.62 }),
    [],
  )
  useDispose(tex, panelGeo, panelMat, rimGeo, rimMat, slabGeo, slabMat)

  const plates = useMemo(
    () => [
      { x: -5.9, y: 2.5, s: 0.92 },
      { x: -2.95, y: 2.35, s: 1.0 },
      { x: 0, y: 2.55, s: 1.12 },
      { x: 2.95, y: 2.3, s: 0.96 },
      { x: 5.9, y: 2.5, s: 0.88 },
    ],
    [],
  )

  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!group.current || W.reduce) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((c, i) => {
      if (i === 0) return // the slab stays put
      c.position.y = plates[i - 1].y + Math.sin(t * 0.24 + i) * 0.05
    })
  })

  return (
    <group ref={group} position={[0, 2.4, -62]}>
      <mesh geometry={slabGeo} material={slabMat} position={[0, 0, -0.28]} />
      {plates.map((p, i) => (
        <group key={i} position={[p.x, p.y - 2.4, 0]} scale={p.s}>
          <mesh geometry={rimGeo} material={rimMat} position={[0, 0, -0.01]} />
          <mesh geometry={panelGeo} material={panelMat} />
        </group>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Studio — architecture that frames the mark                          */
/* ------------------------------------------------------------------ */

export function StudioSlabs() {
  const box = useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])
  const mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#131313', metalness: 0.55, roughness: 0.55 }),
    [],
  )
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(box), [box])
  const edgeMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#C6FF3D', transparent: true, opacity: 0.22 }),
    [],
  )
  useDispose(box, mat, edgeGeo, edgeMat)

  const specs = useMemo(
    () => [
      { p: [-15, 0, -4] as const, s: [0.4, 22, 9] as const, r: 0.1 },
      { p: [15.5, 0, -6] as const, s: [0.4, 26, 10] as const, r: -0.12 },
      { p: [-9, 0, 12] as const, s: [7, 18, 0.4] as const, r: 0 },
      { p: [10.5, 0, 13] as const, s: [6, 14, 0.4] as const, r: 0 },
      { p: [0.5, 0, -16] as const, s: [13, 9, 0.35] as const, r: 0 },
      { p: [-19, 0, -14] as const, s: [0.3, 15, 6] as const, r: 0.3 },
    ],
    [],
  )

  return (
    <group>
      {specs.map((s, i) => (
        <group key={i} position={s.p as unknown as THREE.Vector3Tuple} rotation={[0, s.r, 0]}>
          <mesh geometry={box} material={mat} scale={s.s as unknown as THREE.Vector3Tuple} />
          {i % 2 === 0 && (
            <lineSegments geometry={edgeGeo} material={edgeMat} scale={s.s as unknown as THREE.Vector3Tuple} />
          )}
        </group>
      ))}
    </group>
  )
}
