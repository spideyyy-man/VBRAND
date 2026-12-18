# S09 — Services

`Services.tsx` (custom `<section data-act="services">`) · act 9 · camera key 9 · `ServicesStage` in `src/three/stages/story.tsx`.

> Eight services from `SERVICES` (`src/content/site.ts`), each with `SPEC`
> (problem/outcome), `IMAGERY` or a built loop composition, `who`, `delivers`,
> `process`. Pricing comes from `PRICING` (`src/content/pricing.ts`) with cited
> market benchmarks. The selected service is mirrored into 3D through
> `PICKS.services` and a lime crown.

## A. Scene intention

1. The visitor should understand that VBRAND sells eight distinct engagements and that most projects use two or three of them.
2. The visitor should feel structure — this is a register, not a menu of cards.
3. The main subject is the selected service's specification panel.
4. The metaphor is an index and a specimen: the list is the index, the panel is the exhibit.
5. The environment's purpose is an organised service system — eight columns on a steel base with an architectural frame, mirroring the eight-row list.
6. Text and geometry divide by column: the list and panel are DOM; the columns sit behind them, never in front.
7. The scene must never let the 3D cross the primary text. This was the audit's headline defect and the fix is structural: the register sits at `right={4.6} forward={3.2}` with `span={0.6}` and the DOM list is opaque `#101010` above it.
8. Success is a visitor who can name the difference between strategy, direction and production after one pass.
9. Failure is eight oversized floating cards or any network of nodes and lines over the copy.
10. The scene exists to make pricing and scope honest rather than vague.

## B. Environment construction

11. Background: `#101010` with a `border-t border-paper/10`; the section is `py-[10vh] md:py-[14vh]`, shorter than the editorial scenes because it is long.
12. Foreground: the index (5 columns) and the spec panel (7 columns, `lg:pl-4`).
13. Midground: `ServicesStage`'s eight graphite columns on a steel base `13.4 x 0.16 x 2.2`, each `0.66` wide and `3.1 + ((i*7)%5)*0.52` tall.
14. Floor: the base plate plus a glow rule at `y = -2.2, z = 0.92` — a lit plinth edge.
15. Wall: an architectural frame at `z = -1.6` — a horizontal glow bar at `y = 3.7` and two vertical glow bars at `x = ±6.9`, which box the register in.
16. Lighting: neutral key plus a lime point light so the lime crown reads as the only saturated object.
17. Depth: columns step back by `-|i - 3.5| * 0.14` so the middle of the register is nearest — a subtle arc, not a flat wall.
18. Materials: graphite columns, silver cap lines, steel base, lime crowns.
19. Geometry: eight columns (two bars each), one base, two glow rules, three frame bars, eight crowns (bar + plane) — about 30 objects, the densest stage in the journey and still cheap.
20. Placement: the crown above each column is `0.82 x 0.09 x 0.6` with a 0.12-opacity plane underneath, so the selection reads as a lit plinth top.
21. Negative space: `mt-14` above the grid and `mt-24` before the pricing block.
22. Hierarchy: label → `display-md` title (max 24ch) → intro (max 34ch) → index → panel thesis → image/loop → problem/outcome → what → who/get → process → CTA.
23. Must not appear: a node-and-line network, a spider diagram, or any line that crosses the list or panel.
24. Exactly one crown is visible at a time (`c.visible = i === PICKS.services`), which is the only 3D state change keyed to a DOM control in the build.
25. The panel is `role="tabpanel"` with `aria-labelledby` on the active tab and `tabIndex={0}` so it can be scrolled by keyboard.

## C. Camera choreography

26. Initial position: key 9 `[2, 3.0, -46]`, mid-height, right of the register.
27. Initial target: `[11, 1.0, -52]` — low, so the columns rise across the frame.
28. Field of view 44° at key 9.
29. Entrance: an upward push from S08's left position; the camera rises and rights itself.
30. Main path: key 9 → key 10 on the shared curve.
31. Orientation: level; the register's arc is the only curve.
32. Subject framing: the register occupies the right 40 % behind the panel, which is bordered and opaque enough to read.
33. Speed: slow; selecting does not move the camera.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the camera passes the register's centre, and the lime crown stays pinned to the selected column.
36. Final position: key 10 approach `[4, 2.4, -62]`, pulling back for the positioning map.
37. Reverse: retraces exactly.
38. Transition to S10: `ServicesStage` fades via `stageEase(9, 0.6)`; the crowns are hidden with the stage, not individually.
39. The long section (three screens tall) means the camera crosses this act slowly — the slowest pixels-per-scroll in the middle third.
40. Reduced motion: damping removed; crowns still change on selection.

