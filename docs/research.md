# Research log

Everything the rebuild is based on, with sources. Facts marked **verified** were read at the
source; the rest are my reading of how these studios structure an argument, not facts about them.

Method: the five named studios were loaded in a real browser (`scripts/research-agencies.mjs`,
raw output in `research/agencies.json`), and their headings, navigation and body copy were
extracted rather than recalled. Specialist agencies and the one statistic used on the site were
read from their published pages.

---

## 1. What the five studios actually do — structure, not style

### COLLINS — https://www.wearecollins.com/ (fetched)
- **H1 is a sentence, not a name:** "Rewrite your worth." Positioning as a claim.
- Navigation is **Case Studies / Programs / Arts & Culture** — work, capability, and a third
  thing that is neither. No "About us" in the primary nav.
- **Programs are named by outcome, each with a one-line argument**, e.g.
  - Brand Refresh — "Stay Relevant. Stay Valuable."
  - Reposition — "Don't Become the Best. Become the Only."
  - Expansion — "Enter New Markets with an Edge."
  - Turnaround — "Make Your Next Move Your Turning Point."
  Eleven programs, twelve-ish words each. This is the single most useful pattern found.
- Case studies are **one line each**: "Target: up&up", "Robinhood", "San Francisco Symphony".
- Proof is a compact strip of dated honours (AdAge 2019–2026, D&AD 2021), not a paragraph.

**Taken:** services named as outcomes with a thesis sentence; proof kept small and specific.
**Rejected:** copying their award strip — VBRAND has no awards, so an equivalent would be a lie.

### Pentagram — https://www.pentagram.com/ (fetched)
- Meta description does the positioning work: "the world's largest independent design
  consultancy… owned and run by 24 partners, each of whom are leaders in their individual fields."
- Architecture is **taxonomic**: Work → Discipline, Sector. The site is a library, not a pitch.
- Project cards carry a **thesis line**, e.g. Poetry Foundation — "With a bold new identity,
  poets' words become the building blocks of everything the Poetry Foundation creates."

**Taken:** a thesis line per project, and the idea that a project grid can be organised by
discipline rather than chronology. **Rejected:** partner-led credibility — inventing people is
excluded by the brief.

### Instrument — https://www.instrument.com/ (fetched)
- Three-pillar services model: **Brand / Marketing / Product**, each a door.
- Client roster as proof ("Select clients include: Nike, Google, Oura…").
- Positioning is a purpose statement: "We're a digital-first design agency where creativity meets
  technology."

**Taken:** the three-pillar mental model (used inside the services index, not as the whole site),
and proof-by-specificity. **Rejected:** client rosters — VBRAND has none to show.

### Koto — https://koto.studio/ (fetched)
- "We make ambitious ideas for ambitious brands." Short, definite, no adjectives.
- Live local time per office in the footer (a credibility detail, not decoration).
- Case studies lead with an argument: Instagram — "There are parts of Instagram that will never
  change. It will always remain a platform for creators…"

**Taken:** the one-sentence proposition, and case studies that open with a position rather than
a client name. **Rejected:** offices/time — there is one studio and no offices.

### Porto Rocha — https://portorocha.com/ (fetched)
- Almost no prose. The work is the page.
- **Every project is a verb phrase**: "Reviving an icon of independent film",
  "Reigniting the flame of the world's most popular dating app", "Making room for workplace
  reinvention", "Establishing MoMA PS1 as Your Place for experimental art and culture".

**Taken:** the verb-phrase thesis as the primary project label. This is the strongest single
device on any of the five sites and it is what VBRAND's portfolio now uses.

---

## 2. Specialist agencies (personal branding, social, growth)

### Kurogo — personal brand strategy for founders & CEOs
https://www.kurogo.co.uk/services/personal-brand-strategy (read)
- Explicit framework: **Promise** (who you help and what they achieve), **Proof** (why they
  should believe you), **Packaging** (what makes you or your method different).
- "Who it's for" is a list of **situations**, not demographics: "Exited founders moving into
  board, NED or advisory roles who feel overlooked despite their track record."
- "Strategy always comes first, because content without positioning is just noise."
- Process is staged and named: Position → Amplify → Convert.

