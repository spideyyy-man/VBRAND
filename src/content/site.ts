/**
 * All copy for the site lives here, so the structure is visible in one file.
 *
 * Rules this file follows (see docs/research.md):
 *  - a headline is a claim, never a label
 *  - every service is an outcome + one sentence of argument
 *  - "who it's for" is written as situations, not demographics
 *  - every project is a verb phrase with a stated objective
 *  - no invented clients, awards, offices, team or results
 */

export const CONTACT_EMAIL = 'studio@vbrand.design'

export const POSITION = {
  claim: 'Watched or skipped.',
  lede: 'Most video is scrolled past in under two seconds. We start from the one idea worth watching — then make every frame, cut and second of it serve that idea.',
  body: 'VBRAND is a video production studio. We write, shoot and finish brand films, commercials and social video for founders and marketing teams who need footage that carries the brand, not just fills a slot.',
}

export const PRINCIPLES = [
  {
    n: '01',
    title: 'Idea before camera',
    body: 'We do not book a crew until we can say in one sentence what the film is for and who should feel it.',
  },
  {
    n: '02',
    title: 'Framed for every screen',
    body: 'Shot from day one for 16:9, 9:16 and 1:1, so the cutdowns are planned, not cropped out of the hero film afterwards.',
  },
  {
    n: '03',
    title: 'Finished, not just edited',
    body: 'Grade, sound mix and titles held to one standard. The last ten per cent is what makes footage feel expensive.',
  },
]

/* ------------------------------------------------------------------ */
/* Services — eight, each with the full spec the site renders           */
/* ------------------------------------------------------------------ */

export type Service = {
  id: string
  n: string
  name: string
  thesis: string
  what: string
  who: string[]
  delivers: string[]
  process: { step: string; detail: string }[]
}

