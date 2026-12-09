import http from 'node:http'
import { chromium } from 'playwright-core'
import { createHandler } from '../server/inquiry.mjs'

/**
 * End-to-end proof that the contact form submits, is validated on the server,
 * and that a failure is shown as a failure.
 *
 * Requires the site to be built with VITE_INQUIRY_ENDPOINT pointing at this
 * handler (see the npm script `test:e2e-form`).
 */

const API_PORT = 8787
const HOOK_PORT = 8788
const SITE = process.env.URL || 'http://localhost:4180'
const ENDPOINT = `http://127.0.0.1:${API_PORT}/api/inquiry`

const received = []

function mockHook() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let b = ''
      req.on('data', (c) => (b += c))
      req.on('end', () => {
        received.push(JSON.parse(b || '{}'))
        res.writeHead(200).end('ok')
      })
    })
    srv.listen(HOOK_PORT, '127.0.0.1', () => resolve(srv))
  })
}

async function main() {
  const hook = await mockHook()
  const api = http.createServer(
    createHandler({
      webhook: `http://127.0.0.1:${HOOK_PORT}/hook`,
      allowedOrigins: [SITE, 'http://localhost:4173'],
      rateLimit: { windowMs: 60_000, max: 50 },
    }),
  )
  await new Promise((r) => api.listen(API_PORT, '127.0.0.1', r))

  const browser = await chromium.launch({
    executablePath: 'C:/Users/GOD/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe',
    headless: false,
  })
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.addInitScript(() => {
    try {
      sessionStorage.setItem('vbrnd:intro', '1')
    } catch {}
  })

  await page.goto(SITE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)

  // The endpoint is baked in at build time — confirm the button says so.
  const cta = await page.getByRole('button', { name: /send enquiry|compose email/i }).innerText()
  console.log('submit label:', JSON.stringify(cta.trim()))

  await page.evaluate(() => document.querySelector('#contact').scrollIntoView())
  await page.waitForTimeout(900)

  // Wait past the 2s bot-timing guard before submitting.
  await page.waitForTimeout(2100)

  await page.fill('#field-name', 'Alex Mercer')
  await page.fill('#field-email', 'alex@brand.com')
  await page.fill('#field-brand', 'Northbound')
  await page.selectOption('#field-service', 'Brand Strategy')
  await page.selectOption('#field-budget', '$15k – $40k')
  await page.fill('#field-message', 'We are relaunching the roaster and need a position before a site.')

  await page.getByRole('button', { name: /send enquiry/i }).click()
  await page.waitForTimeout(1400)

  const success = await page.locator('text=Enquiry received').count()
  console.log('success state shown:', success === 1)
  console.log('delivered to webhook:', received.length, JSON.stringify(received[0] ?? {}).slice(0, 120))

  // Server-side rejection must surface as an error, not a success.
  const rejected = await page.evaluate(async (endpoint) => {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: 'x', email: 'nope', message: 'short', elapsedMs: 9999 }),
    })
    return { status: res.status, body: await res.json() }
  }, ENDPOINT)
  console.log('server rejects bad payload:', rejected.status, JSON.stringify(rejected.body).slice(0, 90))

  const honeypot = await page.evaluate(async (endpoint) => {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        name: 'Bot',
        email: 'bot@x.com',
        message: 'a long enough message here',
        website: 'http://spam',
        elapsedMs: 9999,
      }),
    })
    return res.status
  }, ENDPOINT)
  console.log('server rejects honeypot:', honeypot)

  console.log('page errors:', JSON.stringify(errors))

  await browser.close()
  api.close()
  hook.close()
}

main().catch((e) => {
  console.error('FATAL', e)
  process.exit(1)
})
