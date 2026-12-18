# S08 — Signature

`Signature.tsx` (uses `Scene`) · act 8 · camera key 8 · `SignatureStage` in `src/three/stages/story.tsx`.

> Four demonstration surfaces (Pack, Ad, Social, Site) for the fictional
> NORTHBOUND brand, styled with `bg #E8DCC8` / `fg #1F1B16` / `accent #B4552D`.
> The recognisable element is a system — palette, type, a vertical rule, one
> accent — not a logo.

## A. Scene intention

1. The visitor should understand that recognition can survive without a logo if the system is specific enough.
2. The visitor should feel 'I would recognise that' — the scene is a test, and the visitor should be able to take it.
3. The main subject is the 2x2 grid of surfaces, each `aspect-[4/3]`.
4. The metaphor is a recognition test: four artefacts, one identity, zero logos.
5. The environment's purpose is a material specimen room — four plates in steel, graphite and paper, each carrying a glow bar where a logo would sit.
6. Text and surfaces are the same object here; the 3D plates echo the four DOM cards and never carry text.
7. The scene must make the system legible: which decisions repeat across all four surfaces.
8. Success is a visitor realising the vertical accent rule bottom-right is the signature.
9. Failure is the grid reading as a colour moodboard, which is why the four cards differ in message and type size, not only in colour.
10. The scene exists to prove that the anatomy (S05) is not theoretical.

## B. Environment construction

11. Background: `#101010`; the two card backgrounds (`#E8DCC8` cream and `#1F1B16` near-black) alternate in a checker, so the grid reads as intentional rhythm.
12. Foreground: the 2x2 grid (`lg:col-span-7`) and the test panel + element list (`lg:col-span-4 lg:col-start-9`).
13. Midground: `SignatureStage`'s four panels at `x = -4.2, -1.4, 1.4, 4.2` with widths `2.4, 2.2, 2.6, 2.3` and heights `1.9, 2.6, 1.7, 2.2`.
14. Floor: a `Bar w=14` glow rule at `y = -2.2` in stage space.
15. Wall: the panels, hung in a row with staggered depths (`z = 0.2, -0.4, 0.1, -0.5`).
16. Lighting: neutral with a strong rim so panel edges separate even where materials match.
17. Depth: four different widths and heights mean no two panels share a silhouette — the same rule the DOM uses with four different headlines.
18. Materials: paper, steel, graphite, paper; the two outer panels are rendered in `mats.steel` with a paper rim (`rimOpacity 0.18`), the inner two in their own material with a lime rim.
19. Geometry: four plates, four glow bars (`w=0.9 h=0.05`), one glow rule.
20. Placement: `right={2.4} forward={3.2} up={0.7}` puts the row above centre, matching the grid's position in the DOM.
21. Negative space: the gutter between the grid and the right column (`col-start-9`) is two columns wide at `lg`.
22. Hierarchy: label/title/intro → four surfaces → demonstration note → the recognition test → the element list.
23. Must not appear: a logo on any surface, a stock photograph, or more than one accent colour.
24. The accent dot (top-right of each card) and the vertical rule (bottom-right) repeat on all four — that repetition is the argument.
25. The note 'Four surfaces, no logo. Demonstration composition.' is mandatory and sits directly under the grid.

## C. Camera choreography

26. Initial position: key 8 `[-14, 2.2, -48]`, far left and high.
27. Initial target: `[-6, 2.0, -56]` — along the panel row, which makes the four panels recede in a line.
28. Field of view 46° at key 8.
29. Entrance: the camera has travelled left from S07; here it settles and lets the row read.
30. Main path: key 8 → key 9 on the shared curve.
31. Orientation: level; the row's recession is the composition.
32. Subject framing: the panel row occupies the left half; the DOM grid overlays the right.
33. Speed: slow.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the row is nearly edge-on, which is the moment the surfaces read as a system rather than four cards.
36. Final position: key 9 approach `[2, 3.0, -46]` — a long rightward recovery toward services.
37. Reverse: retraces exactly.
38. Transition to S09: `SignatureStage` fades via `stageEase(8, 0.55)`; the cream cards are the last bright DOM element before services' darker register.
39. The transition is a colour step from cream-on-dark to lime-on-dark, which is why services' first row is lime-ruled.
40. Reduced motion: damping removed; the stage is static anyway.

## D. Motion graphics

41. Grid cards do not animate individually — the grid is revealed as one block so the eye compares rather than waits.
42. Title uses the mask sweep; the grid, the note, the test panel and the element list join the `top 90%` batch.
43. There is no hover state on the cards: they are artefacts, not links.
44. Time-based motion: none; the panels are static geometry.
45. Scroll-progress relationship: reveal-only, one-shot.
46. The note under the grid is a `[data-reveal]` sibling so it lands just after the grid, giving the visitor one beat to look before reading the disclaimer.
47. The element list rows have no stagger — four rows, read in about two seconds.
48. The test panel is `border-paper/12` with a `SignatureMark` at `h-8 w-8` in lime; the mark is the only logo in the scene and it is in the panel, not on the surfaces.
49. Reverse: everything stays revealed.
50. Exit: the grid scrolls out at page speed.
51. Under reduced motion the reveals resolve instantly.
52. Type sizes in the cards use `clamp(1rem,2.1vw,1.5rem)` so the four headlines fit their `p-5` padding at every width.
53. `leading-none` on the card headline and `tracking-tightest` on all four keeps the type behaving like a system across cream and black.
54. The `opacity-60` and `opacity-70` on card subtext are deliberate sub-threshold secondary type: they are labels, not reading copy.

## E. Interaction

55. No controls. The grid is an exhibit.
56. Nothing in the cards is clickable, and nothing has a cursor style that suggests otherwise.
57. Hover: none.
58. Keyboard: nothing focusable.
59. Touch: the grid is 1 column below `sm`, 2 above; each card keeps `aspect-[4/3]` so the composition does not stretch.
60. Feedback: none.
61. Error states: none.
62. Accessibility: the four cards are `div`s with text — every card's content is real text, so the whole scene is readable by a screen reader without the visuals.
63. The accent dot and rule are decorative (`aria-hidden` on the rule) and carry no meaning for assistive tech.
64. Contrast inside the cards is intentionally high (`#1F1B16` on `#E8DCC8` is ~13 : 1) so the scenes read as print artefacts rather than UI.

## F. Visual validation

65. At entry: label, title, intro, the first row of cards.
66. At midpoint: all four cards plus the demonstration note.
67. At settled: the recognition test panel and the element list visible.
68. At exit: the grid's bottom edge is above the fold.
69. Never overlap: the 3D panel row must not sit behind the card grid at readable brightness; the panels are behind the right column where the test panel is bordered.
70. Must remain readable: card subtext at 0.72rem, the demonstration note at 0.70rem mono, element details at 0.82rem.
71. Evidence: `shots/qa-css/desktop-signature.png` and `mobile-signature.png`.
72. Evidence: `qa:audit` scene 8 reports low draw calls and no overflow.
73. Regression to watch: adding a logo to any card destroys the scene's only claim.
74. The scene is done when a visitor can name two repeated decisions shared by all four surfaces.
