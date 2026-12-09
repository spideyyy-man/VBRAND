/**
 * VBRAND enquiry endpoint.
 *
 * Framework-agnostic request handler (Node `req`/`res`, works on Vercel,
 * Netlify Functions, Cloud Run, Express or a plain http server — see
 * server/README.md). It exists so the contact form has real server-side
 * validation instead of trusting the browser.
 *
 * Delivery is opt-in. With no INQUIRY_WEBHOOK configured the handler refuses
 * (503) rather than returning a success it cannot honour.
 */

const LIMITS = {
  name: 120,
  email: 254,
  brand: 120,
  service: 60,
  objectives: 80,
  budget: 40,
  message: 2000,
}

const SERVICES = [
  'Personal Branding',
  'Brand Strategy',
  'Creative Direction',
  'Content Production',
  'Social Media Management',
  'Digital Presence',
  'Campaign Development',
  'Growth Strategy',
]

const OBJECTIVES = [
  'Reposition an existing brand',
  'Launch something new',
  'Fix an inconsistent identity',
  'Build personal or executive presence',
  'Produce content consistently',
  'Grow reach and recognition',
  'Something else',
]

const BUDGETS = ['Under $10k', '$10k – $25k', '$25k – $60k', '$60k – $120k', '$120k+', 'Not sure yet']

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX_BODY = 32 * 1024

/** Pure validation — exported so it can be unit tested without a server. */
export function validate(body, now = Date.now()) {
  const errors = {}
  const clean = {}

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { ok: false, errors: { form: 'Expected a JSON object.' }, clean }
  }

  const str = (v) => (typeof v === 'string' ? v.trim() : '')

  // Honeypot and submission-timing checks run first: they are the cheapest
  // signals that this is not a human, and they never reach the customer.
  if (str(body.website) !== '') {
    errors.form = 'Submission rejected.'
    return { ok: false, errors, clean }
  }
  const elapsed = Number(body.elapsedMs)
  if (!Number.isFinite(elapsed) || elapsed < 2000) {
    errors.form = 'Submission rejected.'
    return { ok: false, errors, clean }
  }

  clean.name = str(body.name)
  if (!clean.name) errors.name = 'Please add your name.'
  else if (clean.name.length > LIMITS.name) errors.name = 'Name is too long.'

  clean.email = str(body.email).toLowerCase()
  if (!EMAIL.test(clean.email)) errors.email = 'A working email address is required.'
  else if (clean.email.length > LIMITS.email) errors.email = 'Email is too long.'

  clean.brand = str(body.brand).slice(0, LIMITS.brand)

  clean.service = str(body.service)
  if (clean.service && !SERVICES.includes(clean.service)) errors.service = 'Unknown service.'

  clean.objectives = str(body.objectives)
  if (clean.objectives && !OBJECTIVES.includes(clean.objectives)) {
    errors.objectives = 'Unknown objective.'
  }

  clean.budget = str(body.budget)
  if (clean.budget && !BUDGETS.includes(clean.budget)) errors.budget = 'Unknown budget range.'

  clean.message = str(body.message)
  if (clean.message.length < 12) errors.message = 'Please write at least twelve characters.'
  else if (clean.message.length > LIMITS.message) errors.message = 'Please keep this under 2000 characters.'

  clean.receivedAt = new Date(now).toISOString()

  return { ok: Object.keys(errors).length === 0, errors, clean }
}

/** Sliding-window rate limit, per IP, in memory. */
export function createRateLimiter({ windowMs = 10 * 60_000, max = 5 } = {}) {
  const hits = new Map()
  return function allow(ip) {
    const now = Date.now()
    const stamps = (hits.get(ip) ?? []).filter((t) => now - t < windowMs)
    if (hits.size > 5000) hits.clear()
    if (stamps.length >= max) return false
    stamps.push(now)
    hits.set(ip, stamps)
    return true
  }
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    let tooBig = false
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY) {
        if (!tooBig) {
          tooBig = true
          reject(Object.assign(new Error('Payload too large'), { status: 413 }))
        }
        return // keep draining, but stop buffering
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (!tooBig) resolve(Buffer.concat(chunks).toString('utf8'))
    })
    req.on('error', (err) => {
      if (!tooBig) reject(err)
    })
  })
}

function json(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    ...extraHeaders,
  })
  res.end(body)
}

export function createHandler(options = {}) {
  const allow = createRateLimiter(options.rateLimit)
  const webhook = 'INQUIRY_WEBHOOK' in process.env ? process.env.INQUIRY_WEBHOOK : options.webhook
  const rawOrigins = options.allowedOrigins ?? process.env.ALLOWED_ORIGINS ?? ''
  const allowedOrigins = (Array.isArray(rawOrigins) ? rawOrigins : String(rawOrigins).split(','))
    .map((s) => s.trim())
    .filter(Boolean)

  return async function handler(req, res) {
    const origin = req.headers.origin
    const cors = {}
    if (origin && allowedOrigins.includes(origin)) {
      cors['access-control-allow-origin'] = origin
      cors['access-control-allow-headers'] = 'content-type'
      cors['access-control-allow-methods'] = 'POST, OPTIONS'
      cors.vary = 'Origin'
    }

    if (req.method === 'OPTIONS') {
      res.writeHead(204, cors)
      res.end()
      return
    }
    if (req.method !== 'POST') {
      json(res, 405, { error: 'Method not allowed.' }, { ...cors, allow: 'POST, OPTIONS' })
      return
    }

    const ip =
      (req.headers['x-forwarded-for'] ?? '').toString().split(',')[0].trim() ||
      req.socket?.remoteAddress ||
      'unknown'

    if (!allow(ip)) {
      json(res, 429, { error: 'Too many enquiries from this address. Please try again later.' }, cors)
      return
    }

    let body
    try {
      const raw = await readBody(req)
      body = JSON.parse(raw || '{}')
    } catch (err) {
      const status = err?.status === 413 ? 413 : 400
      json(res, status, { error: status === 413 ? 'Payload too large.' : 'Malformed JSON.' }, cors)
      return
    }

    const { ok, errors, clean } = validate(body)
    if (!ok) {
      json(res, 422, { error: 'Please check the highlighted fields.', fields: errors }, cors)
      return
    }

    if (!webhook) {
      // Never claim success we cannot deliver.
      json(
        res,
        503,
        {
          error:
            'Enquiry delivery is not configured on this server (INQUIRY_WEBHOOK is unset).',
        },
        cors,
      )
      return
    }

    try {
      const forwarded = await fetch(webhook, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ source: 'vbrand.design', ...clean, ip: undefined }),
        signal: AbortSignal.timeout(8000),
      })
      if (!forwarded.ok) throw new Error(`Upstream responded ${forwarded.status}`)
    } catch (err) {
      json(
        res,
        502,
        { error: 'The enquiry could not be delivered. Please email the studio directly.' },
        cors,
      )
      return
    }

    json(res, 201, { ok: true }, cors)
  }
}

export default createHandler()
