import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { W } from '../path'
import { SERVICES } from '../../content/site'
import { SCENES } from '../../sections/ServiceScenes'

/**
 * S04, the services: eight small lit sets in a dark stage, and the camera cranes between them.
 *
 * Each craft is a set of its own: its shot up on a monitor, a lamp on a stand throwing a
 * pool of the craft's colour on the floor. The camera holds on one set while its craft is
 * read, then rises, pulls back and drops onto the next as the scroll moves on; the lamps
 * come up as it arrives and fall away behind it.
 *
 * Camera-locked like the position: the set on screen lands exactly on the section's frame
 * (read from the DOM each frame), so the crew's overlays in the page sit on its monitor.
 * Authored in units of one monitor width; the whole row is scaled to the frame.
 */

const DEPTH = 8
const N = SERVICES.length
/** set to set, in monitor widths */
const SP = 1.55
const SH = 9 / 16
const FLOOR = -SH / 2 - 0.42
/* each set's lamp: tungsten, dusk rose, blue hour and the rest of the site's grade */
const HUES = ['#ff9a52', '#d0637f', '#5b84d6', '#e0b27a', '#ffb347', '#c6ff3d', '#8fb0ff', '#ff7a5a'].map((h) => new THREE.Color(h))
/* lamp head per set: right of the monitor, a little forward; the pool it throws lands in front of the stand */
const LAMP = (i: number) => new THREE.Vector3(i * SP + 0.66, 0.42, 0.42)
const POOL = (i: number) => new THREE.Vector3(i * SP + 0.12, FLOOR, 0.36)

const VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vP;
  void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }
`
const SCREEN_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uLit;
  uniform vec2 uCrop;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(uMap, (vUv - .5) * uCrop + .5).rgb;
    // a monitor that's switched down still shows its picture, just dark and flat
    float l = dot(c, vec3(.2126, .7152, .0722));
    c = mix(vec3(l), c, .35 + .65 * uLit) * (.16 + .84 * uLit);
    gl_FragColor = vec4(c, 1.);
  }
`
const FLOOR_FRAG = /* glsl */ `
  uniform vec3 uPool[${N}];
  uniform vec3 uCol[${N}];
  uniform float uLit[${N}];
  uniform float uSp;
  uniform float uC;
  varying vec3 vP;
  void main() {
    // the floor plane is authored in its own xy; y here runs toward the camera
    vec2 p = vec2(vP.x, -vP.y);
    vec3 col = vec3(.018);
    for (int i = 0; i < ${N}; i++) {
      vec2 d = (p - uPool[i].xz) / vec2(.62, .34);
      float pool = exp(-dot(d, d) * 1.6);
      // the monitor's own spill, a soft band just in front of it
      vec2 s = (p - vec2(uPool[i].x - .12, .08)) / vec2(.55, .16);
      float spill = exp(-dot(s, s) * 2.);
      col += uCol[i] * (pool * .55 + spill * .12) * uLit[i];
    }
    // the stage falls off into the dark beyond the sets in front of and behind the camera's lane
    float edge = smoothstep(1.4, .2, abs(p.x - uC * uSp)) ;
    float depth = smoothstep(-1.6, -.2, p.y) * smoothstep(1.4, .6, p.y);
    gl_FragColor = vec4(col * (.35 + .65 * edge) * depth, 1.);
  }
`
const CONE_FRAG = /* glsl */ `
  uniform vec3 uCol;
  uniform float uLit;
  varying vec2 vUv;
  varying vec3 vP;
  void main() {
    // haze in the beam: thin at the head, spreading toward the floor, soft at the edges
    float along = 1. - vUv.y;
    float a = along * (1. - along * .55) * uLit * .07;
    gl_FragColor = vec4(uCol * a, 1.);
  }
`

