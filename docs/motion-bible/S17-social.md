# S17 — Social Presence

`Social.tsx` (uses `Scene`) · act 17 · camera key 17 · `SocialStage` in `src/three/stages/formats.tsx`.

> Four frames rendered at their true aspect ratio via `aspectRatio:
> p.ratio.replace(':', '/')`: Instagram feed 4:5 (1080 × 1350), Reels / TikTok
> 9:16 (1080 × 1920), LinkedIn link 1.91:1 (1200 × 627), YouTube thumbnail 16:9
> (1280 × 720). Each frame carries the `NB` lockup, a rule, and its ratio label.

## A. Scene intention

1. The visitor should understand that a channel is a format problem first.
2. The visitor should feel a rack of four different windows, each cropped differently.
3. The main subject is the four-frame ratio wall (`lg:col-span-7`).
4. The metaphor is a contact sheet of crops — the same mark in four shapes.
5. The environment's purpose is to hold four frames in depth so the ratio differences read spatially.
6. Text supplies the platform, the pixel size and the operating note for each format.
7. The scene must never render an empty ratio frame — each frame contains the `NB` lockup and a rule.
8. Success is a visitor who understands why one layout cannot serve all four.
9. Failure is four identical squares, or four empty boxes with only a ratio label.
10. The scene exists to make responsive identity a habit rather than an afterthought.

## B. Environment construction

11. Background: `#101010` plus scrim; frames are `border-paper/15` on `bg-[#0e0e0e]`.
12. Foreground: the frame wall (`lg:col-span-7`) and the note list (`lg:col-span-5`).
13. Midground: `SocialStage` — four framed panels in 3D with the same aspect ratios.
14. Floor: none.
15. Wall: none; the panels are floating frames.
16. Lighting: cool with a single warm bounce from below right, so the frames' bottom edges catch a line.
17. Depth: panels sit at slightly different `z` so the four ratios read as a row in space rather than a flat sheet.
18. Materials: dark faces, paper rims, one lime face per panel.
19. Geometry: four panels plus rims — cheap and legible.
20. Placement: behind the DOM wall, scaled so the tallest panel's top aligns with the 4:5 frame's top.
21. Negative space: `gap-3` between frames, `mt-2.5` before the platform name and `mt-1` before the size; the frames are close together because the comparison is the point.
22. Hierarchy: label/title/intro → four frames with names and sizes → the specification note → four notes → closing paragraph.
23. Must not appear: a fifth format, a fake 'like' count, or a grey placeholder.
24. Inside each frame the mark is `NB` in lime at `clamp(0.70rem,1.1vw,0.8rem)` with 0.18em tracking, plus a 20 px rule in `bg-paper/25`. It is deliberately identical in all four so the only variable is the crop.
25. The ratio label sits at `bottom-1.5 right-1.5` inside the frame — it is part of the frame, not the caption, because the crop is the subject.

## C. Camera choreography

26. Initial position: key 17 `[7, 2.2, -112]`.
27. Initial target: `[10, 1.5, -120]` — looking right and slightly down at the frame row.
28. Field of view 44° at key 17.
29. Entrance: the camera arrives from the digital scene as a clean cut in position, which suits the change of subject from one screen to four.
30. Main path: key 17 → key 18 on the shared curve.
31. Orientation: level; roll clamp active.
32. Subject framing: the frames fill the left two thirds; the notes column reads right.
33. Speed: slow.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the four 3D panels resolve into a row whose silhouette matches the DOM wall.
36. Final position: key 18 approach `[0, 2.6, -124]` — a long forward move to distribution.
37. Reverse: retraces exactly.
38. Transition to S18: `SocialStage` fades via `stageEase(17, 0.55)`.
39. The camera's right-to-centre move into key 18 sets up the distribution flow, which is read head-on.
40. Reduced motion: damping off.

## D. Motion graphics

41. Title mask sweep; the frame wall, note, list and closing paragraph join the `top 90%` batch as one unit.
42. The four frames are not staggered: a ratio wall has to be seen at once, or the comparison is lost.
43. No hover on the frames. There is nothing to click and a scale effect would distort the proportions — the one interaction the scene must not offer.
44. The frames are static at their true aspect; the only motion is the camera behind them.
45. Scroll-progress: reveal-only.
46. Reverse: content stays.
47. Exit: the frames scroll out at page speed.
48. Under reduced motion the reveal resolves instantly.
49. The note `Platform specifications as published by each platform at time of writing` is 0.70rem mono at 0.58 and must remain — it dates the claims.
50. The note list is `border-t`/`border-b` rows with lime numbers, matching S04, S11 and S12 so number-led lists read consistently across the site.
51. Frame grid is `grid-cols-2 sm:grid-cols-4`: two columns on phones, four above `sm`, so a 9:16 frame never becomes taller than the viewport.
52. The `aspectRatio` string comes from the data (`'4:5'` → `'4/5'`), so the CSS and the printed ratio cannot drift.
53. The closing paragraph ('A brand that only works in one crop is not a system') is 0.84rem at 0.68 and is the scene's thesis.
54. The 9:16 frame is the tallest object on the page at mobile width; it is capped by the two-column grid rather than by a max-height, which keeps its ratio true.

## E. Interaction

55. No controls. The wall is a comparison.
56. Hover: none, by design — see line 43.
57. Keyboard: nothing focusable.
58. Touch: no interactions to make; the frames are static.
59. Responsive: at 390 px the four frames sit in two rows of two; the note list follows below, still fully readable.
60. Feedback: none.
61. Error states: none — all content is text or CSS.
62. Accessibility: each frame is a `div` with `aria-hidden`-free text inside it (`NB`); the readable information is the platform name, size and note in text form, so the frames are decorative containers rather than `role="img"`.
63. The rule inside each frame is `aria-hidden` — it is a visual separator, not content.
64. Contrast: sizes at 0.70rem `text-paper/62` and notes at 0.82rem `/58` — measured AA in `qa:a11y`.

## F. Visual validation

65. At entry: label, claim, intro and the first two frames.
66. At midpoint: all four frames with their ratio labels.
67. At settled: the specification note, the four notes and the closing paragraph.
68. At exit: the frame wall is above the fold and the notes column completes.
69. Never overlap: the 3D panels sit behind the DOM wall and are dimmed by the scrim; no panel edge crosses a frame's caption.
70. Must remain readable: the ratio label inside each frame at 0.70rem on `#0e0e0e`.
71. Evidence: `shots/qa-css/desktop-social.png` and `mobile-social.png` show four frames with four distinct ratios.
72. Evidence: `qa:a11y` no contrast failures; `qa:compose` reports scene 17 with no off-canvas elements.
73. Regression to watch: `aspectRatio` requires the `:` replaced with `/`; a raw `'4:5'` string would be an invalid CSS value and collapse the frame to zero height.
74. The scene is done when a visitor could say which of the four crops would break the mark first.
