import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { W } from './path'

const FOG = new THREE.Color('#101010')

/** Vertical gradient skydome so no frame is ever flat black. */
function atmosphereTexture() {
  const c = document.createElement('canvas')
  c.width = 16
  c.height = 256
  const ctx = c.getContext('2d')
  if (!ctx) return null
  const g = ctx.createLinearGradient(0, 0, 0, 256)
  g.addColorStop(0, '#191919')
  g.addColorStop(0.42, '#121212')
  g.addColorStop(0.72, '#0d0d0d')
  g.addColorStop(1, '#080808')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 16, 256)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.minFilter = THREE.LinearFilter
  tex.generateMipmaps = false
  return tex
}

/** Receding grid with a radial falloff — gives every act a floor and a horizon. */
function floorTexture() {
  const size = 512
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')
  if (!ctx) return null

  ctx.fillStyle = '#0b0b0b'
  ctx.fillRect(0, 0, size, size)

  // soft lime pool of light in the middle
  const glow = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  glow.addColorStop(0, 'rgba(198,255,61,0.10)')
  glow.addColorStop(0.45, 'rgba(198,255,61,0.03)')
  glow.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, size, size)

  ctx.strokeStyle = 'rgba(245,243,239,0.07)'
  ctx.lineWidth = 1
  const step = size / 16
  for (let i = 0; i <= 16; i++) {
    const p = Math.round(i * step) + 0.5
    ctx.beginPath()
    ctx.moveTo(p, 0)
    ctx.lineTo(p, size)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, p)
    ctx.lineTo(size, p)
    ctx.stroke()
  }

  // fade the grid out towards the edges so the plane has no visible border
  const fade = ctx.createRadialGradient(size / 2, size / 2, size * 0.12, size / 2, size / 2, size * 0.5)
  fade.addColorStop(0, 'rgba(0,0,0,0)')
  fade.addColorStop(0.7, 'rgba(11,11,11,0.55)')
  fade.addColorStop(1, 'rgba(11,11,11,1)')
  ctx.fillStyle = fade
  ctx.fillRect(0, 0, size, size)

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

export function Atmosphere() {
  const camera = useThree((s) => s.camera)
  const scene = useThree((s) => s.scene)
  const skyRef = useRef<THREE.Mesh>(null)
  const floorRef = useRef<THREE.Mesh>(null)

  const skyTex = useMemo(() => atmosphereTexture(), [])
  const floorTex = useMemo(() => floorTexture(), [])

  const skyGeo = useMemo(() => new THREE.SphereGeometry(150, 24, 16), [])
  const floorGeo = useMemo(() => new THREE.PlaneGeometry(190, 190), [])

  useEffect(
    () => () => {
      skyGeo.dispose()
      floorGeo.dispose()
      skyTex?.dispose()
      floorTex?.dispose()
    },
    [skyGeo, floorGeo, skyTex, floorTex],
  )

  useFrame(() => {
    const sky = skyRef.current
    if (sky) {
      sky.position.copy(camera.position)
      // the opening is a black soundstage; the haze comes up once we are through the lens
      const k = 0.2 + 0.8 * THREE.MathUtils.smoothstep(W.f, 0.9, 1.3)
      ;(sky.material as THREE.MeshBasicMaterial).color.setScalar(k)
      // the fog goes black with it, or the far floor reads as grey concrete
      if (scene.fog) scene.fog.color.copy(FOG).multiplyScalar(k)
    }
    if (floorRef.current && !W.reduce) {
      // keep the floor centred under the camera so it reads as endless
      floorRef.current.position.x = camera.position.x
      floorRef.current.position.z = camera.position.z
    }
  })

  return (
    <group>
      <mesh ref={skyRef} geometry={skyGeo} frustumCulled={false}>
        <meshBasicMaterial
          map={skyTex ?? undefined}
          side={THREE.BackSide}
          depthWrite={false}
          fog={false}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={floorRef} geometry={floorGeo} rotation={[-Math.PI / 2, 0, 0]} position={[0, -10, 0]}>
        {/* unlit: the scene's point lights flooded a lit floor into a grey slab with a visible edge; it now shows exactly its dark grid and fogs out */}
        <meshBasicMaterial
          map={floorTex ?? undefined}
          transparent
          opacity={0.9}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
