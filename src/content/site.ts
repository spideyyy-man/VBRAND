export type ProjectLayout = 'packaging' | 'architectural' | 'editorial' | 'interface'

export type Project = {
  id: string
  name: string
  discipline: string
  sector: string
  year: string
  summary: string
  services: string[]
  /** The design argument, in the same order every case study reads. */
  chapters: { label: string; body: string }[]
  deliverables: string[]
  /** Never stated unless it actually happened. */
  outcome: { body: string; verified: boolean }
  note: string
  palette: { bg: string; fg: string; accent: string; muted: string }
  mark: string
  layout: ProjectLayout
  visualNotes: string[]
}

/**
 * Demonstration projects.
 *
 * Original concept pieces made for this portfolio. They are not client
 * engagements, no figure here is a result, and the case studies say so in
 * three places: the work header, the study itself, and the outcome block.
 */
export const PROJECTS: Project[] = [
  {
    id: 'northbound',
    name: 'NORTHBOUND',
    discipline: 'Identity + Packaging',
    sector: 'Specialty coffee',
    year: '2026',
    summary: 'A roaster built on provenance, given the language of a modern house.',
    services: ['Naming', 'Visual identity', 'Packaging system', 'Retail signage'],
    layout: 'packaging',
    chapters: [
      {
        label: 'The challenge',
        body: 'Exceptional product, no recognisable surface. Every bag was a different experiment, so nothing accumulated. Wholesale buyers could not describe the brand in one sentence and retail staff had no shorthand for the range.',
      },
      {
        label: 'The strategy',
        body: 'Own provenance as the organising idea. Origin stops being a footnote and becomes the structure: one grid, one hierarchy, one colour logic where the accent encodes roast level rather than decoration. New releases reinforce the silhouette instead of replacing it.',
      },
      {
        label: 'Creative direction',
        body: 'Bone paper, a single grotesque at one weight, burnt orange used as data. Photography is raking light on kraft and glass — texture you can almost feel through the shelf, no lifestyle staging, no latte foam.',
      },
      {
        label: 'The execution',
        body: 'A 14-SKU label grid that scales from 250 g to 1 kg without redrawing, a wholesale spec sheet the printers can work from, retail signage derived from the same grid, and a two-page guideline that a barista can follow.',
      },
    ],
    deliverables: ['Naming', 'Identity system', '14-SKU packaging grid', 'Retail signage', 'Wholesale spec', 'Guidelines'],
    outcome: {
      body: 'No verified commercial outcome — this is a concept direction built for portfolio presentation. The measurable claim is structural: the same grid produces every future SKU without new design decisions.',
      verified: false,
    },
    note: 'Concept direction. Not a client engagement.',
    palette: { bg: '#E9E3D7', fg: '#15120D', accent: '#B4552B', muted: '#8B7F6D' },
    mark: 'N',
    visualNotes: ['14 SKUs · 1 grid', 'Accent = roast level', '250 g → 1 kg'],
  },
  {
    id: 'atlasfold',
    name: 'ATLAS/FOLD',
    discipline: 'Founder brand + Website',
    sector: 'Architecture',
    year: '2025',
    summary: 'An architect who was invisible in her own practice, made the name.',
    services: ['Positioning', 'Personal identity', 'Website', 'Editorial system'],
    layout: 'architectural',
    chapters: [
      {
        label: 'The challenge',
        body: 'A studio winning work on portfolio alone. The founder had no public voice, so the practice could only be chosen for its buildings — never for the thinking behind them. Every pitch started from zero.',
      },
      {
        label: 'The strategy',
        body: 'Separate the practice from the person, then give the person an argument the practice cannot make. Three recurring ideas, each with a building attached as evidence, so the founder can be introduced in one sentence.',
      },
      {
        label: 'Creative direction',
        body: 'Monochrome, hairline rules, wide tracking, and photography of negative space — thresholds, reveals, the moments between rooms. The identity behaves like an architectural drawing set: precise, cool, nothing decorative.',
      },
      {
        label: 'The execution',
        body: 'A three-part narrative structure, a twelve-essay editorial calendar the founder can sustain, a website that puts writing before project thumbnails, and a one-page pitch sheet that replaces the folio deck.',
      },
    ],
    deliverables: ['Positioning', 'Personal identity', 'Website', 'Editorial system', 'Pitch sheet'],
    outcome: {
      body: 'No verified commercial outcome — concept direction only. What the system does provide is repeatability: the same three ideas carry a talk, a page and a cold introduction.',
      verified: false,
    },
    note: 'Concept direction. Not a client engagement.',
    palette: { bg: '#14161A', fg: '#F1F2F4', accent: '#8FA3B8', muted: '#7C838F' },
    mark: 'AF',
    visualNotes: ['3 ideas · 1 sentence', 'Drawing-set language', 'Writing before work'],
  },
  {
    id: 'luma',
    name: 'LUMA',
    discipline: 'Launch campaign',
    sector: 'Skincare',
    year: '2026',
    summary: 'One hero product, one claim, thirty assets that all say the same thing.',
    services: ['Campaign concept', 'Art direction', 'Launch film', 'Social system'],
    layout: 'editorial',
    chapters: [
      {
        label: 'The challenge',
        body: 'A single-SKU launch with a six-week window, in a category where competitors spend more and shout louder. The existing assets were a mood board — attractive, unrelated, impossible to sequence.',
      },
      {
        label: 'The strategy',
        body: 'Narrow to one sentence a stranger could repeat, then refuse every idea that does not support it. Restraint becomes the differentiator: the competitors demonstrate efficacy, LUMA demonstrates confidence.',
      },
      {
        label: 'Creative direction',
        body: 'Long lens, one light source, texture over gloss. Macro skin detail instead of retouched perfection, cream and sage instead of clinical white, one typeface at two sizes across every surface.',
      },
      {
        label: 'The execution',
        body: 'One shoot producing thirty assets across film, feed, packaging and a retail endcap — all cropped from the same three setups so the campaign holds together at any distance.',
      },
    ],
    deliverables: ['Campaign concept', 'Art direction', 'Launch film', '30-asset social system', 'Retail endcap'],
    outcome: {
      body: 'No verified commercial outcome — concept direction only. The asset count and the single-claim discipline are the point of the exercise, not a performance claim.',
      verified: false,
    },
    note: 'Concept direction. Not a client engagement.',
    palette: { bg: '#F1ECE7', fg: '#291F1B', accent: '#7E8F6E', muted: '#8C7F76' },
    mark: 'L',
    visualNotes: ['1 claim · 30 assets', '1 shoot · 3 setups', '6-week window'],
  },
  {
    id: 'signal',
    name: 'SIGNAL',
    discipline: 'Positioning + Digital',
    sector: 'Fintech',
    year: '2025',
    summary: 'A founder with a category-defining idea and no way to explain it.',
    services: ['Category position', 'Messaging', 'Website', 'Motion system'],
    layout: 'interface',
    chapters: [
      {
        label: 'The challenge',
        body: 'A technical product whose explanation changed with every room. Demos converted because the product was shown; the website did not, because it argued feature by feature instead of making one claim.',
      },
      {
        label: 'The strategy',
        body: 'Write the sentence the company had been avoiding, then build the site as an argument in four movements — problem, model, proof, invitation — instead of a feature list with screenshots.',
      },
      {
        label: 'Creative direction',
        body: 'The product interface is the hero image. Near-black surfaces, a single green signal colour, monospaced data, and motion that demonstrates the model rather than decorating the page.',
      },
      {
        label: 'The execution',
        body: 'A four-movement narrative, a set of interface stills generated from one design system, a motion vocabulary that shows state change, and a sales narrative that matches the site word for word.',
      },
    ],
    deliverables: ['Category position', 'Messaging framework', 'Website', 'Motion system', 'Sales narrative'],
    outcome: {
      body: 'No verified commercial outcome — concept direction only. The deliverable is consistency: one narrative that survives a pitch, a landing page and a cold introduction.',
      verified: false,
    },
    note: 'Concept direction. Not a client engagement.',
    palette: { bg: '#0D1210', fg: '#E4F5DA', accent: '#54C08A', muted: '#7F9487' },
    mark: 'S',
    visualNotes: ['4 movements', 'Interface as hero', '1 narrative · 3 surfaces'],
  },
]

