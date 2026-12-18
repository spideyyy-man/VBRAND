# S14 — Art Direction

`ArtDirection.tsx` (uses `Scene`, `size="tall"`) · act 14 · camera key 14 · `ArtStage` in `src/three/stages/editorial.tsx`.

> Four plates from `/public/img`: `film-set.webp` (light), `magazine.webp`
> (framing), `arch-concrete.webp` (restraint), `signage.webp` (surface). Copy comes
> from `ART_DIRECTION.rules`. The first plate is `md:row-span-2` and the fourth
> is full-width on mobile.

## A. Scene intention

1. The visitor should understand that art direction is four repeatable decisions, not styling.
2. The visitor should feel the studio — this is the one scene built entirely from plates on a wall.
3. The main subject is the four-plate composition.
4. The metaphor is a contact sheet: four frames pinned for review.
5. The environment's purpose is a dark studio with four mounted surfaces echoing the DOM plates.
6. Text is a caption per plate (keyword + one sentence) and nothing else; the photographs are the argument.
7. The scene must keep every plate occupied — an empty frame would read as a broken build.
8. Success is a visitor who can name the four decisions after one pass.
9. Failure is the photographs reading as generic stock, which is why each is paired with the rule it demonstrates.
10. The scene exists to make the direction testable: a second person should be able to apply it.

## B. Environment construction

11. Background: `#101010` plus scrim; plates are `border-paper/10` with `rounded-sm`.
12. Foreground: the asymmetric plate grid (12 columns, `gap-x-4 md:gap-x-6`, `gap-y-4`).
13. Midground: `ArtStage` — four mounted surfaces at the same relative sizes.
14. Floor: none; the plates hang.
15. Wall: the plate row itself reads as the studio wall.
16. Lighting: a single warm key from the upper left, low fill, so the plates' rims catch one edge.
17. Depth: plates step back in `z` in the order they appear, so the grid has a shallow diagonal.
18. Materials: paper and graphite faces with thin rims; nothing reflective, which keeps the photographs dominant.
19. Geometry: four plates plus rims and one glow rule.
20. Placement: behind the grid, offset right so the tall plate's left edge aligns with the 3D frame's left edge.
21. Negative space: the caption sits bottom-left in every plate with `p-4 md:p-5`; the top two-thirds of each plate stays photographic.
22. Hierarchy: label/title/intro → two tall plates → two shorter plates between them → the credit line.
23. Must not appear: an empty frame, a plate without a caption, or more than four rules.
24. The caption gradient is `rgba(16,16,16,0) 40% → rgba(16,16,16,0.92) 100%`, so the keyword at the bottom always sits on a near-opaque base.
25. The credit line 'Photography: Unsplash License · four plates, one direction' sits below the grid in 0.70rem mono at 0.55 opacity.

## C. Camera choreography

26. Initial position: key 14 `[-6, 2.6, -56]`.
27. Initial target: `[0, 2.4, -62]` — centred on the plate row.
28. Field of view 48° at key 14 — the widest of the late acts, because four plates need width.
29. Entrance: the camera moves left out of execution, which is the moment the register changes from type to image.
30. Main path: key 14 → key 15 on the shared curve.
31. Orientation: level; roll clamp active.
32. Subject framing: the plates fill the frame at 1440 px; the 3D surfaces sit between them at low brightness.
33. Speed: slow.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the four mounted surfaces align with the four DOM plates, producing a single wall rather than two layers.
36. Final position: key 15 approach `[3, 2.2, -72]`, moving right for content production.
37. Reverse: retraces exactly.
38. Transition to S15: `ArtStage` fades via `stageEase(14, 0.55)`.
39. `size="tall"` gives the section `py-[18vh] md:py-[26vh]`; the plates are 420 px and 200 px tall, so the section runs to roughly two screens.
40. Reduced motion: damping off; the plates do not drift.

## D. Motion graphics

41. Title mask sweep; the plates join the `top 90%` batch and reveal with the batch stagger.
42. Plates are not individually staggered — a contact sheet is read whole.
43. Each plate's image has `transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]` — a 3 % push on hover, the only hover motion in the section.
44. The push is slow (900 ms) so it feels like attention rather than a toy; it never exceeds 1.03, which keeps the crop's subject inside the frame.
45. Caption type does not move on hover; only the photograph does.
46. Scroll-progress: reveal-only; no parallax, because four plates moving at different rates would break the contact-sheet read.
47. Reverse: plates stay revealed; hover state resets when the pointer leaves.
48. Exit: the plates scroll out at page speed.
49. Under reduced motion the reveals resolve instantly; the hover scale remains, as it is pointer-driven and short.
50. Stagger constant: the batch default (0.075); four items inside a grid `gap-px` read as one object.
51. Caption keyword is 0.70rem mono in lime with 0.18em tracking — the same treatment as every other scene label, so the four keywords read as a set.
52. Caption sentence is `max-w-[34ch]` at 0.82–0.88rem, sized so it fits two lines in the short plates and three in the tall ones.
53. The gradient starts at 40 % height, so the upper 40 % of every plate is untouched photography.
54. `loading="lazy"` on all four keeps them out of the initial LCP path; the first plate is above the fold by the time it is reached.

## E. Interaction

55. No controls. The plates are evidence, not a gallery — there is no lightbox and no reset.
56. Hover only; there is no click target, so nothing is decorated as interactive beyond the scale.
57. Keyboard: nothing focusable; the hover effect has no keyboard equivalent because it reveals no information.
58. Touch: no hover on touch devices; the plates are static, which is correct — the effect is decoration.
59. Responsive: at `md` the layout is plate one `col-span-6 row-span-2` + two `col-span-3` plates + plate four `col-span-6`; below `md` every plate is `col-span-6` except the two `tall` ones which take `col-span-12`.
60. Feedback: none.
61. Error states: if an image fails, the `alt` text describes the photograph; the caption still states the rule, so the argument survives.
62. Accessibility: every image has a descriptive `alt` that names the subject and the light, not the file name.
63. `role="img"` is not needed because these are real `<img>` elements inside `<figure>`/`<figcaption>` pairs.
64. Contrast: captions sit on the 0.92-opacity gradient base, measured at AA in `qa:a11y`.

## F. Visual validation

65. At entry: label, title, intro and the tops of the first two plates.
66. At midpoint: all four plates visible with their keyword and rule.
67. At settled: the credit line below the grid.
68. At exit: the grid's bottom edge is above the fold.
69. Never overlap: captions are inside their own plate and cannot collide; the grid gaps (`gap-x-4 md:gap-x-6`) keep plate edges from touching.
70. Must remain readable: the 0.82rem caption at 0.88 opacity over the gradient, and the 0.70rem keyword in lime.
71. Evidence: `shots/qa-css/desktop-art.png` and `mobile-art.png` must show four loaded plates and no clipped caption.
72. Evidence: `qa:a11y` reports no contrast failures for captions; `qa:audit` scene 14 no overflow.
73. Regression to watch: a fifth plate would break the 6/3/3/6 rhythm and push 'Surface' off the second row.
74. The scene is done when the four keywords could be given to a photographer as a brief.
