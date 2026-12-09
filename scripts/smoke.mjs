import { chromium } from 'playwright-core'
const b = await chromium.launch({ executablePath: 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe', headless: false })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
const errs = []
p.on('pageerror', e => errs.push(e.message))
p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 120)))
await p.goto(process.argv[2], { waitUntil: 'networkidle' })
await p.waitForTimeout(3000)
const state = await p.evaluate(() => ({
  title: document.title,
  h1: document.querySelector('h1')?.innerText.replace(/\n/g, ' '),
  acts: document.querySelectorAll('[data-act]').length,
  canvas: !!document.querySelector('canvas'),
  glCalls: window.__vbrnd?.gl.info.render.calls ?? null,
  fps: null,
}))
state.fps = await p.evaluate(() => new Promise(r => { let f = 0; const t0 = performance.now(); const l = () => { f++; performance.now() - t0 < 1500 ? requestAnimationFrame(l) : r(Math.round(f / (performance.now() - t0) * 1000)) }; requestAnimationFrame(l) }))
console.log(JSON.stringify({ ...state, errors: errs }, null, 1))
await b.close()
