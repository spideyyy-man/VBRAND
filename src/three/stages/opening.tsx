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
const LAMP_Y = 10.4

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
      <LightPool />
      <GroundFog />
      <BeamDust />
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
    gl_FragColor = vec4(uColor * k * pow(vEdge, 2.6) * 0.045 * uOn, 1.0);
  }
`

function WorkLight() {
  const spot = useRef<THREE.SpotLight>(null)
  const beam = useRef<THREE.Mesh>(null)
  const lamp = useRef<THREE.Mesh>(null)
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
  const geo = useMemo(() => new THREE.CylinderGeometry(0.14, 5.4, 13.6, 64, 1, true), [])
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
    // the tube itself goes dark between strikes
    if (lamp.current) lamp.current.scale.setScalar(on > 0.02 ? 1 : 0.0001)
  })

  return (
    <>
      <primitive object={target} />
      <spotLight ref={spot} position={[0, LAMP_Y, -0.4]} target={target} angle={0.42} penumbra={0.75} distance={40} decay={1.7} color={LIME} />
      <mesh ref={beam} geometry={geo} material={mat} position={[0, LAMP_Y - 6.8, -0.4]} renderOrder={2} />
      {/* the lamp itself: a hot bar the bloom picks up */}
      <mesh ref={lamp} position={[0, LAMP_Y + 0.05, -0.4]}>
        <boxGeometry args={[1.6, 0.07, 0.18]} />
        <meshBasicMaterial color={LIME.clone().multiplyScalar(9)} toneMapped={false} />
      </mesh>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* the floor                                                           */
/* ------------------------------------------------------------------ */

/** Puddles: a soft noise the reflection is pushed through, so it shivers and streaks like water on asphalt. */
function rippleTexture() {
  const s = 256
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, s, s)
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * s, y = Math.random() * s, r = 4 + Math.random() * 26
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    const v = Math.random() > 0.5 ? 255 : 0
    g.addColorStop(0, `rgba(${v},${v},${v},0.35)`)
    g.addColorStop(1, `rgba(${v},${v},${v},0)`)
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(14, 14)
  return tex
}

function WetFloor() {
  const ref = useRef<THREE.Mesh>(null)
  const ripple = useMemo(rippleTexture, [])
  // an empty environment of its own: the studio HDRI otherwise greys the whole floor
  const noEnv = useMemo(() => {
    const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1)
    t.mapping = THREE.EquirectangularReflectionMapping
    t.needsUpdate = true
    return t
  }, [])
  useEffect(() => () => (ripple.dispose(), noEnv.dispose()), [ripple, noEnv])
  useFrame(() => {
    // the stage floor belongs to the opening; later acts have their own ground
    if (ref.current) ref.current.visible = W.f < 1.3
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y, 6]}>
      <planeGeometry args={[420, 420]} />
      <MeshReflectorMaterial
        resolution={W.tier === 'high' ? 1024 : 512}
        blur={[90, 380]}
        mixBlur={0.9}
        mixStrength={9}
        mixContrast={1.25}
        mirror={1}
        depthScale={2.2}
        minDepthThreshold={0.1}
        maxDepthThreshold={1.6}
        distortionMap={ripple}
        distortion={0.22}
        roughness={0.55}
        metalness={1}
        envMap={noEnv}
        envMapIntensity={0}
        color="#7c7c7c"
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

const LENS_SIZE = 1.45

function Lens() {
  const group = useRef<THREE.Group>(null)
  const parts = useRef<(THREE.Group | null)[]>([])
  const mats = useMemo(() => {
    // glass that is only its reflections: black base, added on top, thin-film coating in green and violet
    const glass = new THREE.MeshPhysicalMaterial({
      color: '#000000',
      roughness: 0.04,
      metalness: 0,
      // a soft coat: at full strength the grazing edge caught the lamp as a neon ring
      clearcoat: 0.35,
      clearcoatRoughness: 0.02,
      specularIntensity: 0.45,
      iridescence: 1,
      iridescenceIOR: 1.7,
      iridescenceThicknessMinimum: 240,
      iridescenceThicknessMaximum: 520,
      envMapIntensity: 2.6,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
    const metal = new THREE.MeshStandardMaterial({ color: '#6d6d6d', metalness: 1, roughness: 0.3, envMapIntensity: 1.6 })
    const ink = new THREE.MeshStandardMaterial({ color: '#0d0d0d', metalness: 0.6, roughness: 0.55 })
    const mark = new THREE.MeshBasicMaterial({ color: LIME.clone().multiplyScalar(0.28), toneMapped: false })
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
      p.scale.setScalar(LENS_SIZE * (1 + ease * (0.4 + i * 0.06)))
    })
    if (!W.reduce) {
      const settle = 1 - THREE.MathUtils.smoothstep(W.f, 0.05, 0.4)
      g.rotation.y = (Math.sin(t * 0.21) * 0.22 + W.px * 0.25) * settle
      g.rotation.x = (Math.sin(t * 0.16) * 0.06 - W.py * 0.12) * settle
      g.position.y = 0.6 + Math.sin(t * 0.6) * 0.12 * settle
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
    float haze = .7 + .55 * n;
    float keep = smoothstep(uBreak * 1.25 - .25, uBreak * 1.25, n);
    float a = t.a * keep * on;
    if (a < .35) discard; // the core writes depth so the focus can land on it; bloom makes the glow
    float scan = .93 + .07 * sin(vUv.y * 720. + uTime * 4.);
    gl_FragColor = vec4(t.rgb * a * haze * scan * 1.35, 1.);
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
    <group position={[0, 5.6, TITLE_Z]}>
      <mesh ref={haze} position={[0, 0, -0.6]} material={mats.h} renderOrder={3}>
        <planeGeometry args={[TITLE_W * 1.6, TITLE_H * 1.9]} />
      </mesh>
      <mesh ref={title} material={mats.t} renderOrder={4}>
        <planeGeometry args={[TITLE_W, TITLE_H]} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* the air: the pool where the beam lands, ground fog, dust in the light */
/* ------------------------------------------------------------------ */

/** On for the opening only; everything below hands over as the camera passes the lens. */
const heroOn = () => W.light * (1 - THREE.MathUtils.smoothstep(W.f, 0.85, 1.2))

const FOG_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOn;
  uniform float uSeed;
  varying vec2 vUv;
  ${NOISE}
  void main() {
    vec2 p = (vUv - .5) * vec2(120., 80.);
    // rolls slowly across the stage; thicker in drifts, gone toward the edges
    float n = fbm(p * .055 + vec2(uTime * .035 + uSeed, uTime * .012));
    n = smoothstep(.35, .85, n);
    float edge = smoothstep(60., 18., length(p * vec2(.8, 1.)));
    // lit lime where the beam falls, a cold grey elsewhere
    float pool = exp(-dot(p - vec2(0., 6.), p - vec2(0., 6.)) / 46.);
    vec3 col = vec3(.018, .022, .026) + vec3(.55, .8, .2) * pool * .45;
    gl_FragColor = vec4(col * n * edge * .5 * uOn, 1.);
  }
`

