import { chromium } from 'playwright-core'
import fs from 'node:fs'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'

const SITES = [
  ['COLLINS', 'https://www.wearecollins.com/'],
  ['Pentagram', 'https://www.pentagram.com/'],
  ['Instrument', 'https://www.instrument.com/'],
  ['Koto', 'https://koto.studio/'],
  ['Porto Rocha', 'https://portorocha.com/'],
]

const browser = await chromium.launch({ executablePath: EXE, headless: true })
const out = []

for (const [name, url] of SITES) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
    await page.waitForTimeout(3500)
    const data = await page.evaluate(() => {
      const uniq = (a) => [...new Set(a.map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean))]
      const heads = (sel) => uniq(Array.from(document.querySelectorAll(sel)).map((e) => e.textContent))
      return {
        title: document.title,
        desc: document.querySelector('meta[name="description"]')?.content || '',
        nav: uniq(Array.from(document.querySelectorAll('nav a, header a')).map((a) => a.textContent)).slice(0, 30),
        h1: heads('h1'),
        h2: heads('h2').slice(0, 24),
        h3: heads('h3').slice(0, 20),
        links: uniq(Array.from(document.querySelectorAll('a')).map((a) => a.getAttribute('href') || '')).slice(0, 60),
        bodyLen: document.body.innerText.length,
        text: document.body.innerText.replace(/\s+/g, ' ').slice(0, 2600),
      }
    })
    out.push({ name, url, ...data })
    console.log(`OK   ${name} — ${data.h1.length} h1, ${data.h2.length} h2, ${data.nav.length} nav`)
  } catch (e) {
    out.push({ name, url, error: String(e).slice(0, 200) })
    console.log(`FAIL ${name} — ${String(e).slice(0, 120)}`)
  }
  await ctx.close()
}

await browser.close()
fs.mkdirSync('research', { recursive: true })
fs.writeFileSync('research/agencies.json', JSON.stringify(out, null, 2))
console.log('\nwrote research/agencies.json')