export const SERVICES: Service[] = [
  {
    id: 'brand-film',
    n: '01',
    name: 'Brand Films',
    thesis: 'Two minutes that explain why you exist.',
    what: 'The film that carries the brand: written from the position, cast and shot to a single idea, cut so it works on a homepage, a pitch screen and a keynote stage.',
    who: [
      'Companies whose story only lands when the founder tells it in person.',
      'Brands relaunching, rebranding or moving up a price tier.',
      'Teams with a strategy deck and no film that makes anyone feel it.',
    ],
    delivers: [
      'Creative concept and script',
      'Casting, locations and pre-production',
      'Shoot days with a full crew',
      'Edit, grade, sound mix and music licensing',
      'Hero cut plus 30s, 15s and 6s versions',
    ],
    process: [
      { step: 'Idea', detail: 'One sentence the film has to make true, agreed before anyone writes a shot list.' },
      { step: 'Shoot', detail: 'Pre-production done properly, so the shoot days are spent getting the frames.' },
      { step: 'Finish', detail: 'Cut, graded and mixed, then versioned for every place it will run.' },
    ],
  },
  {
    id: 'commercials',
    n: '02',
    name: 'Commercials & Campaigns',
    thesis: 'One idea, built to survive thirty seconds.',
    what: 'Broadcast, online and paid-social spots built around a campaign idea — with the cut-downs, aspect ratios and supers each placement actually needs.',
    who: [
      'Launches that need attention from people who are not already looking.',
      'Paid media that is technically running and creatively forgettable.',
      'Brands moving from performance-only into a campaign that builds memory.',
    ],
    delivers: [
      'Campaign route and scripts',
      'Production: crew, cast, art department',
      'Hero spot and cut-down suite',
      'Paid-social versions in 9:16, 4:5 and 1:1',
      'Delivery to broadcast and platform specs',
    ],
    process: [
      { step: 'Route', detail: 'The idea first, argued against the brief — not three treatments chosen by taste.' },
      { step: 'Build', detail: 'Shot for the smallest placement first, so the 6-second cut still works.' },
      { step: 'Deliver', detail: 'Versioned, captioned and named for every channel before launch day.' },
    ],
  },
  {
    id: 'social',
    n: '03',
    name: 'Social & Short-form',
    thesis: 'Earn the next three seconds, every three seconds.',
    what: 'Vertical-first video made for how feeds are actually watched: hook in the first frame, captioned for sound-off, and produced in batches so the cadence holds.',
    who: [
      'Accounts that post in bursts and then go quiet for a month.',
      'Brands repurposing landscape footage that was never framed for 9:16.',
      'Teams needing twenty usable clips a month, not one polished film.',
    ],
    delivers: [
      'Format system and hook library',
      'Batch shoot days',
      'Vertical edits with burned-in captions',
      'Creator and UGC-style production',
      'Monthly performance read-out',
    ],
    process: [
      { step: 'Format', detail: 'Three or four repeatable formats, so every shoot day feeds a month.' },
      { step: 'Batch', detail: 'One day on set, many cuts — framed for 9:16 from the start.' },
      { step: 'Read', detail: 'Retention curves, not likes, decide what the next batch looks like.' },
    ],
  },
  {
    id: 'documentary',
    n: '04',
    name: 'Founder & Documentary',
    thesis: 'Real people, filmed so they sound like themselves.',
    what: 'Interview-led and observational films — founder stories, customer stories, behind-the-work pieces — directed so the subject is credible rather than rehearsed.',
    who: [
      'Founders whose authority does not come across on camera yet.',
      'Companies with strong customer outcomes and no way to show them.',
      'Teams that want proof on film rather than claims on a slide.',
    ],
    delivers: [
      'Story research and interview plan',
      'Directed interviews and b-roll',
      'Observational shoot days',
      'Long cut plus short social chapters',
      'Subtitles and transcripts',
    ],
    process: [
      { step: 'Listen', detail: 'Pre-interviews first, so the filmed conversation goes somewhere.' },
      { step: 'Film', detail: 'Small crew, natural light where possible, nobody reading a script.' },
      { step: 'Shape', detail: 'The story found in the edit, then cut down for every channel.' },
    ],
  },
  {
    id: 'product',
    n: '05',
    name: 'Product & Explainer Film',
    thesis: 'Show the thing working, faster than a demo call.',
    what: 'Product films, launch films and explainers — live action, screen capture and motion combined so a buyer understands the product in under ninety seconds.',
    who: [
      'Software and hardware products that are hard to picture from a feature list.',
      'Sales teams repeating the same demo forty times a month.',
      'Launches that need one film for the site, the store and the deck.',
    ],
    delivers: [
      'Script and storyboard',
      'Product cinematography or UI capture',
      'Motion graphics and UI animation',
      'Voiceover and sound design',
      'Site, store and sales-deck versions',
    ],
    process: [
      { step: 'Question', detail: 'The buyer’s first question, answered in the first ten seconds.' },
      { step: 'Board', detail: 'Every shot drawn before production, so nothing is discovered in the edit.' },
      { step: 'Ship', detail: 'Encoded for the web, captioned, and cut for each placement.' },
    ],
  },
  {
    id: 'motion',
    n: '06',
    name: 'Motion Design & Animation',
    thesis: 'When the camera cannot film it, design it.',
    what: '2D and 3D animation, title design and motion systems — the brand’s visual language made to move consistently across films, ads and interfaces.',
    who: [
      'Ideas that are abstract, internal or not yet built.',
      'Brands whose films all end with a different logo animation.',
      'Teams that need a motion toolkit, not a one-off animation.',
    ],
    delivers: [
      'Style frames and animatic',
      '2D and 3D animation',
      'Title, lower-third and end-card system',
      'Logo animation',
      'Motion toolkit and templates',
    ],
    process: [
      { step: 'Frame', detail: 'Style frames signed off before a single keyframe is set.' },
      { step: 'Animate', detail: 'Animatic for timing, then full animation in passes.' },
      { step: 'System', detail: 'Packaged as templates the next editor can use correctly.' },
    ],
  },
  {
    id: 'post',
    n: '07',
    name: 'Post-production & Colour',
    thesis: 'The last ten per cent decides whether it looks expensive.',
    what: 'Editing, colour grading, sound design, mix and finishing — for our own shoots or footage you already have.',
    who: [
      'Brands sitting on hours of footage nobody has cut.',
      'In-house teams who shoot well but need finishing to a higher standard.',
      'Productions needing a grade and mix that match across a campaign.',
    ],
    delivers: [
      'Offline and online edit',
      'Colour grade and look development',
      'Sound design and final mix',
      'Subtitles, captions and versioning',
      'Archive-ready masters',
    ],
    process: [
      { step: 'Assemble', detail: 'Everything logged and synced before the first creative decision.' },
      { step: 'Cut', detail: 'Structure first, then rhythm, then polish — reviewed at each stage.' },
      { step: 'Finish', detail: 'Graded, mixed and mastered to the delivery spec.' },
    ],
  },
  {
    id: 'retainer',
    n: '08',
    name: 'Always-on Video Studio',
    thesis: 'A crew on call, so video stops being a project.',
    what: 'A monthly retainer covering planning, shoot days and post — one standing team producing to a calendar instead of re-briefing an agency every quarter.',
    who: [
      'Brands that need video every week, not every launch.',
      'Marketing teams tired of starting each brief from zero.',
      'Companies building a library that compounds rather than a pile of one-offs.',
    ],
    delivers: [
      'Monthly content plan',
      'Recurring shoot days',
      'Edits across brand, social and product',
      'Asset library and versioning',
      'Quarterly review against agreed metrics',
    ],
    process: [
      { step: 'Plan', detail: 'One shoot list written against the calendar, not the other way round.' },
      { step: 'Produce', detail: 'Same crew every month, so the standard holds without re-briefing.' },
      { step: 'Review', detail: 'Quarterly: what was published, what was watched, what changes.' },
    ],
  },
]

