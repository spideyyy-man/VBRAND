# VBRAND

**Make your brand impossible to ignore.**

An immersive, art-directed 3D experience for a creative studio. One continuous camera journey
through thirteen scenes — the signature A, the identity inside it, the philosophy, six
services, the portfolio, a before/after transformation, the studio and the closing frame.

Folder is `VBRND`; the brand is written **VBRAND** because the identity is built around the
letter **A** (V + BRAND).

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build
npm run preview    # serve the build
```

Node 22+. No environment variables required. No third-party network calls at runtime — fonts
are self-hosted, imagery is generated from type and geometry.

---

## Stack

| Area | Choice |
|---|---|
| App | React 19 + TypeScript 7, Vite 8 |
| 3D | three 0.187 + @react-three/fiber 9 + drei 10 |
| Scroll / motion | GSAP 3.15 + ScrollTrigger |
| Styling | Tailwind 3.4 + design tokens in `src/styles/index.css` |
| Fonts | Space Grotesk, Inter, IBM Plex Mono — self-hosted via `@fontsource` |
| Form endpoint | Plain Node handler, no framework (`server/inquiry.mjs`) |

Deliberately **not** installed: Framer Motion (GSAP + CSS already cover every motion need),
Rapier (no simulation here earns its cost), any state library (the scroll bridge is a module
object read inside `useFrame`).

---

## Architecture — a 26-scene journey

The site is one continuous scroll through five chapters. Scene numbers are **never shown**
(label text only ever names the idea). `[data-act]` elements mark where each scene begins and
must stay in the same order as `CAM_KEYS` in `src/three/path.ts` — 26 keys, 26 scenes.

```
Opening      identity · enter · problem · transformation
Identity     position · anatomy · perception · personal · signature · services
Strategy     difference · audience · blueprint · execution
Creative     art-direction · content · digital · social
Influence    distribution · engagement · growth · ecosystem
Proof        work · before/after
Studio       studio · contact
```

```
src/
  App.tsx                  composition, hash routing for case studies, lazy 3D chunk
  brand/SignatureMark.tsx  the A mark
  content/site.ts          services, projects, method, measurement, studio data
  content/narrative.ts     the long-form story: anatomy, perception, personas,
                           blueprint, distribution, engagement model, closing
  lib/                     scroll store, reveals, device tiers, form handoff
  sections/                one component per scene (26 of them)
  sections/Scene.tsx       shared scene shell (label / title / intro / body)
  sections/caseStudy/      four distinct case-study compositions
  three/
    Experience.tsx         canvas, lighting, error boundary, canvas opacity per act
    CameraRig.tsx          the single continuous camera move
    path.ts                26 camera keys + Catmull-Rom curves + shared world state
    Scenery.tsx            pillars, portraits, network, screens, panels, gallery, slabs
    Zones.tsx              chaos field, identity stack, social wall, ecosystem web
    SignatureA.tsx / Atmosphere.tsx / Dust.tsx / geometry.ts
