/** Pricing: VBRAND's own bands, indicative and confirmed per project. */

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
  note: 'Three ways to work with us. Every project is scoped on a call first, so these are where projects start, not fixed quotes.',
  placeholder: 'Indicative bands, not a published rate card. Confirmed per project after the first call.',
  bands: [
    {
      name: 'Cut',
      length: '1–3 weeks',
      from: '$6k',
      ideal: 'A team with footage, or one short film to make well.',
      outcome: 'One finished film, versioned for every placement.',
      body: 'One film or one post-production job: a product film, a founder piece, or your existing footage cut and finished properly.',
      includes: ['Script or edit plan', 'One shoot day or your footage', 'Edit, grade and mix', 'Cut-downs and captions'],
    },
    {
      name: 'Production',
      length: '4–8 weeks',
      from: '$28k',
      ideal: 'A brand film or campaign that has to carry a launch.',
      outcome: 'A hero film and the suite of cuts the media plan needs.',
      body: 'Concept through delivery: script, casting, crew, multiple shoot days, post and versioning for every channel.',
      includes: ['Concept and script', 'Pre-production and casting', 'Multi-day shoot', 'Post, grade and mix', 'Cut-down suite in all ratios'],
      featured: true,
    },
    {
      name: 'Studio',
      length: 'Monthly',
      from: '$8k / mo',
      ideal: 'A brand that needs video every week, not every launch.',
      outcome: 'A standing crew and a library that compounds.',
      body: 'Recurring shoot days and post on a retainer, planned against your content calendar.',
      includes: ['Monthly plan', 'Recurring shoot days', 'Social and brand edits', 'Quarterly review'],
    },
  ] as Band[],
}
