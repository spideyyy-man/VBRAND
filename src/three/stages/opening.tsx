import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshReflectorMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { W } from '../path'

/**
 * The opening shot. Total darkness, one lime work light buzzes on over a black
 * soundstage with a wet floor, and finds a lens floating in the void. The title
 * is projected light in the haze. Scrolling pulls the lens elements apart in
 * slow motion and the camera flies through them; the iris (Hero.tsx) closes on
 * the last element.
 *
 * Everything here keys off W.f (0 = the wide, 1 = inside the lens) and W.light
 * (the work light's flicker, which also drives exposure in Post).
 */

const LIME = new THREE.Color('#c6ff3d')
const FLOOR_Y = -3.2
const TITLE_Z = -11

/** A fluorescent tube striking: dark, three failed strikes, a dim catch, then full with a faint buzz. */
function strike(t: number) {
  if (t < 0.6) return 0
  if (t < 0.66) return 0.9
  if (t < 0.8) return 0
  if (t < 0.84) return 0.6
  if (t < 1.02) return 0.04
  if (t < 1.3) return 0.45
  if (t < 1.36) return 0
  if (t < 1.9) return 0.55 + (t - 1.36) * 0.83
  return 1 - 0.035 * Math.max(0, Math.sin(t * 61) * Math.sin(t * 7.3))
}

/** Seconds since the visitor could first see the stage (the intro has gone). */
function useStageClock() {
  const t0 = useRef(-1)
  return (now: number) => {
    if (t0.current < 0) {
      if (document.documentElement.dataset.booted !== '1') return -1
      t0.current = now
    }
    return now - t0.current
  }
}

