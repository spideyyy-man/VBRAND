import { chromium } from 'playwright'
import fs from 'node:fs'
const browser = await chromium.launch()
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })).newPage()
page.on('console', m => { if (m.type()==='error') console.log('CONSOLE', m.text().slice(0,300)) })
page.on('pageerror', e => console.log('PAGEERR', e.message.slice(0,300)))
await page.addInitScript(() => { try { sessionStorage.setItem('vbrnd:intro','1') } catch {} })
await page.goto('http://localhost:5199/', { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)
const acts = await page.evaluate(() => Array.from(document.querySelectorAll('[data-act]')).map((el,i)=>({act: el.dataset.act, top: Math.round(el.getBoundingClientRect().top + window.scrollY), i})))
fs.mkdirSync('shots/reconstruction', {recursive:true})
const want = process.argv.slice(2)
const pick = want.length ? acts.filter(a=>want.includes(a.act)) : acts
console.log(JSON.stringify(pick.map(a=>a.act)))
for (const a of pick) {
  await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), a.top + (a.i===0?0:20))
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `shots/reconstruction/d-${a.i}-${a.act}.png` })
}
console.log('captured', pick.length)
await browser.close()