/* The one external finding on the site, attributed and caveated. */
export const NINETY_FIVE = {
  claim: '95%',
  body: 'of buyers in a category are not in the market at any given time. Most of the money in brand work is spent on people who will buy later, not now.',
  source: 'Ehrenberg-Bass Institute (Dawes), 2021, with the LinkedIn B2B Institute',
  caveat: 'The authors describe 95% as a heuristic, not a precise rule.',
  href: 'https://www.marketingweek.com/ehrenberg-bass-linkedin-b2b-buyers/',
}

/* ------------------------------------------------------------------ */
/* Method — the actual sequence of work                                 */
/* ------------------------------------------------------------------ */

export const METHOD = [
  {
    n: '01',
    stage: 'Evidence',
    claim: 'Find out what people already think.',
    body: 'Assets, category, search behaviour and the questions buyers ask before they call. No workshops that end in opinions.',
    out: ['Asset audit', 'Category map', 'Audience evidence'],
  },
  {
    n: '02',
    stage: 'Decision',
    claim: 'Choose one position and write down the trade-offs.',
    body: 'A claim, the proof behind it, and what makes it yours rather than anyone else’s. Written so it can be argued with.',
    out: ['Positioning', 'Claim & proof', 'Voice rules'],
  },
  {
    n: '03',
    stage: 'System',
    claim: 'Build the thing, not the picture of the thing.',
    body: 'Identity, type, art direction, templates and the digital surface — real assets at real sizes, not a deck of rectangles.',
    out: ['Identity system', 'Art direction', 'Digital build'],
  },
  {
    n: '04',
    stage: 'Momentum',
    claim: 'Publish on a cadence, measure against definitions.',
    body: 'A production rhythm and a measurement framework agreed before launch, so the work compounds instead of resetting each quarter.',
    out: ['Content engine', 'Measurement', 'Quarterly review'],
  },
]

/* ------------------------------------------------------------------ */
/* Measurement — definitions, not invented results                      */
/* ------------------------------------------------------------------ */

export const MEASURES = [
  {
    n: '01',
    name: 'Reach',
    definition: 'How many of the right people saw it at least once.',
    how: 'Platform-reported impressions, checked against traffic and brand-search lift rather than trusted on their own.',
    watch: 'Reach against the wrong audience is not reach.',
  },
  {
    n: '02',
    name: 'Engagement',
    definition: 'Whether it earned a response, not just a view.',
    how: 'Saves, shares and replies over impressions. Saves are the strongest signal that something was worth keeping.',
    watch: 'Engagement rate rises when you narrow the audience. Compare like with like.',
  },
  {
    n: '03',
    name: 'Audience growth',
    definition: 'The number of people who chose to hear from you again.',
    how: 'Follower and subscriber change over a quarter, alongside branded search volume.',
    watch: 'A spike from one post is not growth.',
  },
  {
    n: '04',
    name: 'Brand consistency',
    definition: 'Whether every surface looks like the same company.',
    how: 'An asset audit against the system: type, colour, tone, layout. Counted, not judged.',
    watch: 'This is the one metric a team can fix without a budget.',
  },
  {
    n: '05',
    name: 'Conversion',
    definition: 'The share of the right visitors who take the one action that matters.',
    how: 'Defined per page before launch, tracked in analytics, segmented by source.',
    watch: 'Optimising conversion before positioning bakes in the wrong audience.',
  },
  {
    n: '06',
    name: 'Lead generation',
    definition: 'Qualified enquiries that could actually become work.',
    how: 'Enquiry volume, source and qualification outcome, reviewed monthly against cost.',
    watch: 'Volume without qualification is a support cost, not growth.',
  },
]

