import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { W } from './path'

/**
 * The lens and the film stock, in one pass.
 *
 * The world renders linear HDR into a mipmapped target; one full-screen shader
 * then does what the camera and the lab would: depth of field focused where the
 * cursor points, bloom and an anamorphic streak off anything hot, a zoom blur
 * when the camera moves fast, chromatic fringing at the edges, a filmic curve,
 * crushed blacks with teal shadows, a vignette and grain.
 *
 * The mip chain is the blur: one target, no extra passes, so it fits a laptop.
 */

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }
`

const FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform vec2 uRes;
  uniform vec2 uFocus;
  uniform float uNear;
  uniform float uFar;
  uniform float uTime;
  uniform float uExposure;
  uniform float uSpeed;
  uniform float uDof;
  uniform float uHold;
  uniform float uHoldK;
  uniform float uWhip;
  varying vec2 vUv;

  float dist(vec2 uv) {
    float d = texture2D(tDepth, uv).x;
    return (uNear * uFar) / (uFar - d * (uFar - uNear));
  }
  float luma(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
  vec3 aces(vec3 x) { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

  void main() {
    vec2 uv = vUv;
    vec2 c = uv - .5;
    float r = length(c * vec2(uRes.x / uRes.y, 1.));

    // focus: what the cursor is on, averaged so an edge does not flicker it; empty space falls back to the title's distance
    float f = 0., n = 0.;
    for (int i = 0; i < 5; i++) {
      vec2 o = i == 0 ? vec2(0) : vec2(i == 1 ? 1. : i == 2 ? -1. : 0., i == 3 ? 1. : i == 4 ? -1. : 0.) * .012;
      float d = dist(uFocus + o);
      if (d < 60.) { f += d; n += 1.; }
    }
    float focus = mix(n > 0. ? f / n : 44., uHold, uHoldK);
    float here = dist(uv);
    float coc = clamp(abs(here - focus) / max(focus, .1) * .45, 0., 1.) * uDof;
    float lod = coc * 1.8;

    // chromatic fringe grows toward the edges and with speed
    vec2 ca = c * (.0025 + uSpeed * .012) * r;
    vec3 col;
    col.r = textureLod(tColor, uv + ca, lod).r;
    col.g = textureLod(tColor, uv, lod).g;
    col.b = textureLod(tColor, uv - ca, lod).b;
    // soften the mip blocks into round-ish bokeh
    if (lod > .4) {
      vec2 px = exp2(lod) / uRes;
      col = col * .4 + (textureLod(tColor, uv + px * vec2(1., .5), lod).rgb + textureLod(tColor, uv + px * vec2(-1., -.5), lod).rgb
        + textureLod(tColor, uv + px * vec2(-.5, 1.), lod).rgb + textureLod(tColor, uv + px * vec2(.5, -1.), lod).rgb) * .15;
    }

    // zoom blur: the dolly at speed smears toward the centre
    if (uSpeed > .02) {
      vec3 z = vec3(0);
      for (int i = 1; i <= 6; i++) z += textureLod(tColor, uv - c * uSpeed * .09 * float(i) / 6., 1.).rgb;
      col = mix(col, z / 6., clamp(uSpeed * 1.6, 0., .85));
    }

    // whip pan: the world smears sideways
    if (uWhip > .01) {
      vec3 w = vec3(0);
      for (int i = -6; i <= 6; i++) w += textureLod(tColor, uv + vec2(float(i) * uWhip * .018, 0.), 1.).rgb;
      col = mix(col, w / 13., clamp(uWhip * 1.4, 0., 1.));
    }

    // bloom off the mip chain: only the light sources themselves; a low threshold hazed every lit surface
    vec3 b = vec3(0);
    b += max(textureLod(tColor, uv, 3.).rgb - 2.2, 0.) * .25;
    b += max(textureLod(tColor, uv, 5.).rgb - 1.8, 0.) * .3;
    col += b;

    // anamorphic streak: only the hottest points stretch sideways in a cool line
    float s = 0.;
    // sampled from a deep mip at a step below its texel size, so it reads as one line, not a row of copies
    for (int i = -10; i <= 10; i++) {
      float w = 1. - abs(float(i)) / 11.;
      s += max(luma(textureLod(tColor, uv + vec2(float(i) * .009, 0.), 6.).rgb) - 2., 0.) * w * w;
    }
    col += vec3(.45, .75, 1.) * s * .04;

    col *= uExposure;
    col = aces(col * 1.05);

    // vignette, then to display, then the grade: crushed blacks, a breath of teal in the shadows, lime-warm highlights
    col *= 1. - smoothstep(.55, 1.25, r) * .6;
    col = pow(col, vec3(1. / 2.2));
    float l = luma(col);
    col = max(col - .025, 0.) / .975;
    col += vec3(-.004, .003, .008) * smoothstep(.35, 0., l) * smoothstep(0., .06, l);
    col *= mix(vec3(1.), vec3(1.02, 1.03, .95), smoothstep(.55, 1., l));
    float g = hash(uv * uRes + fract(uTime * 7.3) * 91.7) - .5;
    col += g * (.045 + .03 * (1. - l));
    gl_FragColor = vec4(col, 1.);
  }
`

