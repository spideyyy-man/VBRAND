import { chromium } from 'playwright-core'
import fs from 'node:fs'

/*
 * Visual QA pass: one frame per act, desktop and mobile, under software WebGL.
 *
 * The Intel/D3D11 ANGLE path on this workstation cannot link even the simplest
 * shader program (`linkProgram` returns false), so hardware WebGL renders an
 * empty stage. `--use-angle=swiftshader --enable-unsafe-swiftshader` swaps in the
 * CPU rasteriser, which does link; it is slow but pixel-correct, which is what
 * a screenshot pass needs. Same reason the scroll settle below is generous.
 */
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:4180'
const SETTLE = Number(process.env.SETTLE || 3200)
const OUT = process.env.OUT || 'shots'
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null
const SCROLL = process.env.SCROLL ? Number(process.env.SCROLL) : 30
const VIEWS = (process.env.VIEWS || 'desktop,mobile').split(',')
fs.mkdirSync(OUT, { recursive: true })

const PICK = ['identity', 'problem', 'position', 'services', 'art', 'content', 'work', 'studio', 'contact']

const browser = await chromium.launch({
  executablePath: EXE,
  headless: false,
  args: [
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--disable-backgrounding-occluded-windows',
    '--disable-renderer-backgrounding',
    '--disable-features=CalculateNativeWinOcclusion',
  ],
})

for (const [name, size] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  if (!VIEWS.includes(name)) continue
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  await page.addInitScript(() => { try { sessionStorage.setItem('vbrnd:intro', '1') } catch {} })
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(4000)

  const tops = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-act]')).map((el, i) => ({
      act: el.dataset.act,
      top: Math.round(el.getBoundingClientRect().top + window.scrollY),
      i,
    })),
  )
  const list = ONLY ? PICK.filter((p) => ONLY.includes(p)) : PICK
  for (const want of list) {
    const hit = tops.find((t) => t.act === want)
    if (!hit) { console.log('missing act', want); continue }
    await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), hit.top + (hit.i === 0 ? 0 : SCROLL))
    await page.waitForTimeout(SETTLE)
    await page.screenshot({ path: `${OUT}/${name}-${want}.png` })
  }
  console.log(name, 'captured', list.length)
  await ctx.close()
}

await browser.close()