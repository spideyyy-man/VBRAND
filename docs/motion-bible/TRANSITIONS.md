# VBRAND — Transition Specifications

Twenty-five transitions between the twenty-six scenes. Each spec answers the ten
questions the brief asks of a transition: what stays, what vanishes, what the
camera does, what the object does, what the lighting does, what the typography
does, how it relates to scroll, and what happens in reverse.

## How transitions are actually implemented

Transitions in this build are not timelines. They are three continuous values:

1. **Camera** — `src/three/path.ts` holds 26 keys in one `CatmullRomCurve3`
   (`false, 'catmullrom', 0.35`). The camera position is sampled from that single
   curve at the damped act value `W.f`, so every transition is a segment of one
   unbroken path. There is no cut anywhere in the 3D.
2. **Stage weight** — every 3D stage computes `stageEase(act, span)` from
   `|W.f - act|` (`span` defaults to `0.55`). A stage is fully absent beyond
   `span` away from its act and fully present at its own act; the falloff is a
   smoothstep, so objects fade across the whole transition rather than at a
   threshold.
3. **DOM** — the `[data-act]` sections are ordinary scroll flow. They do not
   animate between each other; they enter and leave by scrolling.

`W.f` is damped: `k = 1 - exp(-delta * (2.7 + min(3.2, |S.vel| * 46)))`. Fast
scrolling widens `k` so the camera catches up rather than lagging behind the
page — the property that makes a rapid scroll across several scenes readable.

Consequences worth stating once:

- **Every transition reverses exactly.** Because both drivers are functions of
  scroll position (damped), scrolling up retraces the same interpolation.
  Nothing is one-shot except the `once: true` DOM reveals, which stay revealed —
  this is intentional and documented per scene in `S*/F.`.
- **Reduced motion** disables the damping (`W.reduce`), so `W.f` follows
  `S.y` directly. Stages still fade by act, but the camera no longer eases.
- **The canvas is hidden at acts 22 and 23**, where the page turns to paper.

| # | Out | In | Camera segment | Stage fade | DOM |
|---|---|---|---|---|
| 1 | S00 Hero | S01 Enter | key 0 → 1 | Mark → Mark | hero exits upward |
| 2 | S01 Enter | S02 Problem | key 1 → 2 | Mark → Problem | problem header enters |
| 3 | S02 | S03 Transformation | key 2 → 3 | Problem → Transform | wall resolves |
| 4 | S03 | S04 Position | key 3 → 4 | Transform → Position | monolith |
| 5 | S04 | S05 Anatomy | key 4 → 5 | Position → Anatomy | selector |
| 6 | S05 | S06 Perception | key 5 → 6 | Anatomy → Perception | toggle |
| 7 | S06 | S07 Personal | key 6 → 7 | Perception → Personal | portrait |
| 8 | S07 | S08 Signature | key 7 → 8 | Personal → Signature | four surfaces |
| 9 | S08 | S09 Services | key 8 → 9 | Signature → Services | selector |
| 10 | S09 | S10 Difference | key 9 → 10 | Services → Difference | map |
| 11 | S10 | S11 Audience | key 10 → 11 | Difference → Audience | personas |
| 12 | S11 | S12 Blueprint | key 11 → 12 | Audience → Blueprint | six nodes |
| 13 | S12 | S13 Execution | key 12 → 13 | Blueprint → Execution | channels |
| 14 | S13 | S14 Art Direction | key 13 → 14 | Execution → Art | plates |
| 15 | S14 | S15 Content | key 14 → 15 | Art → Content | source + outputs |
| 16 | S15 | S16 Digital | key 15 → 16 | Content → Digital | browser |
| 17 | S16 | S17 Social | key 16 → 17 | Digital → Social | ratio wall |
| 18 | S17 | S18 Distribution | key 17 → 18 | Social → Distribution | routes |
| 19 | S18 | S19 Engagement | key 18 → 19 | Distribution → Engagement | funnel |
| 20 | S19 | S20 Growth | key 19 → 20 | Engagement → Growth | split + loop |
| 21 | S20 | S21 Ecosystem | key 20 → 21 | Growth → Ecosystem | register |
| 22 | S21 | S22 Work | key 21 → 22 | Ecosystem → (canvas off) | dark → paper |
| 23 | S22 | S23 Before/After | key 22 → 23 | hidden → hidden | paper → paper |
| 24 | S23 | S24 Studio | key 23 → 24 | hidden → Studio | paper → dark |
| 25 | S24 | S25 Closing | key 24 → 25 | Studio → Closing | dark → dark |


