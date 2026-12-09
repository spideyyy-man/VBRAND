import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { CAM_KEYS, POS_CURVE, TGT_CURVE, W, fovAt } from './path'
import { actBlend, smoothstep } from '../lib/scroll'

/**
 * Drives the single continuous camera move.
 *
 * The scroll position resolves to a fractional act (e.g. 3.4), which is damped
 * and then sampled from a Catmull-Rom path so the transition between acts is a
 * real camera move rather than a cross-fade.
 */
export function CameraRig() {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera
  const fRef = useRef(0)
  const pos = useMemo(() => new THREE.Vector3(), [])
  const tgt = useMemo(() => new THREE.Vector3(), [])
  const last = useMemo(() => new THREE.Vector3(), [])

  useFrame((_, delta) => {
    const { i, t } = actBlend()
    const goal = i + smoothstep(t)
    const fMax = CAM_KEYS.length - 1

    const responsive = W.reduce ? 1 : Math.min(1, delta * 2.6)
    fRef.current += (goal - fRef.current) * responsive
    const f = THREE.MathUtils.clamp(fRef.current, 0, fMax)
    W.f = f

    const u = fMax === 0 ? 0 : f / fMax
    POS_CURVE.getPoint(u, pos)
    TGT_CURVE.getPoint(u, tgt)

    if (!W.reduce) {
      // Gentle pointer parallax, strongest on the opening frame.
      const near = 1 - THREE.MathUtils.smoothstep(f, 0, 1.6)
      const amt = 0.42 * near + 0.12
      pos.x += W.px * amt
      pos.y += -W.py * amt * 0.7
    }

    camera.position.copy(pos)
    camera.lookAt(tgt)

    if (!W.reduce) {
      const roll = THREE.MathUtils.clamp(-W.px * 0.012, -0.03, 0.03)
      camera.rotateZ(roll)
    }

    const fov = fovAt(f)
    if (Math.abs(camera.fov - fov) > 0.02) {
      camera.fov = fov
      camera.updateProjectionMatrix()
    }

    last.copy(pos)
  })

  return null
}