**Taken:** Promise/Proof/Packaging as the backbone of VBRAND's *Personal Branding* service,
restated in original words; "who it's for" written as situations; a named, staged method.

### Fenam Digital — executive branding programme
https://www.fenamdigital.co.za/executive-branding-accelerator (read)
- Positions against the category: "This is not personal branding. This is signal architecture."
- Every session must produce a **tangible deliverable** — "You do not pay to sit in strategy
  conversations."
- The problem is named precisely: "Your internal authority has outgrown your external signal."

**Taken:** the deliverable-per-stage insistence, and naming the client's actual problem instead
of describing the service.

### Hoop Interactive / Fuel Online — social & growth services
https://hoopinteractive.com/services/digital-marketing/social-media-marketing/
https://fuelonline.com/digital-marketing/social-media-marketing/ (read)
- Service pages are built as: what it is → who it's for → sub-services with named deliverables →
  the metrics that are reported (reach, engagement rate, CTR, cost per lead, revenue, ROI).
- They publish sample dashboard numbers ("Engagement 8.7% +42%") as marketing proof.

**Taken:** the **what / who / deliverables / how it is measured** spec shape for each service.
**Rejected:** their headline numbers — VBRAND has no client data, so quoting figures like these
would be fabrication. VBRAND publishes the *definitions* of those metrics instead.

---

## 3. The one statistic on the site — verified

**The 95-5 rule.** Roughly 95% of a category's buyers are *not* in the market at any given time;
only about 5% are. Because most purchases are years apart, advertising works mainly by building
memory that is activated later, not by converting the people who see it today.

- Primary: **John Dawes, Ehrenberg-Bass Institute for Marketing Science, "Advertising
  effectiveness and the 95-5 rule: most B2B buyers are not in the market right now", May 2021.**
  https://ebims.emdev.au/advertising-effectiveness-and-the-95-5-rule-most-b2b-buyers-are-not-in-the-market-right-now/
- Co-published: LinkedIn **B2B Institute**, "The 95-5 Rule" —
  https://business.linkedin.com/advertise/resources/b2b-institute/b2b-research/trends/95-5-rule
- Trade press: **Marketing Week, 15 July 2021** — "Ehrenberg-Bass: 95% of B2B buyers are not in
  the market for your products" —
  https://www.marketingweek.com/ehrenberg-bass-linkedin-b2b-buyers/
- Source figures: companies change principal banks or law firms about every five years, so ~20%
  are in-market in a year and ~5% in a quarter.

**Caveat carried onto the site:** the paper itself says "the 95% figure is not meant to be a
precise rule… we're using it as a heuristic." The site therefore presents it as a heuristic with
attribution, never as a performance claim.

**No other statistics are used on the site.** Where a number would normally appear (results,
growth, ROI), VBRAND shows the measurement definition and says plainly that it has no verified
client results to publish yet.

---

## 4. Imagery — licensing

All photography is from **Unsplash** under the [Unsplash License](https://unsplash.com/license):
free for commercial and non-commercial use, no permission needed, attribution not required
(but provided). Files are downloaded and served locally — nothing is hotlinked — and each is
re-encoded to WebP at the size it is displayed. Photographer credits and the canonical photo
page for every file are in `/credits` on the site and in `research/image-credits.json`.

Deliberately **not** used: campaign imagery from any real agency or brand; stock images of
people presented as VBRAND clients; any image implying a client relationship that does not exist.

---

## 5. Content rules derived from the research

1. **A headline is a claim, not a label.** No "Our Services", no "About Us".
2. **Every service is an outcome plus one sentence of argument** (COLLINS), then what/who/
   deliverables/process (Hoop), in that order.
3. **Every project is a verb phrase** (Porto Rocha), with a stated objective and a list of what
   was actually made.
4. **"Who it's for" is written as situations** a reader recognises (Kurogo), never demographics.
5. **Proof must be real or absent.** No logos, awards, offices, team photos or client counts.
6. **Measurement is defined, not asserted.** Show how each metric is captured and what changes it.
7. **Less text, more information:** if a sentence could be deleted without losing a fact, delete it.
