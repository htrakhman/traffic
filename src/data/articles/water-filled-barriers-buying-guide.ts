import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "water filled barriers" (~500/mo, High comp, $14.22 bid).
 * Secondary: water filled jersey barriers, water filled barricades, water filled road barriers.
 * Pillar piece for the water-filled barrier category — a buying guide that doubles
 * as the AEO answer for "are water filled barriers crashworthy?" and similar.
 */
export const articleWaterFilledBarriersBuyingGuide: Article = {
  slug: 'water-filled-barriers-buying-guide',
  title: 'Water Filled Barriers: Sizes, Crashworthiness, and What to Buy (2026 Guide)',
  excerpt:
    'Water filled barriers — also called water-filled jersey barriers — are the lighter, modular alternative to concrete for closures, parking-lot perimeters, and event channelizing. Here is how to size, ballast, and pick the right model.',
  metaDescription:
    'Water filled barriers explained: why most only channelize, how to check for a crash test, how to work out filled weight, connectors, and what to buy.',
  primaryKeyword: 'water filled barriers',
  secondaryKeywords: [
    'water filled jersey barriers',
    'water filled barricades',
    'water filled road barriers',
    'water filled crash barriers',
    'plastic water filled barriers',
    'plastic water barrier',
  ],
  targetVolume: 500,
  datePublished: '2026-05-02',
  dateModified: '2026-12-28',
  readMinutes: 9,
  heroImage: '/photos/blog/water-filled-barriers-buying-guide.webp',
  heroAlt: 'Yellow plastic barriers spaced in a curve on asphalt',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Water filled barriers are hollow plastic units (HDPE or polyethylene) that ship empty and weigh ',
      h('strong', null, 'roughly 30–170 lb dry for 4 to 6 ft units, plus about 8.3 lbs for every gallon of water'),
      '. Most are channelizing devices: they guide drivers and pedestrians, and they do not protect workers or stop vehicles, filled or empty. They suit work-zone perimeters, parking-lot channelizing, and crowd control, without needing a crane or a flatbed for concrete. Below: the sizes, how to work out filled weight, how to tell a tested barrier from a channelizer, and what to buy first if you are stocking a yard. To compare models side by side, see ',
      h('a', { href: '/water-filled-barriers' }, 'water-filled barrier sizes and weights'),
      '.',
    ),

    h('h2', null, 'What a water filled barrier actually is'),
    h(
      'p',
      null,
      'A water filled barrier is a single-piece hollow plastic shell molded to roughly the silhouette of a concrete jersey barrier (sloped face, flat top, ~32" tall, ~6 ft long). It ships empty so two people can position it; once placed, you fill it through a top port using a hydrant cap, a hose from a fire hydrant, or a tank truck. The water keeps it in place in wind and against light contact. It does not make the unit a crash barrier.',
    ),
    h(
      'p',
      null,
      'They are NOT a substitute for concrete where workers or hazards need protection from traffic. MUTCD Section 6K.10 says plastic channelizers should not be used to shield obstacles or protect workers unless they have been tested and accepted as a barrier. For perimeters, pedestrian routing, and channelizing, water filled is a good tool: light to move, modular, and quick to remove.',
    ),

    h('h2', null, 'The size and weight chart'),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h(
          'thead',
          null,
          h('tr', null, h('th', { className: 'text-left p-2 border-b' }, 'Length'), h('th', { className: 'text-left p-2 border-b' }, 'Height'), h('th', { className: 'text-left p-2 border-b' }, 'Empty weight'), h('th', { className: 'text-left p-2 border-b' }, 'Filled weight'), h('th', { className: 'text-left p-2 border-b' }, 'Best use')),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, '4 ft'), h('td', { className: 'p-2' }, '24 in'), h('td', { className: 'p-2' }, '30–50 lb'), h('td', { className: 'p-2' }, '30–50 lb + gallons × 8.3'), h('td', { className: 'p-2' }, 'Pedestrian/event channelizing')),
          h('tr', null, h('td', { className: 'p-2' }, '6 ft'), h('td', { className: 'p-2' }, '32 in'), h('td', { className: 'p-2' }, '65–80 lb'), h('td', { className: 'p-2' }, '65–80 lb + gallons × 8.3'), h('td', { className: 'p-2' }, 'Perimeters / parking lot')),
          h('tr', null, h('td', { className: 'p-2' }, '6 ft'), h('td', { className: 'p-2' }, '42 in'), h('td', { className: 'p-2' }, '75–170 lb'), h('td', { className: 'p-2' }, '75–170 lb + gallons × 8.3'), h('td', { className: 'p-2' }, 'Taller perimeters / longer closures')),
          h('tr', null, h('td', { className: 'p-2' }, '12 ft'), h('td', { className: 'p-2' }, '32 in'), h('td', { className: 'p-2' }, 'Check the spec sheet'), h('td', { className: 'p-2' }, 'Empty weight + gallons × 8.3'), h('td', { className: 'p-2' }, 'Long straight runs (rare)')),
        ),
      ),
    ),
    h('p', null, 'The 6 ft × 32 in model is the workhorse and is what most jobs use. To work out filled weight, take the capacity from the spec sheet: an 80 lb shell holding 100 gallons weighs about 910 lb full (80 + 100 × 8.3).'),

    h('h2', null, 'Crash testing: MASH, NCHRP 350, or none'),
    h(
      'p',
      null,
      'Most water filled barriers are not crash barriers. Three categories:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Tested under MASH:'), ' Specific models only. MASH test levels 1, 2, and 3 use impact speeds of about 31, 44, and 62 mph. A tested model may be used as a barrier up to its tested level, and only when installed exactly as tested: fill level, connection hardware, length, and anchorage. Check the project spec for the level it requires.'),
      h('li', null, h('strong', null, 'Tested under NCHRP 350:'), ' The older standard, found on older hardware. Check whether the road agency still accepts it before you plan on it.'),
      h('li', null, h('strong', null, 'Not tested (channelizing only):'), ' Most water filled barriers fall here, filled or empty. They guide drivers and pedestrians but will NOT stop or redirect a vehicle. Fine for parking lots, sidewalks, and event perimeters.'),
    ),
    h(
      'p',
      null,
      'When you buy: ask the supplier for the test level and the acceptance letter for the exact model. A barrier with no paperwork is a channelizing-only product, regardless of how heavy it looks.',
    ),

    h('h2', null, 'Connectors: what to check'),
    h(
      'p',
      null,
      'Each barrier connects to the next via a male/female lug or a steel pin. Some units use molded plastic tabs, which can crack with repeated use. Others use steel pins through molded sockets, or interlocking T-shapes.',
    ),
    h(
      'p',
      null,
      'If you will set up and take down the line often, look closely at the joint before you buy. Ask whether pins and other connectors can be replaced on their own.',
    ),

    h('h2', null, 'Where water filled wins vs. concrete'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Speed of deployment.'), ' Two people can place empty units by hand. Concrete needs a flatbed and a forklift or crane.'),
      h('li', null, h('strong', null, 'Removability.'), ' Drain plug at the bottom; they empty by gravity. Concrete barriers stay where they are placed.'),
      h('li', null, h('strong', null, 'Color.'), ' Almost always orange/yellow, so they read as temporary at a glance. Concrete is gray/permanent-looking — sometimes the wrong message for a 2-week closure.'),
      h('li', null, h('strong', null, 'Cost.'), ' Lower per unit than a concrete equivalent, and delivery costs scale by weight, so shipping empty units is cheaper too.'),
    ),

    h('h2', null, 'Where concrete still wins'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Protecting workers or separating live traffic.'), ' Use the crash-tested barrier named in the plan. That is usually concrete or steel.'),
      h('li', null, h('strong', null, 'Long-duration jobs (months / years).'), ' Concrete does not freeze in winter; water can freeze and crack a plastic shell. Follow the manufacturer\'s cold-weather instructions.'),
      h('li', null, h('strong', null, 'Tampering risk.'), ' Open public sites where someone might drain the barrier. Concrete has nothing to drain.'),
    ),

    h('h2', null, 'Filling and deployment — what crews actually mess up'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Forgetting the freeze precaution.'), ' A water filled barrier deployed in winter without antifreeze additive can crack in a hard freeze. Ask the manufacturer which additive and mix to use.'),
      h('li', null, h('strong', null, 'Underfilling.'), ' A partly filled unit is lighter and easier to shift. Fill to the line. If you are using a tested model as a barrier, the fill level has to match the test.'),
      h('li', null, h('strong', null, 'Skipping the connectors.'), ' A line of units with no pins drifts apart and leaves gaps. Pin every joint.'),
      h('li', null, h('strong', null, 'Wrong surface.'), ' Water filled barriers are designed for hard surfaces (asphalt, concrete). On grass or gravel they tip easier and can sink. Use a Geotextile fabric base or relocate to hardstand.'),
    ),

    h('h2', null, 'How many do you need?'),
    h(
      'p',
      null,
      'Calculate length, divide by barrier length, add 10% for splay/end caps. Examples:',
    ),
    h(
      'ul',
      null,
      h('li', null, '100 ft pedestrian closure: 100 ÷ 6 = 17 units of the 6 ft model'),
      h('li', null, '40 ft work-zone perimeter on a parking lot: 7 units'),
      h('li', null, 'Event entry channelizing 200 ft: 34 units (consider 4 ft units for tighter turns)'),
    ),

    h('h2', null, 'What to buy first'),
    h(
      'p',
      null,
      'For a small contractor outfitting a working barrier set:',
    ),
    h(
      'ul',
      null,
      h('li', null, '20× 6 ft × 32 in standard barriers with steel-pin connectors (perimeters and channelizing)'),
      h('li', null, '8× 4 ft × 24 in pedestrian-channelizing barriers (event / sidewalk work)'),
      h('li', null, 'A tested model with its acceptance letter, only if a project spec calls for a barrier'),
      h('li', null, 'A drain wand and a hose adapter for fast fill/empty cycles'),
      h('li', null, 'Sandbags for the freezing season (or antifreeze on hand)'),
    ),
  ),
  faqs: [
    {
      q: 'How heavy are water filled barriers when full?',
      a: 'Take the empty weight and add about 8.3 lb for every gallon of water. For example, an 80 lb shell that holds 100 gallons weighs about 910 lb full. The spec sheet lists the capacity. Use the empty weight to plan placement and the filled weight to check slab or deck limits. Filled weight does not tell you whether a unit can stop a vehicle.',
    },
    {
      q: 'Are water filled barriers crashworthy?',
      a: 'Most are not. Most water filled barriers, filled or empty, are channelizing devices that do not protect workers or stop vehicles. Only specific models tested under MASH (or NCHRP 350 for older hardware) and installed exactly as tested may be used as a barrier, up to the tested level. Ask for the test level and acceptance letter for the exact model.',
    },
    {
      q: 'Do water filled barriers freeze in winter?',
      a: 'Yes. Plain water freezes in winter weather and the expansion can crack the plastic shell. The safest step is to drain them before a freeze. If they must stay out, follow the manufacturer\'s instructions on fill level and additives, and check local rules before draining treated water. Do not move a frozen unit.',
    },
    {
      q: 'Are steel-pin connectors worth it on water filled barriers?',
      a: 'Yes, if you plan to redeploy them. Plastic tabs can crack with repeated use, and steel pins through molded sockets hold up better.',
    },
    {
      q: 'How long does it take to fill a water filled barrier?',
      a: 'Divide the gallons by your flow. A 100-gallon fill at 10 gallons per minute takes about 10 minutes, so 50 units on one hose is more than 8 hours of filling. A tanker or larger line cuts that a lot.',
    },
  ],
  relatedProducts: [
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'jersey-barricades-guide',
    'type-iii-barricade-vs-type-i-type-ii',
    'crowd-control-barriers-buying-guide',
  ],
}
