/**
 * The long-form narrative.
 *
 * Ten scenes, no visible numbering anywhere in the UI.
 * Everything here is either a fact about how branding works, a definition, or
 * an explicitly-labelled illustrative example. No invented clients, results or
 * team members (see docs/research.md for the sourcing rules).
 */

export const OPENING = {
  hero: {
    lines: ['Some brands are seen.', 'Others are remembered.'],
    eyebrow: 'VBRAND — brand & creative studio',
    lede: 'We build identity that survives contact with a crowded market: positioning, systems, content and the digital surface, made as one thing.',
  },
  problem: {
    label: 'The premise',
    claim: 'Nobody owes your film a second look.',
    body: 'A feed is not a cinema. People decide almost instantly whether to keep watching, often with the sound off. The films that survive give them a reason in the first frame.',
    beats: [
      { k: 'The scroll', v: 'Every frame competes with the next post, not the last ad.' },
      { k: 'The mute', v: 'Much of it plays silent, so the picture has to carry the idea.' },
      { k: 'The sameness', v: 'Drone reveals and slow-motion smiles all start to look alike.' },
    ],
  },
  transformation: {
    label: 'The turn',
    claim: 'We turn identity into influence.',
    body: 'One position, expressed consistently, does something no amount of volume can: it makes the next encounter cheaper, faster and more likely to be chosen.',
    steps: [
      { from: 'scattered', to: 'one claim' },
      { from: 'one claim', to: 'one system' },
      { from: 'one system', to: 'recognised' },
    ],
  },
}

/* ------------------------------------------------------------------ */
/* Chapter: identity                                                    */
/* ------------------------------------------------------------------ */

export const ANATOMY = [
  {
    id: 'logo',
    name: 'Mark',
    role: 'The smallest thing that can carry the whole company.',
    detail: 'A mark has one job: be the same every time it appears. It gets recognised long before it gets read.',
    without: 'Without it, every appearance is a new first impression.',
  },
  {
    id: 'type',
    name: 'Type',
    role: 'The voice, before a single word is read.',
    detail: 'A typeface carries tone at the speed of sight — precise or warm, institutional or human. It is the cheapest consistency a brand can buy.',
    without: 'Without it, the same idea reads differently on every surface.',
  },
  {
    id: 'colour',
    name: 'Colour',
    role: 'The fastest recognition cue you own.',
    detail: 'Colour is processed before shape or text. Held consistently, it does the work of reminding people who is speaking before they read anything.',
    without: 'Without it, you are relying on the reader to finish the sentence.',
  },
  {
    id: 'voice',
    name: 'Voice',
    role: 'How the brand sounds when it is not in the room.',
    detail: 'Voice is the rules a writer can follow at 6pm on a deadline: what we call things, what we never say, and how direct we are allowed to be.',
    without: 'Without it, copy drifts to whoever wrote it last.',
  },
  {
    id: 'position',
    name: 'Position',
    role: 'The decision every other decision is measured against.',
    detail: 'Position is not a tagline. It is the trade-offs you accept: who you are for, what you refuse to be, and the proof you can keep producing.',
    without: 'Without it, the work is competent and indistinguishable.',
  },
]

export const PERCEPTION = {
  label: 'Perception',
  claim: 'Consistency is not decoration. It is how a small brand borrows the authority of a large one.',
  body: 'The same company, shown twice. The two examples use identical words and identical offers — only the treatment changes.',
  consistent: ['One typeface', 'One palette', 'One tone', 'One image language'],
  inconsistent: ['Four typefaces', 'Ad-hoc colour', 'Shifting tone', 'Mixed image styles'],
  note: 'Demonstration of visual mechanics, not a measurement of sales effect.',
}

export const PERSONAL = {
  label: 'Personal branding',
  claim: 'People trust a person before they trust a company.',
  body: 'For founders, operators and advisors, the public record is often thinner than the actual record. We close that gap: one claim, the proof behind it, and a system that makes it repeatable.',
  pillars: [
    { n: '01', name: 'Position', body: 'What you want to be known for, and what you will stop being asked about.' },
    { n: '02', name: 'Proof', body: 'The work, results and specific knowledge that make the claim credible.' },
    { n: '03', name: 'Presence', body: 'Portrait direction, profile architecture and the surfaces people actually check.' },
    { n: '04', name: 'Cadence', body: 'A publishing rhythm small enough to survive a busy quarter.' },
  ],
  who: [
    'A founder whose company is known but whose name is not.',
    'An executive who keeps being described by their last job title.',
    'A consultant whose offer is excellent and sounds identical to everyone else’s.',
  ],
}

