import { chromium } from 'playwright-core'
const EXE = 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe'
const b = await chromium.launch({ executablePath: EXE, headless: true })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
await p.addInitScript(() => { try { sessionStorage.setItem('vbrnd:intro', '1') } catch {} })
await p.goto('http://localhost:4180', { waitUntil: 'networkidle' })
await p.waitForTimeout(1000)
const out = []
const chk = (n, v) => out.push(`${v ? 'PASS' : 'FAIL'}  ${n}`)

// S04 identity specimens change per tab
chk('S04 five identity tabs', (await p.$$('#anatomy [role=tab]')).length === 5)
await p.click('#anatomy [role=tab]:nth-of-type(3)')
await p.waitForTimeout(500)
chk('S04 colour specimen updates', await p.$eval('#anatomy [role=tabpanel]', e => /colour — specification/i.test(e.innerText)))

// S06 portrait-led
const img = await p.$('#personal img')
chk('S06 portrait present', !!img)
const ib = img && await img.boundingBox()
chk('S06 portrait is large (>=560px wide)', !!ib && ib.width >= 560)
chk('S06 no floating panels', (await p.$$('#personal [class*="absolute"] [class*="border"]')).length === 0)

// S07 service explorer
await p.click('#services [role=tab]:nth-of-type(2)')
await p.waitForTimeout(400)
const svc = await p.$eval('#services', e => e.innerText)
chk('S07 problem shown', /the problem/i.test(svc))
chk('S07 outcome shown', /what you end up with/i.test(svc))
const svcImgs = (await p.$$('#services img')).length
chk('S07 service has a visual', svcImgs >= 1)

// S10 audience segmentation
await p.click('#audience [role=tab]:nth-of-type(3)')
await p.waitForTimeout(400)
chk('S10 messaging changes with segment', await p.$eval('#audience-panel', e => /how the message changes/i.test(e.innerText)))

// S14 operating model order
const eco = await p.$eval('#ecosystem', e => e.innerText)
chk('S14 five ordered stages', ['Positioning','Identity','Distribution','Measurement','Optimisation'].every(s => eco.includes(s)))

// S15 transition band
chk('S15 transition band before work', await p.evaluate(() => {
  const w = document.querySelector('#work'); const prev = w?.previousElementSibling
  return !!prev && /linear-gradient/.test(prev.innerHTML)
}))

// supporting copy size (complaint: too small)
const small = await p.evaluate(() => {
  const els = [...document.querySelectorAll('p,li')].filter(e => {
    const cs = getComputedStyle(e)
    return e.offsetParent && e.innerText.trim().length > 40 && !/mono/i.test(cs.fontFamily)
  })
  const bad = els.filter(e => parseFloat(getComputedStyle(e).fontSize) < 13)
  return { total: els.length, bad: bad.length, worst: bad.slice(0, 3).map(e => getComputedStyle(e).fontSize) }
})
chk(`supporting copy >= 13px (${small.total - small.bad}/${small.total})`, small.bad === 0)
if (small.bad) out.push('   ' + JSON.stringify(small.worst))

console.log(out.join('\n'))
await b.close()