## T01 — Hero (S00) → Enter (S01)

- **Outgoing:** S00 Hero — the architectural A at `[3.4, 0.9, 21.5]` aimed at `[-2.8, 0.2, 0]`, fov 34; `MarkStage` at `stageEase(0)`.
- **Incoming:** S01 Enter — `MarkStage` continues (it owns both acts); the camera passes through the A's counter.
- **What remains:** the mark, the passage frames, the floor ring, the material set. This is the signature transition and the brief asks for it to be preserved.
- **What vanishes:** the hero headline, the lede and the CTA column (they scroll up out of the fold at DOM speed).
- **Camera:** key 0 `[3.4, 0.9, 21.5]` → `[-2.8, 0.2, 0]` → key 1 `[0, -4.4, -10]` aimed at `[0, 0.2, -30]`. The target drops from y = 0.2 to y = 0.2 while the camera falls to y = −4.4 and passes the counter; fov opens 34° → 56°.
- **Object:** `MarkStage` does not fade; the frames scale and open as the camera crosses. Because `MarkStage` spans acts 0 and 1, `stageEase` never dips between them.
- **Lighting:** the hero key dims as the camera enters the void; the lime events light stops at the counter.
- **Typography:** none in 3D. The DOM headline fades under the scroll position, not under a transition trigger.
- **Scroll:** proportional to `W.f` between acts 0 and 1. A slow scroll shows the passage; a flick cuts through it, which is why the damping widens `k` with `|S.vel|`.
- **Reverse:** scrolling up retraces the passage and the headline climbs back into place. No state is lost.

## T02 — Enter (S01) → Problem (S02)

- **Outgoing:** S01 Enter at key 1 `[0, -4.4, -10]`, fov 56.
- **Incoming:** S02 Problem — `ProblemStage` in `src/three/stages/story.tsx`, act 2.
- **What remains:** the dark ground and the material set; nothing physical.
- **What vanishes:** `MarkStage` — its weight falls below 0.001 beyond `|W.f - 0| > 0.55`, so it is set `visible = false`.
- **Camera:** key 1 → key 2 `[7, 2.2, -16]` aimed at `[-2, 1.4, -26]`. Left-of-centre to right-of-centre, a deliberate side-step that hands the frame to the editorial wall.
- **Object:** `ProblemStage` rises through `stageEase(2, 0.55)` while `MarkStage` falls.
- **Lighting:** the lime event light leaves; the scene becomes flat graphite.
- **Typography:** the Problem header enters on the `top 90%` batch and the wall's lines stagger in `--d` order.
- **Scroll:** the camera and the two stage weights are all functions of `W.f`; no discrete event.
- **Reverse:** the passage and the wall each re-enter from their own side.

## T03 — Problem (S02) → Transformation (S03)

- **Outgoing:** S02 at key 2 `[7, 2.2, -16]` → `[-2, 1.4, -26]`, fov 46.
- **Incoming:** S03 Transformation — `TransformationStage`, act 3.
- **What remains:** the phrase 'scattered'; the two stages share the same coordinate region and read as a sequence.
- **What vanishes:** the wall's residue and `ProblemStage`'s plates.
- **Camera:** key 2 → key 3 `[0, 2.0, -26]` aimed at `[0, 1.6, -38]`. The camera stops off-axis and looks straight down the axis so the grid's alignment is legible.
- **Object:** dot positions interpolate from scattered to aligned inside `TransformationStage`; the stage weight fades in independently.
- **Lighting:** a single low key, constant.
- **Typography:** the DOM stage labels ('Scattered', 'Grouped', 'Aligned') cross-fade as the section scrolls; no 3D type.
- **Scroll:** the grid's own alignment is a function of the act distance, not of a scroll trigger — it completes exactly at act 3.
- **Reverse:** the dots scatter back; the alignment is symmetric around act 3.

## T04 — Transformation (S03) → Position (S04)

