import { chromium } from 'playwright-core'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:4180'

const keys = ['hero', 'enter', 'philosophy', 'brand', 'strategy', 'content', 'digital', 'growth', 'work', 'transform', 'studio', 'contact']

async function pixelStats(page, buffer) {
  const b64 = buffer.toString('base64')
  return page.evaluate(async (data) => {
    const img = new Image()
    img.src = 'data:image/png;base64,' + data
    await img.decode()
    const c = document.createElement('canvas')
    c.width = img.width
    c.height = img.height
    const ctx = c.getContext('2d', { willReadFrequently: true })
    ctx.drawImage(img, 0, 0)
    const d = ctx.getImageData(0, 0, c.width, c.height).data
    let sum = 0
    let bright = 0
    let lime = 0
    let colourful = 0
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i]
      const g = d[i + 1]
      const b = d[i + 2]
      const v = (r + g + b) / 3
      sum += v
      if (v > 95) bright++
      if (g > 150 && b < 130 && r > 120) lime++
      if (Math.max(r, g, b) - Math.min(r, g, b) > 45) colourful++
    }
    const n = d.length / 4
    return {
      avg: +(sum / n).toFixed(1),
      brightPct: +((100 * bright) / n).toFixed(2),
      limePct: +((100 * lime) / n).toFixed(3),
      colourfulPct: +((100 * colourful) / n).toFixed(2),
    }
  }, b64)
}

async function layoutAudit(page, label) {
  return page.evaluate((label) => {
    const vw = window.innerWidth
    const docOverflow = document.documentElement.scrollWidth - vw
    const offenders = []
    const isClipped = (el) => {
      let p = el.parentElement
      while (p) {
        const s = getComputedStyle(p)
        if (s.overflowX === 'hidden' || s.overflowX === 'clip' || s.overflow === 'hidden') return true
        p = p.parentElement
      }
      return false
    }
    document.querySelectorAll('h1,h2,h3,p,li,a,button,figcaption,label').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.width < 1 || r.height < 1) return
      if (el.scrollWidth > el.clientWidth + 2 && !isClipped(el)) {
        offenders.push({
          tag: el.tagName,
          text: (el.textContent || '').trim().slice(0, 42),
          scroll: el.scrollWidth,
          client: el.clientWidth,
        })
      }
    })

    // elements poking outside the viewport without a clipping ancestor
    const outOfBounds = []
    document.querySelectorAll('section > *, section > * > *').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.width < 4) return
      if ((r.right > vw + 2 || r.left < -2) && !isClipped(el)) {
        outOfBounds.push(el.tagName + '.' + String(el.className).slice(0, 46))
      }
    })

    // overlap: nav band vs first heading
    const h1 = document.querySelector('h1')
    const nav = document.querySelector('header nav')
    let navOverlap = null
    if (h1 && nav) {
      const a = nav.getBoundingClientRect()
      const b = h1.getBoundingClientRect()
      navOverlap = !(b.top >= a.bottom - 2 || b.bottom <= a.top + 2)
    }

    // typography sanity
    const cs = h1 ? getComputedStyle(h1.querySelector('.display') || h1) : null
    return {
      label,
      vw,
      docOverflow,
      offenders: offenders.slice(0, 8),
      outOfBounds: outOfBounds.slice(0, 6),
      navOverlap,
      h1Font: cs?.fontFamily.split(',')[0],
      h1Size: cs?.fontSize,
      h1Leading: cs?.lineHeight,
      fontsReady: document.fonts.status,
    }
  }, label)
}

async function main() {
  const browser = await chromium.launch({ executablePath: EXE, headless: false })
  const errors = []
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push('console: ' + m.text().slice(0, 200)))

  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(3000)

  const three = await page.evaluate(() => {
    const w = window
    if (!w.__vbrnd) return { present: false }
    const { gl, scene } = w.__vbrnd
    return {
      present: true,
      tier: w.__vbrnd.tier,
      drawCalls: gl.info.render.calls,
      triangles: gl.info.render.triangles,
      programs: gl.info.programs?.length ?? 0,
      textures: gl.info.memory.textures,
      geometries: gl.info.memory.geometries,
      children: scene.children.length,
      frames: gl.info.render.frame,
    }
  })
  console.log('THREE', JSON.stringify(three))

  const anchors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-act]')).map((el) => ({
      act: el.dataset.act,
      top: Math.round(el.getBoundingClientRect().top + window.scrollY),
    })),
  )

  for (const [i, label] of keys.entries()) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), anchors[i].top + 60)
    await page.waitForTimeout(1250)
    const buf = await page.screenshot()
    const stats = await pixelStats(page, buf)
    const lay = await layoutAudit(page, label)
    const stopped = await page.evaluate(() => {
      const w = window.__vbrnd
      if (!w) return null
      return { calls: w.gl.info.render.calls, tris: w.gl.info.render.triangles }
    })
    console.log(
      `SEC ${label.padEnd(11)}`,
      JSON.stringify(stats),
      '| 3D',
      JSON.stringify(stopped),
      '| lay',
      JSON.stringify({ over: lay.docOverflow, off: lay.offenders.length, oob: lay.outOfBounds.length }),
    )
    if (lay.offenders.length) console.log('   OFFENDERS', JSON.stringify(lay.offenders))
    if (lay.outOfBounds.length) console.log('   OOB', JSON.stringify(lay.outOfBounds))
  }

  // ---- interactions ----
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.waitForTimeout(600)
  await page.keyboard.press('Tab')
  const firstFocus = await page.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 30))
  console.log('FOCUS1', firstFocus)

  await page.setViewportSize({ width: 834, height: 1112 })
  await page.waitForTimeout(900)
  const tablet = await layoutAudit(page, 'tablet-834')
  console.log('TABLET', JSON.stringify({ over: tablet.docOverflow, off: tablet.offenders.length, oob: tablet.outOfBounds.length }))
  if (tablet.offenders.length) console.log('   T-OFF', JSON.stringify(tablet.offenders))

  await page.setViewportSize({ width: 390, height: 844 })
  await page.waitForTimeout(900)
  const mobile = await layoutAudit(page, 'mobile-390')
  console.log('MOBILE', JSON.stringify({ over: mobile.docOverflow, off: mobile.offenders.length, oob: mobile.outOfBounds.length }))
  if (mobile.offenders.length) console.log('   M-OFF', JSON.stringify(mobile.offenders))
  if (mobile.outOfBounds.length) console.log('   M-OOB', JSON.stringify(mobile.outOfBounds))

  // mobile menu
  await page.getByRole('button', { name: /open menu/i }).click()
  await page.waitForTimeout(500)
  const menuVisible = await page.locator('#mobile-menu').isVisible()
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)
  console.log('MENU', JSON.stringify({ menuVisible }))

  console.log('ERRORS', JSON.stringify(errors))
  await browser.close()
}

main().catch((e) => {
  console.error('FATAL', e)
  process.exit(1)
})