export function Post() {
  const { gl, scene, camera } = useThree()
  const tier = W.tier
  const rt = useMemo(() => {
    const t = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      samples: tier === 'high' ? 4 : 0,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
    })
    t.depthTexture = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType)
    return t
  }, [tier])
  const quad = useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: {
        tColor: { value: rt.texture },
        tDepth: { value: rt.depthTexture },
        uRes: { value: new THREE.Vector2() },
        uFocus: { value: new THREE.Vector2(0.5, 0.5) },
        uNear: { value: 0.1 },
        uFar: { value: 220 },
        uTime: { value: 0 },
        uExposure: { value: 0 },
        uSpeed: { value: 0 },
        uDof: { value: 1 },
        uHold: { value: 0 },
        uHoldK: { value: 0 },
        uWhip: { value: 0 },
      },
      depthTest: false,
      depthWrite: false,
    })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat)
    mesh.frustumCulled = false
    const s = new THREE.Scene()
    s.add(mesh)
    return { mat, mesh, scene: s, cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1) }
  }, [rt])
  useEffect(() => () => (rt.dispose(), quad.mat.dispose(), quad.mesh.geometry.dispose()), [rt, quad])

  const buf = useMemo(() => new THREE.Vector2(), [])
  const last = useRef({ f: 0, speed: 0, fx: 0.5, fy: 0.5 })

  useFrame((state, delta) => {
    gl.getDrawingBufferSize(buf)
    if (rt.width !== buf.x || rt.height !== buf.y) rt.setSize(buf.x, buf.y)
    const u = quad.mat.uniforms
    u.uRes.value.copy(buf)
    const cam = camera as THREE.PerspectiveCamera
    u.uNear.value = cam.near
    u.uFar.value = cam.far
    u.uTime.value = state.clock.elapsedTime
    // the focus puller follows the cursor with a hand's lag
    const L = last.current
    const k = 1 - Math.exp(-delta * 6)
    L.fx += ((W.px * 0.5 + 0.5) - L.fx) * k
    L.fy += ((1 - (W.py * 0.5 + 0.5)) - L.fy) * k
    u.uFocus.value.set(L.fx, L.fy)
    // camera speed in acts per second, eased so a single flick reads as a move, not a glitch
    const v = delta > 0 ? Math.abs(W.f - L.f) / delta : 0
    L.f = W.f
    L.speed += (Math.min(1, v * 0.9) - L.speed) * (1 - Math.exp(-delta * 8))
    u.uSpeed.value = W.reduce ? 0 : Math.max(L.speed, W.zoom)
    u.uDof.value = W.reduce ? 0 : 1
    u.uExposure.value = W.light
    u.uHold.value = W.hold
    u.uHoldK.value = W.holdK
    u.uWhip.value = W.reduce ? 0 : W.whip

    gl.setRenderTarget(rt)
    gl.render(scene, camera)
    gl.setRenderTarget(null)
    gl.render(quad.scene, quad.cam)
  }, 1)

  return null
}