export function OpeningStage() {
  return (
    <>
      <WorkLight />
      <WetFloor />
      <Lens />
      <ProjectedTitle />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* the light                                                           */
/* ------------------------------------------------------------------ */

const BEAM_VERT = /* glsl */ `
  varying vec3 vPos;
  varying float vH;
  varying float vEdge;
  void main() {
    vPos = position;
    vH = uv.y;
    vec3 n = normalize(normalMatrix * normal);
    vec3 v = normalize(-(modelViewMatrix * vec4(position, 1.0)).xyz);
    vEdge = abs(dot(n, v));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const BEAM_FRAG = /* glsl */ `
  uniform float uOn;
  uniform float uTime;
  uniform vec3 uColor;
  varying vec3 vPos;
  varying float vH;
  varying float vEdge;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    // brightest at the lamp, thinning toward the floor; dust drifting through it
    float along = vH;
    float a = atan(vPos.x, vPos.z);
    float dust = noise(vec2(a * 3.0, along * 6.0 - uTime * 0.12)) * 0.6 + noise(vec2(a * 9.0, along * 14.0 + uTime * 0.05)) * 0.4;
    float k = pow(along, 1.6) * (0.55 + 0.45 * dust);
    // a volume, not a surface: thick through the middle, nothing at the silhouette
    gl_FragColor = vec4(uColor * k * pow(vEdge, 2.2) * 0.07 * uOn, 1.0);
  }
`

function WorkLight() {
  const spot = useRef<THREE.SpotLight>(null)
  const beam = useRef<THREE.Mesh>(null)
  const clock = useStageClock()
  const target = useMemo(() => {
    const o = new THREE.Object3D()
    o.position.set(0, FLOOR_Y, 0)
    return o
  }, [])
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: BEAM_VERT,
        fragmentShader: BEAM_FRAG,
        uniforms: { uOn: { value: 0 }, uTime: { value: 0 }, uColor: { value: LIME.clone().multiplyScalar(1.4) } },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    [],
  )
  // a cone from the lamp (apex up) to a pool on the floor
  const geo = useMemo(() => new THREE.CylinderGeometry(0.12, 6.2, 15.8, 48, 1, true), [])
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat])

  useFrame((state) => {
    const t = clock(state.clock.elapsedTime)
    const on = W.reduce ? 1 : t < 0 ? 0 : strike(t)
    W.light = on
    // the lamp stays the key light of the opening only; it hands over to the scene lights as we pass through
    const hero = 1 - THREE.MathUtils.smoothstep(W.f, 0.9, 1.3)
    if (spot.current) spot.current.intensity = 240 * on * hero
    mat.uniforms.uOn.value = on * hero
    mat.uniforms.uTime.value = state.clock.elapsedTime
    if (beam.current) beam.current.visible = hero > 0.01
  })

  return (
    <>
      <primitive object={target} />
      <spotLight ref={spot} position={[0, 12.6, -0.4]} target={target} angle={0.42} penumbra={0.75} distance={40} decay={1.7} color={LIME} />
      <mesh ref={beam} geometry={geo} material={mat} position={[0, 12.6 - 7.9, -0.4]} renderOrder={2} />
      {/* the lamp itself: a hot bar the bloom picks up */}
      <mesh position={[0, 12.65, -0.4]}>
        <boxGeometry args={[1.3, 0.06, 0.16]} />
        <meshBasicMaterial color={LIME.clone().multiplyScalar(6)} toneMapped={false} />
      </mesh>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* the floor                                                           */
/* ------------------------------------------------------------------ */

function WetFloor() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(() => {
    // the stage floor belongs to the opening; later acts have their own ground
    if (ref.current) ref.current.visible = W.f < 1.3
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y, 6]}>
      <planeGeometry args={[420, 420]} />
      <MeshReflectorMaterial
        resolution={W.tier === 'high' ? 1024 : 512}
        blur={[520, 120]}
        mixBlur={1.4}
        mixStrength={3.2}
        mixContrast={1.1}
        mirror={0.85}
        depthScale={1.1}
        minDepthThreshold={0.25}
        maxDepthThreshold={1.2}
        roughness={1}
        metalness={1}
        color="#000000"
      />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/* the lens                                                            */
/* ------------------------------------------------------------------ */

/** Front to rear: radius, resting z, spread z (where it ends up as the camera flies through). */
const ELEMENTS = [
  { r: 2.25, z: 4.2, to: 27 },
  { r: 2.05, z: 3.3, to: 21.5 },
  { r: 1.8, z: 2.4, to: 16.5 },
  { r: 1.55, z: 1.5, to: 12.2 },
  { r: 1.4, z: 0.6, to: 8.8 },
  { r: 1.5, z: -0.4, to: 6.3 },
]

function Lens() {
  const group = useRef<THREE.Group>(null)
  const parts = useRef<(THREE.Group | null)[]>([])
  const mats = useMemo(() => {
    // glass that is only its reflections: black base, added on top, thin-film coating in green and violet
    const glass = new THREE.MeshPhysicalMaterial({
      color: '#000000',
      roughness: 0.04,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      iridescence: 1,
      iridescenceIOR: 1.7,
      iridescenceThicknessMinimum: 240,
      iridescenceThicknessMaximum: 520,
      envMapIntensity: 5,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    const metal = new THREE.MeshStandardMaterial({ color: '#6d6d6d', metalness: 1, roughness: 0.3, envMapIntensity: 1.6 })
    const ink = new THREE.MeshStandardMaterial({ color: '#0d0d0d', metalness: 0.6, roughness: 0.55 })
    const mark = new THREE.MeshBasicMaterial({ color: LIME.clone().multiplyScalar(2.2), toneMapped: false })
    return { glass, metal, ink, mark }
  }, [])
  const geos = useMemo(
    () =>
      ELEMENTS.map((e) => ({
        glass: new THREE.SphereGeometry(e.r, 64, 24),
        ring: new THREE.TorusGeometry(e.r + 0.05, 0.07, 12, 96),
        barrel: new THREE.CylinderGeometry(e.r + 0.14, e.r + 0.14, 0.55, 96, 1, true),
      })),
    [],
  )
  const markGeo = useMemo(() => new THREE.TorusGeometry(ELEMENTS[0].r + 0.16, 0.012, 6, 128), [])
  useEffect(
    () => () => {
      Object.values(mats).forEach((m) => m.dispose())
      geos.forEach((g) => Object.values(g).forEach((x) => x.dispose()))
      markGeo.dispose()
    },
    [mats, geos, markGeo],
  )

  useFrame((state) => {
    const g = group.current
    if (!g) return
    g.visible = W.f < 1.05
    if (!g.visible) return
    const t = state.clock.elapsedTime
    // a slow breath apart while you look at it, then the scroll pulls it open
    const idle = W.reduce ? 0 : 0.035 * (1 + Math.sin(t * 0.45))
    const s = THREE.MathUtils.smoothstep(W.f, 0.12, 0.88)
    const ease = s * s * (3 - 2 * s)
    ELEMENTS.forEach((e, i) => {
      const p = parts.current[i]
      if (!p) return
      const rest = e.z + (e.z - 1.8) * idle
      p.position.z = THREE.MathUtils.lerp(rest, e.to, ease)
      // each element drifts off axis and turns a little, the way an exploded view hangs
      const k = ease * (1 - ease) * 4
      p.position.x = Math.sin(i * 2.1) * 0.9 * k
      p.position.y = Math.cos(i * 1.7) * 0.6 * k
      p.rotation.set(Math.sin(i * 1.3) * 0.5 * k, Math.cos(i * 0.9) * 0.6 * k, t * 0.02 * (i % 2 ? 1 : -1))
      p.scale.setScalar(1 + ease * (0.55 + i * 0.08))
    })
    if (!W.reduce) {
      const settle = 1 - THREE.MathUtils.smoothstep(W.f, 0.05, 0.4)
      g.rotation.y = (Math.sin(t * 0.21) * 0.22 + W.px * 0.25) * settle
      g.rotation.x = (Math.sin(t * 0.16) * 0.06 - W.py * 0.12) * settle
      g.position.y = Math.sin(t * 0.6) * 0.12 * settle
    }
  })

  return (
    <group ref={group} name="lens">
      {ELEMENTS.map((_, i) => (
        <group key={i} ref={(o) => void (parts.current[i] = o)}>
          <mesh geometry={geos[i].glass} material={mats.glass} scale={[1, 1, 0.13]} renderOrder={1} />
          <mesh geometry={geos[i].ring} material={mats.metal} />
          <mesh geometry={geos[i].barrel} material={i % 2 ? mats.ink : mats.metal} rotation={[Math.PI / 2, 0, 0]} />
          {i === 0 && <mesh geometry={markGeo} material={mats.mark} position={[0, 0, 0.3]} />}
        </group>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* the title, projected into the haze                                  */
/* ------------------------------------------------------------------ */

const TITLE_W = 24
const TITLE_H = TITLE_W / 2

function titleTexture() {
  const c = document.createElement('canvas')
  c.width = 2048
  c.height = 1024
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  const draw = () => {
    const ctx = c.getContext('2d')!
    ctx.clearRect(0, 0, c.width, c.height)
    ctx.font = "600 300px 'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif"
    ctx.textBaseline = 'middle'
    const lines: [string, string, 'left' | 'right'][] = [
      ['Films', '#f5f3ef', 'left'],
      ['people', '#c6ff3d', 'right'],
      ['remember.', '#f5f3ef', 'left'],
    ]
    lines.forEach(([word, color, align], i) => {
      ctx.fillStyle = color
      ctx.textAlign = align
      ctx.fillText(word, align === 'left' ? 90 : c.width - 90, 190 + i * 320)
    })
    tex.needsUpdate = true
  }
  draw()
  document.fonts?.load("600 300px 'Space Grotesk Variable'").then(draw).catch(() => {})
  return tex
}

const TITLE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const NOISE = /* glsl */ `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0., a = .5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= .5; }
    return v;
  }
