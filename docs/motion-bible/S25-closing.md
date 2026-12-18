# S25 — Closing

`Contact.tsx` (a custom `<section data-act="contact" id="contact">`) plus `Footer.tsx` · act 25 · camera key 25 `[0, 0.7, 16]` → `[0, 0.3, 0]` · `ClosingStage` in `src/three/stages/mark.tsx`.

> The architectural A returns: `ClosingStage` places the mark's passage frames
> behind the closing claim, on the same origin as the hero.

> The form has five fields (`name`, `email`, `service`, `objectives`, `message`)
> plus a honeypot `website`. Validation is inline with `aria-invalid` and
> `role="alert"` under each field; the first invalid field is focused on submit.
> With no `VITE_INQUIRY_ENDPOINT`, submit builds a `mailto:` draft and sets
> `status = 'draft'` — the panel says 'Draft prepared — not sent'.

## A. Scene intention

1. The visitor should understand exactly what happens if they send an enquiry.
2. The visitor should feel the world close — the camera returns to the A it opened with.
3. The main subject is the form, not the closing statement.
4. The metaphor is a return: the same passage the site opened with, now seen from the front.
5. The environment's purpose is closure — the architectural A at reading distance, not an orbiting hero.
6. Text is the claim above and the form below; the form is the primary action of the entire site.
7. The scene must never claim something was sent when it was not: the 'draft' state exists precisely for a deployment with no endpoint.
8. Success is a visitor who knows whether their message was sent and what to do if it was not.
9. Failure is a spinner that never resolves, a success message on a failed POST, or validation that only appears after a full-page reload.
10. The scene exists to convert the argument into a conversation.

## B. Environment construction

11. Background: `#101010` with the canvas visible behind the closing claim; the form panel is its own column.
12. Foreground: the closing claim and the form (left), the contact details and what-to-expect list (right).
13. Midground: `ClosingStage` — the A's passage frames, dimmed behind the claim.
14. Floor: the hero's floor ring, dimmed.
15. Wall: the passage frames.
16. Lighting: the hero's key, lower and calmer.
17. Depth: the frames recede directly behind the claim, so `Closing` reads as the hero seen straight on.
18. Materials: identical to act 0.
19. Geometry: a small fraction of the hero's passage frames, dimmed.
20. Placement: centred behind the claim block so the mark's void sits under the headline.
21. Negative space: `pt-[12vh] pb-16`; `gap-x-8 gap-y-12` between claim and form; `space-y-7` inside the form.
22. Hierarchy: label → closing claim → lede → form (name, email, interest, objective, message, submit) → status panel → contact details → what to expect.
23. Must not appear: a fake 'sent' confirmation, a fabricated response time, or a hidden required field that fails silently.
24. The submit button reads 'Compose email' when no endpoint is configured and 'Send enquiry' when one is — the label tells the truth about what will happen before the click.
25. The helper under the button says either 'Sent over a validated endpoint. Nothing is stored in this browser.' or 'Server submission is not configured on this deployment — this opens a draft in your email app.'

## C. Camera choreography

26. Initial position: key 25 `[0, 0.7, 16]`.
27. Initial target: `[0, 0.3, 0]` — the hero's origin.
28. Field of view 40° at key 25 — the same lens as the hero's 34° family, slightly wider to fit the claim.
29. Entrance: the camera comes forward from the studio into the original position; the closing scene is the return the brief asks for.
30. Main path: key 25 → the end of the curve (last key is 25; `LAST_ACT` holds the frame).
31. Orientation: level.
32. Subject framing: the claim centred, the form below, the A's void behind the headline.
33. Speed: the slowest final approach in the build.
34. Easing: `smoothstep` with damping; the camera rests.
35. Mid-scene: the A's frames resolve into the gap between the claim and the form.
36. Final position: at rest on key 25; the camera does not drift after the last act.
37. Reverse: scrolling up retraces the whole journey; the closing frames fade into the studio.
38. Transition: none after act 25 — it is the end of the document.
39. `Footer.tsx` follows on the same dark ground; the canvas is not behind it, so the footer is a flat close.
40. Reduced motion: damping off; the resting frame is identical.

## D. Motion graphics

