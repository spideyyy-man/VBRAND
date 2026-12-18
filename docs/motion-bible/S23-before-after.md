# S23 — Before / After

`BeforeAfter.tsx` (uses `Scene`, `tone="light"`) · act 23 · camera key 23 (canvas hidden) · no 3D stage.

> Two compositions of the same pack (`PackComposition after`) stacked in one
> frame; the after layer is clipped with `clipPath: inset(0 0 0 ${v}%)` where `v`
> is a `range` input from 0 to 100, default 52. The range input is the accessible
> control; the split line is decorative.

## A. Scene intention

1. The visitor should understand that the product did not change — the recognition did.
2. The visitor should feel a physical comparison, like sliding a card across a printout.
3. The main subject is the comparison frame (`h-[320px] md:h-[420px]`).
4. The metaphor is a proof press: two states of one print on the same sheet.
5. The environment's purpose is again none — light ground, paper, ink, one accent.
6. Text explains what changed in three concrete bullets under 'What actually changed'.
7. The scene must keep the comparison draggable, keyboard-operable and touch-operable — which is why the control is a native `input[type=range]` and not a pointer-only divider.
8. Success is a visitor who drags to 0, drags to 100, and sees the same coffee in two systems.
9. Failure is an image slider that only works with a mouse — the native range is the fix.
10. The scene exists to make the abstract claim 'recognition' visible in one gesture.

## B. Environment construction

11. Background: `bg-paper` from `Scene tone="light"`; frame `border-ink/15 rounded-sm`.
12. Foreground: the comparison frame plus the `Before` / slider / `After` control bar.
13. Midground: none.
14. Floor: none.
15. Wall: none.
16. Lighting: none — the frames' own colours are the light.
17. Depth: two layers exactly coplanar; the only depth cue is the 1 px divider.
18. Materials: `#EDE7DB` before ground vs `#E8DCC8` after ground, both with `#1F1B16` ink.
19. Geometry: CSS only.
20. Placement: the after layer is clipped from the left, so dragging right reveals more after and dragging left reveals more before — the conventional direction.
21. Negative space: `p-5` inside each composition; `px-4 py-3` control bar; `gap-x-8 gap-y-10` between columns.
22. Hierarchy: label/title/intro → comparison frame → control bar → the note → the thesis line → before/after cells → what actually changed.
23. Must not appear: a second pair, a performance figure, or a drag handle that implies the whole frame is draggable (only the range moves the split).
24. The before composition is deliberately bad: Georgia serif, `#7a3b8f` accent, 1.1rem headline, six ragged bars, a `BUY NOW!!!` chip with 2 px radius.
25. The after composition is systematically restrained: display type, 0.22em lockup tracking, one accent `#B4552D`, two-word headline, six even bars, a `Shop the range` pill.

## C. Camera choreography

26. Camera key 23 `[16, 3.5, -20]` → `[0, 1, 2]`, but the canvas is hidden.
27. The camera's position is irrelevant to the visitor here and is kept only so a reverse scroll finds a valid frame.
28. Field of view 44°, unused.
29. Entrance: none visible.
30. Main path: key 23 → key 24.
31. Orientation: n/a.
32. Subject framing: n/a.
33. Speed: n/a — the canvas opacity is 0.
34. Easing: n/a.
35. Mid-scene: n/a.
36. Final position: key 24 approach `[13, 3.0, -14]`.
37. Reverse: the canvas reappears only at act 24 (studio), and only if act 24's fade window allows it.
38. Transition to S24: the paper ground continues; the studio scene brings the canvas back.
39. Because the range input changes only `v` (a React state) and a `clipPath` string, the split is a compositor-only update — no layout, no paint of the underlying compositions.
40. Reduced motion: nothing animates; the control behaves identically.

## D. Motion graphics