`
const TITLE_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTime;
  uniform vec3 uOn;
  uniform float uBreak;
  varying vec2 vUv;
  ${NOISE}
  void main() {
    vec2 uv = vUv;
    // the haze the light lands in moves, so the letters do too
    float n = fbm(uv * vec2(5., 2.5) + vec2(uTime * .045, uTime * .02));
    vec2 drift = (vec2(fbm(uv * 3. + 4.1 + uTime * .03), fbm(uv * 3. + 9.3 - uTime * .03)) - .5);
    uv += drift * (.003 + uBreak * .22);
    vec4 t = texture2D(uMap, uv);
    // one line at a time, each a tube striking on
    float line = clamp(floor((1. - vUv.y) * 3.), 0., 2.);
    float on = line < .5 ? uOn.x : line < 1.5 ? uOn.y : uOn.z;
    // scattering: thick haze glows, thin haze lets the beam through
    float haze = .45 + .9 * n;
    float keep = smoothstep(uBreak * 1.25 - .25, uBreak * 1.25, n);
    float a = t.a * keep * on;
    if (a < .35) discard; // the core writes depth so the focus can land on it; bloom makes the glow
    float scan = .93 + .07 * sin(vUv.y * 720. + uTime * 4.);
    gl_FragColor = vec4(t.rgb * a * haze * scan * 2.4, 1.);
  }
`
const HAZE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOn;
  varying vec2 vUv;
  ${NOISE}
  void main() {
    // the beam's footprint on the air around the words
    vec2 p = (vUv - .5) * vec2(2.2, 2.6);
    float pool = exp(-dot(p, p) * 1.4);
    float n = fbm(vUv * vec2(4., 2.) + vec2(uTime * .03, -uTime * .02));
    gl_FragColor = vec4(vec3(.62, .66, .6) * pool * (.25 + n) * .06 * uOn, 1.);
  }