function GroundFog() {
  const group = useRef<THREE.Group>(null)
  const mats = useMemo(
    () =>
      [0, 1, 2].map(
        (i) =>
          new THREE.ShaderMaterial({
            vertexShader: TITLE_VERT,
            fragmentShader: FOG_FRAG,
            uniforms: { uTime: { value: 0 }, uOn: { value: 0 }, uSeed: { value: i * 3.7 } },
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
            toneMapped: false,
          }),
      ),
    [],
  )
  useEffect(() => () => mats.forEach((m) => m.dispose()), [mats])
  useFrame((state) => {
    const on = heroOn()
    if (group.current) group.current.visible = on > 0.005
    mats.forEach((m) => {
      m.uniforms.uTime.value = state.clock.elapsedTime
      m.uniforms.uOn.value = on
    })
  })
  return (
    <group ref={group}>
      {mats.map((m, i) => (
        <mesh key={i} material={m} rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y + 0.25 + i * 0.55, 0]} renderOrder={1}>
          <planeGeometry args={[120, 80]} />
        </mesh>
      ))}
    </group>
  )
}

function LightPool() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: TITLE_VERT,
        fragmentShader: /* glsl */ `
          uniform float uOn;
          varying vec2 vUv;
          void main() {
            float r = length(vUv - .5) * 2.;
            // a hot centre and a soft shoulder, the way a lamp lands on a wet floor
            float k = exp(-r * r * 9.) * .9 + exp(-r * r * 2.6) * .25;
            gl_FragColor = vec4(vec3(.62, 1., .24) * k * .22 * uOn, 1.);
          }
        `,
        uniforms: { uOn: { value: 0 } },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  )
  const ref = useRef<THREE.Mesh>(null)
  useEffect(() => () => mat.dispose(), [mat])
  useFrame(() => {
    const on = heroOn()
    mat.uniforms.uOn.value = on
    if (ref.current) ref.current.visible = on > 0.005
  })
  return (
    <mesh ref={ref} material={mat} rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y + 0.02, -0.4]} renderOrder={1}>
      <planeGeometry args={[14, 14]} />
    </mesh>
  )
}

