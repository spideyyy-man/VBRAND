import { chromium } from 'playwright-core'
import fs from 'node:fs'

const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const OUT = 'public/img'
fs.mkdirSync(OUT, { recursive: true })

// slot name -> { search query used, CDN photo id, width }
const PICKS = [
  ['portrait-exec', 'portrait man black background studio', '1587397845856-e6cf49176c70', 900],
  ['portrait-founder', 'portrait woman window light natural', '1579983880984-a202306861b7', 900],
  ['portrait-glass', 'portrait woman window light natural', '1559433804-f883aa33026a', 900],
  ['film-set', 'film production camera crew on set', '1612544409025-e1f6a56c1152', 1400],
  ['stage-silhouette', 'film production camera crew on set', '1603126004372-e63e3b53934b', 1400],
  ['arch-concrete', 'concrete brutalist architecture facade', '1484882918957-e9f6567be3c8', 1200],
  ['magazine', 'open magazine spread editorial design', '1643485839726-c9d4fac1c9bd', 1200],
  ['device-desk', 'laptop on desk dark minimal workspace', '1520583457224-aee11bad5112', 1200],
  ['sketch', 'designer sketching logo notebook pencil', '1501618669935-18b6ecb13d6d', 1200],
  ['team', 'creative team meeting studio table', '1752650736677-94fe8cdb9d5c', 1200],
  ['billboard', 'large billboard poster in city street', '1639054515827-41fb52f3058d', 1200],
  ['package', 'product packaging boxes studio still life', '1781157080927-934c869f8889', 1200],
  ['signage', 'minimal shop signage facade typography', '1765448806017-cc2c746a0f35', 1200],
  ['paper', 'paper texture close up cream', '1601662528567-526cd06f6582', 1200],
]

const browser = await chromium.launch({ executablePath: EXE, headless: true })
const credits = []

for (const [slot, query, id, w] of PICKS) {
  // find the canonical photo page for this id so attribution points somewhere real
  let pageUrl = ''
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
  })
  const page = await ctx.newPage()
  try {
    await page.goto(`https://unsplash.com/s/photos/${encodeURIComponent(query)}?license=free`, { waitUntil: 'domcontentloaded', timeout: 40000 })
    await page.waitForTimeout(2500)
    pageUrl = await page.evaluate((pid) => {
      const a = Array.from(document.querySelectorAll('a[href*="/photos/"]')).find((el) => {
        const img = el.querySelector('img')
        return img && (img.src || '').includes(pid)
      })
      return a ? a.getAttribute('href') : ''
    }, id)
  } catch {}
  await ctx.close()

  const url = `https://images.unsplash.com/photo-${id}?w=${w}&q=72&fm=webp&fit=max`
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const buf = Buffer.from(await res.arrayBuffer())
    fs.writeFileSync(`${OUT}/${slot}.webp`, buf)
    credits.push({ slot, id, page: pageUrl ? `https://unsplash.com${pageUrl}` : '', kb: Math.round(buf.length / 1024) })
    console.log(`${slot.padEnd(18)} ${String(Math.round(buf.length / 1024)).padStart(4)} kB  ${pageUrl || '(no page link)'}`)
  } catch (e) {
    console.log(`${slot.padEnd(18)} FAIL ${e.message}`)
  }
}

await browser.close()
fs.writeFileSync('research/image-credits.json', JSON.stringify(credits, null, 2))
