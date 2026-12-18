# S22 — Selected Work

`Work.tsx` (a custom `<section data-act="work" id="work">`, not `Scene`) · act 22 · camera key 22 `[16, 3.5, -22]` → `[0, 1, 2]` · no 3D stage.

> The first light scene. `PROJECTS` from `content/site` drives a sticky lead image
> (`lg:sticky lg:top-24`) that swaps on hover/focus of a project row, plus an
> index of four `a` rows opened through `onOpen`. The header carries the
> 'Concept portfolio' disclosure.

## A. Scene intention

1. The visitor should understand that the portfolio is speculative and honest about it.
2. The visitor should feel a change of light — the brand's thesis is embodied by this section.
3. The main subject is the sticky lead image, which belongs to the hovered project.
4. The metaphor is a printed portfolio laid on a table: paper ground, ink type, one photograph per project.
5. The environment's purpose is absence: after twenty-one dark scenes the light is the environment.
6. Text is the evidence: name, sector, thesis, and a two-line statement of what the work is.
7. The scene must make the transition from dark WebGL feel intentional — the canvas opacity is driven to 0 before this act, and the paper background arrives with no 3D behind it.
8. Success is a visitor who trusts the work precisely because it is labelled a concept.
9. Failure is fabricated clients or metrics — the header explicitly says 'No client, no brief, no verified result'.
10. The scene exists to prove the method on four self-authored problems.

## B. Environment construction

11. Background: `bg-paper` (`#F5F3EF`) with `text-obsidian`; `border-ink/15` rules.
12. Foreground: the lead figure (`lg:col-span-5`) and the index (`lg:col-span-7`).
13. Midground: none — the paper ground is the composition.
14. Floor: the section boundary is the paper's edge, visible against the dark section above.
15. Wall: none.
16. Lighting: flat, high-key, no vignette — sunlight on a table rather than a studio key.
17. Depth: the sticky figure creates parallax by pinning while the index scrolls.
18. Materials: paper, ink, one accent per project from `project.palette`.
19. Geometry: none in 3D; the lead image's aspect is `16/11` below `sm` and `4/5` above.
20. Placement: the sticky column holds while the index scrolls past.
21. Negative space: `py-[12vh]`, `gap-x-8 gap-y-10`, `py-6` per index row, `pb-8` under the header — the most open spacing in the build.
22. Hierarchy: label → `display-md` headline → the concept-portfolio statement → lead image with caption → four index rows → the closing provenance paragraph.
23. Must not appear: a client logo, a testimonial, a metric, or another studio's work.
24. The lead caption is a coloured panel (`project.palette.bg` / `.fg`) with a 2 px accent rule and the `kind` label at 0.70rem plus the thesis at 1.15rem — it reads as a printed caption block, not an overlay.
25. The palette dots under the figure show `bg`, `accent`, `fg` with `border-ink/20`, and `Photo · Unsplash License` sits right-aligned at 0.70rem.

## C. Camera choreography

26. Initial position: key 22 `[16, 3.5, -22]`.
27. Initial target: `[0, 1, 2]`.
28. Field of view 44° at key 22, but the canvas is hidden from act 22 onward.
29. Entrance: the camera swings from the ecosystem's return position toward the origin while the canvas fades out, so the transition is a dissolve rather than a cut to flat colour.
30. Main path: key 22 → key 23 while hidden — the camera keeps moving behind an invisible canvas, so a reverse scroll finds it already placed.
31. Orientation: level.
32. Subject framing: no 3D subject; the frame is the page.
33. Speed: the camera still moves, but nothing renders.
34. Easing: `smoothstep`, damping on.
35. Mid-scene: nothing visible in 3D.
36. Final position: key 23 approach `[16, 3.5, -20]` → `[0, 1, 2]`.
37. Reverse: scrolling back up from act 22 to act 21 restores the canvas — the fade is symmetric because it is driven by the same act distance.
38. Transition to S23: no stage to fade; the light ground continues.
39. If WebGL is unavailable the canvas never appears and this section is unchanged — it is the scene that proves the DOM is complete on its own.
40. Reduced motion: the canvas fade is instant; the sticky figure stays sticky.