- **Outgoing:** S03 at key 3, fov 44.
- **Incoming:** S04 Position — `PositionStage`, act 4.
- **What remains:** alignment as a concept; the grid collapses into a single column.
- **What vanishes:** the grid's outer rows.
- **Camera:** key 3 → key 4 `[10, 4.5, -30]` aimed at `[-1, 3.0, -38]`. A right-to-left arc that ends looking up at the monolith, which is the point of the scene.
- **Object:** the monolith rises from behind the vanishing grid.
- **Lighting:** the key lifts; the monolith's face catches it at about 40°.
- **Typography:** the three principles enter as DOM rows with 80 ms stagger.
- **Scroll:** continuous.
- **Reverse:** the monolith sinks and the grid re-forms.

## T05 — Position (S04) → Anatomy (S05)

- **Outgoing:** S04 at key 4 `[10, 4.5, -30]`, fov 50.
- **Incoming:** S05 Anatomy — `AnatomyStage`, act 5.
- **What remains:** the stacked-plate idea; the monolith's slabs become the specimen plates.
- **What vanishes:** the monolith mass.
- **Camera:** key 4 → key 5 `[12, 2.8, -54]` aimed at `[16, 2.4, -60]`. The camera stays right and descends, so the plates are seen edge-on as they arrive.
- **Object:** five plates resolve; the selected one brightens with the tab state, which is DOM-driven and not transition-driven.
- **Lighting:** the plates' rims pick up a cool backlight.
- **Typography:** the selector enters and takes focus as the plates settle.
- **Scroll:** continuous; the tab selection is independent of scroll.
- **Reverse:** the plates close back into the monolith; any selected tab persists.

## T06 — Anatomy (S05) → Perception (S06)

- **Outgoing:** S05 at key 5, fov 42.
- **Incoming:** S06 Perception — `PerceptionStage`, act 6.
- **What remains:** the single-object focus; one specimen becomes two
  side-by-side.
- **What vanishes:** the plate stack.
- **Camera:** key 5 → key 6 `[6, 2.4, -56]` aimed at `[14, 2.0, -64]`. A forward and left move that squares up to the comparison.
- **Object:** two copies of the composition appear at identical scale — the equality is the metaphor.
- **Lighting:** even, symmetric, so neither state is favoured.
- **Typography:** the toggle's two states and the shared caption.
- **Scroll:** continuous.
- **Reverse:** the pair merges back into the stack.

## T07 — Perception (S06) → Personal (S07)

- **Outgoing:** S06 at key 6, fov 46.
- **Incoming:** S07 Personal — `PersonalStage`, act 7.
- **What remains:** the human scale.
- **What vanishes:** the comparison pair.
- **Camera:** key 6 → key 7 `[-4, 2.6, -34]` aimed at `[-12, 2.0, -42]`. The first time the camera crosses to the left side of the axis — the scene is about a person, not a system.
- **Object:** the portrait plate forms at human height, anchored to the floor so it does not float.
- **Lighting:** the warmest key in the first chapter.
- **Typography:** the portrait caption; the quote treatment.
- **Scroll:** continuous.
- **Reverse:** the pair returns.

## T08 — Personal (S07) → Signature (S08)

- **Outgoing:** S07 at key 7, fov 44.
- **Incoming:** S08 Signature — `SignatureStage`, act 8.
- **What remains:** the human presence as an anchor point.
- **What vanishes:** the portrait's warmth.
- **Camera:** key 7 → key 8 `[-14, 2.2, -48]` aimed at `[-6, 2.0, -56]`. Continuing left, then turning right, so the four surfaces arrive across the frame.
- **Object:** four logo-less surfaces fan out.
- **Lighting:** back to neutral.
- **Typography:** the four surface names.
- **Scroll:** continuous.
- **Reverse:** symmetric.

## T09 — Signature (S08) → Services (S09)

- **Outgoing:** S08 at key 8, fov 46.
- **Incoming:** S09 Services — `ServicesStage`, act 9.
- **What remains:** the mark as the constant.
- **What vanishes:** three of the four surfaces.
- **Camera:** key 8 → key 9 `[2, 3.0, -46]` aimed at `[11, 1.0, -52]`. A right-and-forward move with the target falling to y = 1.0 — the lowest look-at of the first chapter, which is what keeps the network out of the heading band.
- **Object:** `ServicesStage`'s network is placed and its material is scrimmed behind the copy; the section's `Scene` scrim (0.88 → 0.64 → 0.2 → 0) sits over it.
- **Lighting:** the network's lime nodes are the only emitters on the right third.
- **Typography:** the service title and list; the active state is a DOM selection.
- **Scroll:** continuous; selection is independent.
- **Reverse:** symmetric; the active service persists.

