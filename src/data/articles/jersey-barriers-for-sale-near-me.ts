import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "jersey barriers for sale near me" (~500/mo, High comp, $11.84 bid).
 * Commercial / decision-tree structure: a near-me buying-intent searcher
 * needs to land on a clear "what should I buy and what does it cost
 * delivered to my zip" answer. We walk concrete vs water-filled vs
 * plastic vs steel, length / weight matrix, NJ delivery economics.
 */
export const articleJerseyBarriersForSaleNearMe: Article = {
  slug: 'jersey-barriers-for-sale-near-me',
  title: 'Jersey Barriers for Sale: Concrete vs. Water-Filled vs. Plastic vs. Steel',
  excerpt:
    '"Jersey barriers for sale" can mean any of four products with very different weights, crash ratings, and use cases. This decision tree picks the right barrier for your job and explains why delivery distance matters.',
  metaDescription:
    'Jersey barriers for sale: 10-ft concrete, water-filled, plastic, and steel compared by weight, crash rating, and use. Decision tree and delivery planning.',
  primaryKeyword: 'jersey barriers for sale near me',
  secondaryKeywords: [
    'jersey barriers for sale',
    'concrete jersey barriers for sale',
    'used jersey barriers',
    'highway barriers for sale',
    'temporary jersey barriers',
  ],
  targetVolume: 500,
  datePublished: '2026-05-09',
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/jersey-barriers-for-sale-near-me.webp',
  heroAlt: 'Red and yellow barriers routing people around a road construction area',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, '"Jersey barriers for sale" covers four different products.'),
      ' They are 10-foot precast concrete, water-filled plastic, empty plastic jersey-shape (cosmetic only), and steel. Match the spec to the threat: using a plastic shape, empty or filled, where a crash-tested barrier is needed is the most serious mistake in this category. This guide walks the decision tree and the delivery planning.',
    ),

    h('h2', null, 'Step 1 — what is the barrier protecting against?'),
    h(
      'p',
      null,
      'Before you compare prices, decide which of these matches your job. The wrong category bought at any price is a wasted purchase.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Protecting people from vehicles (any speed).'), ' You need a specific barrier model that was crash-tested, installed exactly as tested, and used only up to its tested level. Weight alone is not proof. Ask for the acceptance letter.'),
      h('li', null, h('strong', null, 'Channelizing traffic or pedestrians.'), ' Plastic jersey-shape units, empty or water-filled, can guide people and drivers. They do not protect workers or stop vehicles.'),
      h('li', null, h('strong', null, 'Marking off a perimeter without an impact concern'), ' (events, construction staging, no-parking zone). Plastic jersey-shape is fine and cheaper than concrete.'),
      h('li', null, h('strong', null, 'Anti-ram / vehicle-blocking at events.'), ' Ask a security professional for a barrier with a vehicle-impact rating. Plastic units, empty or water-filled, are not a substitute.'),
      h('li', null, h('strong', null, 'Long-term deployment (months to years).'), ' Concrete wins on durability per dollar. Plastic and water-filled UV-degrade after 3–5 outdoor years.'),
    ),

    h('h2', null, 'The four products compared'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Type'),
            h('th', { className: 'text-left p-2 border-b' }, 'Weight per 10 ft'),
            h('th', { className: 'text-left p-2 border-b' }, 'Crash rating'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best for'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Precast concrete'), h('td', { className: 'p-2' }, 'About 4,000 lb or more'), h('td', { className: 'p-2' }, 'Depends on the tested design, often MASH TL-3'), h('td', { className: 'p-2' }, 'Highway, long-term')),
          h('tr', null, h('td', { className: 'p-2' }, 'Water-filled plastic'), h('td', { className: 'p-2' }, 'Empty weight + gallons × 8.3 lb'), h('td', { className: 'p-2' }, 'None on most models; specific models only'), h('td', { className: 'p-2' }, 'Channelizing, fast deploy')),
          h('tr', null, h('td', { className: 'p-2' }, 'Empty plastic jersey-shape'), h('td', { className: 'p-2' }, '65–170 lb'), h('td', { className: 'p-2' }, 'None (channelizing only)'), h('td', { className: 'p-2' }, 'Parking lots, perimeters, events')),
          h('tr', null, h('td', { className: 'p-2' }, 'Steel barriers'), h('td', { className: 'p-2' }, 'About 600 lb'), h('td', { className: 'p-2' }, 'Depends on the tested system'), h('td', { className: 'p-2' }, 'Reusable, small storage footprint')),
        ),
      ),
    ),

    h('h2', null, 'New vs. used precast concrete'),
    h(
      'p',
      null,
      'Used concrete jersey barriers are common in the secondary market, often pulled off finished DOT projects. Used sections cost less than new. The tradeoffs:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Used is fine for cosmetic / channelizing / perimeter work'), ' on private property where impact rating doesn\'t matter.'),
      h('li', null, h('strong', null, 'Used is risky for crashworthy applications.'), ' MASH crash certification applies to the original tested configuration. A used barrier with chips, exposed rebar, or unknown lineage may not perform as tested.'),
      h('li', null, h('strong', null, 'Inspect before buying: '), 'corner spalling, exposed rebar (more than minor), broken pin pockets, hairline cracks longer than 12 inches, and the connection-pin geometry (some older units use J-pins, newer ones use straight pins — incompatible with each other).'),
    ),

    h('h2', null, 'The delivery economics: why distance matters so much'),
    h(
      'p',
      null,
      'Concrete jersey barriers are heavy enough that delivery often costs more than the barrier itself. A flatbed truck with crane (the standard delivery rig) carries roughly 10–14 standard 10-foot concrete barriers per trip. Delivery from a distant supplier costs noticeably more per section than delivery from a nearby one. What moves the total:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Short haul (under 30 miles): '), 'the lowest freight per barrier section.'),
      h('li', null, h('strong', null, 'Long-haul (>200 mi): '), 'the highest freight per section.'),
      h('li', null, h('strong', null, 'Crane / placement at site: '), 'a flat fee for the crane day, regardless of barrier count, so use the crane efficiently and order full truckloads.'),
    ),
    h(
      'p',
      null,
      'A cheaper barrier on paper can end up costing more per section once long-haul freight is added. Compare delivered totals that include the crane.',
    ),

    h('h2', null, 'Water-filled — when it\'s the right choice'),
    h(
      'p',
      null,
      'Water-filled plastic barriers (Yodock, Triton, Armorzone, etc.) are the right product when:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'You need fast deployment and removal. Empty (65–170 lb) they ride on a pickup; concrete needs a flatbed and crane.'),
      h('li', null, 'The job is to guide traffic or pedestrians, not to protect workers. If protection is needed, use only a specific model that was MASH-tested at the right level and installed as tested.'),
      h('li', null, 'You don\'t want post-job freight. Drain them fully, then load them empty.'),
      h('li', null, 'The weather stays above freezing. Water expands about 9% when it freezes and can crack the shell, so follow the manufacturer\'s cold-weather instructions.'),
    ),
    h(
      'p',
      null,
      'See the ',
      h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'water-filled barriers buying guide'),
      ' for the full spec walk-through and the ',
      h('a', { href: '/blog/plastic-jersey-barriers-vs-concrete' }, 'plastic vs. concrete jersey barrier comparison'),
      ' for the long-form decision matrix.',
    ),

    h('h2', null, 'Empty plastic jersey-shape — when it\'s the right choice'),
    h(
      'p',
      null,
      'Empty plastic jersey-shape barriers (HDPE or LLDPE injection-molded) are visually identical to a concrete jersey from 30 feet away but weigh about 65–170 lb empty and stop literally nothing. They\'re the right product for:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Parking-lot perimeter (visual deterrent, not impact rated).'),
      h('li', null, 'Construction staging fence (mark off the lay-down yard).'),
      h('li', null, 'Event boundary marking where vehicles aren\'t a threat.'),
      h('li', null, 'Movie/film production set dressing.'),
      h('li', null, 'Indoor warehouse aisle separation.'),
    ),
    h(
      'p',
      null,
      'Buyers sometimes call these "fake jersey barriers" — and that\'s accurate. The product is honest about being cosmetic. Don\'t put one in front of a vehicle threat.',
    ),
  ),
  faqs: [
    {
      q: 'What determines the delivered price of a jersey barrier?',
      a: 'Three things: which of the four types you need, whether concrete is new or used, and how far it has to travel. Concrete also needs a flatbed and a crane, and the crane day is a flat fee whether you set five sections or a full truckload. Include the job address, section count, and required date when you ask suppliers for a delivered price.',
    },
    {
      q: 'How heavy is a 10-foot concrete jersey barrier?',
      a: '4,000 to 5,000 lb depending on cross-section and aggregate mix. The standard "32-inch tall, F-shape" precast unit is approximately 4,200 lb at 10 feet length. This is why concrete delivery requires a flatbed truck and a crane (or sometimes a hi-rail forklift).',
    },
    {
      q: 'Are used jersey barriers safe?',
      a: 'Used precast concrete is fine for cosmetic, perimeter, or low-speed channelizing work. For crashworthy / MASH-rated applications, used barriers are risky — the original crash certification applies to the as-tested unit. Inspect for corner spalling, exposed rebar, hairline cracks longer than 12 inches, and verify the pin geometry matches your existing fleet.',
    },
    {
      q: 'What is the difference between water-filled and concrete jersey barriers?',
      a: 'Concrete weighs about 4,200 lb per 10 ft and needs a crane, and many designs have been crash-tested. Water-filled plastic is portable (65–170 lb empty for a 6 ft unit), and water adds about 8.3 lb per gallon. Most water-filled units are channelizing devices that do not stop vehicles; only specific tested models can serve as a barrier. Concrete wins on durability and protection; water-filled wins on speed of deployment and removal.',
    },
    {
      q: 'Do plastic jersey barriers count as crash protection?',
      a: 'Most do not, filled or empty. They are channelizing devices that guide drivers and pedestrians. Only a specific model that was crash-tested counts, and only when it is installed exactly as tested, including fill level, connection hardware, length, and anchorage. Get the test level and the acceptance letter for the exact model before you rely on it for protection.',
    },
  ],
  relatedProducts: [
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Pedestrian & Crowd Control', path: '/crowd-control-barricades' },
    { label: 'Fencing & Site Safety', path: '/temporary-fence-panels' },
  ],
  relatedArticles: [
    'concrete-barriers-for-sale-guide',
    'plastic-jersey-barriers-vs-concrete',
    'water-filled-barriers-buying-guide',
  ],
}