export const SERVICES = [
  {
    key: 'personal-branding',
    label: 'Personal Branding',
    headline: 'Become the name in the room.',
    line: 'Founders, operators and creators turned into category-defining names.',
    outputs: ['Positioning narrative', 'Verbal identity', 'Visual system', 'Content engine'],
    cta: 'Discuss personal branding',
  },
  {
    key: 'brand-strategy',
    label: 'Brand Strategy',
    headline: 'Clarity before creativity.',
    line: 'The position, architecture and messaging that survive contact with the market.',
    outputs: ['Market mapping', 'Category position', 'Messaging pillars', 'Brand architecture'],
    cta: 'Discuss brand strategy',
  },
  {
    key: 'creative-direction',
    label: 'Creative Direction',
    headline: 'One eye, every surface.',
    line: 'A single visual argument carried from photography to packaging to the last social frame.',
    outputs: ['Art direction', 'Photography direction', 'Type & colour system', 'Campaign look'],
    cta: 'Discuss creative direction',
  },
  {
    key: 'content-production',
    label: 'Content Production',
    headline: 'Make the work worth stopping for.',
    line: 'Campaigns, editorial and film directed as one system, not a series of one-offs.',
    outputs: ['Campaign concepts', 'Editorial & film', 'Production', 'Social systems'],
    cta: 'Discuss content production',
  },
  {
    key: 'digital-presence',
    label: 'Digital Presence',
    headline: 'Built to be experienced.',
    line: 'Sites and product surfaces that carry the argument without a salesperson.',
    outputs: ['Web design & build', 'Product surfaces', 'Motion systems', 'Social identities'],
    cta: 'Discuss digital presence',
  },
  {
    key: 'marketing-growth',
    label: 'Marketing & Growth',
    headline: 'Measured, not assumed.',
    line: 'Audience, cadence and channel modelled before anything is published.',
    outputs: ['Audience model', 'Content cadence', 'Channel strategy', 'Reporting'],
    cta: 'Discuss marketing and growth',
  },
] as const