`

function ProjectedTitle() {
  const title = useRef<THREE.Mesh>(null)
  const haze = useRef<THREE.Mesh>(null)
  const clock = useStageClock()
  const map = useMemo(titleTexture, [])
  const mats = useMemo(() => {
    const t = new THREE.ShaderMaterial({
      vertexShader: TITLE_VERT,
      fragmentShader: TITLE_FRAG,
      uniforms: { uMap: { value: map }, uTime: { value: 0 }, uOn: { value: new THREE.Vector3() }, uBreak: { value: 0 } },
      blending: THREE.AdditiveBlending,
      transparent: true,
      toneMapped: false,
    })
    const h = new THREE.ShaderMaterial({
      vertexShader: TITLE_VERT,
      fragmentShader: HAZE_FRAG,
      uniforms: { uTime: { value: 0 }, uOn: { value: 0 } },
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    })
    return { t, h }
  }, [map])
  useEffect(() => () => (map.dispose(), mats.t.dispose(), mats.h.dispose()), [map, mats])

  useFrame((state) => {
    const now = state.clock.elapsedTime
    const t = clock(now)
    // the projector comes up after the work light has caught, one line after another
    const line = (d: number) => (W.reduce ? 1 : t < 0 ? 0 : strike(Math.max(0, t - 0.9 - d) + (t > 0.9 + d ? 0.6 : 0)))
    mats.t.uniforms.uOn.value.set(line(0), line(0.35), line(0.7))
    // the camera flies into the words and they come apart into the haze
    const brk = THREE.MathUtils.smoothstep(W.f, 0.08, 0.5)
    mats.t.uniforms.uBreak.value = brk
    mats.t.uniforms.uTime.value = now
    mats.h.uniforms.uTime.value = now
    mats.h.uniforms.uOn.value = W.light * (1 - brk)
    const vis = W.f < 0.75
    if (title.current) title.current.visible = vis
    if (haze.current) haze.current.visible = vis
  })

  return (
    <group position={[0, 3.4, TITLE_Z]}>
      <mesh ref={haze} position={[0, 0, -0.6]} material={mats.h} renderOrder={3}>
        <planeGeometry args={[TITLE_W * 1.6, TITLE_H * 1.9]} />
      </mesh>
      <mesh ref={title} material={mats.t} renderOrder={4}>
        <planeGeometry args={[TITLE_W, TITLE_H]} />
      </mesh>
    </group>
  )
}