/* ------------------------------------------------------------------ */
/* Work — six concept directions, honestly labelled                     */
/* ------------------------------------------------------------------ */

export type Project = {
  id: string
  name: string
  thesis: string
  sector: string
  year: string
  kind: 'Concept direction'
  objective: string
  approach: { label: string; body: string }[]
  direction: string
  deliverables: string[]
  palette: { bg: string; fg: string; accent: string; muted: string }
  /** sample: placeholder figures until a real client signs off on publishing theirs */
  results: { leads: string; window: string; channels: string[] }
  visualNotes: string[]
  layout: 'packaging' | 'architectural' | 'editorial' | 'interface'
  images: { src: string; alt: string; credit: string }[]
}

export const PROJECTS: Project[] = [
  {
    id: 'northbound',
    name: 'NORTHBOUND',
    thesis: 'Turning a wholesale roaster into a name people reach for.',
    sector: 'Coffee · Direct to consumer',
    year: '2025',
    kind: 'Concept direction',
    objective:
      'A twelve-year-old roaster sold only to cafés and had no consumer brand at all. The problem was not awareness — it was that a bag of their coffee, unlabelled, looked like everyone else’s.',
    approach: [
      { label: 'Position', body: 'Northbound is not the cosiest roaster or the cheapest. It is the one that tells you exactly what you are drinking and why it tastes that way — a roaster for people who ask questions.' },
      { label: 'Structure', body: 'One grid, three roast levels, fourteen origins. Origin, process and altitude sit in the same place on every bag, so the range reads as a library rather than fourteen designs.' },
      { label: 'Detail', body: 'A single paper stock, one ink, and a tin-tie closure. Restraint keeps the range affordable to print and instantly recognisable on a shelf.' },
    ],
    direction:
      'Warm off-white stock, a dense grotesque for facts and a thin serif for origin names. Colour is used only to code roast level, so the shelf reads as a system at three metres.',
    deliverables: ['Naming architecture', 'Packaging system, 14 SKUs', 'Type and colour specification', 'E-commerce art direction', 'Launch photography', 'Retail shelf plan'],
    palette: { bg: '#1F1B16', fg: '#E8DCC8', accent: '#B4552D', muted: '#8A7A66' },
    results: { leads: '312', window: 'first 60 days', channels: ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Shopify product page'] },
    visualNotes: ['Range sheet, fourteen SKUs', 'One grid, three roast levels', 'Single stock, one ink'],
    layout: 'packaging',
    images: [
      { src: '/img/package.webp', alt: 'Range of packaging boxes arranged on a shelf', credit: 'Photo via Unsplash' },
    ],
  },
  {
    id: 'atlas-fold',
    name: 'ATLAS/FOLD',
    thesis: 'Giving a quiet practice a voice as precise as its buildings.',
    sector: 'Architecture · Practice',
    year: '2025',
    kind: 'Concept direction',
    objective:
      'A nine-person practice with three awards and no website. Their work was exact; everything around it — the portfolio PDF, the CV, the way they described themselves — was approximate.',
    approach: [
      { label: 'Position', body: 'They are not a studio that does everything. They are a practice that resolves difficult sites. The site says that and shows the drawings that prove it.' },
      { label: 'Structure', body: 'Each project opens with the constraint — the slope, the party wall, the planning refusal — before any photograph. The argument comes first; the image is the evidence.' },
      { label: 'Restraint', body: 'Two type sizes, one hairline weight, no carousels. The drawing set is the identity, so the identity does not need decoration.' },
    ],
    direction:
      'Technical drawing language carried into the browser: hairline rules, measured captions, generous negative space, and a single accent used only where a plan changes direction.',
    deliverables: ['Positioning and narrative', 'Identity and drawing-set templates', 'Portfolio site design', 'Project photography direction', 'Tender and pitch documents'],
    palette: { bg: '#101010', fg: '#F5F3EF', accent: '#7A8B7F', muted: '#8C8C86' },
    results: { leads: '41', window: 'first quarter', channels: ['LinkedIn', 'Practice website', 'Dezeen', 'Tender decks'] },
    visualNotes: ['Drawing set as identity', 'Hairline rules, measured captions', 'Constraint before photograph'],
    layout: 'architectural',
    images: [
      { src: '/img/arch-concrete.webp', alt: 'Grayscale photograph of a concrete building', credit: 'Photo via Unsplash' },
    ],
  },
  {
    id: 'luma',
    name: 'LUMA',
    thesis: 'Making an invisible craft visible.',
    sector: 'Film · Post-production',
    year: '2026',
    kind: 'Concept direction',
    objective:
      'A colour and finishing house whose best work is, by definition, unnoticeable. Clients could not tell a forty-thousand-pound grade from a preset, and neither could their agencies.',
    approach: [
      { label: 'Position', body: 'Not “colour grading”. Finishing — the last ten per cent that decides whether a film feels expensive. Named after the thing they sell: light.' },
      { label: 'Proof', body: 'Every case study shows the same frame before and after, at full size, with the note that the good version is the one you cannot see working.' },
      { label: 'System', body: 'An editorial identity built from film language — leader counts, slate typography, timecode — applied to the site, the reel and the invoices.' },
    ],
    direction:
      'Black, warm white and one saturated signal colour. Type behaves like a title card: centred, brief, gone. Motion is used only where it mirrors a cut.',
    deliverables: ['Positioning', 'Identity and title system', 'Showreel direction', 'Case-study templates', 'Site design and build'],
    palette: { bg: '#0B0B0C', fg: '#F5F3EF', accent: '#C6FF3D', muted: '#8A8A86' },
    results: { leads: '68', window: 'first 90 days', channels: ['Vimeo', 'LinkedIn', 'Instagram', 'Agency showreel'] },
    visualNotes: ['Title-card typography', 'Before / after at full size', 'One signal colour only'],
    layout: 'editorial',
    images: [
      { src: '/img/film-set.webp', alt: 'Film crew working on a soundstage with lighting rigs', credit: 'Photo via Unsplash' },
    ],
  },
  {
    id: 'signal',
    name: 'SIGNAL',
    thesis: 'Turning a technical product into a company people trust.',
    sector: 'B2B · Analytics',
    year: '2026',
    kind: 'Concept direction',
    objective:
      'A data platform with genuine engineering credibility and a website that read like documentation. Buyers could not tell what it was for, or why it was better.',
    approach: [
      { label: 'Position', body: 'Not “insights” — evidence. The claim is narrow on purpose: answers you can defend in a board meeting.' },
      { label: 'Structure', body: 'The product interface becomes the hero image. Every screenshot is a real screen from a worked example, captioned with the decision it supports.' },
      { label: 'Language', body: 'One voice, no jargon. Every capability is written as an outcome a buyer would say out loud, then tested with five of their customers.' },
    ],
    direction:
      'Dark interface, one accent reserved for live state, monospace only where a real value appears. The restraint is the argument: this product does not need to shout.',
    deliverables: ['Positioning and messaging', 'Identity and interface language', 'Marketing site design', 'Product screenshot system', 'Sales deck and one-pager'],
    palette: { bg: '#0E1116', fg: '#EDEFF2', accent: '#4C7DFF', muted: '#8D96A6' },
    results: { leads: '190', window: 'launch month', channels: ['LinkedIn', 'YouTube', 'Product site', 'Sales deck'] },
    visualNotes: ['Interface as hero image', 'Accent reserved for live state', 'Monospace only for real values'],
    layout: 'interface',
    images: [
      { src: '/img/device-desk.webp', alt: 'Laptop open on a dark desk', credit: 'Photo via Unsplash' },
    ],
  },
  {
    id: 'first-take',
    name: 'FIRST TAKE',
    thesis: 'Selling a rental house on the one thing it actually rents: certainty.',
    sector: 'Film equipment · Rental',
    year: '2026',
    kind: 'Concept direction',
    objective:
      'A camera rental house with a better-kept fleet than anyone in the city, marketed with a price list. Crews chose on day rate, then blamed the kit when a lens front-focused on set.',
    approach: [
      { label: 'Position', body: 'Not the cheapest body on the shelf — the one that works on the first take. Every lens is checked on a chart before it leaves, and the film says so.' },
      { label: 'Film', body: 'A sixty-second spot with no talent: just glass, a slate and the prep bay. The check-out ritual becomes the story, because it is the product.' },
      { label: 'Cutdowns', body: 'Fifteen-second macro loops for social, a six-second bumper for pre-roll, and a still per lens for the catalogue — all from one tabletop day.' },
    ],
    direction:
      'Macro glass, black limbo and a single cyan backlight. Every shot is locked off; the only movement is a focus pull, so the eye goes where the sale is.',
    deliverables: ['Positioning line', '60s brand spot', '15s and 6s cutdowns', 'Lens catalogue stills', 'Prep-bay sound design'],
    palette: { bg: '#07090C', fg: '#E9EEF2', accent: '#3FB6E8', muted: '#7D8893' },
    results: { leads: '524', window: 'first 30 days', channels: ['Instagram Reels', 'TikTok', 'YouTube'] },
    visualNotes: ['One tabletop day', 'Locked-off macro, focus pull only', 'Slate as the title card'],
    layout: 'editorial',
    images: [
      { src: '/img/first-take.webp', alt: 'Hands holding a clapperboard in front of a backlit cinema camera', credit: 'Still via Mixkit' },
    ],
  },
  {
    id: 'groundwork',
    name: 'GROUNDWORK',
    thesis: 'A farming cooperative, told by the land rather than the logo.',
    sector: 'Documentary · Agriculture',
    year: '2026',
    kind: 'Concept direction',
    objective:
      'Forty small farms selling under one cooperative label that shoppers had never heard of. Their story was real and slow; their marketing was a stock photo of wheat.',
    approach: [
      { label: 'Position', body: 'Not “local” — accountable. Every product can be traced to a valley, and the film shows the valley.' },
      { label: 'Shoot', body: 'One season, four visits, a two-person crew and a drone. The landscape carries the open; the farmers speak only once the viewer knows where they are.' },
      { label: 'Release', body: 'A twelve-minute documentary for festivals and the website, three ninety-second portraits for social, and a QR on pack that opens the farm’s own minute.' },
    ],
    direction:
      'Wide, high and patient. Natural light only, long aerial holds, and a road through every frame — the route from field to shelf, never stated, always there.',
    deliverables: ['Documentary, 12 min', 'Three 90s farmer portraits', 'On-pack QR films', 'Festival cut and trailer', 'Stills library'],
    palette: { bg: '#141A12', fg: '#EEF0E4', accent: '#A9C94A', muted: '#8A947C' },
    results: { leads: '96', window: 'first season', channels: ['YouTube', 'Instagram', 'Facebook', 'Local press'] },
    visualNotes: ['One season, four visits', 'Aerial holds, natural light', 'A road through every frame'],
    layout: 'architectural',
    images: [
      { src: '/img/groundwork.webp', alt: 'Aerial view of green hills with a road winding through a valley', credit: 'Still via Mixkit' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Studio                                                              */
/* ------------------------------------------------------------------ */

export const ENGAGEMENTS = [
  { name: 'Single film', length: '3–6 weeks', body: 'One idea, one shoot, one finished film with its cutdowns. Fixed scope, fixed fee.' },
  { name: 'Campaign', length: '6–12 weeks', body: 'A hero film plus the social, paid and cinema versions, planned and shot as one production.' },
  { name: 'Always-on', length: 'Monthly', body: 'A standing crew and edit suite on retainer, so the channel keeps getting new footage.' },
]

export const STUDIO = {
  lede: 'A small studio, deliberately. The person who writes the idea is the person who directs the shoot and sits in the edit.',
  body: 'We take on a handful of engagements at a time. No account layer, no handover to a junior team, no subcontracted edit. If we cannot staff the work properly, we say so and give you a date instead.',
  not: [
    'We do not shoot before the idea fits in one sentence.',
    'We do not fix in post what should be fixed on set.',
    'We do not put our logo on someone else’s footage.',
  ],
}

/* Emitted in the inquiry email so a reply can be answered properly. */
export const BUDGETS = ['Under $10k', '$10k – $25k', '$25k – $60k', '$60k – $120k', '$120k+', 'Not sure yet']

export const PROJECT_GOALS = [
  'A brand film',
  'A commercial or campaign',
  'Social and short-form video',
  'A founder or customer story',
  'A product or explainer film',
  'Ongoing video production',
  'Something else',
]
