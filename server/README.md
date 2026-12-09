# Enquiry endpoint

`inquiry.mjs` is the server-side half of the contact form. The form works without it
(it composes an email draft and says so), but with an endpoint configured the enquiry is
validated on the server and delivered.

## What it does

1. Accepts `POST` with a JSON body (32 kB cap), `OPTIONS` preflight, rejects everything else.
2. Rejects oversized bodies **413**, malformed JSON **400**, wrong method **405**.
3. Applies a per-IP sliding-window rate limit (5 per 10 minutes by default) → **429**.
4. Runs the same validation as the browser, plus the checks a browser cannot be trusted for:
   - honeypot field `website` must be empty
   - `elapsedMs` (time from form mount to submit) must be ≥ 2000 ms
   - service and budget must be one of the known values
   - length caps on every field
   → **422** with a `fields` map the form can render.
5. Forwards the enquiry to `INQUIRY_WEBHOOK` (any endpoint: a CRM, Slack workflow, n8n, Formspark…).
6. **Without `INQUIRY_WEBHOOK` it returns 503.** It never reports success it cannot deliver.

The forwarded payload contains an ISO `receivedAt` and **no IP address**.

## Configuration

| Variable | Required | Meaning |
|---|---|---|
| `INQUIRY_WEBHOOK` | for delivery | URL that receives the enquiry JSON |
| `ALLOWED_ORIGINS` | only for cross-origin use | comma-separated origins allowed CORS |

Build the front end with `VITE_INQUIRY_ENDPOINT` pointing at the handler
(e.g. `VITE_INQUIRY_ENDPOINT=https://vbrand.design/api/inquiry npm run build`).

## Deploying

Vercel (file becomes the function automatically):

```js
// api/inquiry.js
export { default } from '../server/inquiry.mjs'
```

Netlify: `netlify/functions/inquiry.mjs` exporting `handler`, plus a redirect from
`/api/inquiry`.

Any Node host:

```js
import http from 'node:http'
import { createHandler } from './server/inquiry.mjs'

http.createServer(createHandler()).listen(3000)
```

## Verifying it

```bash
node scripts/test-inquiry.mjs     # 20 checks, incl. rate limit, honeypot, upstream failure
```

The test boots the real handler next to a mock webhook and exercises every path,
including the two that must never fake success: no webhook configured (503) and an
upstream failure (502).
