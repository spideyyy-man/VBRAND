import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { LAST_ACT, POS_CURVE, TGT_CURVE, W, fovAt } from './path'
import { actBlend, S, smoothstep } from '../lib/scroll'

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

  useFrame((_, delta) => {
    const { i, t } = actBlend()
    const goal = i + smoothstep(t)
    const fMax = LAST_ACT

    /*
     * Frame-rate independent easing that also responds to scroll velocity:
     * a fast flick catches up quickly, a slow read moves deliberately. This
     * keeps the camera from lagging behind the content on a quick scroll and
     * from feeling twitchy on a gentle one.
     */
    // Lenis already eases the scroll; this only rounds off the travel, so it stays tight to the copy.
    const speed = Math.min(4, Math.abs(S.vel) * 46)
    const k = W.reduce ? 1 : 1 - Math.exp(-delta * (7 + speed))
    fRef.current += (goal - fRef.current) * k
    const f = THREE.MathUtils.clamp(fRef.current, 0, fMax)
    W.f = f

    const u = fMax === 0 ? 0 : f / fMax
    POS_CURVE.getPoint(u, pos)
    TGT_CURVE.getPoint(u, tgt)

    if (!W.reduce) {
      // Gentle pointer parallax, strongest on the opening frame.
      const near = 1 - THREE.MathUtils.smoothstep(f, 0, 1.6)
      // held steady on the lens axis through the dive
      const lens = THREE.MathUtils.smoothstep(f, 0.45, 0.95) * (1 - THREE.MathUtils.smoothstep(f, 1.15, 1.5))
      const amt = (0.42 * near + 0.12) * (1 - lens)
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
  })

  return null
}
