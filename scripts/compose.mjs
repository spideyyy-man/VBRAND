import { chromium } from 'playwright-core'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:4180'

async function pixels(page, buf) {
  const b64 = buf.toString('base64')
  return page.evaluate(async (data) => {
    const img = new Image()
    img.src = 'data:image/png;base64,' + data
    await img.decode()
    const c = document.createElement('canvas')
    c.width = img.width
    c.height = img.height
    const ctx = c.getContext('2d', { willReadFrequently: true })
    ctx.drawImage(img, 0, 0)
    const { data: d, width, height } = ctx.getImageData(0, 0, c.width, c.height)
    let sum = 0
    let bright = 0
    let lime = 0
    let limeX = 0
    let brightX = 0
    let leftB = 0
    let midB = 0
    let rightB = 0
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2]
      const v = (r + g + b) / 3
      sum += v
      const idx = i / 4
      const x = idx % width
      if (v > 95) {
        bright++
        brightX += x
        if (x < width / 3) leftB++
        else if (x < (2 * width) / 3) midB++
        else rightB++
      }
      if (g > 150 && b < 130 && r > 120) {
        lime++
        limeX += x
      }
    }
    const n = d.length / 4
    return {
      avg: +(sum / n).toFixed(1),
      brightPct: +((100 * bright) / n).toFixed(2),
      limePct: +((100 * lime) / n).toFixed(3),
      limeXpct: lime ? +((100 * limeX) / lime / width).toFixed(1) : null,
      brightXpct: bright ? +((100 * brightX) / bright / width).toFixed(1) : null,
      thirds: bright
        ? [Math.round((100 * leftB) / bright), Math.round((100 * midB) / bright), Math.round((100 * rightB) / bright)]
        : null,
    }
  }, b64)
}

async function main() {
  const browser = await chromium.launch({ executablePath: EXE, headless: false })
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 140)))

  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2800)

  const anchors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-act]')).map((el) => ({
      act: el.dataset.act,
      top: Math.round(el.getBoundingClientRect().top + window.scrollY),
    })),
  )
  console.log('ACTS', anchors.map((a) => a.act).join(' → '))
  console.log('COUNT', anchors.length)

  for (const [i, a] of anchors.entries()) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), a.top + 40)
    await page.waitForTimeout(1150)
    const buf = await page.screenshot({ path: `shots/${String(i).padStart(2, "0")}-${a.act}.png` })
    const p = await pixels(page, buf)
    console.log(
      String(i).padStart(2),
      a.act.padEnd(15),
      JSON.stringify(p),
    )
  }

  console.log('ERRORS', JSON.stringify(errors))
  await browser.close()
}

main().catch((e) => {
  console.error('FATAL', e)
  process.exit(1)
})