export const SIGNATURE = {
  label: 'The signature',
  claim: 'Recognition is built from repetition, not originality.',
  body: 'The elements below are the ones an audience can identify in under a second — before they read the name. A brand needs three or four it never breaks, not thirty it uses once.',
  elements: [
    { name: 'The mark', detail: 'Same weight, same clear space, every size.' },
    { name: 'The cut', detail: 'Two typefaces, used the same way, forever.' },
    { name: 'The frame', detail: 'A repeatable image treatment, not a mood.' },
    { name: 'The phrase', detail: 'A line you can repeat without embarrassment.' },
  ],
  test: 'Cover the logo. Can you still tell who made it?',
}

/* ------------------------------------------------------------------ */
/* Chapter: strategy                                                    */
/* ------------------------------------------------------------------ */

export const DIFFERENCE = {
  label: 'Positioning',
  claim: 'Strategy is choosing what to lose.',
  body: 'A position that excludes nobody persuades nobody. We map the category, find the gap that the business can actually own, and write down what it costs to hold it.',
  axes: { x: 'Low price ← → Premium', y: 'Generic ← → Specific' },
  plotted: [
    { name: 'Incumbent A', x: 22, y: 30, self: false },
    { name: 'Incumbent B', x: 74, y: 34, self: false },
    { name: 'Cheap challenger', x: 14, y: 16, self: false },
    { name: 'The gap', x: 70, y: 76, self: true },
  ],
  inputs: [
    { k: 'Audience', v: 'Who is actually choosing, and what they believe before they arrive.' },
    { k: 'Category', v: 'The promise every competitor is already making.' },
    { k: 'Difference', v: 'Something true about the business that competitors cannot copy quickly.' },
    { k: 'Proof', v: 'The evidence that makes the difference believable, not just stated.' },
  ],
}

export const AUDIENCE = {
  label: 'Audience',
  claim: 'There is no general public.',
  body: 'Segments are not demographics. They are situations: the thing happening in someone’s week that makes your offer relevant. These are illustrative examples, not research subjects.',
  personas: [
    {
      name: 'The re-platformer',
      situation: 'Six years on the same site, a rebrand in the drawer, and a board asking why growth flattened.',
      needs: ['A defensible position', 'A system the team can run', 'Evidence before spend'],
      trigger: 'Annual planning, or a new marketing lead.',
    },
    {
      name: 'The newly visible founder',
      situation: 'Raised, hired, quoted in the press — and still described by the company they left.',
      needs: ['A personal claim', 'Proof, written plainly', 'Presence they can maintain'],
      trigger: 'A funding round, a keynote, or a move to advisory.',
    },
    {
      name: 'The quiet expert',
      situation: 'Twenty years of expertise, an outdated site, and competitors winning on presentation alone.',
      needs: ['Language for the work', 'A credible visual system', 'A content rhythm'],
      trigger: 'Losing a pitch they should have won.',
    },
    {
      name: 'The scaling operator',
      situation: 'Five markets, five versions of the brand, and no one able to say which is canonical.',
      needs: ['Governance', 'Templates', 'A measurement frame'],
      trigger: 'A new market, or a merger.',
    },
  ],
  note: 'Illustrative personas. Written to show the shape of a segment, not to represent real people.',
}

export const BLUEPRINT = {
  label: 'The blueprint',
  claim: 'A strategy is only real when it reaches the artwork.',
  body: 'Six decisions that must agree with each other. When one is missing, the others get re-litigated every quarter.',
  nodes: [
    { id: 'purpose', name: 'Purpose', line: 'Why the company exists beyond the invoice.' },
    { id: 'position', name: 'Position', line: 'The claim, and the trade-offs that defend it.' },
    { id: 'audience', name: 'Audience', line: 'The situations that make you relevant.' },
    { id: 'personality', name: 'Personality', line: 'How it behaves when nobody is watching.' },
    { id: 'voice', name: 'Voice', line: 'The words that survive a deadline.' },
    { id: 'visual', name: 'Visual system', line: 'Type, colour, image and motion, as rules.' },
  ],
  links: [
    ['purpose', 'position'],
    ['position', 'audience'],
    ['position', 'personality'],
    ['personality', 'voice'],
    ['voice', 'visual'],
    ['audience', 'visual'],
  ],
}

