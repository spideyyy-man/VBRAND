# VBRAND — scene audit, scoring and redesign record

Method: the built site was driven in Chromium (1440×900 and 390×844), every `[data-act]`
measured, and each scene read against the 30 factors. **I could not see the screenshots** —
the vision tool returns HTTP 403 in this environment — so judgement below is based on DOM
geometry, computed styles, pixel statistics per scroll position, and the source. That
limitation is stated wherever a purely visual call is involved.

Scene identifiers (S01…) are internal only. Nothing numbered appears in the UI.

---

## 1. Scene inventory

Measured heights before the pacing change (they have since grown ~10%).

| # | Scene (act) | What the visitor sees | Message | Condition |
|---|---|---|---|---|
| S01 | identity | Oversized A in the right half, 3-line headline left, CTA pair, meta row | "Be the brand people choose" | Strong, kept |
| S02 | enter | Camera dives through the counter of the A | transition | Works, kept |
| S03 | problem | Dense wall of real agency phrases fading to black + three mechanics | presence ≠ recognition | Strong |
| S04 | transformation | Scattered→aligned→one dot grid | identity → influence | Good, thin on interaction |
| S05 | position | Claim + three principles | why positioning first | Good |
| S06 | anatomy | Five-part identity selector with cost-of-missing | a logo is the smallest part | Strong |
| S07 | perception | Consistent/inconsistent toggle on identical copy | consistency = authority | Strong |
| S08 | personal | Portrait + four pillars + who it's for | personal branding | Strong |
| S09 | signature | Four logo-less surfaces | recognition ≠ originality | Good |
| S10 | services | 8 services, one spec panel, **+ pricing** | what we do, what it costs | Now strong |
| S11 | difference | Positioning map with a real gap | strategy = choosing what to lose | Good |
| S12 | audience | Four situation-based personas | there is no general public | Good |
| S13 | blueprint | Six-node strategy diagram | strategy must reach artwork | Good |
| S14 | execution | Four channels, each with a test | one idea, four crafts | Good |
| S15 | art-direction | Four-image sequence + four rules | direction is repeatable | Good |
| S16 | content | One idea → 8 formats | plan production to the channel | Strong |
| S17 | digital | Browser composition + three questions | the site is where claims are tested | Strong |
| S18 | social | Four real aspect ratios drawn at ratio | a channel is a format problem | Strong |
| S19 | distribution | Owned/earned/paid/shared | reach is routing | Good |
| S20 | engagement | Interactive funnel model, labelled illustrative | attention → action | Good |
| S21 | growth | 60/40 split, the loop, six metric definitions | brand + demand are one budget | Good |
| S22 | ecosystem | Five-node web + three failure modes | the system is the product | Good |
| S23 | work | Four concept studies, image preview, rows | proof | Good |
| S24 | beforeafter | Draggable split composition | what actually changes | Strong |
| S25 | studio | Philosophy, six-stage process, collaboration | how working together looks | Now strong |
| S26 | contact | Closing claim + full form | begin there | Good |

---

## 2. Factor matrix

Scores are 1–5 (5 = excellent, preserve). `–` = not relevant to that scene's job, with the
reason given per scene class below the table. `A`–`E` group the 30 factors:

- **A** Brand/story (1–5) · **B** Visual (6–13) · **C** 3D (14–19) · **D** Motion (20–24) · **E** Usability (25–30)