## T10 — Services (S09) → Difference (S10)

- **Outgoing:** S09 at key 9, fov 44.
- **Incoming:** S10 Difference — `DifferenceStage` in `src/three/stages/editorial.tsx`, act 10.
- **What remains:** the network becomes a positioning map; nodes become plotted positions.
- **What vanishes:** the service list's glow.
- **Camera:** key 9 → key 10 `[4, 2.4, -62]` aimed at `[11, 1.2, -52]`. A forward move that ends looking back, so the map is read head-on.
- **Object:** `DifferenceStage` carries `mapTexture()` — the axes and labels are a generated texture, not DOM.
- **Lighting:** flat, so the map reads as printed.
- **Typography:** axis labels are inside the texture at a size chosen for the 3D projection, not for the DOM.
- **Scroll:** continuous.
- **Reverse:** symmetric.

## T11 — Difference (S10) → Audience (S11)

- **Outgoing:** S10 at key 10, fov 42.
- **Incoming:** S11 Audience — the audience stage from line ~119 of `editorial.tsx`, act 11.
- **What remains:** the map's plotted points become four personas.
- **What vanishes:** the axes.
- **Camera:** key 10 → key 11 `[-12, 2.4, -96]` aimed at `[-16, 1.6, -104]`. The longest leftward move of the journey — a change of chapter, which the camera acknowledges.
- **Object:** four persona blocks settle on a left-aligned arc.
- **Lighting:** a cooler key.
- **Typography:** persona names and situations; the quotation marks are typographic.
- **Scroll:** continuous.
- **Reverse:** symmetric.

## T12 — Audience (S11) → Blueprint (S12)

- **Outgoing:** S11 at key 11, fov 46.
- **Incoming:** S12 Blueprint — `BlueprintStage`, act 12.
- **What remains:** the persona arc flattens into a six-node structure.
- **What vanishes:** the four persona blocks.
- **Camera:** key 11 → key 12 `[-4, 2.6, -92]` aimed at `[4, 2.0, -100]`. A crossing move back to centre, so the blueprint's SVG is read from the front — required, because the SVG's node positions are a 2D diagram.
- **Object:** the blueprint's six nodes and their connection lines; the DOM SVG is the authoritative diagram and the 3D is its echo.
- **Lighting:** flat and even; the lines must not compete with labels.
- **Typography:** node labels in the SVG at fontSize 4.2 in a 100-unit viewBox — chosen so labels never collide at 390 px.
- **Scroll:** continuous.
- **Reverse:** symmetric.

## T13 — Blueprint (S12) → Execution (S13)

- **Outgoing:** S12 at key 12, fov 44.
- **Incoming:** S13 Execution — `ExecutionStage`, act 13.
- **What remains:** the six-part structure becomes four channels.
- **What vanishes:** the SVG links.
- **Camera:** key 12 → key 13 `[0, 2.4, -72]` aimed at `[0, 2.0, -78]`. The most centred key in the build — the argument narrows to one claim, and the camera stops arguing.
- **Object:** four channel bars.
- **Lighting:** the steady lime key on the left card.
- **Typography:** the sticky 'The one decision' card on the left; the four numbered rows on the right with 80 ms stagger.
- **Scroll:** continuous; the left card is `lg:sticky` and pins independently of the 3D.
- **Reverse:** symmetric. Note that the sticky card's pin is a ScrollTrigger-free CSS pin, so it reverses without state.

## T14 — Execution (S13) → Art Direction (S14)

- **Outgoing:** S13 at key 13, fov 44.
- **Incoming:** S14 Art Direction — `ArtStage`, act 14.
- **What remains:** the channel vocabulary.
- **What vanishes:** the execution bars.
- **Camera:** key 13 → key 14 `[-6, 2.6, -56]` aimed at `[0, 2.4, -62]`. A left and forward move, with the target rising — the plates are tall and the camera lifts to see them.
- **Object:** four plates at the same aspect as the DOM images.
- **Lighting:** the warmest light in the build, matching the photographs.
- **Typography:** the plate captions sit in the DOM, not the 3D.
- **Scroll:** continuous.
- **Reverse:** symmetric.

## T15 — Art Direction (S14) → Content (S15)

