import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "a frame barricades" (~500/mo, High comp, $23.78 bid).
 * Decision-tree style: when an A-frame is the right pick vs. Type II / Type III,
 * sizing rules, weight/wind ratings, and what to buy. Doubles as the AEO
 * answer for "what is an A-frame barricade?" queries.
 */
export const articleAFrameBarricadesGuide: Article = {
  slug: 'a-frame-barricades-guide',
  title: 'A-Frame Barricades: When to Use Them, What to Buy, and the Type II Confusion',
  excerpt:
    'A-frame barricades are the folding, free-standing units you see around utility cuts and sidewalk closures. Here is what they actually are, when they beat a Type II or Type III, and how to size and buy them.',
  metaDescription:
    'A-frame barricades explained — what they are, when they replace Type II / Type III, MUTCD reflective sheeting requirements, sizing, wind ratings, and what to buy.',
  primaryKeyword: 'a frame barricades',
  secondaryKeywords: [
    'a-frame barricades',
    'folding barricades',
    'sidewalk barricades',
    'utility barricades',
    'sidewalk closure barricade',
    'free standing barricade',
  ],
  targetVolume: 500,
  datePublished: '2026-05-07',
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/a-frame-barricades-guide.webp',
  heroAlt: 'A-frame barricade with an orange and white striped board across a road',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'An A-frame barricade is a free-standing, folding barricade — two legs hinged at the top, one or two rails of orange-and-white reflective sheeting, and zero ballast required. ',
      h(
        'strong',
        null,
        'Reach for one when you need a barricade that one person can carry, place, and fold flat at the end of the day — not for high-speed travel-lane separation.',
      ),
      ' A-frames sit between a Type I/II rail-on-stand and a Type III sawhorse: lighter than Type III, more visible than a single rail, and the dominant choice for sidewalk closures, utility cuts, and short-term pedestrian channelizing.',
    ),

    h('h2', null, 'What an A-frame barricade actually is'),
    h(
      'p',
      null,
      'The "A" describes the silhouette: two angled legs that meet at a hinge along the top, opening into a stable triangular base. The reflective rail (or two stacked rails) sits across the front face. Most units fold flat for transport — flat as a pizza box — which is the main reason crews buy them over rigid Type II barricades.',
    ),
    h(
      'p',
      null,
      'Materials are usually high-density polyethylene (HDPE) or steel. Many plastic A-frames weigh about 12 to 16 lb and stack flat. Units with steel legs weigh about 15 to 19 lb and take rough handling better. The rails need retroreflective orange and white stripes that meet MUTCD Section 6K.07 (11th edition).',
    ),

    h('h2', null, 'When an A-frame is the right pick'),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Sidewalk closures.'),
        ' One A-frame across the entrance plus a "SIDEWALK CLOSED" sign covers most short-term closures. Pedestrian crossings of the closure line require a Type II or pedestrian-rated channelizing device; the A-frame is the visual block, not the protective barrier.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Utility cuts and small excavations.'),
        ' For a one-day water-main or curb-box cut, an A-frame perimeter of 4–6 units is faster to deploy than a Type III run.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Crew/equipment staging.'),
        ' Marking off a tool drop, materials staging, or a generator is the bread-and-butter A-frame use case. They are visible, light, and crews actually deploy them because they fold flat.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Pedestrian-only events.'),
        ' Parade routes, line management at venues, and fenced-perimeter overflow.',
      ),
    ),

    h('h2', null, 'When NOT to use an A-frame'),
    h(
      'ul',
      null,
      h('li', null, 'Separating workers from live traffic. An A-frame does not stop a vehicle, and neither do most water-filled units. Use a crash-tested barrier where the plan calls for protection.'),
      h('li', null, 'Long-term closures (>72 hours) — A-frames walk in wind and get knocked over by sanitation trucks. Switch to Type III or another heavier device.'),
      h('li', null, 'Any deployment where impact protection matters. A-frames are visual devices, not crashworthy barriers.'),
    ),

    h('h2', null, 'A-frame vs. Type II vs. Type III — the cheat sheet'),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h(
          'thead',
          null,
          h(
            'tr',
            null,
            h('th', { className: 'text-left p-2 border-b' }, 'Device'),
            h('th', { className: 'text-left p-2 border-b' }, 'Rails'),
            h('th', { className: 'text-left p-2 border-b' }, 'Min. height'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best for'),
            h('th', { className: 'text-left p-2 border-b' }, 'Ballast'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'A-frame'), h('td', { className: 'p-2' }, '1–2'), h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, 'Sidewalks, utility cuts'), h('td', { className: 'p-2' }, 'None (fold legs)')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type II'), h('td', { className: 'p-2' }, '2'), h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, 'Low-speed roads'), h('td', { className: 'p-2' }, 'Sandbag base')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type III'), h('td', { className: 'p-2' }, '3'), h('td', { className: 'p-2' }, '60 in'), h('td', { className: 'p-2' }, 'Full-road closures'), h('td', { className: 'p-2' }, 'Sandbag or pin')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'For a side-by-side on the rigid Type family, see ',
      h('a', { href: '/blog/type-iii-barricade-vs-type-i-type-ii' }, 'Type III vs. Type I/II barricades'),
      '. For the broader category, the ',
      h('a', { href: '/blog/traffic-barricades-pillar-guide' }, 'traffic barricades pillar guide'),
      ' covers selection across all five MUTCD types.',
    ),

    h('h2', null, 'Sizing rules — height, rail width, and reflective sheeting'),
    h(
      'p',
      null,
      'MUTCD Section 6K.07 (11th edition) sets the rail dimensions: rails 8 to 12 inches wide and, for Type I and II, at least 24 inches long. Stripes are orange and white, 6 inches wide, at 45 degrees. 4-inch stripes are allowed when the rail is under 36 inches long. A-frames marketed as "sidewalk barricades" often stand 36 to 42 inches tall; check the project spec for height.',
    ),
    h(
      'p',
      null,
      'For night work or any deployment in poor visibility, the stripes need to be retroreflective. The sheeting type comes from the project or state spec. Verify the sheeting tier against your state DOT\'s standard before you buy.',
    ),

    h('h2', null, 'Wind and weight — why some A-frames walk away'),
    h(
      'p',
      null,
      'A light plastic A-frame can slide or tip in wind and in the draft from passing trucks. There is no single safe wind speed, because it depends on the model, the sign on it and the ground. Ballast it the way the manufacturer says, or move to a heavier device on open or fast roads.',
    ),

    h('h2', null, 'What to buy first'),
    h(
      'p',
      null,
      'A working A-frame set for a small contractor might include:',
    ),
    h(
      'ul',
      null,
      h('li', null, '8× 42-inch plastic A-frames with Type III prismatic sheeting (covers most utility and sidewalk jobs)'),
      h('li', null, '4× 36-inch steel A-frames for windy/long-duration deployments'),
      h('li', null, '4× "SIDEWALK CLOSED — USE OTHER SIDE" sign panels that mount to the A-frame top rail'),
      h('li', null, '8× sandbags (for the marginal-wind days where the plastic units start walking)'),
    ),
  ),
  faqs: [
    {
      q: 'What is an A-frame barricade?',
      a: 'A free-standing folding barricade with two hinged legs forming an A-shape and one or two reflective orange-and-white rails across the front. It is used for low-speed and pedestrian channelizing, folds flat for transport, and requires no ballast in normal wind conditions.',
    },
    {
      q: 'Is an A-frame the same as a Type II barricade?',
      a: 'Functionally similar but not identical. A Type II barricade has two striped rails, while an A-frame may have one or two. Type II usually refers to a rigid rail-on-stand design that requires sandbag ballast; an A-frame is the folding variant that stands on its own legs. Check the project spec to see whether a folding unit is accepted as Type II.',
    },
    {
      q: 'Do A-frame barricades need sandbags?',
      a: 'Often, yes. Light units can slide or tip in wind or in the draft from trucks. Use ballast outdoors when it is windy, near moving traffic, or when the units stay out overnight. Follow the manufacturer\'s instructions for how much and where.',
    },
    {
      q: 'Can I use A-frames on a road closure?',
      a: 'For short work on low-speed local roads, yes, if the rails and stripes meet MUTCD Section 6K.07. The MUTCD points to Type II or III barricades on high-speed roads, and says Type III should be used to close a road. A-frames are visual devices. If people need protection from vehicles, use a specific crash-tested barrier installed as tested.',
    },
    {
      q: 'What should I check before buying an A-frame barricade?',
      a: 'Check the material, the rail count, and the sheeting tier. The project or state spec may name an ASTM sheeting type. Those three choices also affect the price, so state them when you compare quotes.',
    },
    {
      q: 'How tall is a standard A-frame barricade?',
      a: 'Most A-frames stand 36–42 inches at the top rail. Pedestrian-channelizing variants are sometimes shorter (30–36 inches) and event/crowd-control variants can run up to 48 inches with multiple rails.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
  ],
  relatedArticles: [
    'type-iii-barricade-vs-type-i-type-ii',
    'traffic-barricades-pillar-guide',
    'barricades-types-uses-guide',
  ],
}
