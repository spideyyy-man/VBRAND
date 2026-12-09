import { chromium } from 'playwright-core'
import fs from 'node:fs'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:5180'
const OUT = 'shots'
fs.mkdirSync(OUT, { recursive: true })

const issues = []

async function main() {
  const browser = await chromium.launch({
    executablePath: EXE,
    headless: false,
    args: ['--hide-scrollbars', '--force-device-scale-factor=1'],
  })
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()

  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') issues.push(`[console.${m.type()}] ${m.text()}`)
  })
  page.on('pageerror', (e) => issues.push(`[pageerror] ${e.message}`))
  page.on('requestfailed', (r) => issues.push(`[requestfailed] ${r.url()} ${r.failure()?.errorText}`))

  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2600)

  const info = await page.evaluate(() => ({
    h: document.documentElement.scrollHeight,
    vh: window.innerHeight,
    acts: document.querySelectorAll('[data-act]').length,
    canvas: !!document.querySelector('canvas'),
    gl: (() => {
      const c = document.querySelector('canvas')
      const gl = c?.getContext('webgl2') || c?.getContext('webgl')
      if (!gl) return 'none'
      const d = gl.getExtension('WEBGL_debug_renderer_info')
      return d ? gl.getParameter(d.UNMASKED_RENDERER_WEBGL) : 'unknown'
    })(),
  }))
  console.log('PAGE', JSON.stringify(info, null, 1))

  await page.screenshot({ path: `${OUT}/01-hero.png` })

  // fps sample at hero
  const fps = await page.evaluate(
    () =>
      new Promise((res) => {
        let frames = 0
        const t0 = performance.now()
        const loop = () => {
          frames++
          if (performance.now() - t0 < 2000) requestAnimationFrame(loop)
          else res(Math.round((frames / (performance.now() - t0)) * 1000))
        }
        requestAnimationFrame(loop)
      }),
  )
  console.log('FPS(hero, headed/real GPU)', fps)

  const offsets = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-act]')).map((el) => ({
      act: el.dataset.act,
      top: Math.round(el.getBoundingClientRect().top + window.scrollY),
    })),
  )
  console.log('ACTS', JSON.stringify(offsets))

  const shots = [
    ['02-enter', 1],
    ['03-philosophy', 2],
    ['04-personal', 3],
    ['05-strategy', 4],
    ['06-content', 5],
    ['07-digital', 6],
    ['08-growth', 7],
    ['09-work', 8],
    ['10-transform', 9],
    ['11-studio', 10],
    ['12-contact', 11],
  ]

  for (const [name, idx] of shots) {
    const top = offsets[idx]?.top ?? 0
    await page.evaluate((t) => window.scrollTo({ top: t - 20, behavior: 'instant' }), top)
    await page.waitForTimeout(1500)
    await page.screenshot({ path: `${OUT}/${name}.png` })
  }

  // modal
  await page.evaluate((t) => window.scrollTo({ top: t, behavior: 'instant' }), offsets[8].top)
  await page.waitForTimeout(700)
  await page.locator('.work-row').first().click()
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${OUT}/13-casestudy.png` })
  const modalOpen = await page.locator('[role="dialog"]').count()
  await page.keyboard.press('Escape')
  await page.waitForTimeout(500)
  const modalClosed = await page.locator('[role="dialog"]').count()

  // form validation
  await page.evaluate((t) => window.scrollTo({ top: t, behavior: 'instant' }), offsets[11].top)
  await page.waitForTimeout(700)
  await page.getByRole('button', { name: /start a project/i }).last().click()
  await page.waitForTimeout(400)
  const alerts = await page.locator('[role="alert"]').count()
  await page.screenshot({ path: `${OUT}/14-form-errors.png` })

  await page.fill('#field-name', 'Alex Mercer')
  await page.fill('#field-email', 'alex@brand.com')
  await page.fill('#field-brand', 'Northbound')
  await page.selectOption('#field-budget', '$15k – $40k')
  await page.fill('#field-message', 'We are relaunching the roaster and need a position before a new website.')
  await page.getByRole('button', { name: /start a project/i }).last().click()
  await page.waitForTimeout(600)
  const sent = await page.locator('text=Draft prepared').count()
  await page.screenshot({ path: `${OUT}/15-form-sent.png` })

  console.log('CHECKS', JSON.stringify({ modalOpen, modalClosed, alerts, sent }))

  // mobile
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  const mp = await m.newPage()
  mp.on('pageerror', (e) => issues.push(`[mobile pageerror] ${e.message}`))
  await mp.goto(URL, { waitUntil: 'networkidle' })
  await mp.waitForTimeout(2400)
  await mp.screenshot({ path: `${OUT}/m1-hero.png` })
  const mh = await mp.evaluate(() => document.documentElement.scrollHeight)
  for (const [name, frac] of [['m2', 0.16], ['m3', 0.34], ['m4', 0.52], ['m5', 0.7], ['m6', 0.86]]) {
    await mp.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), Math.round(mh * frac))
    await mp.waitForTimeout(1200)
    await mp.screenshot({ path: `${OUT}/${name}.png` })
  }
  // overflow check
  const overflow = await mp.evaluate(() => {
    const bad = []
    document.querySelectorAll('*').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.width > 0 && (r.right > window.innerWidth + 2 || r.left < -2)) {
        bad.push(el.tagName + '.' + (el.className?.toString?.().slice(0, 60) ?? ''))
      }
    })
    return bad.slice(0, 12)
  })
  console.log('MOBILE_OVERFLOW', JSON.stringify(overflow))

  await browser.close()
  console.log('ISSUES', JSON.stringify(issues, null, 1))
}

main().catch((e) => {
  console.error('FATAL', e)
  process.exit(1)
})