export const EXECUTION = {
  label: 'From strategy to execution',
  claim: 'One idea, four ways it has to work.',
  body: 'The position is not finished until it survives the four places a brand is actually judged. Each one is a different craft problem with the same argument behind it.',
  channels: [
    { name: 'Campaign', craft: 'Key visual, film, out-of-home', test: 'Does it work at three metres and in one second?' },
    { name: 'Website', craft: 'Architecture, copy, interface', test: 'Does the first screen prove the claim?' },
    { name: 'Social', craft: 'Formats, hooks, cadence', test: 'Does it look like you with the logo removed?' },
    { name: 'Experience', craft: 'Product, service, environment', test: 'Does the promise survive the transaction?' },
  ],
}

/* ------------------------------------------------------------------ */
/* Chapter: creative                                                    */
/* ------------------------------------------------------------------ */

export const ART_DIRECTION = {
  label: 'Craft',
  claim: 'Light, framing and restraint do more than budget.',
  body: 'A look is a set of decisions a crew can repeat on any shoot day: where the light comes from, how much air the frame holds, when the camera is allowed to move.',
  rules: [
    { k: 'Light', v: 'One motivated source. Shadow is where the mood lives.' },
    { k: 'Framing', v: 'Subject off-centre, held by the frame, never floating.' },
    { k: 'Movement', v: 'The camera moves only when the story does.' },
    { k: 'Sound', v: 'Plan the mix before the shoot. Half the picture is what you hear.' },
  ],
}

export const CONTENT = {
  label: 'One shoot, every format',
  claim: 'One shoot should feed a quarter, not a post.',
  body: 'We plan production against the calendar and the channel, not against a single hero image. The output list is agreed before anyone stands on set.',
  source: 'One held idea',
  outputs: [
    { name: 'Hero film', spec: '16:9 · 60–90s' },
    { name: 'Vertical cut', spec: '9:16 · 15–30s' },
    { name: 'Carousel', spec: '4:5 · 6 frames' },
    { name: 'Cinema / CTV', spec: '16:9 · 15s & 30s' },
    { name: 'Stills set', spec: '12 frames · 3 crops' },
    { name: 'Paid variants', spec: '6 hooks · 2 lengths' },
    { name: 'Behind the scenes', spec: '9:16 · 30–45s' },
    { name: 'Motion idents', spec: '3 loops · 2s' },
  ],
}

export const DIGITAL = {
  label: 'Digital experiences',
  claim: 'The website is where the claim gets tested.',
  body: 'Most sites are a brochure with a contact form. A useful one answers the three questions a buyer actually arrives with, in the order they ask them.',
  questions: [
    { q: 'Is this for me?', a: 'Answered in the first screen: who, what, and for whom.' },
    { q: 'Can they actually do it?', a: 'Answered by evidence: work, method, names, artefacts.' },
    { q: 'What happens next?', a: 'Answered by one clear action, with the cost of taking it removed.' },
  ],
  principles: ['Readable before it is beautiful', 'One action per page', 'Fast on a mid-range phone', 'Usable with a keyboard'],
}

export const SOCIAL = {
  label: 'Social presence',
  claim: 'A channel is a format problem before it is a content problem.',
  body: 'Each platform rewards a different shape. The identity has to survive being cropped, muted and scrolled past at speed.',
  platforms: [
    { name: 'Instagram feed', ratio: '4:5', size: '1080 × 1350', note: 'The tallest safe feed ratio; edges get cropped in grid.' },
    { name: 'Reels / TikTok', ratio: '9:16', size: '1080 × 1920', note: 'Keep type out of the top 15% and bottom 20%.' },
    { name: 'LinkedIn link', ratio: '1.91:1', size: '1200 × 627', note: 'Titles truncate near 60 characters on mobile.' },
    { name: 'YouTube thumbnail', ratio: '16:9', size: '1280 × 720', note: 'Legible at 210 px wide; two words maximum.' },
  ],
  note: 'Platform specifications as published by each platform at time of writing.',
}

/* ------------------------------------------------------------------ */
/* Chapter: influence                                                   */
/* ------------------------------------------------------------------ */

export const DISTRIBUTION = {
  label: 'Distribution',
  claim: 'Reach is a routing decision, not a volume decision.',
  body: 'The same asset performs differently depending on where it enters. We map the route before we make the thing.',
  routes: [
    { name: 'Owned', detail: 'Site, email, community. Compounding, slow, no rent.' },
    { name: 'Earned', detail: 'Press, word of mouth, search. Credible, uncontrollable.' },
    { name: 'Paid', detail: 'Meta, LinkedIn, search. Immediate, rented, measurable.' },
    { name: 'Shared', detail: 'Creators, partners, employees. Cheap reach with borrowed credibility.' },
  ],
}