41. Label and closing claim reveal with the header batch; the lede and the form join the `top 90%` batch.
42. The form is one batch unit — its five fields reveal together, because a form that assembles itself field by field delays the first input.
43. Field focus: `focus:border-lime` on the `border-b` underline, a colour-only change with `transition-colors`.
44. Validation errors appear as 0.72rem lime `role="alert"` paragraphs under the field; the field also gets `aria-invalid` and `aria-describedby`. Nothing moves, so a second submit does not produce a jumping form.
45. On submit with errors, `document.getElementById('field-' + first)?.focus()` moves focus to the first invalid field — the only focus move in the form.
46. On submit without an endpoint, `window.location.href = composeMailto()` fires before `setStatus('draft')`; the status panel states that nothing was submitted.
47. Scroll-progress: reveal-only.
48. Stagger: 0.09 for the mask variant where used; the form itself is not staggered.
49. Exit: the footer's own reveal follows.
50. Under reduced motion the status panel swaps instantly; no content is lost.
51. The status panel uses `panel-in` (a short fade/rise) rather than a full reveal — it is a response, not an entrance.
52. The three states are mutually exclusive render branches: `sent` (confirmation + 'Send another' that resets to `idle`), `draft` (a `dl` of the captured fields + 'Copy email address' + 'Reopen draft'), and the form (which shows an inline `status === 'error'` alert above the button when a POST fails).
53. The honeypot `website` field is visually hidden and free of labels; a filled value or a submit within two seconds of mount is treated as a bot and shown the `sent` panel without sending — a deliberate silent success for machines and a rare false positive for fast humans.
54. The contact block offers the email as a `mailto:` link with `min-h-[44px]` and a copy button whose label flips to 'Copied' for 2.2 s.

## E. Interaction

55. Interactive elements: five inputs, one `select` (interest), one submit button, one copy button, one 'Reopen draft' link, one 'Send another' button.
56. Selection: the `select` for interest is prefilled from `PICKS.services` when a service tab was used earlier — the site's only cross-scene state handoff.
57. Hover: buttons use the shared `.btn` hover treatment; the email link uses `.link-sweep`.
58. Keyboard: full tab order name → email → interest → objective → message → submit; Enter submits from any input; validation focuses the first error.
59. Touch: inputs are `text-[0.98rem]` with `pt-2 pb-3` and no `font-size` below 16 px on mobile, so iOS does not zoom on focus; the submit button is `.btn` height.
60. Feedback: inline errors under fields, a `role="alert"` on server error, a `role="status"` on the draft panel, and the button's disabled state while `sending`.
61. Error states: empty/short name, invalid email, a message under twelve or over two thousand characters, and any non-ok POST response (whose `error` body is surfaced verbatim when present).
62. Accessibility: every field has a `<label htmlFor>`; errors are `role="alert"` and referenced by `aria-describedby`; the honeypot is `aria-hidden` and `tabIndex={-1}`; the status panel is `role="status"` so it is announced without stealing focus.
63. The form is `noValidate`, so the browser does not preempt the site's messages — the copy is the site's own.
64. Contrast: labels at 0.68 opacity, placeholders at 0.62, errors in lime on `#101010` — all measured AA; lime on obsidian is the site's only "error" colour, which is a deliberate brand choice recorded here.

## F. Visual validation

65. At entry: label, closing claim and lede.
66. At midpoint: the name, email and interest fields.
67. At settled: the message field, submit button, helper line and contact block.
68. At exit: the footer's links and the years.
69. Never overlap: the closing frames sit behind the claim only; the form column has no 3D behind it.
70. Must remain readable: field labels at 0.70rem mono, errors at 0.72rem, helper text at 0.82rem.
71. Evidence: `shots/qa-css/desktop-contact.png` and `mobile-contact.png`; the error state and the draft state are captured by `test:e2e-form`.
72. Evidence: `qa:interactions` submits an empty form and confirms focus lands on the name field; `test:inquiry` exercises the endpoint path with a stub server.
73. Regression to watch: the draft state depends on `ENDPOINT` being undefined at build time; if an endpoint is configured but unreachable, the form shows the error alert and never the draft panel — which is correct, but means a broken deployment looks broken rather than falling back to email.
74. The scene is done when a visitor knows, before clicking, whether the form sends or composes, and knows afterwards exactly what happened.
