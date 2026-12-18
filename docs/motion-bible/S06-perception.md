# S06 — Perception

`Perception.tsx` (uses `Scene`) · act 6 · camera key 6 · `PerceptionStage` in `src/three/stages/story.tsx`.

> Two treatments of the same fictional brand (NORTHBOUND): `on = true` is
> consistent, `on = false` is deliberately bad (Georgia, Comic Sans, Courier,
> #d98cff / #ff9b6b / #ffe14d / #ff4d6d / #7cf7ff). The list on the right swaps
> between `PERCEPTION.consistent` and `PERCEPTION.inconsistent`.

## A. Scene intention

1. The visitor should understand that consistency is the variable that changes recognition — not content, not offer.
2. The visitor should feel the discomfort of the inconsistent state and the relief of the consistent one.
3. The main subject is a single brand card shown in two states.
4. The metaphor is a controlled experiment: identical specimen, one variable.
5. The environment's purpose is a comparison room — two plates in the 3D world mirroring the two DOM states.
6. Text and geometry mirror each other rather than compete: the left plate in 3D is paper-white, the right is graphite, matching the card's two backgrounds.
7. The scene must prove the claim with the same four lines of copy in both states — 'Same company. Same offer. Different treatment.' is the caption that closes the loop.
8. Success is a visitor toggling at least once and seeing the copy is identical.
9. Failure is the inconsistent state looking stylistically interesting rather than wrong.
10. The scene exists to justify every design decision the rest of the site makes.

## B. Environment construction

11. Background: `#101010` plus `Scene` scrim; the card itself carries the visual weight.
12. Foreground: the toggle group and `PERCEPTION.note` on one row, the card below-left, the criteria list below-right.
13. Midground: `PerceptionStage` — a paper plate with lime rim on the left, a graphite plate with a 0.14 paper rim on the right, plus three bars each representing a text block.
14. Floor: a single glow rule at `[0, -2.3, 0.8]` in stage space, which frames both plates.
15. Wall: none.
16. Lighting: neutral, slightly cooler than S05, so both plates read at their true values.
17. Depth: the right plate sits 0.4 units further back and rotated `-0.12` rad with a `0.1` roll, so the pair reads as an imperfectly aligned comparison — a visual echo of the inconsistent state's own misalignment.
18. Materials: `mats.paper` with lime `rimOpacity 0.75`; `mats.graphite` with paper `rimOpacity 0.14`; the bars inside are ink on paper and silver on graphite.
19. Geometry: two plates, seven bars, one glow rule — ten objects, negligible cost.
20. Placement mirrors the DOM: the 3D pair sits to the right of the card at `right={3.4} forward={2.6} up={-0.7}`.
21. Negative space: an eight-column gap between the card (`col-span-7`) and the list (`col-start-9`).
22. Hierarchy: label/title/intro → toggle → card → criteria list → the three-sentence caption.
23. Must not appear: a third state, an image of a broken logo, or a score/marketing statistic.
24. The card's border colour is the only border change between states: `rgba(198,255,61,0.35)` versus `rgba(245,243,239,0.12)`.
25. The card's background shifts `#141414 → #121212`, a 2-value difference that reads as a half-stop — deliberately subtle, because the type is the argument.

## C. Camera choreography

26. Initial position: key 6 `[6, 2.4, -56]`, low and left of the comparison pair.
27. Initial target: `[14, 2.0, -64]` — past both plates, holding them in a two-thirds composition.
28. Field of view 46° at key 6.
29. Entrance: the camera turns left out of the anatomy cluster, so the comparison pair enters from the right.
30. Main path: key 6 → key 7 (the personal portrait wall) on the shared curve.
31. Orientation: level, roll clamp active.
32. Subject framing: at 1440 px the plates sit behind the criteria list; the card dominates the left.
33. Speed: slow, because the scene invites a click.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the plates bob by `±0.07` units out of phase (`sin(t * 0.19 + i * 1.3)`), giving the pair a breathing, unresolved quality.
36. Final position: key 7 approach `[-4, 2.6, -34]` — a long move left toward the portrait wall, which is the largest camera translation of the middle act.
37. Reverse: the long move retraces exactly.
38. Transition to S07: `PerceptionStage` fades via `stageEase(6, 0.55)` while `PersonalStage` arrives.
39. The card and the list are DOM and cross the fade intact — no flash.
40. Reduced motion stops the bob (`if (!g || W.reduce) return`) and removes damping.

## D. Motion graphics

41. Toggle: two `aria-pressed` buttons inside a `role="group"`; the active one is `bg-paper text-obsidian`, the inactive `text-paper/60 hover:text-paper`.
42. State transition: `transition-colors duration-300` on the buttons; `transition-all duration-500` on the card's border and background.
43. Card content does not fade between states — text swaps instantly on the same line positions, which is what makes the comparison legible.
44. Type changes are structural, not animated: font-family and letter-spacing jump, and that jump is the point.
45. The criteria list swaps its items instantly as well; the `+`/`×` markers change colour with an inline style, not a transition.
46. Scroll reveals: title mask sweep; toggle, card and list in the `top 90%` batch, once only.
47. The bob is continuous and time-based, independent of scroll.
48. Timing of the card's border transition (500 ms) is longer than the toggle's (300 ms) so the card settles after the control, drawing the eye to the change.
49. Scroll-progress relationship: none on the card; the only scroll-driven change is the camera's
50. Exit: nothing animates out.
51. Reverse: the selected state persists.
52. Under reduced motion, transitions are still allowed because they are short and state-driven, not decorative loops.
53. The interrupted state is safe: a second click mid-transition simply retargets the same properties.
54. Stagger: none — the two states must land together for the comparison to be valid.

## E. Interaction

55. Interactive elements: the Consistent/Inconsistent group (two buttons).
56. Selection state: `aria-pressed` on the active button plus a filled pill; the label is never only a colour.
57. Hover: inactive button text lightens to `text-paper`; active button has no hover change.
58. Keyboard: native buttons, Tab then Enter/Space; focus ring is `outline-2 outline-offset-2 outline-lime`.
59. Touch: `min-h-[44px] px-4` on both buttons and `p-1` around the group.
60. Feedback: the card border, background, typefaces, colours, radii and the criteria list all change in one frame.
61. Error states: none.
62. Accessibility: each state keeps AA contrast — this was the riskiest part of the scene, and `qa:a11y` reports zero contrast failures.
63. The inconsistent palette is intentionally off-system, so its colours are inline styles rather than Tailwind tokens; that is the one place in the codebase where inline colour is allowed and documented.
64. The card is not focusable; it is content, not a control.

## F. Visual validation

65. At entry: toggle, card and the first criteria visible; the note `PERCEPTION.note` on the right of the toggle row.
66. At midpoint: the full criteria list and the caption 'Same company. Same offer. Different treatment.' visible.
67. At settled: the consistent state with the lime border, proof that the lime accent means 'this is correct'.
68. At exit: the card has left the top of the viewport; the list is at the fold.
69. Never overlap: the toggle row and the note wrap onto separate lines below `md`; the card and list never share a row below `lg`.
70. Must remain readable: the card body at 0.90rem in both states, the criteria at 0.86rem.
71. Evidence: `shots/qa-css/desktop-perception.png` and `mobile-perception.png`.
72. Evidence: `qa:interactions` toggles both states and confirms the list text changes; `qa:a11y` reports zero contrast failures for both palettes.
73. Regression to watch: adding a third state (e.g. 'partially consistent') was considered and rejected — it would dilute a two-variable comparison.
74. The scene is done when a visitor can state what changed between the two cards without being told.
