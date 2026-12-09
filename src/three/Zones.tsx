import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { W } from './path'

/**
 * Scenery for the scenes that did not exist in the short cut of the site.
 * Each zone is here because its scene needs a spatial argument:
 *
 *  ChaosField     — the crowded category, before anything is decided
 *  IdentityStack  — the five parts of an identity, held as one plane
 *  SocialWall     — the same identity at four different crops
 *  EcosystemWeb   — the loop: position → system → content → distribution
 */

/* ------------------------------------------------------------------ */

export function ChaosField() {
  const group = useRef<THREE.Group>(null)

  /* one geometry, four materials — the cards differ by opacity bucket only */
  const cardGeo = useMemo(() => new THREE.PlaneGeometry(1, 1), [])
  const cardMats = useMemo(
    () =>
      [0.06, 0.11, 0.16, 0.21].map(
        (o) =>
          new THREE.MeshBasicMaterial({
            color: '#F5F3EF',
            transparent: true,
            opacity: o,
            side: THREE.DoubleSide,
            depthWrite: false,
          }),
      ),
    [],
  )

  const cards = useMemo(() => {
    // deterministic scatter — a seeded generator, so the layout is stable
    let seed = 7
    const rnd = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    return Array.from({ length: W.tier === 'high' ? 22 : 12 }, (_, i) => ({
      p: [(rnd() - 0.5) * 26, (rnd() - 0.5) * 11 + 1.5, -18 + (rnd() - 0.5) * 16] as [number, number, number],
      r: [(rnd() - 0.5) * 1.4, (rnd() - 0.5) * 1.6, (rnd() - 0.5) * 1.2] as [number, number, number],
      s: 0.7 + rnd() * 2.1,
      a: 0.06 + rnd() * 0.16,
      i,
    }))
  }, [])

  useFrame((state) => {
    if (!group.current || W.reduce) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((c, i) => {
      c.rotation.z = Math.sin(t * 0.16 + i) * 0.16
      c.position.y += Math.sin(t * 0.3 + i * 1.7) * 0.0008
    })
  })

  return (
    <group ref={group}>
      {cards.map((c) => (
        <mesh
          key={c.i}
          geometry={cardGeo}
          material={cardMats[Math.min(3, Math.floor(c.a / 0.06))]}
          position={c.p}
          rotation={c.r}
          scale={[c.s, c.s * 0.62, 1]}
        />
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */

export function IdentityStack() {
  const group = useRef<THREE.Group>(null)
  const LAYERS = [
    { x: -2.6, c: '#F5F3EF', o: 0.10 },
    { x: -1.3, c: '#A8A8A8', o: 0.12 },
    { x: 0, c: '#C6FF3D', o: 0.16 },
    { x: 1.3, c: '#A8A8A8', o: 0.12 },
    { x: 2.6, c: '#F5F3EF', o: 0.10 },
  ]

  useFrame((state) => {
    if (!group.current || W.reduce) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = -0.32 + Math.sin(t * 0.18) * 0.1
  })

  return (
    <group ref={group} position={[16, 2.4, -60]} rotation={[0, -0.32, 0]}>
      {LAYERS.map((l, i) => (
        <mesh key={i} position={[l.x, 0, i * 0.02]}>
          <planeGeometry args={[1.1, 7.4]} />
          <meshBasicMaterial color={l.c} transparent opacity={l.o} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.1]}>
        <boxGeometry args={[6.4, 0.03, 0.03]} />
        <meshBasicMaterial color="#C6FF3D" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------ */

export function SocialWall() {
  const frames = useMemo(
    () =>
      [
        { p: [-4.2, 1.2, 0], s: [2.6, 3.3] }, // 4:5
        { p: [-0.9, 1.2, 0.4], s: [2.2, 3.9] }, // 9:16
        { p: [2.4, 1.2, -0.2], s: [3.6, 2.0] }, // 16:9
        { p: [5.4, 1.2, 0.6], s: [3.2, 1.7] }, // 1.91:1
      ].map((f) => {
        const plane = new THREE.PlaneGeometry(f.s[0], f.s[1])
        return { ...f, plane, edges: new THREE.EdgesGeometry(plane) }
      }),
    [],
  )

  const panelMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#121212', transparent: true, opacity: 0.85, side: THREE.DoubleSide }),
    [],
  )
  const edgeMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#C6FF3D', transparent: true, opacity: 0.35 }),
    [],
  )

  return (
    <group position={[10, 1.2, -120]} rotation={[0, -0.5, 0]}>
      {frames.map((f, i) => (
        <group key={i} position={f.p as unknown as THREE.Vector3Tuple}>
          <mesh geometry={f.plane} material={panelMat} />
          <lineSegments geometry={f.edges} material={edgeMat} />
        </group>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */

export function EcosystemWeb() {
  const group = useRef<THREE.Group>(null)

  const { nodes, links } = useMemo(() => {
    const count = 5
    const n = Array.from({ length: count }, (_, i) => {
      const a = (-Math.PI / 2) + (i / count) * Math.PI * 2
      return new THREE.Vector3(Math.cos(a) * 5.2, Math.sin(a) * 5.2 + 1.5, 0)
    })
    const segs: number[] = []
    n.forEach((v, i) => {
      const next = n[(i + 1) % count]
      segs.push(v.x, v.y, v.z, next.x, next.y, next.z)
      segs.push(v.x, v.y, v.z, 0, 1.5, 0)
    })
    return { nodes: n, links: new Float32Array(segs) }
  }, [])

  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(links, 3))
    return g
  }, [links])

  useFrame((state) => {
    if (!group.current || W.reduce) return
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.08
  })

  return (
    <group ref={group} position={[0, 0.2, -140]} rotation={[0, 0.3, 0]}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#C6FF3D" transparent opacity={0.22} />
      </lineSegments>
      {nodes.map((n, i) => (
        <mesh key={i} position={n}>
          <sphereGeometry args={[0.16, 12, 12]} />
          <meshBasicMaterial color="#C6FF3D" />
        </mesh>
      ))}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#F5F3EF" />
      </mesh>
    </group>
  )
}
