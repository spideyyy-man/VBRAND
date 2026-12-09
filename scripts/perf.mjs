import { chromium } from 'playwright-core'

/**
 * Frame-rate probe.
 *
 * Two things made earlier readings untrustworthy:
 *  - a *mean* fps is destroyed by one main-thread stall, and
 *  - Chromium throttles requestAnimationFrame to ~1 fps when its window is
 *    occluded (i.e. the moment you switch back to your editor).
 *
 * So: launch with backgrounding disabled, and report the median frame interval
 * (1000 / median is the honest sustained rate) plus p95 and the share of frames
 * that missed 16.7 ms. A reading that is still implausible is printed as
 * THROTTLED rather than as a number.
 */

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:4180'

const FLAGS = [
  '--disable-backgrounding-occluded-windows',
  '--disable-renderer-backgrounding',
  '--disable-background-timer-throttling',
  '--disable-features=CalculateNativeWinOcclusion',
]

const sample = (ms = 2600) => `
  new Promise((res) => {
    const times = []
    let last = performance.now()
    const t0 = last
    const loop = () => {
      const now = performance.now()
      if (now - t0 > 300) times.push(now - last)   // skip warmup frames
      last = now
      if (now - t0 < ${ms}) requestAnimationFrame(loop)
      else {
        times.sort((a, b) => a - b)
        const q = (p) => times[Math.min(times.length - 1, Math.floor(times.length * p))]
        const median = q(0.5)
        res({
          frames: times.length,
          medianFps: times.length ? Math.round(1000 / median) : 0,
          p50: +median.toFixed(1),
          p95: +(q(0.95) || 0).toFixed(1),
          missed: times.length ? Math.round((100 * times.filter((t) => t > median * 1.5).length) / times.length) : 0,
        })
      }
    }
    requestAnimationFrame(loop)
  })
`

async function main() {
  const browser = await chromium.launch({ executablePath: EXE, headless: false, args: FLAGS })
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(3000)

  const anchors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-act]')).map((el) => ({
      act: el.dataset.act,
      top: Math.round(el.getBoundingClientRect().top + window.scrollY),
    })),
  )

  const probes = [
    ['hero', 0],
    ['problem', 2],
    ['position', 4],
    ['personal', 7],
    ['services', 9],
    ['blueprint', 12],
    ['social', 17],
    ['growth', 20],
    ['work(3d off)', 22],
    ['contact', 25],
  ]

  const rows = []
  for (const [name, idx] of probes) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), anchors[idx].top + 120)
    await page.waitForTimeout(1500)
    const r = await page.evaluate(sample())
    const bad = r.frames < 20 || r.p50 > 60
    rows.push({ name, ...r, throttled: bad })
    console.log(
      (bad ? 'THROTTLED ' : 'FPS ') +
        name.padEnd(14) +
        (bad
          ? `frames=${r.frames} p50=${r.p50}ms — window was throttled, reading discarded`
          : `${String(r.medianFps).padStart(3)}  (p50 ${r.p50}ms, p95 ${r.p95}ms, ${r.missed}% hitches)`),
    )
  }

  const ok = rows.filter((r) => !r.throttled)
  if (ok.length) {
    const worst = Math.min(...ok.map((r) => r.medianFps))
    console.log(`\nSUSTAINED min=${worst}fps across ${ok.length}/${rows.length} measured scenes`)
  }
  if (ok.length < rows.length) console.log('NOTE: some scenes could not be measured — rerun with the window in front.')

  const canvas = await page.evaluate(() => {
    const c = document.querySelector('canvas')
    return c ? { w: c.width, h: c.height, cssW: c.clientWidth, dpr: window.devicePixelRatio } : null
  })
  console.log('CANVAS', JSON.stringify(canvas))
  await browser.close()
}

main().catch((e) => {
  console.error('FATAL', e)
  process.exit(1)
})