- **Outgoing:** S14 at key 14, fov 48.
- **Incoming:** S15 Content — `ContentStage`, act 15.
- **What remains:** the four plates become one source.
- **What vanishes:** three plates.
- **Camera:** key 14 → key 15 `[3, 2.2, -72]` aimed at `[0, 2.0, -78]`. A forward push toward the source object.
- **Object:** a single block plus eight derived slabs.
- **Lighting:** cooler; the source block is the only lit surface.
- **Typography:** the sticky 'The source' card and the 2 × 4 output register with 45 ms stagger.
- **Scroll:** continuous.
- **Reverse:** symmetric.

## T16 — Content (S15) → Digital (S16)

- **Outgoing:** S15 at key 15, fov 46.
- **Incoming:** S16 Digital — `DigitalStage`, act 16.
- **What remains:** the eight outputs collapse into one screen.
- **What vanishes:** the output grid's slabs.
- **Camera:** key 15 → key 16 `[-9, 1.4, -88]` aimed at `[-13, 0, -92]`. The lowest camera of the journey — a desk eye line.
- **Object:** one wide glow bar behind the browser frame.
- **Lighting:** screen light from the left.
- **Typography:** the browser's own type at `clamp(1.4rem,3.4vw,2.4rem)`; DOM.
- **Scroll:** continuous.
- **Reverse:** symmetric.

## T17 — Digital (S16) → Social (S17)

- **Outgoing:** S16 at key 16, fov 44.
- **Incoming:** S17 Social — `SocialStage`, act 17.
- **What remains:** the screen becomes four crops.
- **What vanishes:** the single glow.
- **Camera:** key 16 → key 17 `[7, 2.2, -112]` aimed at `[10, 1.5, -120]`. The largest single displacement in the late acts — an intentional cut in position between 'the screen' and 'the formats'.
- **Object:** four panels at four true aspect ratios.
- **Lighting:** cool with a warm bounce from below right.
- **Typography:** the `NB` lockup inside each frame, identical in all four.
- **Scroll:** continuous.
- **Reverse:** symmetric.

## T18 — Social (S17) → Distribution (S18)

- **Outgoing:** S17 at key 17, fov 44.
- **Incoming:** S18 Distribution — `DistributionStage`, act 18.
- **What remains:** four frames become four routes.
- **What vanishes:** the ratio labels.
- **Camera:** key 17 → key 18 `[0, 2.6, -124]` aimed at `[0, 2.0, -132]`. A long forward move to the most symmetrical framing in the build.
- **Object:** one hub and four bars.
- **Lighting:** neutral schematic light.
- **Typography:** the `THE IDEA` chip and the four route names.
- **Scroll:** continuous.
- **Reverse:** symmetric.

## T19 — Distribution (S18) → Engagement (S19)

- **Outgoing:** S18 at key 18, fov 46.
- **Incoming:** S19 Engagement — `EngagementStage`, act 19.
- **What remains:** four routes funnel into five stages.
- **What vanishes:** the hub.
- **Camera:** key 18 → key 19 `[-8, 2.4, -128]` aimed at `[0, 2.0, -136]`. A left move that gives the funnel a three-quarter view, so the taper is visible.
- **Object:** five tapering bars whose widths mirror the DOM shares (100 / 34 / 19 / 9 / 3).
- **Lighting:** even; the lime bars are the only emitters.
- **Typography:** the model card's `Model` / `relative share` header and the caveat note.
- **Scroll:** continuous.
- **Reverse:** symmetric.

## T20 — Engagement (S19) → Growth (S20)

- **Outgoing:** S19 at key 19, fov 44.
- **Incoming:** S20 Growth — `GrowthStage`, act 20.
- **What remains:** the funnel closes into a loop.
- **What vanishes:** the taper.
- **Camera:** key 19 → key 20 `[4, 2.6, -132]` aimed at `[0, 2.0, -140]`. A right move back across the axis.
- **Object:** a ring of arc segments; only arcs are visible past the loop card.
- **Lighting:** the brightest late-act light.
- **Typography:** the 60/40 split, the 95 % figure and its source.
- **Scroll:** continuous.
- **Reverse:** symmetric.

## T21 — Growth (S20) → Ecosystem (S21)

