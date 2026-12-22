import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { W } from '../path'

/**
 * S03, the position: one frame, seen through a slab of glass.
 *
 * The board on the right of the position section is this shot. The footage plays on a
 * plane in the world; a thick glass slab hangs in front of it, and the three crops every
 * film is now cut to (16:9, 9:16, 1:1) are etched at different depths inside the glass.
 * The slab leans toward the cursor, so the crops slide against each other and the
 * picture bends through the glass. The section's passes play on it: the brief (a DOM
 * card over an empty slab), the flat log shot under the crops, then the grade wiping on.
 *
 * Everything is placed in front of the camera at the board's screen rect, read from the
 * DOM each frame by the section, so the shot sits exactly in its frame through the cuts.
 */

const DEPTH = 9

const SHOT_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uCrop;
  uniform float uLog;
  uniform float uWipe;
  uniform float uOn;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(uMap, (vUv - .5) * uCrop + .5).rgb;
    float l = dot(c, vec3(.2126, .7152, .0722));
    // log: flat, milky and colourless, as it comes off the sensor
    vec3 flat_ = mix(vec3(l), c, .25) * .7 + .09;
    // the grade: contrast and colour put back
    vec3 graded = clamp((c - .5) * 1.15 + .5, 0., 1.) * 1.05;
    float g = step(vUv.x, uWipe);
    gl_FragColor = vec4(mix(graded, flat_, uLog * (1. - g)) * uOn, 1.);
  }
`
const SHOT_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }
`

/** A unit rectangle outline, scaled per frame to the crop it marks. */
function rectLine() {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3))
  return g
}

