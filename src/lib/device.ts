export type Tier = 'low' | 'high'

let cached: Tier | null = null

/**
 * Inspect the actual machine once and decide how heavy the 3D world may be.
 * Integrated GPUs, few cores, low memory and coarse pointers get the light tier.
 */
export function getTier(): Tier {
  if (cached) return cached
  if (typeof window === 'undefined') return (cached = 'low')

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const cores = navigator.hardwareConcurrency ?? 4
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8

  let gpu = ''
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (gl) {
      const ext = gl.getExtension('WEBGL_debug_renderer_info')
      if (ext) gpu = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  } catch {
    /* renderer probing is optional */
  }

  const weakGpu = /intel|iris|uhd|hd graphics|mali|adreno|powervr|apple gpu|llvmpipe|swiftshader/i.test(
    gpu,
  )

  cached = reduce || coarse || weakGpu || cores < 8 || mem < 8 ? 'low' : 'high'
  return cached
}

export const PERF = {
  low: {
    dpr: [1, 1.35] as [number, number],
    dust: 520,
    dustLime: 26,
    networkNodes: 24,
    screens: 5,
    envResolution: 48,
    fogFar: 120,
  },
  high: {
    dpr: [1, 1.9] as [number, number],
    dust: 1500,
    dustLime: 60,
    networkNodes: 44,
    screens: 7,
    envResolution: 96,
    fogFar: 150,
  },
} as const
