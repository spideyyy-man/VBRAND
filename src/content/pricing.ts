/**
 * Pricing.
 *
 * The market ranges are published third-party benchmarks, quoted with source and
 * date. They describe the market — they are not VBRAND results. VBRAND's own
 * engagement bands sit deliberately in the boutique / mid-market bracket.
 *
 * Sources read for this table (all live at time of writing):
 *  - DesignRush, "Branding Costs Breakdown", Jan 2025
 *  - Do It Designs, "Branding cost guide", Oct 2025
 *  - Searcia, "Visual Identity Pricing Guide"
 *  - Agency Visible, "Branding package cost" (boutique vs mid-market tiers)
 */

export type Band = {
  name: string
  length: string
  from: string
  ideal: string
  outcome: string
  body: string
  includes: string[]
  featured?: boolean
}

export const PRICING = {
  note: 'Engagement bands are ours and indicative. The market ranges below are published third-party benchmarks — cited, not our claims, and not what we charge.',
  placeholder: 'Indicative bands, not a published rate card. Confirmed per engagement after the first call.',
  market: [
    {
      label: 'Visual identity only',
      range: '$5k – $25k',
      source: 'DesignRush, Jan 2025',
      href: 'https://www.designrush.com/agency/logo-branding/trends/how-much-does-branding-cost',
    },
    {
      label: 'Strategy + identity',
      range: '$30k – $75k',
      source: 'Do It Designs, Oct 2025',
      href: 'https://www.do-itdesigns.com/branding-investment-cost-guide.html',
    },
    {
      label: 'Typical engagement',
      range: '$10k – $50k',
      source: 'Searcia pricing guide',
      href: 'https://www.searcia.com/branding/visual-identity/pricing',
    },
    {
      label: 'Ongoing retainer',
      range: '$3k – $20k / mo',
      source: 'Searcia, citing Clutch',
      href: 'https://www.searcia.com/branding/visual-identity/pricing',
    },
  ] as const,
  bands: [
    {
      name: 'Sprint',
      length: '2–4 weeks',
      from: '$9k',
      ideal: 'A founder with one decision blocking everything else.',
      outcome: 'A written position you can defend in a room.',
      body: 'One question answered properly: a position, a name, or a direction. Fixed scope, fixed fee, one decision-maker.',
      includes: ['Positioning or naming', 'One direction, built for real', 'Written rationale', 'Files you own'],
    },
    {
      name: 'Build',
      length: '6–12 weeks',
      from: '$38k',
      ideal: 'A team whose reputation has outgrown how it is seen.',
      outcome: 'One system, documented, that a second person can run.',
      body: 'A complete system — strategy through identity, content direction and the digital surface — delivered with documentation.',
      includes: ['Discovery + strategy', 'Identity system', 'Art direction', 'Site design and build', 'Guidelines and handover'],
      featured: true,
    },
    {
      name: 'Partner',
      length: 'Monthly',
      from: '$6k / mo',
      ideal: 'A brand already shipping, that needs to keep shipping.',
      outcome: 'A cadence, not a launch — with the evidence to adjust it.',
      body: 'Ongoing direction and production on a retainer, so the work keeps shipping after launch.',
      includes: ['Strategic direction', 'Monthly production', 'Campaign support', 'Quarterly review'],
    },
  ] as Band[],
  drivers: [
    ['Scope', 'How many surfaces have to agree: site, packaging, campaign, product.'],
    ['Research depth', 'Interviews and category evidence, or a fast read of what already exists.'],
    ['Seniority', 'Who does the work. There is no junior tier here to hand it to.'],
    ['Timeline', 'A four-week launch costs more than a twelve-week one.'],
  ],
}
