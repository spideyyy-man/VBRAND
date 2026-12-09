import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { makeRandom } from './geometry'
import { W } from './path'
import { PERF } from '../lib/device'

/**
 * Atmospheric motes travelling with the camera. Two point clouds instead of
 * thousands of meshes: one neutral for depth, one lime for the brand accent.
 */
export function Dust() {
  const group = useRef<THREE.Group>(null)
  const counts = PERF[W.tier]

  const { geo, limeGeo } = useMemo(() => {
    const rand = makeRandom(7)
    const make = (count: number, spread: number) => {
      const arr = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        arr[i * 3] = (rand() - 0.5) * spread
        arr[i * 3 + 1] = (rand() - 0.5) * spread * 0.62
        arr[i * 3 + 2] = -68 + (rand() - 0.5) * spread * 1.75
      }
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(arr, 3))
      return g
    }
    return { geo: make(counts.dust, 70), limeGeo: make(counts.dustLime, 46) }
  }, [counts])

  useEffect(
    () => () => {
      geo.dispose()
      limeGeo.dispose()
    },
    [geo, limeGeo],
  )

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    if (W.reduce) return
    g.rotation.z = Math.sin(t * 0.03) * 0.05
    g.rotation.x = Math.sin(t * 0.021) * 0.04
    g.position.y = Math.sin(t * 0.12) * 0.6
  })

  return (
    <group ref={group}>
      <points geometry={geo} frustumCulled={false}>
        <pointsMaterial
          size={0.075}
          sizeAttenuation
          color="#e6e3dd"
          transparent
          opacity={0.5}
          depthWrite={false}
          toneMapped={false}
        />
      </points>
      <points geometry={limeGeo} frustumCulled={false}>
        <pointsMaterial
          size={0.19}
          sizeAttenuation
          color="#C6FF3D"
          transparent
          opacity={0.5}
          depthWrite={false}
          toneMapped={false}
        />
      </points>
    </group>
  )
}