export const ENGAGEMENT = {
  label: 'Attention → engagement',
  claim: 'Attention is a cost. Engagement is a decision.',
  body: 'A model of how a single impression moves through recognition, interest and action. The proportions are illustrative, not measured.',
  stages: [
    { name: 'Impression', share: 100, note: 'The message is served.' },
    { name: 'Noticed', share: 34, note: 'Distinctive assets earn the pause.' },
    { name: 'Understood', share: 19, note: 'The claim is legible in one read.' },
    { name: 'Considered', share: 9, note: 'Proof answers the second question.' },
    { name: 'Acted', share: 3, note: 'The next step is obvious and cheap.' },
  ],
  note: 'Illustrative model for explaining the funnel. Not VBRAND performance data.',
}

export const GROWTH = {
  label: 'The growth engine',
  claim: 'Brand and demand are one budget, measured differently.',
  body: 'Recognition makes every future acquisition cheaper. Demand captures the people already looking. A plan that funds only one of them is a plan to rent attention forever.',
  loop: ['Position', 'System', 'Content', 'Distribution', 'Measurement', 'Position'],
  split: [
    { name: 'Build memory', share: 60, body: 'Reach the 95% who are not in-market. Earned, owned and brand media.' },
    { name: 'Capture demand', share: 40, body: 'Convert the 5% who are. Search, retargeting, sales enablement.' },
  ],
  note: 'The 60/40 starting point is a planning heuristic, not a rule; it moves with category and margin.',
}

export const ECOSYSTEM = {
  label: 'The ecosystem',
  claim: 'None of this works alone.',
  body: 'Identity without distribution is a beautiful secret. Distribution without identity is expensive noise. The system is the product.',
  nodes: ['Position', 'Identity', 'Content', 'Distribution', 'Measurement'],
}

/* ------------------------------------------------------------------ */
/* Chapter: proof & studio                                              */
/* ------------------------------------------------------------------ */

export const BEFORE_AFTER = {
  label: 'Transformation',
  claim: 'What changes is not the product. It is what people can hold in their head.',
  note: 'Compositional comparisons. No performance figures are claimed.',
  pairs: [
    {
      id: 'perception',
      title: 'From a range of products to one recognisable shelf',
      before: 'Fourteen labels, fourteen layouts, no relationship between them.',
      after: 'One grid, one stock, one place to look for the facts.',
      palette: ['#E8DCC8', '#1F1B16'],
    },
    {
      id: 'language',
      title: 'From describing what you do to saying why it matters',
      before: '“Full-service design and branding solutions for ambitious businesses.”',
      after: '“We make the choice obvious.”',
      palette: ['#F5F3EF', '#101010'],
    },
  ],
}

export const STUDIO_PHILOSOPHY = {
  label: 'The studio',
  claim: 'Small studio. Short chain.',
  body: 'The person who pitches the idea directs the shoot and sits in the edit. No account layer, no handover to a junior crew, no post house you never meet.',
}

export const PROCESS_STEPS = [
  { n: '01', name: 'Brief', body: 'What the film is for, who must feel it, and where it will play.', out: 'One-line idea' },
  { n: '02', name: 'Treatment', body: 'Script, look and references, written so the crew can repeat it.', out: 'Treatment' },
  { n: '03', name: 'Pre-production', body: 'Casting, locations, shot list and a schedule built for every format.', out: 'Call sheet' },
  { n: '04', name: 'Shoot', body: 'A small crew, motivated light and coverage for 16:9, 9:16 and 1:1.', out: 'Rushes' },
  { n: '05', name: 'Post', body: 'Edit, grade, sound design and mix, titles and motion.', out: 'Master film' },
  { n: '06', name: 'Delivery', body: 'Cutdowns, captions and specs for every channel it runs on.', out: 'Delivery pack' },
]

export const COLLABORATION = {
  label: 'Working together',
  claim: 'A clear beginning beats a long courtship.',
  body: 'Most projects start with a paid treatment. It produces a script and a look you keep whether or not we shoot it, and it tells both sides whether the fit is real.',
  terms: [
    { k: 'Engagement', v: 'Single film (3–6 weeks), campaign (6–12 weeks), always-on (monthly).' },
    { k: 'Who we work with', v: 'Founders, executives and marketing teams, usually 10–500 people.' },
    { k: 'What we need', v: 'A decision-maker on set and access to the real product and people.' },
    { k: 'What you get', v: 'Masters, cutdowns and project files, not just an upload link.' },
  ],
}

export const CLOSING = {
  claim: ['Your brand is already telling a story.', 'Make it worth watching.'],
  body: 'Tell us what has to change. We reply within two working days, with a first idea for the film — not a rate card.',
}
