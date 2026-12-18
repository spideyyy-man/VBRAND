import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { makeAFrameGeometry, makeACrossbarGeometry } from './geometry'
import { W } from './path'

/**
 * The mark itself. Extruded letterform in dark metal with the crossbar inlaid
 * in electric lime, plus a crisp lime edge drawing that holds the silhouette
 * at small sizes and on weaker GPUs.
 */
export function SignatureA() {
  const group = useRef<THREE.Group>(null)

  const frameGeo = useMemo(() => makeAFrameGeometry(), [])
  const barGeo = useMemo(() => makeACrossbarGeometry(), [])
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(frameGeo, 24), [frameGeo])

  const frameMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#232323',
        metalness: 0.82,
        roughness: 0.31,
        envMapIntensity: 1.85,
      }),
    [],
  )

  const barMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#C6FF3D',
        emissive: new THREE.Color('#C6FF3D'),
        emissiveIntensity: 0.85,
        metalness: 0.15,
        roughness: 0.45,
        toneMapped: false,
      }),
    [],
  )

  const edgeMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: '#C6FF3D',
        transparent: true,
        opacity: 0.42,
        toneMapped: false,
      }),
    [],
  )

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    const f = W.f
    // the mark is kept for the studio and the close, not the opening
    g.visible = f > 1.6
    if (!g.visible) return

    // Expand into a monumental structure while the camera flies the counter,
    // then settle back to object scale for the closing frame.
    const rise = THREE.MathUtils.smoothstep(f, 0.02, 1.05)
    const fall = THREE.MathUtils.smoothstep(f, 1.7, 2.6)
    const scale = 1 + rise * (1 - fall) * 1.25

    if (!W.reduce) {
      g.scale.setScalar(scale)
      g.rotation.y = Math.sin(t * 0.16) * 0.2 - 0.06
      g.rotation.x = Math.sin(t * 0.11) * 0.045
      g.position.y = Math.sin(t * 0.4) * 0.1
    } else {
      g.scale.setScalar(1)
      g.rotation.set(0, -0.06, 0)
      g.position.y = 0
    }
  })

  return (
    <group ref={group} name="signature-a">
      <mesh geometry={frameGeo} material={frameMat} castShadow={false} receiveShadow={false} />
      <mesh geometry={barGeo} material={barMat} />
      <lineSegments geometry={edgeGeo} material={edgeMat} />
    </group>
  )
}