const DUST_VERT = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uTop;
  uniform float uDrop;
  attribute vec4 seed;
  varying float vLit;
  void main() {
    vec3 p = position;
    // slow fall and sway; wraps top to bottom so the beam never empties
    float fall = mod(p.y - uTime * (.05 + seed.x * .08) - uTop, uDrop) + uTop - uDrop;
    p.y = fall;
    p.x += sin(uTime * (.2 + seed.y * .3) + seed.z * 6.28) * .35;
    p.z += cos(uTime * (.17 + seed.x * .25) + seed.w * 6.28) * .35;
    // lit only inside the cone
    float h = clamp((uTop - p.y) / uDrop, 0., 1.);
    float rad = .14 + 5.4 * h;
    float d = length(p.xz - vec2(0., -.4));
    vLit = smoothstep(rad, rad * .55, d) * (.2 + .8 * pow(seed.w, 3.));
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    vec4 clip = projectionMatrix * mv;
    // the cursor stirs the air: motes near it on screen are pushed aside
    vec2 ndc = clip.xy / clip.w;
    vec2 away = ndc - uMouse;
    float near = smoothstep(.22, 0., length(away));
    clip.xy += normalize(away + 1e-4) * near * .12 * clip.w;
    vLit *= 1. + near * 1.5;
    gl_Position = clip;
    gl_PointSize = (1.2 + seed.z * 2.2) * 70. / -mv.z;
  }
`
const DUST_FRAG = /* glsl */ `
  uniform float uOn;
  varying float vLit;
  void main() {
    float r = length(gl_PointCoord - .5);
    float a = smoothstep(.5, 0., r);
    gl_FragColor = vec4(vec3(.85, 1., .6) * a * vLit * uOn * .9, 1.);
  }
`

function BeamDust() {
  const ref = useRef<THREE.Points>(null)
  const count = W.tier === 'high' ? 1400 : 700
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const seed = new Float32Array(count * 4)
    for (let i = 0; i < count; i++) {
      const h = Math.random()
      const a = Math.random() * Math.PI * 2
      // most motes inside the cone, a few drifting just outside it
      const r = (0.14 + 5.4 * h) * Math.sqrt(Math.random()) * 1.25
      pos.set([Math.cos(a) * r, LAMP_Y - h * 13.6, -0.4 + Math.sin(a) * r], i * 3)
      seed.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('seed', new THREE.BufferAttribute(seed, 4))
    return g
  }, [count])
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: DUST_VERT,
        fragmentShader: DUST_FRAG,
        uniforms: { uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(9, 9) }, uOn: { value: 0 }, uTop: { value: LAMP_Y }, uDrop: { value: 13.6 } },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  )
  useEffect(() => () => (geo.dispose(), mat.dispose()), [geo, mat])
  useFrame((state) => {
    const on = heroOn()
    if (ref.current) ref.current.visible = on > 0.005
    mat.uniforms.uOn.value = on
    mat.uniforms.uTime.value = W.reduce ? 0 : state.clock.elapsedTime
    mat.uniforms.uMouse.value.set(W.px, -W.py)
  })
  return <points ref={ref} geometry={geo} material={mat} frustumCulled={false} renderOrder={2} />
}
