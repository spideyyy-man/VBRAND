export type Project = {
  id: string
  name: string
  discipline: string
  sector: string
  year: string
  summary: string
  services: string[]
  challenge: string
  approach: string
  outcome: string
  note: string
  palette: { bg: string; fg: string; accent: string }
  mark: string
}

/**
 * Demonstration projects.
 *
 * These are original concept pieces created for this site's portfolio
 * presentation. They are not client engagements and no performance claim here
 * is a real result — the interface states this next to the work.
 */
export const PROJECTS: Project[] = [
  {
    id: 'northbound',
    name: 'NORTHBOUND',
    discipline: 'Identity + Packaging',
    sector: 'Specialty coffee',
    year: '2026',
    summary: 'A roaster built on provenance, given the language of a modern house.',
    services: ['Naming', 'Visual identity', 'Packaging', 'Retail system'],
    challenge:
      'A roaster with exceptional product and no recognisable surface. Every bag was a different experiment and nothing accumulated.',
    approach:
      'One grid, one type hierarchy, one colour logic tied to origin. Packaging became a repeating system where only the roast data changes — so every new release strengthens the same silhouette.',
    outcome:
      'A brand that reads at three metres on a shelf and at three centimetres in the hand. The system extends to shop signage, labels and wholesale specs without new design decisions.',
    note: 'Concept direction. Not a client engagement.',
    palette: { bg: '#E9E3D7', fg: '#15120D', accent: '#B4552B' },
    mark: 'N',
  },
  {
    id: 'atlasfold',
    name: 'ATLAS/FOLD',
    discipline: 'Founder brand + Website',
    sector: 'Architecture',
    year: '2025',
    summary: 'An architect who was invisible in her own practice, made the name.',
    services: ['Positioning', 'Personal identity', 'Website', 'Editorial'],
    challenge:
      'A studio winning work on portfolio alone. The founder had no public voice, and the practice had no way to be chosen for who was behind it.',
    approach:
      'We separated the practice from the person and gave the person an argument. A restrained typographic identity, a three-part narrative, and a site that puts the thinking before the projects.',
    outcome:
      'A founder who can be introduced in one sentence and a website that carries the argument when she is not in the room.',
    note: 'Concept direction. Not a client engagement.',
    palette: { bg: '#14161A', fg: '#F1F2F4', accent: '#8FA3B8' },
    mark: 'AF',
  },
  {
    id: 'luma',
    name: 'LUMA',
    discipline: 'Launch campaign',
    sector: 'Skincare',
    year: '2026',
    summary: 'One hero product, one claim, thirty assets that all say the same thing.',
    services: ['Campaign concept', 'Art direction', 'Social system', 'Launch film'],
    challenge:
      'A single-SKU launch with a short window and a category full of louder competitors spending more.',
    approach:
      'We narrowed the claim to one sentence and built an art direction around restraint — long lens, one light, texture over gloss. Every asset is the same idea at a different distance.',
    outcome:
      'A launch surface that holds together across film, feed, packaging and retail without a second visual language.',
    note: 'Concept direction. Not a client engagement.',
    palette: { bg: '#F1ECE7', fg: '#291F1B', accent: '#7E8F6E' },
    mark: 'L',
  },
  {
    id: 'signal',
    name: 'SIGNAL',
    discipline: 'Positioning + Digital',
    sector: 'Fintech',
    year: '2025',
    summary: 'A founder with a category-defining idea and no way to explain it.',
    services: ['Category position', 'Messaging', 'Website', 'Motion'],
    challenge:
      'A technical product whose explanation changed with every room. Demos converted; the website did not.',
    approach:
      'We wrote the sentence the company had been avoiding, then built the site as an argument in four movements rather than a feature list.',
    outcome:
      'A single narrative that survives a pitch, a landing page and a cold introduction — plus the motion system that carries it.',
    note: 'Concept direction. Not a client engagement.',
    palette: { bg: '#0D1210', fg: '#E4F5DA', accent: '#54C08A' },
    mark: 'S',
  },
]

export const CAPABILITIES = [
  {
    key: 'branding',
    label: 'Personal Branding',
    headline: 'Become the name in the room.',
    line: 'Founders, operators and creators turned into category-defining names.',
    outputs: ['Positioning narrative', 'Verbal identity', 'Visual system', 'Content engine'],
  },
  {
    key: 'strategy',
    label: 'Brand Strategy',
    headline: 'Clarity before creativity.',
    line: 'The position, architecture and messaging that survive contact with the market.',
    outputs: ['Market mapping', 'Category position', 'Messaging pillars', 'Brand architecture'],
  },
  {
    key: 'production',
    label: 'Content & Creative Production',
    headline: 'Make the work worth stopping for.',
    line: 'Campaigns, editorial and film directed as one system, not a series of one-offs.',
    outputs: ['Campaign concepts', 'Editorial & film', 'Art direction', 'Social systems'],
  },
  {
    key: 'digital',
    label: 'Digital Presence',
    headline: 'Built to be experienced.',
    line: 'Sites and product surfaces that carry the argument without a salesperson.',
    outputs: ['Web design & build', 'Product surfaces', 'Motion systems', 'Social identities'],
  },
  {
    key: 'growth',
    label: 'Growth & Influence',
    headline: 'Measured, not assumed.',
    line: 'Audience, cadence and channel modelled before anything is published.',
    outputs: ['Audience model', 'Content cadence', 'Channel strategy', 'Reporting'],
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
