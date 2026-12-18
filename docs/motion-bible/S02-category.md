# S02 — The Category / Problem

`Problem.tsx` (uses `Scene`) · act 2 · camera key 2 · `src/three/stages/story.tsx` (`ProblemStage`).

> Bespoke details to verify while writing: `OPENING.problem.beats` in
> `src/content/opening.ts`, and the lime-bordered closing line under the list.

## A. Scene intention

1. The visitor should understand that being visible is not the same as being recognised, and that VBRAND's job starts with recognition.
2. The visitor should feel a slightly uncomfortable density — the far side of a market full of sameness — followed by relief at the closing line.
3. The main subject is the list of competing phrases on the left and the proposition that resolves them below.
4. The metaphor is a wall of other people's language: hand-set, unaligned, all at the same volume.
5. The environment's purpose is to make the wall physical, using `ProblemStage`'s drifting plates behind the type at low contrast.
6. Text is the actor here and geometry is the room; the 3D must sit at or below 12 % perceived brightness under the dark scrim so it never competes.
7. This scene must convert density into clarity within one screenful, which is why the closing line is a full-width rule and not another list item.
8. Success is a visitor who can repeat the closing line after scanning, and who cannot quote the competing phrases.
9. Failure is the wall reading as decoration, or the 3D network reading as a chart of VBRAND's own data.
10. The scene exists to earn the word 'recognised' that every later scene depends on.

## B. Environment construction

11. Background: `#101010` with the dark scrim gradient (`rgba(16,16,16,0.88)` → `0.64` → `0.2` → `0`) supplied by `Scene`'s `scrim` prop.
12. Foreground: the beats list, `.lede`, and the closing lime-bordered proposition — all DOM.
13. Midground: `ProblemStage`'s layered plates drifting at `0.02–0.05` rad/s, each at low opacity.
14. Floor: none visible; the camera looks slightly down and the plates fill the lower half.
15. Wall treatment: the plate field reads as a wall of paper fragments, which is the point.
16. Lighting: low-key ambient plus a single cool key; nothing is meant to be lit brightly.
17. Depth: plates sit between `z = -6` and `z = -20` so the parallax over the section's 120 vh of scroll is felt but not followed.
18. Materials: matte graphite and silver plates with `roughness 0.9`, no emissive.
19. Geometry: instanced-ish plates from `Box`/`Plate` in `kit.tsx`; draw calls stay in the low twenties per `qa:audit`.
20. Object placement: plates avoid the left 55 % of the frame where type sits, because the scrim alone is not a guarantee.
21. Negative space: the gap between the last beat and the closing line is the scene's breath — roughly `mt-12 md:mt-16`.
22. Visual hierarchy: label → `h2.display-md` → beats (18 px) → closing line (larger, ruled).
23. Must not appear: lime anywhere except the closing rule, a photo, a logo, or a statistic.
24. Each `li[data-reveal]` carries `--d: i * 80ms`, so the density arrives as a stagger and not a block.
25. The beats must be real agency language, never lorem, because the scene's argument is that language is the problem.

## C. Camera choreography

26. Initial position: key 2 `[0, -4.4, -10]`-adjacent — the camera arrives from the counter and continues forward.
27. Initial target: continues from `[0, 0.2, -30]` toward key 3's target, so the frame already contains the plate wall.
28. Field of view `fovAt(2)`, slightly wider than the hero — the room must feel larger than the doorway.
29. Entrance: the camera decelerates out of the plunge, which reads as arriving rather than landing.
30. Main path is key 2 → key 3 on the shared Catmull-Rom curve.
31. Orientation: `lookAt` with the same `±0.03` roll clamp; no banking in an editorial scene.
32. Subject framing: the type occupies the left 55 % at 1440 px and the full width at 390 px.
33. Speed: half the hero's speed, because this is a reading scene.
34. Easing: `smoothstep` on the fractional act, plus damping.
35. Mid-scene: the camera has advanced far enough that the nearest plate has parallaxed off the right edge.
36. Final position: key 3 approach, with the wall receding behind the closing line.
37. Reverse scroll retraces and re-shows the plate field at the same angles.
38. Transition to S03: the camera lifts toward the dot-grid environment; the closing rule remains the last thing read.
39. `ActGroup act={2} span={0.55}` fades the stage in and out via `stageEase(2, 0.55)`.
40. Reduced motion removes the damping lag but keeps the camera on the same curve.

## D. Motion graphics

41. Beats list: initial `opacity 0`, `translate3d(0, 26px, 0)`; final `opacity 1`, `translate3d(0,0,0)`.
42. Beats timing comes from `[data-reveal]` batches in `useReveals.ts`: `duration 1`, `ease 'expo.out'`, `stagger 0.075`.
43. The per-item `--d` adds `i * 80ms` on top of the batch stagger, producing a wave down the list rather than a block fade.
44. The `h2` uses `[data-reveal="mask"]`, which is clipped and swept (`start 'top 92%'`, `duration 1.15`, `stagger 0.09`).
45. The closing line uses a plain `[data-reveal]` (no `--d`) so it lands after the list, on its own beat.
46. `.lede` reveals at the same batch as the headline, which keeps the intro paragraph anchored to the title.
47. Scroll-progress relationship is one-shot: the batches run `once: true` and do not re-trigger on reverse scroll.
48. Reverse behaviour is therefore asymmetric by design — text that has been read stays read.
49. Plates animate continuously (drift + slow rotation) and do not respond to scroll except through the camera.
50. Under reduced motion `useReveals` sets every element to its final state immediately, so nothing pops in late.
51. Exit: text does not animate out; it scrolls out at page speed.
52. Entrance order is label → title → lede → beats → closing line, matching reading order.
53. There is no hover-driven motion in the list; the density must be stable to be readable.
54. Stagger is capped by list length: eight beats at 80 ms plus a 0.075 s batch stagger lands inside 1.1 s.

## E. Interaction

55. No interactive controls in this scene by design — it is the one place where the visitor does nothing but read.
56. Links appear only in the closing line if it references the next section; if so it is a real anchor with `:focus-visible`.
57. Hover: none on list items, so they cannot misread as clickable.
58. Keyboard: text selection works normally; nothing takes focus.
59. Touch: the list is a single column at all widths; there is no horizontal scroll.
60. Feedback: none required.
61. Error states: none.
62. Accessibility: the beats are an ordered list, the closing line is a `p` with a border, and the heading level is `h2` under the hero's `h1`.
63. Contrast: body text on the scrimmed background measures above AA in `qa:a11y` at both 1440 and 390.
64. Screen readers get the section label, the heading and the full list without the canvas.

## F. Visual validation

65. At entry: label, heading, lede visible; the first beat visible; the plate wall behind at low contrast.
66. At midpoint: all beats revealed, closing line still hidden, camera advanced.
67. At settled: closing line visible with its lime rule, and the top of the next section's label peeking at the fold.
68. At exit: the list is above the viewport and the closing line is near the top edge.
69. Never overlap: plates must not sit directly behind the closing line at full opacity; the scrim handles this and `desktop-problem.png` confirms it.
70. Must remain readable: 18 px beats at `text-paper/62` and the closing line at `text-paper`.
71. Evidence: `shots/qa-css/desktop-problem.png` and `shots/qa-css/mobile-problem.png`.
72. Evidence: `qa:audit` scene 2 reports `off: 0, oob: 0` and `over: -9`.
73. Regression to watch: the plate density; raising it breaks type contrast before it breaks anything else.
74. The scene is done when a first-time visitor can restate the closing proposition after one scan.
