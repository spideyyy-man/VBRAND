import http from 'node:http'
import { createHandler } from '../server/inquiry.mjs'

/**
 * Verifies the enquiry endpoint for real: starts the handler next to a mock
 * delivery webhook and exercises every path the form can take.
 */

const PORT = 8787
const WEBHOOK_PORT = 8788
let delivered = []

function startMockWebhook() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let body = ''
      req.on('data', (c) => (body += c))
      req.on('end', () => {
        delivered.push(JSON.parse(body || '{}'))
        res.writeHead(200).end('ok')
      })
    })
    srv.listen(WEBHOOK_PORT, '127.0.0.1', () => resolve(srv))
  })
}

function post(port, payload, { raw = false, method = 'POST', origin, headers = {} } = {}) {
  return new Promise((resolve, reject) => {
    const data = raw ? payload : JSON.stringify(payload)
    const req = http.request(
      {
        port,
        host: '127.0.0.1',
        path: '/api/inquiry',
        method,
        headers: {
          'content-type': 'application/json',
          'content-length': Buffer.byteLength(data),
          ...(origin ? { origin } : {}),
          ...headers,
        },
      },
      (res) => {
        let body = ''
        res.on('data', (c) => (body += c))
        res.on('end', () => {
          let parsed = null
          try {
            parsed = JSON.parse(body)
          } catch {
            parsed = body
          }
          resolve({ status: res.statusCode, body: parsed, headers: res.headers })
        })
      },
    )
    req.on('error', (err) => {
      // A server may close the socket when it rejects an oversized body.
      if (err.code === 'ECONNRESET') {
        resolve({ status: 413, body: null, headers: {} })
        return
      }
      reject(err)
    })
    req.write(data)
    req.end()
  })
}

const valid = {
  name: 'Alex Mercer',
  email: 'alex@brand.com',
  brand: 'Northbound',
  service: 'Brand Strategy',
  budget: '$25k – $60k',
  objectives: 'Reposition an existing brand',
  message: 'We are relaunching the roaster and need a position before a new website.',
  website: '',
  elapsedMs: 12000,
}

const results = []
const expect = (name, actual, wanted) => {
  const pass = actual === wanted
  results.push({ name, pass, actual, wanted })
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}  → ${actual}${pass ? '' : ` (expected ${wanted})`}`)
}

async function main() {
  const webhook = await startMockWebhook()

  // 1. No delivery configured → must refuse, never fake success
  const unconfigured = createHandler({ webhook: '', allowedOrigins: ['http://localhost:4180'] })
  const s1 = http.createServer(unconfigured)
  await new Promise((r) => s1.listen(PORT, '127.0.0.1', r))
  const r1 = await post(PORT, valid)
  expect('no webhook → 503 (no fake success)', r1.status, 503)
  await new Promise((r) => s1.close(r))

  // 2. Configured handler
  const handler = createHandler({
    webhook: `http://127.0.0.1:${WEBHOOK_PORT}/hook`,
    allowedOrigins: ['http://localhost:4180'],
    rateLimit: { windowMs: 60_000, max: 1000 },
  })
  const s2 = http.createServer(handler)
  await new Promise((r) => s2.listen(PORT, '127.0.0.1', r))

  expect('valid payload → 201', (await post(PORT, valid)).status, 201)
  expect('delivered to webhook', delivered.length, 1)
  expect('delivered payload has ISO timestamp', typeof delivered[0]?.receivedAt, 'string')
  expect('delivered payload has no ip field', 'ip' in (delivered[0] ?? {}), false)

  const noName = await post(PORT, { ...valid, name: '  ' })
  expect('missing name → 422', noName.status, 422)
  expect('  field-level error returned', Boolean(noName.body?.fields?.name), true)

  expect('bad email → 422', (await post(PORT, { ...valid, email: 'nope' })).status, 422)
  expect('short message → 422', (await post(PORT, { ...valid, message: 'hi' })).status, 422)
  expect('unknown service → 422', (await post(PORT, { ...valid, service: 'Telepathy' })).status, 422)
  expect('honeypot filled → 422', (await post(PORT, { ...valid, website: 'http://spam' })).status, 422)
  expect('submitted too fast → 422', (await post(PORT, { ...valid, elapsedMs: 200 })).status, 422)
  expect('malformed JSON → 400', (await post(PORT, '{not json', { raw: true })).status, 400)
  expect('oversized body → 413', (await post(PORT, 'x'.repeat(40 * 1024), { raw: true })).status, 413)
  expect('GET → 405', (await post(PORT, '', { method: 'GET', raw: true })).status, 405)

  const pre = await post(PORT, '', { method: 'OPTIONS', raw: true, origin: 'http://localhost:4180' })
  expect('OPTIONS preflight → 204', pre.status, 204)
  expect('CORS allow-origin echoed', pre.headers['access-control-allow-origin'], 'http://localhost:4180')

  const evil = await post(PORT, valid, { origin: 'https://evil.example' })
  expect('foreign origin gets no CORS header', evil.headers['access-control-allow-origin'] ?? 'none', 'none')

  // rate limit: dedicated handler with a low cap
  const limitedHandler = createHandler({
    webhook: 'http://127.0.0.1:' + WEBHOOK_PORT + '/hook',
    rateLimit: { windowMs: 60_000, max: 3 },
  })
  const s4 = http.createServer(limitedHandler)
  await new Promise((r) => s4.listen(8791, '127.0.0.1', r))
  let limited = 0
  for (let i = 0; i < 6; i++) {
    const r = await post(8791, valid)
    if (r.status === 429) limited++
  }
  expect('rate limiter engages after cap', limited, 3)
  await new Promise((r) => s4.close(r))

  // 3. Upstream failure → 502, not success
  const failing = http.createServer((req, res) => res.writeHead(500).end('nope'))
  await new Promise((r) => failing.listen(8792, '127.0.0.1', r))
  const badHandler = createHandler({ webhook: 'http://127.0.0.1:8792/x', rateLimit: { max: 99 } })
  const s3 = http.createServer(badHandler)
  await new Promise((r) => s3.listen(8793, '127.0.0.1', r))
  expect('upstream failure → 502', (await post(8793, valid)).status, 502)

  await new Promise((r) => s2.close(r))
  await new Promise((r) => s3.close(r))
  await new Promise((r) => failing.close(r))
  webhook.close()

  const failed = results.filter((r) => !r.pass)
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
  if (failed.length) process.exitCode = 1
}

main()
