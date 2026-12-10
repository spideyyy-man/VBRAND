import { chromium } from 'playwright-core'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:4180'

const contrastJS = () => {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/)
    if (!m) return null
    const p = m[1].split(',').map((v) => parseFloat(v))
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }
  }
  const over = (fg, bg) => ({
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
    a: 1,
  })
  const lum = (c) => {
    const f = (v) => {
      const s = v / 255
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
    }
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b)
  }
  const ratio = (a, b) => {
    const l1 = lum(a)
    const l2 = lum(b)
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
  }
  const bgOf = (el) => {
    let node = el
    let acc = null
    while (node && node !== document.documentElement) {
      const s = getComputedStyle(node)
      const c = parse(s.backgroundColor)
      if (c && c.a > 0) {
        acc = acc ? over(acc, c) : c
        if (c.a >= 0.999) return acc
      }
      node = node.parentElement
    }
    return acc || { r: 16, g: 16, b: 16, a: 1 }
  }

  const results = []
  const els = document.querySelectorAll('p, li, a, button, label, span.label, dd, dt, figcaption')
  for (const el of els) {
    const text = (el.textContent || '').trim()
    if (!text || el.children.length > 2) continue
    const r = el.getBoundingClientRect()
    if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > window.innerHeight) continue
    const s = getComputedStyle(el)
    if (s.visibility === 'hidden' || s.opacity === '0') continue
    const fg0 = parse(s.color)
    if (!fg0) continue
    const bg = bgOf(el)
    const fg = over(fg0, bg)
    const size = parseFloat(s.fontSize)
    const bold = parseInt(s.fontWeight, 10) >= 700
    const large = size >= 24 || (size >= 18.66 && bold)
    const c = ratio(fg, bg)
    const need = large ? 3 : 4.5
    if (c < need) {
      results.push({
        text: text.slice(0, 40),
        ratio: +c.toFixed(2),
        need,
        size: Math.round(size * 10) / 10,
        color: s.color,
        cls: String(el.className).slice(0, 40),
      })
    }
  }
  return results.slice(0, 24)
}

const tapJS = () =>
  Array.from(document.querySelectorAll('button, a[href], input, select, textarea'))
    .map((el) => {
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      // Intentionally hidden controls are not tap targets: the sr-only skip
      // link (revealed on focus) and the aria-hidden honeypot field.
      const hidden =
        cs.visibility === 'hidden' ||
        cs.display === 'none' ||
        !!el.closest('[aria-hidden="true"]') ||
        (r.width <= 1 && r.height <= 1)
      return {
        el: el.tagName + ' ' + (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24),
        w: Math.round(r.width),
        h: Math.round(r.height),
        visible: r.width > 0 && r.height > 0 && !hidden,
      }
    })
    .filter((t) => t.visible && (t.w < 40 || t.h < 40))
    .slice(0, 20)

const lineLengthJS = () =>
  Array.from(document.querySelectorAll('p'))
    .filter((p) => {
      const r = p.getBoundingClientRect()
      return r.top > -200 && r.bottom < window.innerHeight + 200 && r.width > 0
    })
    .map((p) => {
      // Measure real rendered lines: split the text node into client rects.
      const node = Array.from(p.childNodes).find((n) => n.nodeType === 3 && n.textContent.trim())
      const text = (p.textContent || '').trim()
      if (!node) return { cpl: 0, text: text.slice(0, 30) }
      const range = document.createRange()
      range.selectNodeContents(node)
      const rects = Array.from(range.getClientRects()).filter((r) => r.width > 2)
      if (!rects.length) return { cpl: 0, text: text.slice(0, 30) }
      const perLine = rects.map((r) => {
        const cs = getComputedStyle(p)
        const ch = parseFloat(cs.fontSize) * 0.5
        return Math.round(r.width / ch)
      })
      return { cpl: Math.max(...perLine), text: text.slice(0, 30) }
    })
    .filter((x) => x.cpl > 82 && x.text.length > 45)
    .slice(0, 8)

async function run(browser, width, height, label) {
  const ctx = await browser.newContext({ viewport: { width, height } })
  const page = await ctx.newPage()
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2200)

  const anchors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-act]')).map((el) =>
      Math.round(el.getBoundingClientRect().top + window.scrollY),
    ),
  )

  const allContrast = []
  for (const top of anchors) {
    await page.evaluate((y) => window.scrollTo({ top: y + 40, behavior: 'instant' }), top)
    await page.waitForTimeout(650)
    const res = await page.evaluate(contrastJS)
    res.forEach((r) => allContrast.push(r))
  }
  const uniq = []
  const seen = new Set()
  for (const c of allContrast) {
    const k = c.text + c.color + c.size
    if (seen.has(k)) continue
    seen.add(k)
    uniq.push(c)
  }

  console.log(`\n== ${label} (${width}x${height}) ==`)
  console.log('CONTRAST FAILURES', uniq.length)
  uniq.slice(0, 14).forEach((c) =>
    console.log(`  ${c.ratio}:1 (need ${c.need}) ${c.size}px  "${c.text}"  ${c.color} .${c.cls}`),
  )

  const taps = await page.evaluate(tapJS)
  console.log('SMALL TAP TARGETS', JSON.stringify(taps))

  const lines = await page.evaluate(lineLengthJS)
  console.log('LONG LINES', JSON.stringify(lines))

  await ctx.close()
}

async function main() {
  const browser = await chromium.launch({ executablePath: EXE, headless: false })
  await run(browser, 1440, 900, 'desktop')
  await run(browser, 390, 844, 'mobile')
  await browser.close()
}

main().catch((e) => {
  console.error('FATAL', e)
  process.exit(1)
})
