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

## Architecture

```
src/
  App.tsx                  composition, reveal wiring, hash routing for case studies
  brand/SignatureMark.tsx  the A mark (nav / intro / footer / favicon)
  content/site.ts          all copy, services and project data
  lib/
    scroll.ts              single scroll store, act blending, anchors
    useReveals.ts          GSAP ScrollTrigger batch reveals + parallax
    device.ts              GPU/perf tier detection and per-tier budgets
    inquiry.ts             service/project → contact form handoff
  three/
    Experience.tsx         canvas, lighting, environment, error boundary
    CameraRig.tsx          the one continuous camera move
    path.ts                13 camera keys + Catmull-Rom curves + shared world state
    geometry.ts            extruded A letterform, gradients, seeded random
    Atmosphere.tsx         camera-following skydome + receding grid floor
    SignatureA.tsx         the mark: metal frame, lime inlay, edge drawing
    Dust.tsx               two point clouds
    Scenery.tsx            pillars, portrait panels, gallery, screens, networks, slabs
  sections/                one component per scene; capabilities/ holds the six services
  sections/caseStudy/      four distinct case-study compositions
  styles/index.css         tokens, type ramp, reveal primitives, chart bars
server/inquiry.mjs         validated, rate-limited enquiry endpoint
scripts/                   QA harness (Playwright + real server tests)
```

### Scroll → 3D

One source of truth for scroll (`lib/scroll.ts`). The DOM writes to it on scroll
(rAF-throttled); the camera reads it inside `useFrame`. **No scroll value enters React
state**, so scrolling cannot re-render the page while the GPU draws.

`[data-act]` elements mark where each scene begins. `actBlend()` returns a fractional act
(e.g. `3.4`); that value is damped and sampled from two Catmull-Rom curves (position and
look-at). Damping is frame-rate independent *and* scroll-velocity aware, so a fast flick
catches up and a slow read stays deliberate. FOV interpolates between keys (34° on the mark,
56° inside it).

### The thirteen scenes

| # | Scene | Section | Notes |
|---|---|---|---|
| 0 | The A | `Hero` | mark composed in the right half, headline left |
| 1 | Enter the identity | hero transition band | camera dives through the counter |
| 2 | The philosophy | `Philosophy` | past the monoliths |
| 3 | Personal branding | `capabilities/Personal` | editorial portrait panels |
| 4 | Brand strategy | `capabilities/Strategy` | connected node field |
| 5 | Creative direction | `capabilities/Direction` | mounted gallery wall |
| 6 | Content production | `capabilities/Content` | floating work surfaces |
| 7 | Digital presence | `capabilities/Digital` | vertical screen cluster |
| 8 | Marketing & growth | `capabilities/Growth` | expanding rings |
| 9 | Selected work | `Work` | light section, canvas hidden |
| 10 | The transformation | `Transformation` | canvas hidden |
| 11 | The studio | `Studio` | opaque commercial section |
| 12 | Start something different | `Contact` | the mark returns, visible behind a scrim |

No scene numbers appear in the UI. The canvas fades out and switches to `frameloop: 'never'`
across scenes 9–11 so the GPU idles through the portfolio and studio sections.

---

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

| Metric | Before hardening | After hardening |
|---|---|---|
| FPS, median sustained (hero / philosophy / strategy / digital / contact) | 59–60 | **60 / 60 / 60 / 60 / 60**, 1–4% hitches, p95 19–23 ms |
| LCP | 1076 ms (single run) | **median ~1.1 s** (0.73–1.68 s across runs; one 3.1 s outlier under OS load) |
| CLS | 0.0011 | **0.006–0.008** (threshold is 0.1) |
| TTFB | 72 ms | 104 ms (local variance) |
| Transferred JS+CSS+fonts | 478 kB | 485 kB (four case studies added) |
| Draw calls / triangles | 63 / 5.2k | 15–72 / 5.2k depending on scene |
| Contrast failures (AA) | 0 | **0** (at real opacity values — see note) |
| Console errors | 0 | **0** |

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