- **Outgoing:** S20 at key 20, fov 46.
- **Incoming:** S21 Ecosystem — `EcosystemStage`, act 21.
- **What remains:** the loop becomes an open ring of five.
- **What vanishes:** the ring's closure — the ecosystem is a register, not a circle.
- **Camera:** key 20 → key 21 `[0, 3.0, -150]` aimed at `[0, 2.2, -140]`. The camera climbs to y = 3.0 and looks back up the axis; fov tightens to 40°, compressing five columns into one band.
- **Object:** five columns of differing height.
- **Lighting:** cool with a lime edge on the fifth column.
- **Typography:** the five numbered stages with `→` (desktop) / `↓` (mobile) connectors.
- **Scroll:** continuous; `fovAt` smoothsteps 40° → 44° as the visitor leaves the chapter.
- **Reverse:** symmetric.

## T22 — Ecosystem (S21) → Work (S22)

- **Outgoing:** S21 at key 21, fov 40 — the last dark influence scene.
- **Incoming:** S22 Work — a light paper section with no 3D.
- **What remains:** nothing in 3D; the page itself is the subject.
- **What vanishes:** everything. `EcosystemStage` fades by act 22 and the canvas opacity reaches 0.
- **Camera:** key 21 → key 22 `[16, 3.5, -22]` aimed at `[0, 1, 2]`. The camera swings back toward the origin while the canvas fades; nothing is rendered at the end of the move, but the fade is a dissolve rather than a cut to flat colour.
- **Object:** none.
- **Lighting:** the world's light is replaced by the paper ground (`#F5F3EF`).
- **Typography:** the Work headline and the 'Concept portfolio' disclosure.
- **Scroll:** the canvas fade is a function of act distance, so it is smooth in both directions.
- **Reverse:** scrolling up from S22 restores the canvas and the ecosystem stage behind it.
- **Note:** the hard section boundary between the dark influence chapter and the light proof chapter is intentional and is the site's largest tonal change; it happens exactly once and again on the way out at T24.

## T23 — Work (S22) → Before / After (S23)

- **Outgoing:** S22 Work — paper ground, sticky lead figure.
- **Incoming:** S23 Before/After — paper ground, comparison frame.
- **What remains:** the light ground, the ink palette, the photographic treatment.
- **What vanishes:** the portfolio figure and its caption panel.
- **Camera:** key 22 → key 23, canvas hidden.
- **Object:** none.
- **Lighting:** none — the compositions are self-lit.
- **Typography:** the thesis line and 'What actually changed'.
- **Scroll:** plain document flow.
- **Reverse:** plain document flow.

## T24 — Before / After (S23) → Studio (S24)

- **Outgoing:** S23, canvas hidden, paper ground.
- **Incoming:** S24 Studio — dark section, canvas visible again.
- **What remains:** the section boundary and the argument.
- **What vanishes:** the comparison frame.
- **Camera:** key 23 → key 24 `[13, 3.0, -14]` aimed at `[0, 1, 2]`. The camera has kept moving behind the invisible canvas, so it is already placed when the room fades in — this is why the canvas can reappear without a cut.
- **Object:** `StudioStage`'s room — the only stage with a true floor and wall.
- **Lighting:** warm tungsten with a cool rim; daylight from a high window.
- **Typography:** the two-line claim and the six-stage register.
- **Scroll:** the canvas fade-in is a function of act distance, so it ramps through the light section rather than snapping.
- **Reverse:** the room dissolves back into paper as the visitor returns to S23.

## T25 — Studio (S24) → Closing (S25)

- **Outgoing:** S24 Studio at key 24, fov 44.
- **Incoming:** S25 Closing — `ClosingStage`, act 25; the architectural A returns.
- **What remains:** the dark ground and the material set.
- **What vanishes:** the studio room — floor, walls, light shafts.
- **Camera:** key 24 → key 25 `[0, 0.7, 16]` aimed at `[0, 0.3, 0]`. The camera travels the full length of the world back to the hero's origin and rests there; it is the longest single move of the journey and the only one that is not followed by another.
- **Object:** `ClosingStage` places a fraction of the hero's passage frames at the same origin. The frames are dimmer and read flat-on rather than in orbit, so the return is recognisable but not a repeat.
- **Lighting:** the hero's key, lowered.
- **Typography:** the closing claim, the form and the honest submit-label — the last thing the visitor reads before the footer.
- **Scroll:** the camera holds at key 25; `LAST_ACT` clamps `W.f`, so the final frame is stable and the form is never moving underneath a pointer.
- **Reverse:** scrolling up reverses the whole journey from this point with no accumulated drift, because `W.f` is a state function of `S.y`, not an integrator with per-segment state.
