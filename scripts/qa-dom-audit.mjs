// QA DOM audit — measurements only, NOT visual verification (vision tool returns 403 in this env)
import { chromium } from 'playwright-core'
import fs from 'node:fs'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const URL = process.env.URL || 'http://localhost:4180'
fs.mkdirSync('shots', { recursive: true })

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--disable-backgrounding-occluded-windows'] })

for (const [tag, viewport] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  const errs = []
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 120)) })
  page.on('pageerror', e => errs.push('pageerror: ' + String(e).slice(0, 120)))
  await page.addInitScript(() => { try { sessionStorage.setItem('vbrnd:intro', '1') } catch {} })
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 })
  await page.waitForTimeout(2500)

  const d = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth
    const res = { vw, docH: document.documentElement.scrollHeight, hOverflow: document.documentElement.scrollWidth > vw + 1, sections: [], clipped: [], tiny: [], lcpMs: null }
    try {
      const lcp = performance.getEntriesByType('largest-contentful-paint')
      if (lcp.length) res.lcpMs = Math.round(lcp[lcp.length - 1].startTime)
    } catch {}
    const seen = new Set()
    for (const s of document.querySelectorAll('[data-act], section[id]')) {
      const id = s.id || s.dataset.act
      if (!id || seen.has(id)) continue
      seen.add(id)
      const sr = s.getBoundingClientRect()
      const sec = { id, top: Math.round(sr.top + scrollY), h: Math.round(sr.height), vh: +(sr.height / innerHeight).toFixed(2), canvas: s.querySelectorAll('canvas').length, deco: 0, overlaps: 0 }
      const heads = [...s.querySelectorAll('h1,h2,h3')]
      const decos = [...s.querySelectorAll('*')].filter(e => {
        const cs = getComputedStyle(e)
        if (cs.position !== 'absolute' && cs.position !== 'fixed') return false
        return /(blur|glow|orb|sphere|panel|float|gradient)/i.test((e.className || '').toString())
      })
      sec.deco = decos.length
      for (const h of heads) {
        const hr = h.getBoundingClientRect()
        if (hr.right > vw + 1 || hr.left < -1) sec.overlaps++
        for (const de of decos) {
          const dr = de.getBoundingClientRect()
          const ix = Math.min(hr.right, dr.right) - Math.max(hr.left, dr.left)
          const iy = Math.min(hr.bottom, dr.bottom) - Math.max(hr.top, dr.top)
          if (ix > 8 && iy > 8) sec.overlaps++
        }
      }
      res.sections.push(sec)
      for (const t of s.querySelectorAll('h1,h2,h3,p,li,span,button,a')) {
        const txt = (t.innerText || '').trim()
        if (!txt) continue
        const cs = getComputedStyle(t)
        if (t.scrollWidth > t.clientWidth + 2 && /(hidden|clip)/.test(cs.overflowX + cs.overflowY)) res.clipped.push({ id, tag: t.tagName, text: txt.slice(0, 40), sw: t.scrollWidth, cw: t.clientWidth })
        if (/^(P|LI)$/.test(t.tagName) && txt.length > 40 && !/mono/i.test(cs.fontFamily) && parseFloat(cs.fontSize) < 13) res.tiny.push({ id, px: cs.fontSize, text: txt.slice(0, 40) })
      }
    }
    return res
  })

  for (const s of d.sections) {
    await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), Math.max(0, s.top - 8))
    await page.waitForTimeout(1200)
    await page.screenshot({ path: `shots/qa-${tag}-${s.id}.png` })
  }

  console.log('== ' + tag + ' ==')
  console.log(JSON.stringify({ ...d, clipped: d.clipped.slice(0, 8), tiny: d.tiny.slice(0, 8), consoleErrors: errs.slice(0, 5) }))
  await ctx.close()
}
await browser.close()
