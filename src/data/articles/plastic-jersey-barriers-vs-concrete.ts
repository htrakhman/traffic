import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "plastic jersey barriers" (~500/mo, High comp, $21.42 bid).
 * Decision-tree / comparison angle - plastic vs concrete Jersey barriers,
 * crash ratings, weights, redeploy logistics. Distinct from
 * water-filled-barriers-buying-guide because this article focuses on
 * the Jersey-shape category specifically and the plastic vs concrete decision.
 */
export const articlePlasticJerseyBarriersVsConcrete: Article = {
  slug: 'plastic-jersey-barriers-vs-concrete',
  title: 'Plastic Jersey Barriers vs Concrete: Which One You Need',
  excerpt:
    'Plastic Jersey barriers ship light and redeploy in minutes, but most are channelizing devices that do not stop vehicles. Concrete Jersey barriers are built to redirect them. Here is the decision tree.',
  metaDescription:
    'Plastic Jersey barriers vs concrete: why most plastic units only channelize, when a tested barrier is needed, plus weight, setup, and what to check for wear.',
  primaryKeyword: 'plastic jersey barriers',
  secondaryKeywords: [
    'plastic jersey barrier',
    'water filled jersey barriers',
    'concrete jersey barriers',
    'jersey barriers for sale',
    'plastic vs concrete barriers',
    'temporary concrete barriers',
    'portable jersey barriers',
  ],
  targetVolume: 500,
  datePublished: '2026-05-06',
  dateModified: '2026-12-28',
  readMinutes: 6,
  heroImage: '/photos/blog/plastic-jersey-barriers-vs-concrete.webp',
  heroAlt: 'White plastic barriers with yellow reflectors along a road edge',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A plastic Jersey barrier is a hollow polyethylene shell shaped like the classic concrete Jersey wall, ',
      h('strong', null, 'filled on-site with water for ballast, and in most cases used only as a channelizing device'),
      '. It guides drivers and pedestrians, but it does not protect workers or stop vehicles unless the exact model has been crash-tested and installed as tested. A concrete Jersey barrier is a solid 4,000+ lb section built to redirect vehicles. They look similar from 50 ft away but they do very different jobs.',
    ),

    h('h2', null, 'Quick decision: which one for which job'),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h('thead', null, h('tr', null,
          h('th', { className: 'text-left p-2 border-b' }, 'Job'),
          h('th', { className: 'text-left p-2 border-b' }, 'Plastic'),
          h('th', { className: 'text-left p-2 border-b' }, 'Concrete'),
        )),
        h('tbody', null,
          h('tr', null, h('td', { className: 'p-2' }, 'Pedestrian channel away from vehicle hazards'), h('td', { className: 'p-2' }, 'Yes - faster to deploy'), h('td', { className: 'p-2' }, 'Overkill')),
          h('tr', null, h('td', { className: 'p-2' }, 'Guiding traffic past a closed lane (no protection needed)'), h('td', { className: 'p-2' }, 'Yes, as a channelizer'), h('td', { className: 'p-2' }, 'Works, but slower to move')),
          h('tr', null, h('td', { className: 'p-2' }, 'Protecting workers or separating live traffic, any speed'), h('td', { className: 'p-2' }, 'Only a specific tested model, installed as tested'), h('td', { className: 'p-2' }, 'Yes, with the test level the plan calls for')),
          h('tr', null, h('td', { className: 'p-2' }, 'Construction site perimeter'), h('td', { className: 'p-2' }, 'Yes'), h('td', { className: 'p-2' }, 'Yes (overkill)')),
          h('tr', null, h('td', { className: 'p-2' }, 'Event perimeter / VIP staging'), h('td', { className: 'p-2' }, 'Yes - graphics-friendly'), h('td', { className: 'p-2' }, 'Yes - imposing')),
          h('tr', null, h('td', { className: 'p-2' }, 'Long-term highway median (months/years)'), h('td', { className: 'p-2' }, 'Will degrade'), h('td', { className: 'p-2' }, 'Yes')),
        ),
      ),
    ),

    h('h2', null, 'Plastic Jersey barriers - the case for them'),
    h('p', null, 'A plastic Jersey barrier ships empty (about 65-170 lb per 6 ft section), arrives on a flatbed pallet, and gets filled on-site from a water truck or hydrant. Water weighs about 8.3 lb per gallon, so filled weight is the empty weight plus gallons times 8.3. For example, a 100 lb shell holding 100 gallons weighs about 930 lb. That weight keeps the unit in place. It does not make it a crash barrier. Units drain in minutes for redeployment and come in orange, white, yellow, and (less commonly) custom colors.'),
    h('ul', null,
      h('li', null, h('strong', null, 'Strengths: '), 'fast deploy, light to ship, redeployable, links end-to-end, easy to graphics-wrap for events.'),
      h('li', null, h('strong', null, 'Weaknesses: '), 'most models are channelizers with no crash test behind them. Sun makes the plastic brittle over time. Will move on impact, so do not count on one to stop a vehicle.'),
      h('li', null, h('strong', null, 'Typical use: '), 'guiding traffic and pedestrians, construction-site perimeters, event staging, parking-lot work.'),
    ),

    h('h2', null, 'Concrete Jersey barriers - the case for them'),
    h('p', null, 'Concrete Jersey barriers are precast 10-20 ft sections, about 4,000 to 8,000 lb each. Tested designs are evaluated under MASH (Manual for Assessing Safety Hardware), and they are the usual choice where the plan calls for a barrier between traffic and workers. Match the test level, section length, and connection hardware to the project spec.'),
    h('ul', null,
      h('li', null, h('strong', null, 'Strengths: '), 'crash-tested designs are available for high-speed traffic. Not affected by sun, and holds up to repeated use.'),
      h('li', null, h('strong', null, 'Weaknesses: '), 'heavy to transport (a truck runs out of weight at about 11 ten-foot sections). Requires a knuckle-boom or crane to set. Does not redeploy quickly.'),
      h('li', null, h('strong', null, 'Typical use: '), 'highway lane separations, freeway median work zones, long-term construction barriers, large permanent-style perimeters.'),
    ),

    h('h2', null, 'Crash rating matters more than appearance'),
    h(
      'p',
      null,
      'A plastic Jersey barrier looks like a concrete Jersey barrier but does not perform like one in a crash. If a specific model has been tested, the MASH test level tells you the impact speed used:',
    ),
    h('ul', null,
      h('li', null, h('strong', null, 'TL-1: '), 'impact speed of about 31 mph.'),
      h('li', null, h('strong', null, 'TL-2: '), 'impact speed of about 44 mph.'),
      h('li', null, h('strong', null, 'TL-3: '), 'impact speed of about 62 mph.'),
    ),
    h('p', null, 'Do not assume any level for plastic as a class. Most plastic Jersey barriers, filled or empty, are channelizing devices. Only specific models tested under MASH (or NCHRP 350 for older hardware) may be used as a barrier, only up to the tested level, and only when installed exactly as tested: fill level, connection hardware, length, and anchorage. MUTCD Section 6K.10 says plastic channelizers should not be used to shield obstacles or protect workers unless they have been tested and accepted as a barrier. Get the test level and acceptance letter for the exact model.'),

    h('h2', null, 'Side-by-side specs'),
    h('p', null, 'Plastic Jersey is lighter and much faster to deploy. Concrete takes heavy equipment to set, and it stands up to weather and knocks better, so it is the usual fit for long projects.'),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h('thead', null, h('tr', null,
          h('th', { className: 'text-left p-2 border-b' }, 'Spec'),
          h('th', { className: 'text-left p-2 border-b' }, 'Plastic 6 ft'),
          h('th', { className: 'text-left p-2 border-b' }, 'Concrete 10 ft'),
        )),
        h('tbody', null,
          h('tr', null, h('td', { className: 'p-2' }, 'Weight empty / set'), h('td', { className: 'p-2' }, '65-170 lb'), h('td', { className: 'p-2' }, '4,000 lb (10 ft) to 8,000 lb (20 ft)')),
          h('tr', null, h('td', { className: 'p-2' }, 'Deploy crew + equipment'), h('td', { className: 'p-2' }, '2 people + water source'), h('td', { className: 'p-2' }, 'Crane / boom truck')),
          h('tr', null, h('td', { className: 'p-2' }, 'Time per 100 ft'), h('td', { className: 'p-2' }, '~30 min'), h('td', { className: 'p-2' }, '~2 hr')),
          h('tr', null, h('td', { className: 'p-2' }, 'Check for wear'), h('td', { className: 'p-2' }, 'Cracks, leaks, pale or brittle plastic'), h('td', { className: 'p-2' }, 'Broken corners, exposed steel, damaged connectors')),
          h('tr', null, h('td', { className: 'p-2' }, 'Crash test'), h('td', { className: 'p-2' }, 'None for most models; ask for the letter'), h('td', { className: 'p-2' }, 'Depends on design; match the project spec')),
        ),
      ),
    ),

    h('h2', null, 'Linking sections together'),
    h('p', null, 'Both types interlock end-to-end. Plastic uses a pin-and-socket or J-hook connector; concrete uses a steel pin-and-loop or shear-key cast into the section. The connection matters because an unlinked line is a series of independent obstacles. Linking plastic channelizers keeps the line straight and closes gaps, but it does not turn them into a crash barrier.'),

    h('h2', null, 'Hybrid setups for ramps and tapers'),
    h(
      'p',
      null,
      'A common pattern on highway projects: concrete Jersey where workers or hazards need protection from traffic, and plastic units only where the job is to guide traffic or pedestrians. Follow the traffic control plan for where one ends and the other begins. See ',
      h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'the water-filled barriers buying guide'),
      ' for the plastic-side details.',
    ),
  ),
  faqs: [
    {
      q: 'Are plastic Jersey barriers MASH-rated?',
      a: 'Most are not. Most plastic Jersey barriers, filled or empty, are channelizing devices that do not stop vehicles. A few specific models have been tested under MASH and can be used as a barrier up to the tested level, if installed exactly as tested. Ask for the test level and acceptance letter for the exact model.',
    },
    {
      q: 'Can I use plastic Jersey barriers on an Interstate?',
      a: 'Only for channelizing, unless the exact model has been tested and accepted as a barrier at the level the project requires and is installed as tested. To protect workers or shield a hazard next to high-speed traffic, use the crash-tested barrier named in the plan.',
    },
    {
      q: 'How fast can a two-person crew deploy plastic Jersey barriers?',
      a: 'Placing them is quick, because two people can carry an empty unit. Filling takes longest. To estimate it, multiply the units by the gallons in each and divide by your flow in gallons per minute.',
    },
    {
      q: 'How heavy is a concrete Jersey barrier?',
      a: 'A standard 10 ft concrete Jersey barrier weighs about 4,000-5,000 lb. A 20 ft section is about 8,000 lb or more. Always confirm the weight before scheduling delivery - your boom truck has to pick the heaviest single section.',
    },
    {
      q: 'Do plastic Jersey barriers leak?',
      a: 'Quality barriers from a reputable manufacturer hold water for the duration of a typical project (months) without significant loss. UV-degraded older barriers can crack and seep. Inspect any used plastic Jersey before deploy - cracks are visible by eye.',
    },
    {
      q: 'Can I fill plastic Jersey barriers with sand instead of water?',
      a: 'Some manufacturers approve sand fill; others do not. Sand-filled barriers are heavier (about 1.5x water) but cannot be drained for redeployment - you have to dig them out. Water is the default for projects that move.',
    },
  ],
  relatedProducts: [
    { label: 'Jersey Barriers', path: '/water-filled-barriers' },
    { label: 'Water-Filled Barriers', path: '/water-filled-barriers' },
    { label: 'Barricades', path: '/barricades' },
    { label: 'Get a Quote', path: '/contact' },
  ],
  relatedArticles: [
    'water-filled-barriers-buying-guide',
    'jersey-barricades-guide',
    'road-barriers-types-comparison',
  ],
}