| Scene | A | B | C | D | E | Three most important weaknesses | Preserve |
|---|---|---|---|---|---|---|---|
| S01 identity | 5 | 4 | 4 | 4 | 4 | No explicit "agency" noun above the fold; A/headline balance unverified by eye; meta row of 3 services under-sells 8 | Headline rhythm, off-axis A, CTA pair |
| S02 enter | 4 | – | 4 | 4 | 4 | Transition has no textual anchor if the canvas is off | The dive itself |
| S03 problem | 5 | 4 | – | 4 | 4 | Density beat ends abruptly; no interaction | Real phrases; the fade |
| S04 transformation | 4 | 4 | – | 3 | 3 | Diagram is static; steps read as decoration on first pass | Dot-grid metaphor |
| S05 position | 5 | 4 | – | 4 | 4 | Right column is text-only (no visual anchor) | The claim |
| S06 anatomy | 5 | 5 | 3 | 3 | 4 | 3D stack is decorative beside a DOM selector | Selector + "if missing" panel |
| S07 perception | 5 | 5 | – | 3 | 4 | Toggle state is the only interaction; no third state | The comparison itself |
| S08 personal | 5 | 4 | 3 | 4 | 4 | Portrait credit line is tiny; pillars duplicate service copy | Portrait composition |
| S09 signature | 4 | 5 | – | 3 | 4 | Four swatches risk reading as moodboard | Logo-less test |
| S10 services | 5 | 4 | 2 | 3 | 3 | Tabs read as a list, not controls; pricing had no home | Spec structure; new pricing band |
| S11 difference | 5 | 4 | – | 3 | 4 | Map plotted points are illustrative but unlabelled axes | Axes + gap |
| S12 audience | 4 | 4 | – | 3 | 4 | Persona tabs are small on mobile | Situation-based copy |
| S13 blueprint | 4 | 4 | – | 3 | 4 | Node diagram labels collide on narrow screens | Node/edge structure |
| S14 execution | 4 | 4 | – | 3 | 4 | Four equal cards = flat hierarchy | "The test" line |
| S15 art-direction | 5 | 5 | 3 | 3 | 4 | Image grid is not sequenced on scroll | Photographs + rules |
| S16 content | 4 | 4 | 3 | 3 | 4 | Output grid is dense at 4 columns | Source→outputs metaphor |
| S17 digital | 5 | 4 | 3 | 3 | 4 | Browser mock competes with real site chrome | Question tabs |
| S18 social | 4 | 4 | 2 | 3 | 4 | Ratio frames are empty (logo only) | True aspect ratios |
| S19 distribution | 4 | 4 | – | 3 | 3 | Route diagram is small relative to the copy | Four-route model |
| S20 engagement | 4 | 4 | – | 3 | 4 | Bars are a model but could be mistaken for data | Illustrative labelling |
| S21 growth | 5 | 4 | – | 3 | 4 | 60/40 could read as a recommendation | Honest citation |
| S22 ecosystem | 4 | 4 | 4 | 3 | 4 | SVG labels overlap at mobile widths | Loop diagram |
| S23 work | 4 | 4 | – | 3 | 3 | Cards clickable but affordance is quiet | Concept disclosure |
| S24 beforeafter | 4 | 5 | – | 3 | 4 | Only one pair is interactive | Split comparison |
| S25 studio | 5 | 4 | 2 | 3 | 4 | Process grid is 6 equal boxes | Process + engagement terms |
| S26 contact | 4 | 4 | 3 | 3 | 5 | Long form on mobile; no progress cue | Validation + honest states |

**Where factors are N/A.** C (3D) is not relevant to S03, S04, S05, S07, S09, S11–S16,
S19–S21, S23, S24: those scenes carry their argument in DOM composition, diagrams or
typography, and forcing geometry there is exactly the failure mode the brief forbids. D
score 3 is systemic: motion is consistent but *pace* was too fast — addressed below. E is
scored on interaction discoverability, not on responsiveness (which measures clean).

---

## 3. What changed in this pass

### 3.1 Pace (applies to every scene)

Sections were `py-[10vh] md:py-[14vh]`; tall scenes `14/22vh`. Measured consequence: several
scenes were under one viewport tall (S04 0.86 screens, S05 0.77, S14 0.94), which made the
journey read as a slideshow rather than a read.

- Standard scenes → `py-[13vh] md:py-[18vh]`
- Tall scenes → `py-[18vh] md:py-[26vh]`
- Page: **29,130 px → 32,060 px** (35.6 screens desktop; 52 screens mobile).
- No scene now sits below 1.0 viewport of content.

