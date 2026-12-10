import { chromium } from 'playwright-core'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:4180'
const out = []
const log = (k, v) => out.push(`${k}: ${typeof v === 'string' ? v : JSON.stringify(v)}`)

async function main() {
  const browser = await chromium.launch({ executablePath: EXE, headless: false })
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 160)))

  await page.addInitScript(() => {
    try {
      sessionStorage.setItem('vbrnd:intro', '1')
    } catch {
      /* about:blank has no storage access */
    }
  })

  /* 1. deep link opens a case study directly */
  await page.goto(URL + '/#work/atlas-fold', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2200)
  log('deepLinkOpens', await page.locator('[role="dialog"]').count() === 1)
  log('deepLinkTitle', await page.locator('#case-title').innerText().catch(() => 'none'))

  /* 2. prev / next navigation rewrites the hash */
  await page.locator('nav[aria-label="Other concept studies"] button').nth(1).click()
  await page.waitForTimeout(500)
  log('nextProject', {
    title: await page.locator('#case-title').innerText(),
    hash: await page.evaluate(() => location.hash),
  })
  await page.locator('nav[aria-label="Other concept studies"] button').nth(0).click()
  await page.waitForTimeout(400)
  log('prevProject', await page.locator('#case-title').innerText())

  /* 3. browser Back closes the study */
  await page.goBack()
  await page.waitForTimeout(700)
  log('backClosesDialog', (await page.locator('[role="dialog"]').count()) === 0)

  /* 4. Escape closes, focus returns */
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1800)
  await page.evaluate(() => document.querySelector('#work').scrollIntoView())
  await page.waitForTimeout(500)
  await page.locator('#work a[href^="#work/"]').first().click()
  await page.waitForTimeout(600)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(500)
  log('escapeCloses', (await page.locator('[role="dialog"]').count()) === 0)
  log('bodyScrollRestored', await page.evaluate(() => getComputedStyle(document.body).overflow))

  /* 5. service CTA pre-fills the enquiry form */
  await page.evaluate(() => document.querySelector('#services').scrollIntoView())
  await page.waitForTimeout(700)
  await page.getByRole('tab', { name: /Brand Strategy/ }).click()
  await page.waitForTimeout(500)
  await page.getByRole('button', { name: /Start with Brand Strategy/i }).click()
  await page.waitForTimeout(1500)
  log('servicePrefill', await page.inputValue('#field-service').catch(() => 'field missing'))

  /* keyboard: arrows move between service tabs */
  await page.evaluate(() => document.querySelector('#services').scrollIntoView())
  await page.waitForTimeout(500)
  await page.getByRole('tab', { name: /Brand Strategy/ }).focus()
  await page.keyboard.press('ArrowDown')
  await page.waitForTimeout(300)
  const focusedTab = await page.evaluate(() => document.activeElement?.textContent ?? '')
  log('tabKeyboard', /Creative Direction/.test(focusedTab) ? 'moved to next tab' : focusedTab.slice(0, 30))

  /* 6. client validation on the new form */
  await page.getByRole('button', { name: /compose email|send enquiry/i }).click()
  await page.waitForTimeout(400)
  log('validationErrors', await page.locator('[role="alert"]').count())
  await page.fill('#field-name', 'Alex Mercer')
  await page.fill('#field-email', 'alex@brand.com')
  await page.selectOption('#field-service', 'Brand Strategy')
  await page.selectOption('#field-objectives', 'Reposition an existing brand')
  await page.fill('#field-message', 'We are relaasting the roaster and need a position first.')
  await page.getByRole('button', { name: /compose email|send enquiry/i }).click()
  await page.waitForTimeout(800)
  log('noEndpointDisclosesDraft', {
    draftPanel: await page.locator('text=Draft prepared').count(),
    saysNotSent: await page.locator('text=not sent').count(),
  })

  /* 7. nav active state + persistent CTA */
  await page.evaluate(() => document.querySelector('#work').scrollIntoView())
  await page.waitForTimeout(900)
  log('navActiveWork', await page.locator('nav[aria-label="Primary"] button[aria-current="true"]').innerText().catch(() => 'none'))
  log('persistentCtaVisible', await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find((el) => el.textContent?.includes('Start a project') && getComputedStyle(el).position === 'fixed')
    return b ? getComputedStyle(b).visibility : 'missing'
  }))

  log('errors', errors)
  await ctx.close()

  /* 8. reduced motion */
  const rm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  const rp = await rm.newPage()
  const rerr = []
  rp.on('pageerror', (e) => rerr.push(e.message))
  await rp.addInitScript(() => {
    try {
      sessionStorage.setItem('vbrnd:intro', '1')
    } catch {
      /* about:blank has no storage access */
    }
  })
  await rp.goto(URL, { waitUntil: 'networkidle' })
  await rp.waitForTimeout(1800)
  log('reducedMotion', {
    hiddenReveals: await rp.evaluate(
      () => Array.from(document.querySelectorAll('[data-reveal]')).filter((n) => parseFloat(getComputedStyle(n).opacity) < 0.9).length,
    ),
    errors: rerr,
  })
  await rm.close()

  /* 9. no WebGL */
  const ctx3 = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const p3 = await ctx3.newPage()
  await p3.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (String(type).startsWith('webgl')) return null
      return orig.call(this, type, ...args)
    }
    try {
      sessionStorage.setItem('vbrnd:intro', '1')
    } catch {
      /* about:blank has no storage access */
    }
  })
  const e3 = []
  p3.on('pageerror', (e) => e3.push(e.message.slice(0, 120)))
  await p3.goto(URL, { waitUntil: 'networkidle' })
  await p3.waitForTimeout(2000)
  await p3.screenshot({ path: 'shots/no-webgl.png' })
  log('noWebgl', { headlineVisible: (await p3.locator('h1').count()) > 0, errors: e3 })
  await ctx3.close()

  await browser.close()
  console.log(out.join('\n'))
}

main().catch((e) => {
  console.error('FATAL', e)
  process.exit(1)
})
