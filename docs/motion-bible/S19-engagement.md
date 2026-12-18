# S19 — Attention → Engagement

`Engagement.tsx` (uses `Scene`) · act 19 · camera key 19 · `EngagementStage` in `src/three/stages/formats.tsx`.

> Five stages from `ENGAGEMENT.stages` with shares 100 / 34 / 19 / 9 / 3 and a
> note each. Bars are `width: share%` inside `h-2` rounded tracks. Hover or
> focus sets `hover` and swaps the note under the model. `ENGAGEMENT.note` is
> 'Illustrative model for explaining the funnel. Not VBRAND performance data.'

## A. Scene intention

1. The visitor should understand where attention is lost on the way to action.
2. The visitor should feel a funnel they can read bar by bar, not a dashboard.
3. The main subject is the five-stage model (`lg:col-span-7`), with the argument and four levers beside it.
4. The metaphor is a narrowing channel: each stage is a shorter bar on the same axis.
5. The environment's purpose is a tapering column in 3D mirroring the five bars.
6. Text is quantitative but clearly labelled as illustrative: `ENGAGEMENT.note` is the default note until a stage is hovered.
7. The scene must never present illustrative numbers as VBRAND performance — the note is on screen by default and the section body says 'The proportions are illustrative, not measured.'
8. Success is a visitor who moves the pointer down the funnel and reads each stage's note.
9. Failure is a chart without a caveat, or a hover that hides the caveat entirely — hence the default note being the caveat.
10. The scene exists to move the conversation from impressions to decisions.

## B. Environment construction

11. Background: `#101010` plus scrim; the model sits in a `border-paper/12` card with `p-5 md:p-7`.
12. Foreground: the model card and the argument column.
13. Midground: `EngagementStage` — a fan of five tapering bars behind the card's right edge.
14. Floor: none.
15. Wall: none.
16. Lighting: cool, even; the lime in the bars is the only warm-light element.
17. Depth: bars step back as they shorten, so the taper reads in perspective as well as in width.
18. Materials: lime bars with soft emissive falloff.
19. Geometry: five bars and five tracks — nearly free.
20. Placement: behind the card's card-edge, so the 3D echoes the chart rather than duplicating it.
21. Negative space: `space-y-3` between stages, `mt-5` above the note — the note needs its own air because it is the caveat.
22. Hierarchy: label/title/intro → model card header (`Model` / `relative share`) → five stages → note → argument → four levers.
23. Must not appear: percentages in the 80–99 range presented as conversions, a benchmark claim, or an arrow implying a single route through the funnel.
24. The card header uses `label` type twice (`Model` at `/62`, `relative share` at `/58`) — the chart is described in the interface's own language, not in chart-library language.
25. The share readout is `{s.share}%` in 0.70rem mono at 0.62, right-aligned against each stage name — numbers beside words, never inside the bar.

## C. Camera choreography

26. Initial position: key 19 `[-8, 2.4, -128]`.
27. Initial target: `[0, 2.0, -136]`.
28. Field of view 44° at key 19.
29. Entrance: the camera comes left and slightly back, giving the funnel a three-quarter view so the taper is visible.
30. Main path: key 19 → key 20 on the shared curve.
31. Orientation: level; roll clamp active.
32. Subject framing: the model card left of centre, the argument column right.
33. Speed: slow.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the five 3D bars align with the five DOM bars as the camera crosses centre.
36. Final position: key 20 approach `[4, 2.6, -132]` — moving right for growth.
37. Reverse: retraces exactly.
38. Transition to S20: `EngagementStage` fades via `stageEase(19, 0.55)`.
39. The camera crosses the funnel's axis during the scene, which is the only time a stage is viewed from both sides.
40. Reduced motion: damping off; the bar-width transition is also reduced.

## D. Motion graphics

41. Title mask sweep; the model card, argument quote, lever list join the `top 90%` batch.
42. Bars animate only on hover: `transition-all duration-500` on width (it is already at its width) and colour (`rgba(198,255,61,0.38)` → `var(--lime)`). The colour change is the active-state signal.
43. The stage name also turns lime on hover — two signals for the active stage, colour only.
44. The note paragraph under the model swaps between `ENGAGEMENT.note` and `stage.note`; it is wired via `aria-describedby="funnel-note"` on every button, so each stage's note is read as a description of that button.
45. Note text does not fade between stages — an instant swap keeps the description accurate for assistive technology.
46. Scroll-progress: reveal-only; the bars do not draw on scroll, because a drawing animation would suggest measurement over time rather than a model.
47. Stagger: the five stages are inside an `ul` that reveals as one block.
48. Reverse: hovering away restores the caveat note; the revealed content stays.
49. Exit: the card scrolls out at page speed.
50. Under reduced motion the colour change remains (it is not motion) and the width transition is skipped.
51. The bars use `h-2` (8 px) with `rounded-full` tracks at `bg-paper/[0.06]` — thin enough that the 3 % final bar is still visible.
52. The argument quote on the right uses `clamp(1.3rem,2.4vw,1.8rem)` on a `border-l border-lime pl-5` — the site's quote treatment, used only here and in S07.
53. The four levers ('Distinctive assets', 'One clear claim', 'Proof on arrival', 'An obvious next step') map one-to-one onto the four stages after `Impression` — the order in the list matches the funnel, which is the scene's internal logic.
54. Curly quotes in `Raises "understood"` use typographic quotes (`\u201c` / `\u201d` in source), matching the rest of the site's editorial typesetting.

## E. Interaction

55. Interactive elements: five buttons, one per stage.
56. Selection: hover/focus only — there is no persistent selected state, because the funnel is explored, not chosen.
57. Hover: bar colour and name colour change; the note changes.
58. Keyboard: native buttons; focus sets the same state as hover (`onFocus`), and blur restores the caveat — so the scene is fully usable with a keyboard.
59. Touch: `min-h-[44px]` on every button makes the five targets comfortably tappable; touch devices fire the focus/click path, so the note can still be changed on a phone.
60. Feedback: immediate note swap plus colour change.
61. Error states: `hover` indexes `ENGAGEMENT.stages`; `hover === null` is the only non-index path, so no undefined access is possible.
62. Accessibility: buttons carry their stage name and share in the accessible name; `aria-describedby` points at the live note; the track and bar are `aria-hidden` because their width duplicates the `%` text.
63. The caveat is not colour- or hover-dependent: it is the default text and the intro copy already says 'The proportions are illustrative, not measured.'
64. Contrast: stage names at 0.70rem `/68`, shares at `/62`, notes at 0.86rem `/64` — all measured AA.

## F. Visual validation

65. At entry: label, claim, intro, the card header and the first two stages.
66. At midpoint: all five stages with their shares.
67. At settled: the note, the argument quote and all four levers.
68. At exit: the lever list completes and the growth scene arrives.
69. Never overlap: the 3D bars sit behind the card and are further dimmed by the card's own background; no bar crosses a stage name.
70. Must remain readable: the shares at 0.70rem mono and the note at 0.86rem.
71. Evidence: `shots/qa-css/desktop-engagement.png` and `mobile-engagement.png`.
72. Evidence: `qa:interactions` hovers and focuses each stage and asserts the note changes; `qa:a11y` zero small tap targets in this scene.
73. Regression to watch: a stage addition beyond the four levers breaks the one-to-one mapping between funnel stages and fix levers.
74. The scene is done when a visitor can point at the stage where their own site loses people.
