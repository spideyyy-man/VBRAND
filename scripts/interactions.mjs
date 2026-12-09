import { chromium } from 'playwright-core'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:4180'
const out = []
const log = (k, v) => out.push(`${k}: ${typeof v === 'string' ? v : JSON.stringify(v)}`)

async function main() {
  const browser = await chromium.launch({ executablePath: EXE, headless: false })

  /* ---------- 1. normal run: interactions ---------- */
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 160)))

  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2600)

  // intro must be gone
  log('introGone', (await page.locator('text=VBRAND — creative studio').count()) === 0)

  // skip link
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await page.waitForTimeout(1200)
  log('skipLinkScrolledToWork', await page.evaluate(() => {
    const w = document.querySelector('#work')
    const t = w.getBoundingClientRect().top
    return Math.abs(t) < 120
  }))

  // transformation keyboard control
  const range = page.locator('input[type="range"]')
  await range.scrollIntoViewIfNeeded()
  const before = await range.inputValue()
  await range.focus()
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowRight')
  const after = await range.inputValue()
  log('sliderKeyboard', `${before} -> ${after}`)

  // case study focus management
  await page.locator('.work-row').first().click()
  await page.waitForTimeout(700)
  const bodyLocked = await page.evaluate(() => getComputedStyle(document.body).overflow)
  const focused = await page.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 12))
  await page.screenshot({ path: 'shots/13-casestudy.png' })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(600)
  const bodyUnlocked = await page.evaluate(() => getComputedStyle(document.body).overflow)
  log('caseStudy', { bodyLocked, focused, bodyUnlocked, closed: (await page.locator('[role="dialog"]').count()) === 0 })

  // nav hide/show on scroll
  await page.evaluate(() => window.scrollTo({ top: 2600, behavior: 'instant' }))
  await page.waitForTimeout(300)
  await page.evaluate(() => window.scrollTo({ top: 3400, behavior: 'instant' }))
  await page.waitForTimeout(700)
  const navHidden = await page.evaluate(() => {
    const h = document.querySelector('header')
    return new DOMMatrix(getComputedStyle(h).transform).m42
  })
  await page.evaluate(() => window.scrollTo({ top: 2800, behavior: 'instant' }))
  await page.waitForTimeout(800)
  const navShown = await page.evaluate(() => {
    const h = document.querySelector('header')
    return new DOMMatrix(getComputedStyle(h).transform).m42
  })
  log('navHideShow', { hiddenY: Math.round(navHidden), shownY: Math.round(navShown) })

  log('errors', errors)
  await ctx.close()

  /* ---------- 2. reduced motion ---------- */
  const rm = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  })
  const rp = await rm.newPage()
  const rerr = []
  rp.on('pageerror', (e) => rerr.push(e.message))
  await rp.goto(URL, { waitUntil: 'networkidle' })
  await rp.waitForTimeout(1800)
  const revealed = await rp.evaluate(() => {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]'))
    const hidden = nodes.filter((n) => parseFloat(getComputedStyle(n).opacity) < 0.9)
    return { total: nodes.length, hidden: hidden.length }
  })
  await rp.screenshot({ path: 'shots/16-reduced-motion.png' })
  log('reducedMotion', { revealed, errors: rerr })
  await rm.close()

  /* ---------- 3. no-WebGL fallback ---------- */
  const ctx3 = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const p3 = await ctx3.newPage()
  await p3.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (String(type).startsWith('webgl')) return null
      return orig.call(this, type, ...args)
    }
  })
  const e3 = []
  p3.on('pageerror', (e) => e3.push(e.message.slice(0, 120)))
  await p3.goto(URL, { waitUntil: 'networkidle' })
  await p3.waitForTimeout(2200)
  await p3.screenshot({ path: 'shots/17-no-webgl.png' })
  log('noWebgl', {
    fallbackVisible: (await p3.locator('text=Make your brand').count()) > 0,
    errors: e3,
  })
  await ctx3.close()

  await browser.close()
  console.log(out.join('\n'))
}

main().catch((e) => {
  console.error('FATAL', e)
  process.exit(1)
})