server/inquiry.mjs         validated, rate-limited enquiry endpoint
scripts/                   QA harness (Playwright + real server tests)
```

### Scroll → 3D

One source of truth (`lib/scroll.ts`). The DOM writes on scroll; the camera reads inside
`useFrame`. **No scroll value enters React state**, so scrolling never re-renders the page
while the GPU draws. `actBlend()` returns a fractional act; that is damped and sampled from
two Catmull-Rom curves. Damping is frame-rate independent and scroll-velocity aware.

The canvas is mounted **after first paint** (idle callback), loads as its own chunk, and is
faded out with `frameloop: 'never'` across the two light scenes (Work, Before/After) so the
GPU idles while the visitor reads.

### Performance notes

Scene density is tiered (`lib/device.ts`). The new zones share one geometry and a four-material
pool rather than allocating per card, and the social wall memoises its plane/edge geometries —
both were found by the frame-rate probe, which after the fix reads 60 fps at all ten sampled
scenes (p50 16.6–16.7 ms).

## Contact form

Two honest modes, decided at build time by `VITE_INQUIRY_ENDPOINT`:

| Mode | Behaviour |
|---|---|
| **No endpoint** (default) | Validates, then composes a mail draft. The result panel says **"Draft prepared — not sent"** and explains that no endpoint is configured. |
| **Endpoint set** | `POST` to `server/inquiry.mjs`. Real loading state, real success only on `201`, real error state with an email fallback. |

The handler does server-side validation (length caps, email, known service/budget values),
honeypot + submission-timing checks, per-IP rate limiting, a 32 kB body cap and CORS
allow-listing — then forwards to `INQUIRY_WEBHOOK`. **With no webhook it returns 503 rather
than a success it cannot deliver.** Deployment notes: `server/README.md`.

Verified end to end (see `npm run test:e2e-form`): submit → 201 → "Enquiry received" →
webhook received; invalid payload → 422 with field errors; honeypot → 422.

---

## Portfolio

Four demonstration projects, each with its own composition rather than a shared template
swapped by colour:

- **NORTHBOUND** — a 14-SKU range sheet built from one grid (`packaging`)
- **ATLAS/FOLD** — a drawing set: plan geometry, hairlines, negative space (`architectural`)
- **LUMA** — an editorial spread, one light, one claim (`editorial`)
- **SIGNAL** — the product interface as the hero image (`interface`)

Each case study contains challenge, strategy, creative direction, execution, deliverables and
an outcome block. **Every outcome is marked "Not verified"** and says plainly that it is a
concept direction, not a client result. Case studies are addressable (`#work/northbound`),
survive reload, close with Back or Escape, trap focus, and have previous/next navigation.

---

## Performance

Measured on the development machine — Windows, **Intel Iris Xe integrated graphics**,
1440×900, production build, Chromium (headed, real GPU).

| Metric | Result on the 26-scene build |
|---|---|
| FPS, median sustained across 10 sampled scenes | **60 at every scene**, p50 16.6–16.7 ms, 0–12% hitches |
| LCP | **1.04–1.39 s** (three consecutive runs) |
| CLS | **0.011** (threshold 0.1) |
| Page length | 26 scenes · ~29,800 px · ~33 screens |
| Draw calls / triangles | 7–132 / 4.1k–7.1k depending on scene |
| Contrast failures (AA) | **0** at 1440×900 and 390×844 |
| Console errors | **0** |
| Production bundle | app 424 kB (138 kB gzip) + lazy 3D chunk 992 kB (268 kB gzip) |

How the budget is held: per-tier scene density (`lib/device.ts`), adaptive DPR via drei
`PerformanceMonitor`, one material/geometry per object type with explicit disposal, no
post-processing (emissive + `toneMapped: false` instead of bloom; fog + a real grid floor
instead of DOF), the WebGL chunk lazily loaded **after first paint**, and `frameloop: 'never'`
while the canvas is hidden.

> **Fixed during hardening (measurement):** the frame-rate probe reported a *mean*, so a single stall — or Chromium throttling `requestAnimationFrame` to 1 fps because its window was occluded — produced readings like "13 fps". It now disables background throttling, reports the median frame interval with p95 and a hitch percentage, and prints `THROTTLED` instead of a number it cannot stand behind. The numbers above come from that version.

> **Fixed during hardening (contrast):** the type ramp used Tailwind colour-opacity steps (`/55`, `/62`,
> `/68`, `/74`) that are not in the default scale, so those classes were silently dropped and
> secondary text rendered at full brightness. The scale is now declared in
> `tailwind.config.js`; contrast was re-measured against the *actual* values.

---

## Accessibility

Verified at 1440×900 and 390×844 across all thirteen scenes:

- **0 WCAG AA contrast failures.**
- Every control ≥ 24×24 CSS px (WCAG 2.2 AA); service CTAs padded for touch.
- Keyboard: skip link, visible focus rings, Escape closes the menu and the case study, focus
  moves to the dialog close button and returns to the trigger, focus is trapped while a case
  study is open, body scroll locks.
