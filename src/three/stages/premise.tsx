import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { CAM_KEYS, W } from '../path'
import { S } from '../../lib/scroll'
import { makeRandom } from '../geometry'

/**
 * S02, the premise: a storm of the feed.
 *
 * Hundreds of posts stream at the camera in a slow vortex. The section's three beats
 * play on it: the scroll races it, the mute drains it, the sameness turns every frame
 * into the same grey clip. On the verdict the storm all but stops and one frame slows
 * out of it, lands in the board and plays in full colour.
 *
 * Every storm frame is placed on the GPU from its seed and one clock, so the whole
 * storm is one draw call and no per-frame CPU work.
 */

const TILES = 12
const LEN = 72

const STORM_VERT = /* glsl */ `
  attribute vec4 aSeed;
  attribute float aTile;
  uniform float uClock;
  uniform float uSwirl;
  uniform float uSame;
  varying vec2 vUv;
  varying float vFade;
  varying float vTile;
  varying float vSeed;
  void main() {
    vec4 s = aSeed;
    float z = mod(s.z * ${LEN.toFixed(1)} + uClock * (.7 + s.w * .9), ${LEN.toFixed(1)});
    float depth = ${(LEN - 10).toFixed(1)} - z;
    float a = s.x * 6.2832 + uSwirl * (.25 + .5 * s.w);
    float r = mix(1.8, 13., s.y);
    vec3 c = vec3(cos(a) * r * 1.3, sin(a) * r * .8, depth);
    float roll = (s.w - .5) * 1.1 + sin(uClock * .05 + s.x * 20.) * .25;
    // mirrored so the face looks back down the axis at the camera
    vec2 p = position.xy * vec2(-1., 1.) * (.9 + s.w * 1.2);
    p = mat2(cos(roll), -sin(roll), sin(roll), cos(roll)) * p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(c + vec3(p, 0.), 1.);
    vUv = uv;
    vFade = smoothstep(${(LEN - 10).toFixed(1)}, ${(LEN - 30).toFixed(1)}, depth) * smoothstep(.5, 4., depth);
    // the sameness reaches each frame at its own moment, so the grey runs through the storm
    vTile = fract(s.w * 7.13) < uSame ? 5. : aTile;
    vSeed = s.w;
  }
`

const STORM_FRAG = /* glsl */ `
  uniform sampler2D uAtlas;
  uniform float uGrey;
  uniform float uDim;
  uniform float uClock;
  varying vec2 vUv;
  varying float vFade;
  varying float vTile;
  varying float vSeed;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    // dithered fade: opaque frames keep writing depth, so the focus puller can find them
    if (hash(gl_FragCoord.xy) > vFade) discard;
    vec2 t = vec2(mod(vTile, 4.), 2. - floor(vTile / 4.));
    vec3 col = texture2D(uAtlas, (t + vUv) / vec2(4., 3.)).rgb;
    float l = dot(col, vec3(.2126, .7152, .0722));
    col = mix(col, vec3(l * .8), uGrey);
    // a phone's bezel and the post's playhead
    float edge = min(min(vUv.x, 1. - vUv.x) * 1.25, min(vUv.y, 1. - vUv.y));
    col *= smoothstep(.006, .03, edge);
    float bar = step(vUv.y, .025) * step(.012, vUv.y) * step(vUv.x, fract(uClock * .04 + vSeed * 3.));
    col = mix(col, vec3(.9), bar * (1. - uGrey * .6));
    gl_FragColor = vec4(col * uDim, 1.);
  }
`

const HERO_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uSat;
  uniform float uGain;
  varying vec2 vUv;
  void main() {
    vec3 col = texture2D(uMap, vUv).rgb;
    float l = dot(col, vec3(.2126, .7152, .0722));
    col = mix(vec3(l * .8), col, uSat) * uGain;
    float edge = min(min(vUv.x, 1. - vUv.x) * .5625, min(vUv.y, 1. - vUv.y));
    // a hairline of lime: the one that held
    col = mix(vec3(.35, .55, .08) * 2., col, smoothstep(.0, .006, edge) * uSat + (1. - uSat));
    gl_FragColor = vec4(col, 1.);
  }
