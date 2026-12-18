import { chromium } from 'playwright'
import fs from 'node:fs'

const URL = process.env.URL || 'http://localhost:5199/'
const WIDTH = Number(process.env.W || 1440)
const HEIGHT = Number(process.env.H || 900)
const PREFIX = process.env.PREFIX || 'd'
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean)

const browser = await chromium.launch()
const page = await (await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 })).newPage()
page.on('pageerror', (e) => console.log('PAGEERR', e.message.slice(0, 500)))
page.on('console', (m) => {
  if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300))
})
await page.addInitScript(() => {
  try { sessionStorage.setItem('vbrnd:intro', '1') } catch {}
})
await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(3000)

const acts = await page.evaluate(() =>
  Array.from(document.querySelectorAll('[data-act]')).map((el, i) => ({
    act: el.dataset.act,
    top: Math.round(el.getBoundingClientRect().top + window.scrollY),
    i,
  })),
)

fs.mkdirSync('shots/reconstruction', { recursive: true })
const pick = ONLY.length ? acts.filter((a) => ONLY.includes(a.act)) : acts
for (const a of pick) {
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), a.top + (a.i === 0 ? 0 : 30))
  await page.waitForTimeout(1300)
  await page.screenshot({ path: `shots/reconstruction/${PREFIX}-${String(a.i).padStart(2, '0')}-${a.act}.png` })
}
console.log('captured', pick.length, 'of', acts.length)
await browser.close()
