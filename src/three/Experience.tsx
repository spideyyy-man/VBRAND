import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { CameraRig } from './CameraRig'
import { Atmosphere } from './Atmosphere'
import { SignatureA } from './SignatureA'
import { Dust } from './Dust'
import { World } from './world'
import { W } from './path'
import { actBlend, onScroll } from '../lib/scroll'
import { PERF, getTier } from '../lib/device'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'

/** How visible the WebGL world is, per act. Keeps the GPU idle in light sections. */
function canvasOpacity(f: number) {
  // the opening frame is pure type on black; the world fades up as the headline breaks apart
  if (f < 0.22) return 0
  if (f < 0.6) return (f - 0.22) / 0.38
  // formats (6) → work (7, light) → studio (8)
  if (f < 6.45) return 1
  if (f < 6.9) return 1 - (f - 6.45) / 0.45
  if (f < 7.5) return 0
  // studio and contact are the copy-dense close: the mark stays a backdrop there instead of a slab across the text
  if (f < 7.9) return ((f - 7.5) / 0.4) * 0.45
  return 0.45
}

class GLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-obsidian">
          <div
            aria-hidden
            className="h-[46vh] w-[46vh] opacity-30"
            style={{
              background:
                'conic-gradient(from 200deg at 50% 40%, rgba(198,255,61,0.16), transparent 45%), radial-gradient(circle at 50% 55%, #232323, #101010 70%)',
              clipPath: 'polygon(50% 0%, 100% 100%, 78% 100%, 50% 38%, 22% 100%, 0% 100%)',
            }}
          />
        </div>
      )
    }
    return this.props.children
  }
}

export function Experience() {
  const tier = getTier()
  const counts = PERF[tier]
  const reduce = usePrefersReducedMotion()
  const wrap = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    W.tier = tier
    W.reduce = reduce
  }, [tier, reduce])

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      W.px = (e.clientX / window.innerWidth) * 2 - 1
      W.py = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    let lastActive = true
    const apply = () => {
      const { i, t } = actBlend()
      const o = canvasOpacity(i + t)
      const el = wrap.current
      if (el) {
        el.style.opacity = o.toFixed(3)
        el.style.visibility = o < 0.02 ? 'hidden' : 'visible'
      }
      const next = o >= 0.02
      if (next !== lastActive) {
        lastActive = next
        setActive(next)
      }
    }
    const unsub = onScroll(apply)
    apply()
    return unsub
  }, [])

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 will-change-[opacity]"
      style={{ opacity: 1 }}
    >
      <div
        className="h-full w-full transition-opacity duration-700"
        style={{ opacity: ready ? 1 : 0 }}
      >
      <GLBoundary>
        <Canvas
          dpr={counts.dpr}
          frameloop={active ? 'always' : 'never'}
          gl={{
            antialias: true,
            alpha: false,
            stencil: false,
            depth: true,
            powerPreference: 'high-performance',
          }}
          camera={{ position: [0, 0.8, 12.4], fov: 38, near: 0.1, far: 220 }}
          onCreated={({ gl, scene, camera }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping
            gl.toneMappingExposure = 1.08
            gl.setClearColor('#101010', 1)
            scene.fog = new THREE.Fog('#101010', 22, counts.fogFar)
            // Exposed for automated QA (draw-call counts, tier checks).
            ;(window as unknown as Record<string, unknown>).__vbrnd = { gl, scene, camera, tier }
          }}
        >
          <PerfGuard max={counts.dpr[1]} />
          <Suspense fallback={null}>
            <CameraRig />

            <ambientLight intensity={0.42} />
            <directionalLight position={[6, 9, 7]} intensity={1.9} color="#fffaf2" />
            <directionalLight position={[-8, 3, -6]} intensity={1.15} color="#9fb8ff" />
            <pointLight position={[-6.5, 1.5, 4]} intensity={26} distance={26} color="#C6FF3D" />
            {/* rims the mark when the camera looks back at it from the studio side */}
            <pointLight position={[0, 2.5, -9]} intensity={40} distance={34} color="#C6FF3D" />

            {/* Poly Haven studio_small_09 (CC0) under the lightformers, for real-world reflections; 8K master in media-masters/ */}
            <Environment files="/hdri/studio_small_09_1k.hdr" environmentIntensity={0.85} resolution={counts.envResolution} frames={1} background={false}>
              <Lightformer form="rect" intensity={3.4} scale={[16, 16, 1]} position={[0, 9, -8]} color="#ffffff" />
              <Lightformer form="rect" intensity={1.6} scale={[7, 22, 1]} position={[-11, 0, 5]} color="#dfe6ff" />
              <Lightformer form="rect" intensity={1.3} scale={[7, 22, 1]} position={[11, -1, 3]} color="#ffffff" />
              <Lightformer form="circle" intensity={2.6} scale={[5, 5, 1]} position={[2, -6, 6]} color="#C6FF3D" />
            </Environment>

            <Atmosphere />
            <SignatureA />
            <Dust />
            <World />
            <Warmup />
          </Suspense>
        </Canvas>
      </GLBoundary>
      </div>
    </div>
  )
}

/**
 * The canvas is hidden over the opening frame, so its first render (every shader, the environment
 * map, texture uploads) used to land on the first scroll: a near one-second stall. Compile in
 * parallel and draw one frame while the page is still idle instead.
 */
function Warmup() {
  const { gl, scene, camera, advance } = useThree()
  useEffect(() => {
    let off = false
    gl.compileAsync(scene, camera)
      .catch(() => {})
      .then(() => {
        if (off) return
        const draw = () => !off && advance(performance.now())
        if ('requestIdleCallback' in window) window.requestIdleCallback(draw, { timeout: 1200 })
        else setTimeout(draw, 200)
      })
    return () => void (off = true)
  }, [gl, scene, camera, advance])
  return null
}

/** Drop resolution when the frame budget slips, restore it when it recovers. */
function PerfGuard({ max }: { max: number }) {
  const setDpr = useThree((s) => s.setDpr)
  return (
    <PerformanceMonitor
      bounds={(hz) => [hz * 0.62, hz * 0.92]}
      onDecline={() => setDpr(1)}
      onIncline={() => setDpr(max)}
      onFallback={() => setDpr(1)}
    />
  )
}