41. The split line follows `v` exactly — the range input's value is the same number used in `clipPath`, so the line and the clip can never disagree.
42. There is no transition on the clip: a range drag must feel 1:1 with the thumb.
43. The control bar is `border-t bg-paper px-4 py-3` with `Before` and `After` labels at 0.70rem uppercase mono at `text-ink/68`.
44. The range input is `h-11` and `flex-1`, with a custom `::-webkit-slider-runnable-track` (1 px, `bg-ink/20`) and a 16 px `::-webkit-slider-thumb` at `mt-[-7px]` — the standard WebKit recipe for a thin track with a round thumb.
45. At `v = 0` the after layer is fully visible; at `v = 100` the before layer is — the clip is `inset(0 0 0 v%)`, cutting the left side.
46. Scroll-progress: reveal-only; the comparison does not animate on scroll, because a comparison that moves itself steals the visitor's control.
47. Stagger: the two-column content reveals as one block.
48. Reverse: `v` persists while the section stays mounted.
49. Exit: the frame scrolls out with the section.
50. Under reduced motion the behaviour is identical.
51. The thesis line above the two cells is `clamp(1.15rem,2vw,1.5rem)` display — the scene's statement of purpose, taken from `BEFORE_AFTER.pairs[0].title`.
52. The two cells ('Before' / 'After') use `gap-px bg-ink/15 sm:grid-cols-2` with `bg-paper p-5` — the same register pattern as the dark scenes, inverted.
53. The three 'What actually changed' bullets use a `#B4552D` `+` marker, echoing the after composition's accent.
54. `BEFORE_AFTER.note` ('Compositional comparisons. No performance figures are claimed.') sits under the frame at 0.70rem mono and must remain.

## E. Interaction

55. Interactive elements: one `input[type=range]` with `aria-label="Compare the before and after packaging composition"`.
56. Selection: the range thumb; position is `v`.
57. Hover: the input is `cursor-ew-resize`; the thumb and track are custom-styled in WebKit and fall back to `accent-[#1F1B16]` elsewhere.
58. Keyboard: arrow keys step the native range, Home/End jump to 0/100 — the full keyboard path comes free from the native element.
59. Touch: `h-11` gives a 44 px target; native range drag works with touch including the browser's own thumb enlargement on long-press.
60. Feedback: the clip and the split line update on every `change` event.
61. Error states: `Number(e.target.value)` is guaranteed by the range; a non-numeric value would produce `NaN` and an invalid clip — the native control prevents both.
62. Accessibility: the range has a visible label relationship ('Before' and 'After' flank it), an `aria-label`, and its value is announced by the platform.
63. The split line is `aria-hidden` and `pointer-events-none`, so it never intercepts a drag intended for the slider.
64. Contrast: `text-ink/65` and `text-ink/70` on paper pass AA; checked in `qa:a11y` on the light theme.

## F. Visual validation

65. At entry: label, claim and the top of the frame.
66. At midpoint: the frame and control bar with the split at 52 %.
67. At settled: the thesis line, both cells and the three bullets.
68. At exit: the frame clears the fold and the studio scene begins.
69. Never overlap: the control bar is outside the clipped area, so the split line never crosses the slider.
70. Must remain readable: the 0.70rem mono labels above and below the frame; the compositions' own type is deliberately small and is not meant to be read in full — the two cells state the point in words.
71. Evidence: `shots/qa-css/desktop-beforeafter.png` and `mobile-beforeafter.png` at the default 52 %.
72. Evidence: `qa:interactions` drives the range to 0 and 100 and asserts the visual change; `qa:a11y` confirms the slider's name and 44 px target.
73. Regression to watch: the `clipPath` inset uses a percentage of the frame's width; if the slider and the frame ever get different widths the split line (which is `left: v%` inside the frame) would desynchronise from the clip (which is `v%` of the same frame) — both are measured against the same element, so keep them as siblings inside one `relative` container.
74. The scene is done when a visitor can slide the split and name what changed without reading the bullets.
