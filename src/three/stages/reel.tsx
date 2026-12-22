import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { LAST_ACT, POS_CURVE, W } from '../path'

/** Stills from the work, in the order the camera passes them. */
const STILLS = ['northbound', 'watch', 'luma', 'signal', 'atlas-fold', 'viewfinder', 'groundwork', 'first-take', 'hero']

/*
 * The hand-offs from services, craft and formats used to cross an empty void.
 * The route through them is now lined with the work itself: screens hung either side
 * of the camera path, passed mid-travel. Each sits at act k+0.55..0.95, so at a hold
 * (W.f on an integer) every screen is out of its window and never sits behind the copy.
 */
const SPOTS = [4, 5].flatMap((k) => [0.56, 0.67, 0.78, 0.9].map((o) => k + o))
const W_SCREEN = 3.2
const H_SCREEN = W_SCREEN * 9 / 16

const UP = new THREE.Vector3(0, 1, 0)

export function Reel() {
  const meshes = useRef<(THREE.Mesh | null)[]>([])
  const items = useMemo(() => {
    const loader = new THREE.TextureLoader()
    return SPOTS.map((f, i) => {
      const u = f / LAST_ACT
      const p = POS_CURVE.getPoint(u)
      const tan = POS_CURVE.getTangent(u)
      const right = tan.clone().cross(UP).normalize()
      const side = i % 2 ? 1 : -1
      // angled toward the lane, like screens lining a corridor
      const n = tan.clone().negate().multiplyScalar(Math.cos(0.55)).addScaledVector(right, -side * Math.sin(0.55))
      const pos = p.addScaledVector(right, side * 3.4).addScaledVector(UP, 0.55 + (i % 3) * 0.3 - 0.3)
      const tex = loader.load(`/img/crafts/${STILLS[i % STILLS.length]}.jpg`)
      tex.colorSpace = THREE.SRGBColorSpace
      const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true, opacity: 0, depthWrite: false, color: new THREE.Color().setScalar(0.9) })
      return { f, pos, yaw: Math.atan2(n.x, n.z), mat, tex }
    })
  }, [])
  const geo = useMemo(() => new THREE.PlaneGeometry(W_SCREEN, H_SCREEN), [])
  useEffect(() => () => {
    geo.dispose()
    items.forEach((it) => (it.mat.dispose(), it.tex.dispose()))
  }, [geo, items])

  useFrame(() => {
    items.forEach((it, i) => {
      const m = meshes.current[i]
      if (!m) return
      // ahead of the camera: fade up from 0.55 out, full by 0.35, gone as it passes
      const d = it.f - W.f
      const o = d > 0.55 || d < -0.08 ? 0 : Math.min(1, (0.55 - d) / 0.2, (d + 0.08) / 0.13)
      m.visible = o > 0.003
      it.mat.opacity = o
    })
  })

  return (
    <group name="reel">
      {items.map((it, i) => (
        <mesh
          key={it.f}
          ref={(m) => void (meshes.current[i] = m)}
          geometry={geo}
          material={it.mat}
          position={it.pos}
          rotation={[0, it.yaw, 0]}
          visible={false}
        />
      ))}
    </group>
  )
}