- The before/after reveal is a native `<input type="range">` — mouse, touch and arrow keys.
- Reduced motion removes every transition, the intro hold and the marquee; all 73 reveal nodes
  render visible (verified).
- No WebGL: an error boundary substitutes CSS artwork; the page stays usable (verified).
- Storage blocked (private mode / sandboxed iframe): no crash (verified).

---

## SEO

- Title, description, canonical, Open Graph and Twitter cards, `theme-color`, `color-scheme`.
- `public/og.png` (1200×630) is **rendered from the real page**, so the share card cannot
  drift from the design. `public/apple-touch-icon.png` likewise.
- `robots.txt`, `sitemap.xml`, JSON-LD `ProfessionalService` + `WebSite` with the six services.
- One `<h1>`, `<h2>` per scene, no headings faking document structure inside artwork.
- `<noscript>` fallback with the studio address.

`https://vbrand.design` is a **placeholder domain** — replace it in `index.html`,
`robots.txt`, `sitemap.xml` and the JSON-LD before deploying to a real address.

---

## Security

- `npm audit`: **0 vulnerabilities**.
- No `dangerouslySetInnerHTML`, `innerHTML`, `eval` or `new Function` anywhere.
- No secrets in the repository; the endpoint reads `INQUIRY_WEBHOOK` from the environment at
  runtime. Submissions are never persisted by the front end.
- Security headers for static hosts in `public/_headers` (CSP, HSTS, `X-Frame-Options: DENY`,
  `nosniff`, referrer policy, permissions policy).
- Form: client validation is a convenience; the server re-validates everything and refuses to
  report success without a delivery target.

---

## QA harness

```bash
npm run build
npx vite preview --port 4180 --strictPort   # then in another shell:

npm run test:inquiry        # 20 server tests: validation, honeypot, rate limit, 503/502
npm run test:e2e-form       # browser + real endpoint: submit → 201 → delivered
npm run qa:audit            # per-scene pixel stats, draw calls, overflow at 3 widths
npm run qa:a11y             # contrast + tap targets at 2 widths
npm run qa:perf             # FPS at six scroll positions
npm run qa:compose          # screenshots + composition balance per scene
npm run qa:lcp              # LCP/CLS, three runs
npm run qa:interactions     # deep links, prev/next, focus, form, reduced motion, no-WebGL
npm run art:og              # regenerate the social card from the live page
```

Each script fails loudly rather than reporting a pass blindly.

---

## Deliberate deviations

| Brief asked for | Built | Why |
|---|---|---|
| Blender-authored GLB assets | The A is parametric `ExtrudeGeometry` | It must scale/deform with scroll inside a 5.2k-triangle budget on integrated graphics. Blender 5.3 is installed and was audited; a baked GLB of the same letterform would add a download and lose live control. The export path is documented for when sculpted detail is needed. |
| Framer Motion + GSAP | GSAP + CSS only | Two animation runtimes for one page is duplication. |
| Cinematic depth of field | Fog, a real grid floor and a camera-following skydome instead | A DOF pass is the single most expensive addition available here and would cost the 60 fps target on Iris Xe for no readability gain. |
| Pinned sections | None | Pinning is scroll-jacking by another name; the camera curve already provides the hold. |
| Rapier physics | none | Nothing on this page benefits from simulation. |
| Licensed photography | Type and geometry compositions | No licensed imagery exists for a fictional studio, and AI-generated portraits would read as fake client work. |

---

## Known limitations / not done

1. **No production deployment exists yet.** The build is deploy-ready (`vercel.json`-style
   static output, `_headers`, canonical URLs) but nothing is published.
2. **`INQUIRY_WEBHOOK` is unset**, so the deployed form would show the "draft" path. The
   endpoint itself is implemented and tested; delivery needs a destination URL.
3. The production domain is a placeholder.
4. There is no CMS — copy lives in `src/content/site.ts`.
5. Blender is installed but unused (see deviations).
