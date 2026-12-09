import { chromium } from 'playwright-core'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:4180'

const sample = (ms = 1800) => `
  new Promise((res) => {
    let frames = 0
    const t0 = performance.now()
    const loop = () => {
      frames++
      if (performance.now() - t0 < ${ms}) requestAnimationFrame(loop)
      else res(Math.round((frames / (performance.now() - t0)) * 1000))
    }
    requestAnimationFrame(loop)
  })
`

async function main() {
  {
    const browser = await chromium.launch({ executablePath: EXE, headless: false })
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await page.goto(URL, { waitUntil: 'networkidle' })
    await page.waitForTimeout(3000)

    const anchors = await page.evaluate(() =>
      Array.from(document.querySelectorAll('[data-act]')).map((el) => ({
        act: el.dataset.act,
        top: Math.round(el.getBoundingClientRect().top + window.scrollY),
      })),
    )
    console.log('ANCHORS', JSON.stringify(anchors))

    const probes = [
      ['hero', 0],
      ['philosophy', 2],
      ['strategy', 4],
      ['digital', 6],
      ['work(3d off)', 8],
      ['contact', 11],
    ]

    for (const [name, idx] of probes) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), anchors[idx].top + 120)
      await page.waitForTimeout(1400)
      const fps = await page.evaluate(sample())
      console.log(`FPS ${name.padEnd(14)} ${fps}`)
    }

    const mem = await page.evaluate(() => {
      const c = document.querySelector('canvas')
      return { w: c?.width, h: c?.height, cssW: c?.clientWidth, dpr: window.devicePixelRatio }
    })
    console.log('CANVAS', JSON.stringify(mem))
    await browser.close()
  }
}

main().catch((e) => {
  console.error('FATAL', e)
  process.exit(1)
})
