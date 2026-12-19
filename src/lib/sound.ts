import { onScroll } from './scroll'

/**
 * Optional ambient score, off until the visitor asks for it. It is synthesised
 * (no audio file to license or download): a low, detuned chord through a
 * filter that opens as you scroll faster, so the sound moves with the camera.
 */
let ctx: AudioContext | null = null
let master: GainNode | null = null
let filter: BiquadFilterNode | null = null
let unsub: (() => void) | null = null
let enabled = false

function build() {
  ctx = new AudioContext()
  master = ctx.createGain()
  master.gain.value = 0
  filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 420
  filter.Q.value = 0.7
  filter.connect(master).connect(ctx.destination)
  // A minor add9, spread across octaves; each voice is two slightly detuned oscillators
  for (const hz of [55, 110, 164.81, 246.94, 261.63]) {
    for (const det of [-6, 6]) {
      const o = ctx.createOscillator()
      o.type = hz < 100 ? 'sine' : 'sawtooth'
      o.frequency.value = hz
      o.detune.value = det
      const g = ctx.createGain()
      g.gain.value = hz < 100 ? 0.18 : 0.035
      o.connect(g).connect(filter)
      o.start()
    }
  }
}

export function setSound(on: boolean) {
  enabled = on
  if (on && !ctx) build()
  if (!ctx || !master || !filter) return
  const t = ctx.currentTime
  if (on) {
    void ctx.resume()
    master.gain.cancelScheduledValues(t)
    master.gain.setTargetAtTime(0.32, t, 0.6)
    const f = filter
    unsub ??= onScroll((s) => {
      if (!ctx) return
      f.frequency.setTargetAtTime(420 + Math.min(1, Math.abs(s.vel) * 0.25) * 1800, ctx.currentTime, 0.25)
    })
  } else {
    master.gain.cancelScheduledValues(t)
    master.gain.setTargetAtTime(0, t, 0.25)
    unsub?.()
    unsub = null
    const c = ctx
    // still off after the fade: stop the audio thread entirely
    window.setTimeout(() => unsub === null && void c.suspend(), 1500)
  }
}

/**
 * Punctuation for the edit, only while the score is on: a shutter on every scene cut,
 * a soft tick when the craft, frame or stage on screen changes. Synthesised, like the score.
 */
export function cue(kind: 'cut' | 'tick') {
  if (!enabled || !ctx || !master) return
  const t = ctx.currentTime
  const g = ctx.createGain()
  g.connect(master)
  if (kind === 'cut') {
    // a shutter: 90 ms of band-passed noise with a hard attack
    const len = Math.round(ctx.sampleRate * 0.09)
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3
    const src = ctx.createBufferSource()
    src.buffer = buf
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 2400
    bp.Q.value = 0.9
    g.gain.value = 0.55
    src.connect(bp).connect(g)
    src.start(t)
  } else {
    const o = ctx.createOscillator()
    o.type = 'sine'
    o.frequency.setValueAtTime(1320, t)
    o.frequency.exponentialRampToValueAtTime(880, t + 0.08)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.005)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12)
    o.connect(g)
    o.start(t)
    o.stop(t + 0.13)
  }
}
