# S07 — Personal Branding

`Personal.tsx` (uses `Scene`, `size="tall"`) · act 7 · camera key 7 · `PersonalStage` in `src/three/stages/story.tsx`.

> The portrait is `/img/portrait-founder.webp` (Unsplash Licence, labelled as
> not a client portrait). The four pillars are `PERSONAL.pillars`, the audience
> situations `PERSONAL.who`.

## A. Scene intention

1. The visitor should understand that personal branding solves being introduced by someone else's description of you.
2. The visitor should feel the weight of a single human face — this is the only photograph-led scene before the portfolio.
3. The main subject is the portrait, framed in `lg:col-span-7` at `h-[440px] md:h-[620px]`.
4. The metaphor is an editorial spread: one image, one caption, one column of argument.
5. The environment's purpose is an editorial portrait wall — three frames in 3D that echo the DOM's photo framing without competing with it.
6. The portrait is inside the DOM grid, not floating over the 3D; the 3D frames sit behind the section's right half.
7. The scene must connect the four pillars to the person: the pillar list starts at the top of the image's baseline so the eye reads them as a caption column.
8. Success is a visitor recognising that this is a category of work, not a headshot.
9. Failure is the portrait reading as a stock testimonial — hence the explicit credit line.
10. The scene exists to make personal brand work credible to a founder audience.

## B. Environment construction

11. Background: `#101010`; the image's own dark background blends into it, so the portrait appears to be lit inside the page.
12. Foreground: the figure (image + quote + credit) and the pillar column.
13. Midground: `PersonalStage`'s three frames at `p = [-3.5, 0.4, -0.6]`, `[0.4, 0.9, 0]`, `[4.1, -0.2, -0.9]`.
14. Floor: a `Bar w=13 h=0.02` glow rule at `[0, -2.6, 0.4]` in stage space — a shelf line under the frames.
15. Wall: the frames themselves, which read as hung prints rather than as a wall.
16. Lighting: a warm gradient texture (`#333333 → #0b0b0b`) on the frames (`metalness 0.28`, `roughness 0.62`, `DoubleSide`) that mimics a dim gallery.
17. Depth: frames rotate `0.22`, `-0.06`, `-0.28` rad and scale `1`, `1.18`, `0.84`, so the centre frame is clearly the subject — the same hierarchy the portrait has in the DOM.
18. Materials: one shared `MeshStandardMaterial` with the gradient map, disposed with the texture on unmount.
19. Geometry: three plates, six rims; the cheapest scene in the middle act.
20. Placement: `right={1.6} forward={3}` puts the frames a little right of centre, which is where the DOM grid's right column sits.
21. Negative space: `lg:gap-x-10` opens the gutter between portrait and pillars wider than the site default.
22. Hierarchy: label/title/intro → portrait + quote → credit → pillars → 'Who this is for'.
23. Must not appear: a logo on the portrait, a fictional client name with the person, or a second photograph.
24. The quote over the image is `clamp(1.2rem,2.4vw,1.9rem)` with `tracking-tightest`, sitting on a bottom-only gradient (`transparent 45% → rgba(16,16,16,0.94) 100%`).
25. The credit line (`Photography: Unsplash License · not a client portrait`) is 0.70rem mono under the image, in `text-paper/60`.

## C. Camera choreography