`

const HERO_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }
`

function atlasTexture() {
  const cv = document.createElement('canvas')
  cv.width = 960
  cv.height = 900
  const tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  const ctx = cv.getContext('2d')!
  ctx.fillStyle = '#1a1a1a'
  ctx.fillRect(0, 0, 960, 900)
  for (let i = 0; i < TILES; i++) {
    const img = new Image()
    img.onload = () => {
      ctx.drawImage(img, (i % 4) * 240, Math.floor(i / 4) * 300, 240, 300)
      tex.needsUpdate = true
    }
    img.src = `/img/feed/${String(i).padStart(2, '0')}.jpg`
  }
  return tex
}

// how far the landing frame is from the lens at landing progress h: decelerating, it slows as it lands
const D0 = 34
const D1 = 6
const ease = (h: number) => 1 - Math.pow(1 - h, 3)
const d0 = (h: number) => D0 + (D1 - D0) * ease(h)

const smooth = (a: number, b: number, x: number) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

export function PremiseStage() {
  const { camera } = useThree()
  const count = W.tier === 'high' ? 440 : 220
  const key = CAM_KEYS[2]

  const storm = useMemo(() => {
    const rnd = makeRandom(23)
    const geo = new THREE.InstancedBufferGeometry()
    const base = new THREE.PlaneGeometry(0.8, 1)
    geo.index = base.index
    geo.setAttribute('position', base.getAttribute('position'))
    geo.setAttribute('uv', base.getAttribute('uv'))
    const seed = new Float32Array(count * 4)
    const tile = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      seed.set([rnd(), Math.pow(rnd(), 0.75), rnd(), rnd()], i * 4)
      tile[i] = i % TILES
    }
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4))
    geo.setAttribute('aTile', new THREE.InstancedBufferAttribute(tile, 1))
    geo.instanceCount = count
    const atlas = atlasTexture()
    const mat = new THREE.ShaderMaterial({
      vertexShader: STORM_VERT,
      fragmentShader: STORM_FRAG,
      uniforms: {
        uAtlas: { value: atlas },
        uClock: { value: 0 },
        uSwirl: { value: 0 },
        uSame: { value: 0 },
        uGrey: { value: 0.35 },
        uDim: { value: 0.7 },
      },
    })
    return { geo, mat, atlas, base }
  }, [count])

  const hero = useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: HERO_VERT,
      fragmentShader: HERO_FRAG,
      uniforms: { uMap: { value: null as THREE.Texture | null }, uSat: { value: 0 }, uGain: { value: 0.6 } },
      depthTest: false,
    })
    return { mat, geo: new THREE.PlaneGeometry(1, 1) }
  }, [])

  useEffect(() => () => {
    storm.geo.dispose()
    storm.base.dispose()
    storm.mat.dispose()
    storm.atlas.dispose()
    hero.mat.dispose()
    hero.geo.dispose()
  }, [storm, hero])

  // the one that holds is real footage, fetched only once the visitor is near the verdict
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
  const heroMesh = useRef<THREE.Mesh>(null)
  const st = useRef({ clock: 0, swirl: 0, speed: 4, grey: 0.35, same: 0, dim: 0.7 })
  const tmp = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3() }), [])

  useEffect(() => {
    const g = group.current
    if (!g) return
    g.position.set(...key.pos)
    g.lookAt(...key.tgt)
  }, [key])

  useFrame((_, delta) => {
    const g = group.current
    const hm = heroMesh.current
    if (!g || !hm) return
    const f = W.f
    const on = smooth(1.3, 1.8, f) * (1 - smooth(2.3, 2.75, f))
    g.visible = on > 0.001
    if (!g.visible) {
      hm.visible = false
      W.zoom = W.holdK = 0
      if (video.current && !video.current.el.paused) video.current.el.pause()
      return
    }
    const t = W.premise
    const beat = t < 0 ? -1 : t < 0.3 ? 0 : t < 0.6 ? 1 : t < 0.88 ? 2 : 3
    const s = st.current
    const dt = Math.min(delta, 0.05)
    const k = 1 - Math.exp(-dt * 2.5)
    // the feed's own tempo: idle, racing (and with the visitor's flick), drained, all but stopped
    const goal = W.reduce ? 0 : beat === 0 ? 30 + Math.min(40, Math.abs(S.vel) * 50) : beat === 1 ? 7 : beat === 2 ? 4 : beat === 3 ? 0.5 : 5
    s.speed += (goal - s.speed) * k
    s.clock += s.speed * dt
    s.swirl += s.speed * dt * 0.035
    s.grey += ((beat >= 2 ? 1 : beat === 1 ? 0.6 : 0.3) - s.grey) * k
    s.same += ((beat >= 2 ? smooth(0.6, 0.78, t) : 0) - s.same) * k
    s.dim += ((beat === 3 ? 0.28 : beat === 2 ? 0.55 : 0.75) - s.dim) * k
    const u = storm.mat.uniforms
    u.uClock.value = s.clock
    u.uSwirl.value = s.swirl
    u.uSame.value = s.same
    u.uGrey.value = s.grey
    u.uDim.value = s.dim * on
    W.zoom = W.reduce ? 0 : THREE.MathUtils.clamp((s.speed - 9) / 40, 0, 0.55) * on

    // the one frame: slows out of the storm and lands in the board
    const h = W.reduce ? (beat === 3 ? 1 : 0) : smooth(0.8, 0.97, t)
    const leave = 1 - smooth(2.05, 2.4, f)
    hm.visible = h > 0.001 && leave > 0.001
    if (t > 0.6 && !video.current) {
      const el = document.createElement('video')
      el.src = '/video/crafts/watch.mp4'
      el.muted = true
      el.loop = true
      el.playsInline = true
      el.preload = 'auto'
      const tex = new THREE.VideoTexture(el)
      tex.colorSpace = THREE.SRGBColorSpace
      video.current = { el, tex }
      hero.mat.uniforms.uMap.value = tex
    }
    const v = video.current
    // rack focus: the lens pulls off the storm onto the one that held
    W.hold = d0(h)
    W.holdK = hm.visible ? smooth(0.3, 0.9, h) * leave : 0
    if (!hm.visible) {
      if (v && !v.el.paused) v.el.pause()
      return
    }
    if (v && v.el.paused) v.el.play().catch(() => {})

    const cam = camera as THREE.PerspectiveCamera
    const [bl, bt, bw, bh] = W.board
    const vw = innerWidth
    const vh = innerHeight
    // fit 16:9 into the board's upper part; the verdict sits below it
    const fw = Math.min(bw * 0.94, bh * 0.7 * 16 / 9)
    const fh = fw * 9 / 16
    const cx = (bl + bw / 2) / vw * 2 - 1
    const cy = 1 - (bt + bh * 0.06 + fh / 2) / vh * 2
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))
    const e = ease(h)
    const d = d0(h)
    // start out in the storm, up and right of the board; travel straight in at the landing spot
    tmp.a.set(0.42 * D0 * tan * cam.aspect, 0.3 * D0 * tan, -D0)
    tmp.b.set(cx * D1 * tan * cam.aspect, cy * D1 * tan, -D1)
    tmp.a.lerp(tmp.b, e)
    tmp.a.z = -d
    hm.position.copy(tmp.a).applyQuaternion(cam.quaternion).add(cam.position)
    hm.quaternion.copy(cam.quaternion)
    hm.rotateZ((1 - e) * 0.35)
    const sw = 1.3 + (fw / vw * 2 * D1 * tan * cam.aspect - 1.3) * e
    hm.scale.set(sw, sw * 9 / 16, 1)
    const c = smooth(0.45, 1, h)
    hero.mat.uniforms.uSat.value = c
    hero.mat.uniforms.uGain.value = (0.5 + 1.0 * c) * leave
  }, 0.5)

  return (
    <>
      <group ref={group} visible={false}>
        <mesh geometry={storm.geo} material={storm.mat} frustumCulled={false} />
      </group>
      <mesh ref={heroMesh} geometry={hero.geo} material={hero.mat} visible={false} renderOrder={10} frustumCulled={false} />
    </>
  )
}