export const PROCESS = [
  {
    step: 'Diagnose',
    body: 'We read the market, the category and the current perception before proposing anything.',
    meta: 'Week 1',
  },
  {
    step: 'Define',
    body: 'One position, one sentence, one argument. Everything after this has to serve it.',
    meta: 'Week 1–2',
  },
  {
    step: 'Build',
    body: 'Identity, site, content and motion produced against the same brief.',
    meta: 'Week 2–6',
  },
  {
    step: 'Compound',
    body: 'Cadence, measurement and iteration so the brand keeps accruing value.',
    meta: 'Ongoing',
  },
] as const

export const ENGAGEMENTS = [
  {
    name: 'Sprint',
    price: '2–3 weeks',
    body: 'A single decision resolved properly — position, identity or launch surface.',
    items: ['One focus area', 'Strategy + design', 'Handover system'],
  },
  {
    name: 'Partnership',
    price: 'Monthly',
    body: 'The studio working as your brand and content function, on a standing cadence.',
    items: ['Strategy on call', 'Production', 'Monthly review'],
  },
  {
    name: 'Advisory',
    price: 'Ongoing',
    body: 'Direction and critique for teams that already build in-house.',
    items: ['Positioning review', 'Creative direction', 'Async feedback'],
  },
] as const

export const BUDGETS = ['Under $5k', '$5k – $15k', '$15k – $40k', '$40k+', 'Not sure yet'] as const

export const CONTACT_EMAIL = 'studio@vbrand.design'
