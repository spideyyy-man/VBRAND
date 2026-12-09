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
  claim: 'Distinct or invisible.',
  lede: 'Most brands are remembered for one thing at best. We build the one thing — then make every surface, sentence and second of it agree.',
  body: 'VBRAND is a brand and creative studio. We work with founders, executives and marketing teams whose reputation has outgrown how they are seen, and who need the outside to catch up with the inside.',
}

export const PRINCIPLES = [
  {
    n: '01',
    title: 'Position before production',
    body: 'Content without a position is just noise. We refuse to make a deck, a shoot or a website until we can say who it is for and why they should believe it.',
  },
  {
    n: '02',
    title: 'One system, every surface',
    body: 'A brand is not a logo. It is the same decision made again at every scale — from a business card to a paid social frame to the first five seconds of a homepage.',
  },
  {
    n: '03',
    title: 'Measured, not asserted',
    body: 'We publish how we measure and what we cannot claim. If a number cannot be sourced, it does not go on the page.',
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
    id: 'personal-branding',
    n: '01',
    name: 'Personal Branding',
    thesis: 'Be recognised for what you are actually good at.',
    what: 'We build the public version of a person: the claim, the proof, the words and the images that make someone findable and credible in their own market.',
    who: [
      'Founders running more than one venture who do not know which one to lead with.',
      'Executives whose internal authority has outgrown their external signal.',
      'Consultants whose offer sounds the same as the five people next to them.',
    ],
    delivers: [
      'Positioning statement and authority territory',
      'Narrative: bio, speaker copy, boilerplate',
      'Portrait and presence direction',
      'LinkedIn profile and content architecture',
      'Personal site or one-page presence',
    ],
    process: [
      { step: 'Extract', detail: 'Two sessions: what you have done, what you want to be known for, what you will not do.' },
      { step: 'Position', detail: 'One claim, three proofs, a territory you can defend for years.' },
      { step: 'Package', detail: 'Words, images and presence built so the first impression matches the record.' },
    ],
  },
  {
    id: 'brand-strategy',
    n: '02',
    name: 'Brand Strategy',
    thesis: 'Decide what you stand for before you say it louder.',
    what: 'Research, positioning and an argument strong enough to say no to the wrong work. The document that makes every later decision cheaper.',
    who: [
      'Companies with good products and a vague story.',
      'Teams re-entering a market or moving up a price tier.',
      'Leadership that cannot agree on what the brand is for.',
    ],
    delivers: [
      'Audience, competitor and category audit',
      'Positioning: claim, proof and distinction',
      'Messaging hierarchy and tone of voice',
      'Naming and architecture, where needed',
      'Brand platform document the team can run',
    ],
    process: [
      { step: 'Evidence', detail: 'Audit of assets, category and the questions your buyers actually ask.' },
      { step: 'Decision', detail: 'One position, argued, with the trade-offs written down.' },
      { step: 'System', detail: 'Hierarchy and voice rules that survive contact with a marketing team.' },
    ],
  },
  {
    id: 'creative-direction',
    n: '03',
    name: 'Creative Direction',
    thesis: 'One standard, applied to everything.',
    what: 'The art direction that holds a brand together across photography, typography, layout and motion — set once, documented, and enforced.',
    who: [
      'Brands whose output looks like it came from five different companies.',
      'Teams briefing photographers, studios and freelancers without a reference.',
      'Companies about to spend on media and needing the assets to earn it.',
    ],
    delivers: [
      'Art direction and reference system',
      'Type, colour, grid and image rules',
      'Shoot and campaign direction',
      'Motion and interaction principles',
      'Asset library and usage guide',
    ],
    process: [
      { step: 'Set', detail: 'Three directions argued against the position, not against taste.' },
      { step: 'Prove', detail: 'We build the real thing — a spread, a set of ads, a page — not a mood board.' },
      { step: 'Document', detail: 'Rules short enough that a busy team actually follows them.' },
    ],
  },
  {
    id: 'content-production',
    n: '04',
    name: 'Content Production',
    thesis: 'A studio that can ship weekly.',
    what: 'Photography, film, editorial and design produced to a system, on a cadence — so the feed, the site and the sales deck stay fed with work worth publishing.',
    who: [
      'Teams with a strategy and nothing in the folder.',
      'Brands producing content themselves and unhappy with the standard.',
      'Launches that need forty assets, not one hero image.',
    ],
    delivers: [
      'Photography and film production',
      'Editorial and long-form writing',
      'Campaign and social asset sets',
      'Repurposing system for one shoot into many cuts',
      'Production calendar and asset handling',
    ],
    process: [
      { step: 'Plan', detail: 'One shoot list written against the content calendar, not the other way round.' },
      { step: 'Shoot', detail: 'Production direction on set, so the frames arrive usable.' },
      { step: 'Ship', detail: 'Delivered in the formats each channel needs, named and versioned.' },
    ],
  },
  {
    id: 'social-media',
    n: '05',
    name: 'Social Media Management',
    thesis: 'Show up consistently, not occasionally.',
    what: 'Strategy, publishing and community for the channels that matter, with a content system behind it so consistency does not depend on someone remembering.',
    who: [
      'Accounts that post in bursts and then go quiet for a month.',
      'Executives who need a presence without becoming a content creator.',
      'Teams with reach but no clear next step for the people who arrive.',
    ],
    delivers: [
      'Channel roles and content pillars',
      'Monthly calendar and publishing cadence',
      'Short-form video and carousel production',
      'Community and comment management',
      'Monthly reporting against defined metrics',
    ],
    process: [
      { step: 'Focus', detail: 'Two channels done properly beat five done badly.' },
      { step: 'System', detail: 'Pillars, formats and a repeatable production loop.' },
      { step: 'Review', detail: 'Monthly: what was published, what moved, what changes.' },
    ],
  },
  {
    id: 'digital-presence',
    n: '06',
    name: 'Digital Presence',
    thesis: 'Make the first click feel like you.',
    what: 'The website and digital surfaces where the brand is actually judged — designed, written and built so the experience matches the claim.',
    who: [
      'Sites that undersell a strong business.',
      'Companies whose brand stops at the homepage.',
      'Launches that need a place to send the traffic.',
    ],
    delivers: [
      'Site architecture and page design',
      'Copy and interface writing',
      'Front-end build, responsive and accessible',
      'Performance and SEO foundations',
      'Handover documentation',
    ],
    process: [
      { step: 'Structure', detail: 'What each page has to prove, before any layout exists.' },
      { step: 'Design', detail: 'Composed in the browser at real sizes, with real content.' },
      { step: 'Build', detail: 'Accessible, fast, and handed over so it can be maintained.' },
    ],
  },
  {
    id: 'campaigns',
    n: '07',
    name: 'Campaign Development',
    thesis: 'One idea, built to travel.',
    what: 'A campaign concept with the assets and the distribution plan to reach the people it was made for — and a reason to be remembered after it ends.',
    who: [
      'Launches that need attention from people who are not already looking.',
      'Brands entering a new market with no recognition there.',
      'Companies whose paid media is technically running and creatively flat.',
    ],
    delivers: [
      'Campaign idea and route',
      'Channel plan and asset list',
      'Key visuals, film and social cuts',
      'Landing experience',
      'Measurement plan agreed before launch',
    ],
    process: [
      { step: 'Argument', detail: 'The one thing the campaign has to make true in the mind of the audience.' },
      { step: 'Execution', detail: 'Built for the smallest placement first, then scaled up.' },
      { step: 'Measure', detail: 'Baselines and definitions agreed before anything ships.' },
    ],
  },
  {
    id: 'growth',
    n: '08',
    name: 'Growth Strategy',
    thesis: 'Build memory for the 95% who are not buying yet.',
    what: 'A growth plan that treats brand and demand as one system: what to build now for recognition, and what to turn on when people are in-market.',
    who: [
      'Teams being pushed to justify everything on last-click performance.',
      'Businesses buying attention without building recognition.',
      'Companies that need a defensible plan for the next four quarters.',
    ],
    delivers: [
      'Market and mental-availability review',
      'Brand and demand budget logic',
      'Channel roles and message testing',
      'Measurement framework and baselines',
      'Quarterly roadmap with decision points',
    ],
    process: [
      { step: 'Baseline', detail: 'What is measured today, and what cannot be measured yet.' },
      { step: 'Split', detail: 'A defensible division between building memory and capturing demand.' },
      { step: 'Iterate', detail: 'Quarterly, against the framework — not monthly against noise.' },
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
/* Work — four concept directions, honestly labelled                    */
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
    visualNotes: ['Interface as hero image', 'Accent reserved for live state', 'Monospace only for real values'],
    layout: 'interface',
    images: [
      { src: '/img/device-desk.webp', alt: 'Laptop open on a dark desk', credit: 'Photo via Unsplash' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Studio                                                              */
/* ------------------------------------------------------------------ */

export const ENGAGEMENTS = [
  { name: 'Sprint', length: '2–4 weeks', body: 'One question answered: a position, a name, a direction. Fixed scope, fixed fee.' },
  { name: 'Build', length: '6–12 weeks', body: 'A complete system — strategy through identity and the digital surface — delivered with documentation.' },
  { name: 'Partner', length: 'Monthly', body: 'Ongoing direction and production on a retainer, so the work keeps shipping after launch.' },
]

export const STUDIO = {
  lede: 'A small studio, deliberately. The person who argues the position is the person who directs the shoot and reviews the build.',
  body: 'We take on a handful of engagements at a time. No account layer, no handover to a junior team, no subcontracted strategy. If we cannot staff the work properly, we say so and give you a date instead.',
  not: [
    'We do not run open-ended discovery with no deliverable.',
    'We do not present three options and let you pick.',
    'We do not put a logo on someone else’s case study.',
  ],
}

/* Emitted in the inquiry email so a reply can be answered properly. */
export const BUDGETS = ['Under $10k', '$10k – $25k', '$25k – $60k', '$60k – $120k', '$120k+', 'Not sure yet']

export const PROJECT_GOALS = [
  'Reposition an existing brand',
  'Launch something new',
  'Fix an inconsistent identity',
  'Build personal or executive presence',
  'Produce content consistently',
  'Grow reach and recognition',
  'Something else',
]
