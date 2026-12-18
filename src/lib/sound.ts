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