26. Initial position: key 7 `[-4, 2.6, -34]`, left of centre, looking right.
27. Initial target: `[-12, 2.0, -42]` — beyond the frames, giving a diagonal across the gallery wall.
28. Field of view 44° at key 7.
29. Entrance: a long left-to-right counter-move after S06, the largest direction reversal in the journey so far; it reads as turning the page.
30. Main path: key 7 → key 8 on the shared curve.
31. Orientation: level with the `±0.03` roll clamp.
32. Subject framing: the frames occupy the left two thirds, leaving the right third to the pillar column.
33. Speed: slow; the camera arrives and then barely moves during the portrait's dwell.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: the centre frame's lime rim (`rimOpacity 0.6`) is at its brightest, matching the portrait's light.
36. Final position: key 8 approach `[-14, 2.2, -48]`, continuing left toward the signature surfaces.
37. Reverse: the left-to-right move is retraced, which is a natural 'going back to the comparison'.
38. Transition to S08: `PersonalStage` fades via `stageEase(7, 0.55)`; the gradient material is not disposed mid-fade because it lives with the stage and unmounts with the world.
39. `size="tall"` gives the section `py-[18vh] md:py-[26vh]`, which buys the portrait enough scroll time to be seen before the camera turns.
40. Reduced motion: damping removed; frames are already static (this stage has no `useFrame`).

## D. Motion graphics

41. Title `[data-reveal="mask"]`, intro and label in the `top 90%` batch.
42. The figure is not individually revealed — the image must appear with the section, not wipe in, or it reads as a slideshow.
43. The quote in the figcaption is part of the figure and appears with it.
44. Pillar rows are plain markup with no per-row reveal; four rows are short enough to read in one glance and staggering them would delay the argument.
45. The 'Who this is for' list is static; its lime bullets are the only lime in the column.
46. Time-based motion: none in the DOM; the frames in 3D are static geometry (no `useFrame`), so the whole scene is still once scrolled into view.
47. Scroll-progress relationship is reveal-only, one-shot.
48. Reverse: revealed content stays revealed; the frames are always in the same place.
49. Timing constants come from `useReveals`: mask `duration 1.15`, batch `duration 1`, `expo.out`.
50. There is no parallax on the portrait — `[data-parallax]` is not applied here because a moving photograph over dark type reads as a bug.
51. Exit: the figure scrolls out at page speed.
52. Under reduced motion the reveals resolve instantly and the composition is unchanged.
53. The image is `loading="lazy" decoding="async"` with fixed height classes, so it cannot cause layout shift after the LCP.
54. `object-[50%_46%]` biases the crop to the face rather than the torso at every aspect ratio.

## E. Interaction

55. No controls. This scene is read, not operated.
56. Links: none in the scene, so the quote cannot be mistaken for a testimonial with a client link.
57. Hover: none.
58. Keyboard: nothing focusable.
59. Touch: the figure stacks above the pillar column below `lg`; image height drops to 440 px so the quote still fits on a phone.
60. Feedback: none.
61. Error states: if the image fails, the `alt` text names an editorial portrait, and the quote still sits on the gradient.
62. Accessibility: the figure has a real `alt`, the quote is a `figcaption` (so it belongs to the image), the credit is plain text, and titles are `h3` under the section `h2`.
63. The lime bullets are `aria-hidden` so screen readers read sentences without decoration.
64. Contrast: the quote sits on `rgba(16,16,16,0.94)` at the bottom of the gradient — the darkest part of the image by construction.

## F. Visual validation

65. At entry: label, claim, intro and the top half of the portrait visible; the quote must not be cut off at the fold on a 900 px viewport.
66. At midpoint: quote, credit, all four pillars and the start of 'Who this is for'.
67. At settled: the full column including all audience situations.
68. At exit: the portrait's top edge is at the viewport top; the pillars are at the fold.
69. Never overlap: the 3D frames must not sit behind the quote at full brightness; the image's own gradient and the frames' dim texture keep the quote above 4.5 : 1.
70. Must remain readable: the quote, the credit line, pillar bodies at 0.86rem `text-paper/62`, audience items at 0.86rem `text-paper/72`.
71. Evidence: `shots/qa-css/desktop-personal.png` and `mobile-personal.png`.
72. Evidence: `qa:a11y` reports no contrast failures; the portrait's lazy load is inside the LCP window measured by `qa:lcp`.
73. Regression to watch: the quote's `max-w-[26ch]` keeps it off the portrait's lit side; widening it will cross the face.
74. The scene is done when the visitor can explain why a founder needs a brand distinct from their company's.