export function ServicesStage() {
  const { camera } = useThree()

  const set = useMemo(() => {
    const loader = new THREE.TextureLoader()
    const quad = new THREE.PlaneGeometry(1, SH)
    const bezel = new THREE.BoxGeometry(1.03, SH + 0.03, 0.04)
    const pole = new THREE.CylinderGeometry(0.007, 0.007, 1, 6)
    const foot = new THREE.CylinderGeometry(0.12, 0.12, 0.012, 20)
    const head = new THREE.BoxGeometry(0.1, 0.07, 0.12)
    // open cone, tip at the lamp head, opening toward the floor; height 1, scaled to reach the pool
    const cone = new THREE.ConeGeometry(0.3, 1, 28, 1, true)
    cone.translate(0, -0.5, 0)
    const dark = new THREE.MeshBasicMaterial({ color: '#0b0b0b', fog: false })
    const metal = new THREE.MeshBasicMaterial({ color: '#1a1a1a', fog: false })
    const screens = SERVICES.map((s) => {
      const poster = loader.load(SCENES[s.id].poster)
      poster.colorSpace = THREE.SRGBColorSpace
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: SCREEN_FRAG,
        uniforms: { uMap: { value: poster }, uLit: { value: 0 }, uCrop: { value: new THREE.Vector2(1, 1) } },
      })
      return { poster, mat }
    })
    const cones = HUES.map((c) => new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: CONE_FRAG,
      uniforms: { uCol: { value: c }, uLit: { value: 0 } },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    }))
    const lamps = HUES.map((c) => new THREE.MeshBasicMaterial({ color: c.clone(), fog: false, toneMapped: false }))
    const floor = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FLOOR_FRAG,
      uniforms: {
        uPool: { value: Array.from({ length: N }, (_, i) => POOL(i)) },
        uCol: { value: HUES },
        uLit: { value: new Array(N).fill(0) },
        uSp: { value: SP },
        uC: { value: 0 },
      },
    })
    const floorGeo = new THREE.PlaneGeometry(N * SP + 4, 3.2).translate((N - 1) * SP / 2, 0, 0)
    return { quad, bezel, pole, foot, head, cone, dark, metal, screens, cones, lamps, floor, floorGeo }
  }, [])

  useEffect(() => () => {
    const s = set
    ;[s.quad, s.bezel, s.pole, s.foot, s.head, s.cone, s.floorGeo].forEach((g) => g.dispose())
    ;[s.dark, s.metal, s.floor, ...s.cones, ...s.lamps].forEach((m) => m.dispose())
    s.screens.forEach((x) => (x.mat.dispose(), x.poster.dispose()))
  }, [set])

  // one decoder: only the set the camera is on plays its footage
  const video = useRef<{ el: HTMLVideoElement; tex: THREE.VideoTexture; k: number } | null>(null)
  useEffect(() => () => {
    const v = video.current
    if (!v) return
    v.el.pause()
    v.el.removeAttribute('src')
    v.el.load()
    v.tex.dispose()
  }, [])

  const group = useRef<THREE.Group>(null)
  const crane = useRef<THREE.Group>(null)
  const row = useRef<THREE.Group>(null)
  const tmp = useMemo(() => new THREE.Vector3(), [])
  const lampDir = useMemo(() => new THREE.Vector3(), [])
  const UP = useMemo(() => new THREE.Vector3(0, 1, 0), [])

  /* lamp stands, heads and beams are static in row space: placed once */
  const rig = useMemo(() => SERVICES.map((_, i) => {
    const head = LAMP(i)
    const pool = POOL(i)
    lampDir.copy(head).sub(pool)
    const len = lampDir.length()
    const q = new THREE.Quaternion().setFromUnitVectors(UP, lampDir.normalize())
    return { head, len, q }
  }), [lampDir, UP])

  useFrame((_, delta) => {
    const g = group.current
    const cr = crane.current
    const rw = row.current
    if (!g || !cr || !rw) return
    const { t, c } = W.svc
    g.visible = t > -0.02 && t < 1 && W.sf[2] > 0
    const k = Math.round(c)

    // the footage follows the camera: swap the one decoder to the set it's landing on
    if (g.visible && !video.current) {
      const el = document.createElement('video')
      el.muted = true
      el.loop = true
      el.playsInline = true
      el.preload = 'auto'
      const tex = new THREE.VideoTexture(el)
      tex.colorSpace = THREE.SRGBColorSpace
      video.current = { el, tex, k: -1 }
    }
    const v = video.current
    if (v && g.visible && v.k !== k) {
      if (v.k >= 0) set.screens[v.k].mat.uniforms.uMap.value = set.screens[v.k].poster
      v.k = k
      v.el.src = SCENES[SERVICES[k].id].src
    }
    const roll = g.visible && W.svc.live && !W.reduce
    if (v && roll && v.el.paused) v.el.play().catch(() => {})
    else if (v && !roll && !v.el.paused) v.el.pause()
    // hold the poster until the new clip has a frame, so the monitor never flashes black
    if (v && v.k >= 0 && v.el.readyState >= 2) set.screens[v.k].mat.uniforms.uMap.value = v.tex
    if (!g.visible) return

    // the lens holds on the monitors
    W.hold = DEPTH
    W.holdK = 1

    const cam = camera as THREE.PerspectiveCamera
    const [bl, bt, bw, bh] = W.sf
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))
    const ww = (bw / innerWidth) * 2 * DEPTH * tan * cam.aspect
    tmp.set(((bl + bw / 2) / innerWidth * 2 - 1) * DEPTH * tan * cam.aspect, (1 - (bt + bh / 2) / innerHeight * 2) * DEPTH * tan, -DEPTH)
    g.position.copy(tmp).applyQuaternion(cam.quaternion).add(cam.position)
    g.quaternion.copy(cam.quaternion)
    g.scale.setScalar(ww)

    // the crane: between sets the camera rises, pulls back and tilts down over the floor, then settles on the next
    const tr = c - Math.floor(c)
    const s = Math.sin(Math.PI * tr)
    cr.position.set(0, -s * 0.3, -s * 0.6)
    cr.rotation.set(s * 0.14, 0, 0)
    rw.position.x = -c * SP

    // lamps come up as the camera arrives and fall away behind it
    const kk = 1 - Math.exp(-delta * 5)
    const lits = set.floor.uniforms.uLit.value as number[]
    for (let i = 0; i < N; i++) {
      const goal = Math.max(0.12, 1 - Math.abs(i - c) * 0.85)
      lits[i] += (goal - lits[i]) * kk
      set.screens[i].mat.uniforms.uLit.value = lits[i]
      set.cones[i].uniforms.uLit.value = lits[i]
      set.lamps[i].color.copy(HUES[i]).multiplyScalar(0.2 + 0.8 * lits[i])
    }
    set.floor.uniforms.uC.value = c
    // cover-fit the clip on the monitor that's playing
    if (v && v.k >= 0 && v.el.videoWidth) {
      const va = v.el.videoWidth / v.el.videoHeight
      const ba = 1 / SH
      set.screens[v.k].mat.uniforms.uCrop.value.set(ba < va ? ba / va : 1, ba < va ? 1 : va / ba)
    }
  }, 0.5)

  return (
    <group ref={group} visible={false}>
      <group ref={crane}>
        <group ref={row}>
          <mesh geometry={set.floorGeo} material={set.floor} rotation-x={-Math.PI / 2} position={[0, FLOOR, 0]} />
          {SERVICES.map((s, i) => (
            <group key={s.id}>
              <mesh geometry={set.quad} material={set.screens[i].mat} position={[i * SP, 0, 0]} />
              <mesh geometry={set.bezel} material={set.dark} position={[i * SP, 0, -0.025]} />
              <mesh geometry={set.pole} material={set.metal} position={[i * SP, (FLOOR - SH / 2) / 2, -0.06]} scale={[1, -SH / 2 - FLOOR, 1]} />
              <mesh geometry={set.foot} material={set.metal} position={[i * SP, FLOOR + 0.006, -0.06]} />
              {/* the lamp: a stand, a head with its lit face, and the beam it throws */}
              <mesh geometry={set.pole} material={set.metal} position={[rig[i].head.x + 0.05, (FLOOR + rig[i].head.y) / 2, rig[i].head.z - 0.04]} scale={[1, rig[i].head.y - FLOOR, 1]} />
              <mesh geometry={set.foot} material={set.metal} position={[rig[i].head.x + 0.05, FLOOR + 0.006, rig[i].head.z - 0.04]} scale={[0.6, 1, 0.6]} />
              <group position={rig[i].head} quaternion={rig[i].q}>
                <mesh geometry={set.head} material={set.dark} position={[0, 0.03, 0]} />
                <mesh material={set.lamps[i]} position={[0, -0.004, 0]} rotation-x={Math.PI / 2}>
                  <planeGeometry args={[0.08, 0.1]} />
                </mesh>
                {/* the group's +y points from the pool back at the lamp; the cone opens along -y, onto the pool */}
                <mesh geometry={set.cone} material={set.cones[i]} scale={[1, rig[i].len, 1]} />
              </group>
            </group>
          ))}
        </group>
      </group>
    </group>
  )
}