export function PositionStage() {
  const { camera } = useThree()
  const high = W.tier === 'high'

  const shot = useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: SHOT_VERT,
      fragmentShader: SHOT_FRAG,
      uniforms: {
        uMap: { value: null as THREE.Texture | null },
        uCrop: { value: new THREE.Vector2(1, 1) },
        uLog: { value: 1 },
        uWipe: { value: 0 },
        uOn: { value: 0 },
      },
    })
    return { mat, geo: new THREE.PlaneGeometry(1, 1) }
  }, [])
  const crops = useMemo(() => {
    const geo = rectLine()
    const mk = (c: THREE.Color) => new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0 })
    const paper = new THREE.Color('#f5f3ef')
    // 16:9 the film as shot, 9:16 the phone cut in lime, 1:1 the feed cut: each at its own depth in the glass
    return { geo, list: [
      { mat: mk(paper), z: 0.06, ratio: 16 / 9 },
      { mat: mk(new THREE.Color('#c6ff3d').multiplyScalar(2.4)), z: 0.3, ratio: 9 / 16 },
      { mat: mk(paper), z: 0.18, ratio: 1 },
    ] }
  }, [])
  useEffect(() => () => {
    shot.mat.dispose()
    shot.geo.dispose()
    crops.geo.dispose()
    crops.list.forEach((c) => c.mat.dispose())
  }, [shot, crops])

  const video = useRef<{ el: HTMLVideoElement; tex: THREE.VideoTexture } | null>(null)
  useEffect(() => () => {
    const v = video.current
    if (!v) return
    v.el.pause()
    v.el.removeAttribute('src')
    v.el.load()
    v.tex.dispose()
  }, [])

  const group = useRef<THREE.Group>(null)
  const glass = useRef<THREE.Group>(null)
  const plane = useRef<THREE.Mesh>(null)
  const slab = useRef<THREE.Mesh>(null)
  const lines = useRef<(THREE.LineLoop | null)[]>([])
  const st = useRef({ rx: 0, ry: 0, crop: 0 })
  const tmp = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    const g = group.current
    const gl = glass.current
    if (!g || !gl || !plane.current || !slab.current) return
    const { t, step, bp } = W.pos
    // on while the section is pinned: from the iris opening until the shutter into services
    const on = t >= 0 && t < 1 ? 1 : 0
    g.visible = on > 0 && W.pf[2] > 0
    // rack focus: the lens holds on the glass while the shot is up (runs after the premise, which zeroes it otherwise)
    if (g.visible) {
      W.hold = DEPTH - 0.3
      W.holdK = 1
    }
    if (t > -0.3 && !video.current) {
      const el = document.createElement('video')
      el.src = '/video/atlas-fold.mp4'
      el.muted = true
      el.loop = true
      el.playsInline = true
      el.preload = 'auto'
      const tex = new THREE.VideoTexture(el)
      tex.colorSpace = THREE.SRGBColorSpace
      video.current = { el, tex }
      shot.mat.uniforms.uMap.value = tex
    }
    const v = video.current
    // the footage rolls once the brief is written, and only while the shot is up
    const roll = g.visible && step >= 1 && !W.reduce
    if (v && roll && v.el.paused) v.el.play().catch(() => {})
    else if (v && !roll && !v.el.paused) v.el.pause()
    if (!g.visible) return

    const cam = camera as THREE.PerspectiveCamera
    const [bl, bt, bw, bh] = W.pf
    const vw = innerWidth
    const vh = innerHeight
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))
    const ww = (bw / vw) * 2 * DEPTH * tan * cam.aspect
    const hh = (bh / vh) * 2 * DEPTH * tan
    tmp.set(((bl + bw / 2) / vw * 2 - 1) * DEPTH * tan * cam.aspect, (1 - (bt + bh / 2) / vh * 2) * DEPTH * tan, -DEPTH)
    const cx = tmp.x
    const cy = tmp.y
    g.position.copy(tmp).applyQuaternion(cam.quaternion).add(cam.position)
    g.quaternion.copy(cam.quaternion)

    // the footage, cover-fitted into the board
    plane.current.scale.set(ww, hh, 1)
    const va = v && v.el.videoWidth ? v.el.videoWidth / v.el.videoHeight : 16 / 9
    const ba = ww / hh
    shot.mat.uniforms.uCrop.value.set(ba < va ? ba / va : 1, ba < va ? 1 : va / ba)
    const u = shot.mat.uniforms
    const k = 1 - Math.exp(-delta * 4)
    u.uOn.value += ((step >= 1 ? 1 : 0.12) - u.uOn.value) * k
    u.uLog.value = 1
    u.uWipe.value = step >= 2 ? Math.min(1, bp * 1.6) : 0

    // the slab leans toward the cursor, with a slow breath when left alone
    const s = st.current
    const time = state.clock.elapsedTime
    const goalY = W.reduce ? 0 : W.px * 0.09 + Math.sin(time * 0.4) * 0.015
    const goalX = W.reduce ? 0 : W.py * 0.06 + Math.cos(time * 0.33) * 0.01
    const kk = 1 - Math.exp(-delta * 3)
    s.ry += (goalY - s.ry) * kk
    s.rx += (goalX - s.rx) * kk
    // nearer the lens than the footage: slid back along the sight line and shrunk, so it covers the board exactly
    const near = (DEPTH - 0.55) / DEPTH
    gl.position.set(-cx * (1 - near), -cy * (1 - near), 0.55)
    gl.rotation.set(s.rx, s.ry, 0)
    slab.current.scale.set(ww * near, hh * near, 1)

    // the crops are etched in pass two and fade once the film is finished
    s.crop += ((step === 1 ? 1 : step === 2 ? 0.25 * (1 - bp) : 0) - s.crop) * k
    crops.list.forEach((c, i) => {
      const ln = lines.current[i]
      if (!ln) return
      const h = c.ratio >= 1.7 ? Math.min(hh * 0.94, (ww * 0.94) / c.ratio) : hh * 0.88
      ln.scale.set(h * c.ratio, h, 1)
      ln.position.z = c.z - 0.55
      c.mat.opacity = s.crop
    })
  }, 0.5)

  return (
    <group ref={group} visible={false}>
      <mesh ref={plane} geometry={shot.geo} material={shot.mat} />
      <group ref={glass}>
        {crops.list.map((c, i) => (
          <lineLoop key={i} ref={(o) => void (lines.current[i] = o)} geometry={crops.geo} material={c.mat} />
        ))}
        <mesh ref={slab}>
          <boxGeometry args={[1, 1, 0.5]} />
          <MeshTransmissionMaterial
            resolution={high ? undefined : 512}
            samples={high ? 6 : 3}
            thickness={0.1}
            roughness={0}
            ior={1.3}
            chromaticAberration={0.025}
            anisotropicBlur={0}
            clearcoat={0.4}
            color="#eef6ea"
            envMapIntensity={0.6}
          />
        </mesh>
      </group>
    </group>
  )
}
