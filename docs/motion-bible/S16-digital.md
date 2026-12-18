# S16 — Digital Experiences

`Digital.tsx` (uses `Scene`) · act 16 · camera key 16 · `DigitalStage` in `src/three/stages/formats.tsx`.

> A real browser composition (`northbound.coffee`) whose headline, body, primary
> label, secondary label and meta row all change with `q`. Three questions from
> `DIGITAL.questions` drive it; four principles from `DIGITAL.principles` sit
> below the list.

## A. Scene intention

1. The visitor should understand that a site answers three questions in order: is this for me, can they do it, what happens next.
2. The visitor should feel a screen they could actually use, not a wireframe.
3. The main subject is the browser frame (`lg:col-span-8`).
4. The metaphor is a live demo — clicking a question re-writes the page.
5. The environment's purpose is a dark room lit by a screen; the 3D stage is the screen's glow.
6. Text is the interface: headline, sub, two labels, a three-item meta row, plus the question list.
7. The scene must show meaningful interface content in every state; none of the three states may render an empty region.
8. Success is a visitor clicking all three questions and seeing the whole screen change, not just the headline.
9. Failure is a wireframe with grey blocks, or a concept site with invented transactional claims — hence 'Interface composition for the NORTHBOUND concept study' beneath the frame.
10. The scene exists to move the argument from what the brand says to what the site has to do.

## B. Environment construction

11. Background: `#101010` plus scrim; the browser frame is `border-paper/15` with an internal `bg-[#0f0f0f]` page and a `#161616` chrome bar.
12. Foreground: the browser (`lg:col-span-8`) and the question list (`lg:col-span-4`).
13. Midground: `DigitalStage`'s glow, a single wide bar that reads as screen light behind the frame.
14. Floor: none.
15. Wall: none — the browser is the wall.
16. Lighting: cool screen light from the left, since the frame sits left.
17. Depth: the glow sits behind the frame at `z` further back, so the frame always reads as the near object.
18. Materials: graphite frame, lime accents only inside the page; the 3D adds no new colour.
19. Geometry: one glow rule and one soft plane; the lightest stage, appropriate for a screen scene.
20. Placement: the glow is centred behind the browser's own centre so it reads as backlight.
21. Negative space: the page uses `p-5 md:p-8`; the chrome is only 2.5 units of vertical padding so the page is the object.
22. Hierarchy: label/title/intro → browser → attribution → three questions → four principles.
23. Must not appear: a fake cursor, a scrollbar in the fake page, a cart badge, or a price — the concept must not claim commerce it cannot show.
24. The chrome shows a real-looking URL `northbound.coffee` in 0.70rem mono, and the three dots are `#4a4a4a` — deliberately undifferentiated, because coloured window buttons would date the frame.
25. The attribution line sits under the frame in 0.70rem mono: it is the honesty clause for the whole scene and must remain.

## C. Camera choreography

26. Initial position: key 16 `[-9, 1.4, -88]`.
27. Initial target: `[-13, 0, -92]` — the lowest camera of the journey, close to eye height for a desk.
28. Field of view 44° at key 16.
29. Entrance: the camera drops and moves left, so the screen is met slightly from below and the left — the standard three-quarter desk view.
30. Main path: key 16 → key 17 on the shared curve.
31. Orientation: near-eye level; roll clamp active.
32. Subject framing: the browser occupies the left two thirds, the question list the right third.
33. Speed: slow.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the glow's falloff matches the frame's bottom edge, so the screen appears lit rather than pasted.
36. Final position: key 17 approach `[7, 2.2, -112]` — a big right-and-back move to the social scene.
37. Reverse: retraces exactly.
38. Transition to S17: `DigitalStage` fades via `stageEase(16, 0.55)`.
39. The move to key 17 is the largest single displacement in the late acts and is the intended cut between 'the screen' and 'the formats'.
40. Reduced motion: damping off.

## D. Motion graphics

41. Title mask sweep; browser, attribution, question list and principles join the `top 90%` batch.
42. Clicking a question sets `q` and swaps five text nodes simultaneously — no cross-fade, so the page never shows half a state.
43. The active question's number turns lime and its answer expands beneath it (`mt-2 block pl-8`), which is the only list state change.
44. The primary label changes text with the state: 'Shop the range' for states 0 and 1, 'Start the flight' for state 2 — the action follows the question.
45. The headline animates by replacement, not by transition; at `clamp(1.4rem,3.4vw,2.4rem)` with `leading-[0.95]`, a movement would jolt the page.
46. Scroll-progress: reveal-only.
47. Stagger: the three questions are inside one container and reveal together.
48. Reverse: the selected question persists; returning to the scene keeps the last state.
49. Exit: the frame scrolls out at page speed.
50. Under reduced motion no transition is lost — the swap is already instant.
51. Each state's body copy is `max-w-[42ch]` — set so the three paragraphs occupy the same two to three lines and the labels below never shift vertically between states.
52. The meta row is always three items in `grid-cols-3`, which keeps the frame's height stable across states.
53. The questions list uses `aria-pressed` rather than `role="tab"`: these are three independent buttons that change a shared preview, and the pressed state is the truer description of a one-at-a-time choice made on this page.
54. The principles list is the scene's second half — four short mono lines with lime `+` markers, aligned to the question list's left edge.

## E. Interaction

55. Interactive elements: three full-width question buttons (`.block w-full`).
56. Selection: lime number, `text-paper` on the label, expanded answer.
57. Hover: inactive labels lighten from `/64` to `/80`.
58. Keyboard: native buttons, Tab and Enter/Space; the answer text is in the accessibility tree once expanded.
59. Touch: `py-4` rows with a full-width hit area, above 44 px at all viewports.
60. Feedback: the browser content changes in the same frame as the click, which is the strongest possible confirmation.
61. Error states: `q` is an index into `DIGITAL.questions`; all three states are hard-coded branches, so a fourth question added to the data would render the last state's copy. The data and the branches must be changed together.
62. Accessibility: each button's accessible name includes its number and question; the expanded answer is a child of the same button, so it is announced as part of the button's content.
63. The browser is a `div` composition, not an `iframe`; it presents no real navigation and the labels are `span`s, so nothing in it is announced as a control.
64. Contrast: page body at 0.82rem `text-paper/60` and meta at 0.70rem `/58` — measured AA in `qa:a11y`.

## F. Visual validation

65. At entry: label, claim, intro and the top of the browser visible.
66. At midpoint: the browser headline and labels plus the question list.
67. At settled: the meta row, attribution and principles.
68. At exit: the frame's bottom edge is at the fold and the social scene is arriving.
69. Never overlap: the 3D glow sits behind the frame and never crosses the scrim's dark left band; the frame's internal text has `p-5` minimum.
70. Must remain readable: meta items at 0.70rem `text-paper/58` inside the page are the smallest text.
71. Evidence: `shots/qa-css/desktop-digital.png` and `mobile-digital.png`, captured in state 0; states 1 and 2 are checked by `qa:interactions`.
72. Evidence: `qa:interactions` clicks all three questions and asserts the headline changes.
73. Regression to watch: at 390 px the browser's three-column meta row wraps to two lines; the frame's height changes and the labels below shift — acceptable, because they are the last content in the frame.
74. The scene is done when a visitor believes the concept site is a real site.