The camera damping was deliberately **not** slowed: it is velocity-aware, and lowering it
would make fast flicks feel unresponsive. Pace was added with space, not with sluggishness.

### 3.2 Pricing (S10)

New band inside Services, in two halves:

1. **VBRAND's own engagement bands** — Sprint from $9k, Build from $38k, Partner from
   $6k/mo, each with what is included.
2. **Published market ranges**, cited with source and date: DesignRush (Jan 2025) $5k–25k
   identity; Do It Designs (Oct 2025) $30k–75k strategy+identity; Searcia $10k–50k typical
   engagement and $3k–20k/mo retainer. Plus four named cost drivers.

VBRAND's bands sit in the boutique/mid-market bracket those sources describe, which is
consistent — and the copy states plainly that the market figures are benchmarks, not our
results. No invented statistics.

### 3.3 Hero clarity (S01)

Eyebrow changed from "brand & creative studio / identity, strategy, content, presence" to
**"branding & marketing agency / strategy, identity, content, growth"**, and the lede now
opens with the offer ("We build brands that get chosen: positioning, identity, content and
the digital surface, made as one system") before naming the audience. The agency's category is
now legible in the first two lines.

---

## 4. Deliberately not changed

- **S01's headline and the off-axis A.** The composition is the site's signature; changing
  proportions blind (no vision available) risks making it worse.
- **The 3D world's density.** It reads 60 fps at every scene; adding more geometry to make
  scenes "feel richer" would trade the only measured quality guarantee for an unverified one.
- **The comparison usages in S07/S24.** They already carry their argument through identical
  copy with different treatment — stronger than any additional animation.
- **No Lenis installation.** The project uses a native scroll store, not Lenis. Adding a
  second scroll system to sit alongside `lib/scroll.ts` is precisely the "competing scroll
  instances" failure the brief warns about. Smoothing is already handled and measurable.

---

## 5. Reference mapping (each used for one specific decision)

| Reference | URL | Scene | What to study | What not to copy |
|---|---|---|---|---|
| COLLINS | https://www.wearecollins.com/ | S01, S10 | Outcome-named programmes with a one-line argument ("Reposition — Don't become the best. Become the only.") | Their award strip; VBRAND has no awards |
| Porto Rocha | https://portorocha.com/ | S23 | Verb-phrase project theses ("Reigniting the flame…") | Their client roster — VBRAND has no clients to show |
| Pentagram | https://www.pentagram.com/ | S13, S14 | Taxonomy + thesis line per project | Partner-led credibility (invented people) |
| Koto | https://koto.studio/ | S03 | Short definite propositions, no adjectives | Office/local-time widgets |
| Instrument | https://www.instrument.com/ | S14 | Three-pillar service model | Client logos as proof |
| Kurogo (specialist) | https://www.kurogo.co.uk/services/personal-brand-strategy | S08 | "Who it's for" written as situations, not demographics | Their exact framework wording |
| GSAP ScrollTrigger docs | https://gsap.com/docs/v3/Plugins/ScrollTrigger/ | S02, S15 | Pinned timelines and `invalidateOnRefresh` | — |
| React Three Fiber docs | https://r3f.docs.pmnd.rs/advanced/scaling-performance | S06, S09 | Instancing and geometry reuse | — |

---

## 6. Verification

| Check | Result |
|---|---|
| TypeScript | clean |
| Production build | passes |
| Contrast (AA), 1440 + 390 | **0 failures** |
| console errors | **0** |
| FPS, 10 sampled scenes | **60 at every scene**, p50 16.6–16.7 ms |
| Mobile overflow | none (scrollWidth == clientWidth) |
| Page height | 32,060 px desktop / 43,511 px mobile |
| Interactions | deep link, prev/next, Escape, focus trap, service prefill, tab keyboard, validation, honest "not sent" path, reduced motion, no-WebGL — all pass |

### Not verified

- **Visual judgement.** No image inspection available (403), so composition, balance and
  the A/headline relationship in S01 remain measured, not seen. This is the one gap in the
  brief I could not close.
- Real-device testing (iOS Safari, Android hardware).