## D. Motion graphics

41. The header label and headline reveal with the batch (mask), the concept statement with the `top 90%` batch.
42. Hovering or focusing an index row sets `active` and swaps the lead image instantly — `key={lead.src}` forces a fresh element so the browser does not interpolate the old bitmap.
43. The row's project name fades to 0.60 opacity on hover (`transition-opacity duration-300`) while 'Read the concept' darkens to `text-obsidian` and its `→` translates 4 px — the row's affordance is a two-part cue.
44. The active row's accent bar on the right (`h-10 w-1`) takes the project's accent colour and is a static colour swap, not a slide.
45. The lead image's caption panel and its palette dots change with the project, so the whole figure belongs to the row under the pointer.
46. No transition on the lead image itself: a cross-fade between two photographs would delay the connection between row and image.
47. Scroll-progress: the sticky figure pins; nothing else is scroll-driven.
48. Reverse: the last hovered project remains the lead when the pointer leaves — the figure keeps its content rather than emptying.
49. Exit: the figure releases at the column's end.
50. Under reduced motion the executes are instant and no state is lost.
51. The index number, sector and 'Read the concept' line are all 0.70rem mono; the project name is `clamp(1.4rem,3vw,2.1rem)` display — the type contrast does the hierarchy work on a light ground.
52. The thesis line under each name is `max-w-[44ch]` at 0.90rem `text-ink/70`.
53. Each index row is an `a` with `href="#work/${p.id}"` and `preventDefault`, so the address bar shows the deep link and the overlay is opened by `onOpen(p.id)`; the overlay handles focus and Escape.
54. The closing provenance paragraph ('Photography is licensed stock used to stand in for a shoot that would be commissioned on a real engagement') is 0.84rem at `text-ink/70` and completes the honesty statement started in the header.

## E. Interaction

55. Interactive elements: four index links (open the case-study overlay) and, on pointer devices, the hover-driven lead swap.
56. Selection: `active` index; the row's accent bar and the figure follow it.
57. Hover: name opacity, link colour, arrow translate.
58. Keyboard: `onFocus` sets `active`, so tabbing down the list swaps the figure exactly as hover does; Enter opens the overlay; Escape closes it (handled by the overlay component).
59. Touch: the `16/11` aspect on small screens reduces the figure's height; rows are `py-6` with a large text block, so the tap target is the whole row.
60. Feedback: the figure changes on focus and hover, so the connection is visible without a click.
61. Error states: `lead` is `project.images[0]` and is guarded with `{lead && …}`; a project with no images renders an empty frame rather than crashing.
62. Accessibility: the section is `aria-labelledby="work-title"`; the list is an `ul` of `li` with one link each; the palette dots and the accent bar are `aria-hidden`.
63. The image `alt` describes the photograph, and the caption restates it in words, so the figure is never image-only.
64. Contrast on paper: `text-ink/65` at 0.70rem and `text-ink/70` at 0.84rem are checked by `qa:a11y` on the light theme.

## F. Visual validation

65. At entry: the label, headline and the concept-portfolio statement.
66. At midpoint: the lead figure and at least two index rows.
67. At settled: all four rows and the provenance paragraph.
68. At exit: the figure releases and the before/after scene begins on the same paper ground.
69. Never overlap: the sticky figure stops at the column edge; the index rows have their own column and never pass under it on desktop; on mobile the figure stacks above the list.
70. Must remain readable: `text-ink/65` mono labels and the 0.90rem thesis lines.
71. Evidence: `shots/qa-css/desktop-work.png` and `mobile-work.png`; the dark-to-light transition is checked at act 21 → 22 in `qa:compose`.
72. Evidence: `test:e2e` opens each project and closes the overlay with Escape.
73. Regression to watch: the lead image swap depends on `key={lead.src}`; removing it leaves the previous bitmap on screen for a frame on slow devices.
74. The scene is done when a visitor believes the work is real craft and is told plainly that it is a concept.