## D. Motion graphics

41. Title `[data-reveal="mask"]` with `max-w-[24ch]`; label and intro in the batch.
42. The spec panel's figure/loop uses `[data-reveal]`, so a new image animates in when the tab changes for a service the visitor has not seen — a deliberate one-shot per mount, not per selection.
43. Tab rows: `transition-colors duration-300` on text, `transition-all duration-500` on the lime rule (`w-0 → w-8`).
44. Panel swap is instant; the thesis, image, spec, who/get and process all change in one frame so the visitor never reads a mixed state.
45. The crown swap is instantaneous on the next `useFrame` — one frame at most; there is no tween because a travelling ring would imply motion without meaning.
46. Pricing bands, the market list and the drivers are revealed in the normal batches; no special treatment.
47. Scroll-progress relationship: reveals one-shot; the camera carries progress.
48. Stagger: the index rows are not staggered; eight rows would take too long and delay the first click.
49. Reverse: the chosen service persists; crowns stay on the last selection.
50. Exit: the panel scrolls out; no out-animation.
51. Under reduced motion all reveals resolve instantly and the crown still tracks.
52. The CTA `Start with {name}` sits at the end of the panel so the decision follows the specification rather than preceding it.
53. `PRICING.placeholder` — the honest note that these bands are illustrative — is a lime-ruled paragraph that must never be removed or made smaller than 0.70rem.
54. Market ranges link out with `min-h-[44px]` and a real `href`, so provenance is checkable.

## E. Interaction

55. Interactive elements: the eight `role="tab"` buttons, the inquiry CTA, and the market source links.
56. Selection state: lime number, `text-paper` name, and the growing rule — three signals, none of them colour-only.
57. Keyboard: full roving tabindex (`tabIndex={on ? 0 : -1}`) with ArrowUp/Down/Left/Right cycling, Home/End jumping, and focus moved to the new tab. This is the most complete keyboard model in the site.
58. Hover: inactive rows lighten to `text-paper/90`; the active row does not change.
59. Touch: each row is `py-4` at 1.05–1.45rem — comfortably above 44 px.
60. Feedback: the panel swaps and the crown moves, so a keyboard user gets the same confirmation as a mouse user.
61. Error states: `SPEC[active.id]?.problem` is optional-chained, so a missing entry renders empty rather than crashing.
62. Accessibility: the tablist has an `aria-label`, each tab `aria-controls` its panel, and the panel is focusable so keyboard users can scroll it.
63. The `onKeyDown` handler calls `preventDefault()` only for the keys it handles, so Tab and Escape still work normally.
64. The inquiry CTA opens the contact panel with `service: active.name` prefilled — the selection carries into the form.

## F. Visual validation

65. At entry: label, title and intro visible; the index must show at least six of eight rows at 1440x900.
66. At midpoint: the whole panel — thesis, image, problem/outcome, what, who/get.
67. At settled: the process cells and the CTA visible above the pricing block.
68. At exit: `What it costs.` heading arriving; the pricing bands below it.
69. Never overlap: no 3D element may cross the index or the panel text — verified on `desktop-services.png` and enforced by the register's placement.
70. Must remain readable: process details at 0.86rem `text-paper/58`, band bodies at 0.84rem `text-paper/60`, market labels at 0.82rem `text-paper/65`.
71. Evidence: `shots/qa-css/desktop-services.png` and `mobile-services.png`; the earlier network defect is gone.
72. Evidence: `qa:interactions` exercises arrow-key navigation and confirms the panel changes; `qa:a11y` reports zero small tap targets for the index.
73. Regression to watch: the panel is the tallest DOM block in the site; adding a fourth process step would push the CTA below the pricing fold on laptops.
74. The scene is done when a visitor can pick a service, read its outcome and understand the price logic without leaving the section.
