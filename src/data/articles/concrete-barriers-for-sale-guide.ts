import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "concrete barriers for sale" (~500/mo, High comp).
 * Commercial-comparison structure: concrete vs. plastic vs. water-filled vs. used,
 * with cost math, freight reality, and a buy-recommendation matrix by use case.
 */
export const articleConcreteBarriersForSaleGuide: Article = {
  slug: 'concrete-barriers-for-sale-guide',
  title: 'Concrete Barriers for Sale: New, Used, and the Plastic Alternatives Worth Considering',
  excerpt:
    'A 10-ft Jersey-shape concrete barrier weighs about 4,000 lb, so freight decides whether it makes sense for your job. Here is how new and used concrete compare with plastic and water-filled options on weight, crash rating, and use case.',
  metaDescription:
    'Concrete barriers for sale, new and used: weights, crash ratings, freight planning, and a side-by-side comparison with plastic and water-filled barriers.',
  primaryKeyword: 'concrete barriers for sale',
  secondaryKeywords: [
    'concrete barriers',
    'used concrete barriers for sale',
    'jersey barriers for sale',
    'concrete jersey barriers for sale',
    'precast concrete barriers',
  ],
  targetVolume: 500,
  datePublished: '2026-05-08',
  dateModified: '2026-12-27',
  readMinutes: 8,
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Concrete barriers for sale come new from precast yards or used from surplus and end-of-job sales, and ',
      h('strong', null, 'freight can equal or exceed the cost of the barrier itself'),
      '. That is what trips up most first-time buyers: a single 10-ft barrier weighs roughly 4,000 lbs, so even a flatbed trip from a regional yard adds up. Below is the side-by-side weight, crash-rating, and use-case comparison against plastic and water-filled alternatives so you only buy concrete when concrete is actually the right answer.',
    ),

    h('h2', null, 'Quick decision: when concrete is worth the freight'),
    h(
      'p',
      null,
      'Concrete barriers are the right buy when you need (a) a permanent or semi-permanent perimeter, (b) MASH TL-3 or TL-4 crashworthiness on a high-speed roadway, or (c) a heavy fixed perimeter. The crash rating belongs to a specific tested design and connection, so ask for the acceptance letter. They are the wrong buy when the closure lasts under 30 days, when you need to reposition the line frequently, or when site access blocks heavy delivery equipment.',
    ),

    h('h2', null, 'Concrete barrier types compared'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Length / Weight'),
            h('th', { className: 'text-left p-2 border-b' }, 'Crash rating'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best for'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Jersey shape (32 in)'),
            h('td', { className: 'p-2' }, '10 ft / 4,000 lb'),
            h('td', { className: 'p-2' }, 'MASH TL-3'),
            h('td', { className: 'p-2' }, 'Highway median, long-duration work zones'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'F-shape (32 in)'),
            h('td', { className: 'p-2' }, '10 ft / 4,200 lb'),
            h('td', { className: 'p-2' }, 'MASH TL-3'),
            h('td', { className: 'p-2' }, 'Newer DOT specs, slightly safer for occupant impact'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Tall-wall (42–54 in)'),
            h('td', { className: 'p-2' }, '12 ft / 6,000+ lb'),
            h('td', { className: 'p-2' }, 'MASH TL-4 / TL-5'),
            h('td', { className: 'p-2' }, 'Truck-traffic medians, work zones over 55 mph'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Short-section / 6-ft Jersey'),
            h('td', { className: 'p-2' }, '6 ft / 2,400 lb'),
            h('td', { className: 'p-2' }, 'NCHRP 350 (legacy)'),
            h('td', { className: 'p-2' }, 'Tight radii, parking-deck perimeters'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Crash ratings come from FHWA and the AASHTO Manual for Assessing Safety Hardware (MASH). MASH replaced the older NCHRP 350, so older barriers may only have NCHRP 350 paperwork. Each state DOT decides whether it still accepts them. If you are buying for a DOT job, confirm the spec letter on file before paying for inventory that cannot be deployed.',
    ),

    h('h2', null, 'Freight is a big part of the bill, so plan for it'),
    h(
      'p',
      null,
      'Weight sets the limit on a flatbed. At about 4,000 lb each, a truck with a 45,000 lb payload runs out of weight at about 11 barriers, and the carrier may load fewer. Freight is spread across only those few barriers, so distance from the yard shows up quickly in the per-unit cost. Compare delivered totals, not yard prices. Most yards sell partial trailers, but freight per unit goes up sharply.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Loading equipment matters too.'),
      ' You need a forklift, crane or excavator rated for the section weight at the reach you need, with the right barrier attachment. Many skid steers are too small. If your jobsite cannot accept a flatbed and forklift, factor in a transload yard, which adds a handling charge per barrier.',
    ),

    h('h2', null, 'Used concrete barriers — where to find them, what to inspect'),
    h(
      'p',
      null,
      'Used concrete barriers are the contractor budget play. Sources:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'State DOT surplus auctions.'), ' GovDeals, Municibid, and direct DOT bid lists post barriers when DOT replaces aging stock.'),
      h('li', null, h('strong', null, 'Construction company end-of-job sales.'), ' Large GCs sometimes sell down on-hand inventory between jobs. Watch construction equipment classifieds and IronPlanet.'),
      h('li', null, h('strong', null, 'Precast yards with seconds.'), ' Yards selling new barriers often have a small "B-grade" pile — units with cosmetic chips, hairline crack repairs, or off-spec finish. Functionally fine for non-DOT work; priced below new.'),
      h('li', null, h('strong', null, 'Demolition contractors.'), ' Highway widening jobs generate hundreds of removed barriers. Demo crews often want them gone fast.'),
    ),
    h(
      'p',
      null,
      h('strong', null, 'What to inspect on a used barrier:'),
      ' (1) cracks longer than 6 in or wider than 1/16 in — load-path failures; (2) exposed rebar at the lifting points; (3) spalls deeper than 1 in around the connection slots; (4) connection-pin holes that have been drilled out or re-shimmed (the barrier will not lock to the next unit). Walk the line of barriers in the yard before paying — variance is high.',
    ),

    h('h2', null, 'When a plastic or water-filled barrier is the better buy'),
    h(
      'p',
      null,
      'For most non-highway, non-permanent applications, concrete is overkill. Plastic and water-filled units can mark an edge and guide drivers and pedestrians at a fraction of the freight weight, and they can be repositioned without heavy equipment. Most are channelizing devices only. Filled or empty, they do not protect workers or stop vehicles unless the exact model was crash-tested and is installed as tested.',
    ),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Class'),
            h('th', { className: 'text-left p-2 border-b' }, 'Empty weight'),
            h('th', { className: 'text-left p-2 border-b' }, 'Filled weight'),
            h('th', { className: 'text-left p-2 border-b' }, 'Crash rating'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Concrete Jersey'), h('td', { className: 'p-2' }, '4,000 lb'), h('td', { className: 'p-2' }, 'n/a'), h('td', { className: 'p-2' }, 'MASH TL-3')),
          h('tr', null, h('td', { className: 'p-2' }, 'Water-filled plastic'), h('td', { className: 'p-2' }, '65–170 lb'), h('td', { className: 'p-2' }, 'Empty weight + gallons × 8.3 lb'), h('td', { className: 'p-2' }, 'None on most models; check the acceptance letter')),
          h('tr', null, h('td', { className: 'p-2' }, 'Plastic Jersey (sand-fill)'), h('td', { className: 'p-2' }, '65–170 lb'), h('td', { className: 'p-2' }, 'Depends on fill volume'), h('td', { className: 'p-2' }, 'None on most models; check the acceptance letter')),
          h('tr', null, h('td', { className: 'p-2' }, 'Steel longitudinal'), h('td', { className: 'p-2' }, 'About 600 lb'), h('td', { className: 'p-2' }, 'n/a'), h('td', { className: 'p-2' }, 'MASH TL-2 / TL-3 (with anchors)')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'For a one-week parking-lot perimeter or a sidewalk closure, water-filled barriers ship empty (so freight is a small fraction of concrete freight) and you fill on site from a hydrant or a tank truck. The tradeoffs are covered in detail in the ',
      h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'water-filled barriers buying guide'),
      ' and the head-to-head ',
      h('a', { href: '/blog/plastic-jersey-barriers-vs-concrete' }, 'plastic vs concrete jersey comparison'),
      '.',
    ),

    h('h2', null, 'End treatments — the cost everyone forgets'),
    h(
      'p',
      null,
      'The exposed upstream end of a concrete barrier line is a hazard to approaching traffic. The project plan will normally call for an end treatment, such as a crash cushion or impact attenuator, or for the end to be placed away from traffic. End treatments are a separate line item for each end, so check the plan and the state standard and budget for them on top of the barriers themselves.',
    ),

    h('h2', null, 'Buy-decision matrix by use case'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Permanent industrial perimeter (warehouse yard, fuel depot):'), ' buy used concrete. Where no vehicle impact is expected, condition and durability matter more than the crash rating.'),
      h('li', null, h('strong', null, 'Multi-month highway work zone:'), ' buy new MASH TL-3 concrete. Match the spec letter your DOT requires.'),
      h('li', null, h('strong', null, 'Event / parade / festival:'), ' do NOT buy concrete. Use water-filled or steel pedestrian barricades. The freight alone makes concrete impractical for the same length.'),
      h('li', null, h('strong', null, 'Construction site, 6 months or less:'), ' water-filled or plastic Jersey works for marking a perimeter or guiding traffic. If workers need protection from vehicles, use a barrier tested for that job.'),
      h('li', null, h('strong', null, 'Anti-vehicle / security perimeter at low speed:'), ' have the site assessed first. Vehicle security barriers are rated under ASTM F2656, which is separate from MASH.'),
    ),
  ),
  faqs: [
    {
      q: 'What drives the cost of concrete barriers?',
      a: 'Barrier type (standard Jersey or F-shape versus heavier tall-wall units), new versus used condition, and above all freight. At about 4,000 lb per 10-ft unit, a flatbed carries only about 11 barriers at most, so distance from the yard and a full versus partial trailer matter a lot. When you compare suppliers, give each one the run length, road speed, and DOT spec, and ask for a delivered total.',
    },
    {
      q: 'How heavy is a 10-ft concrete Jersey barrier?',
      a: 'A standard 32-inch Jersey-shape 10-ft barrier weighs about 4,000 lb. F-shape units of the same length weigh ~4,200 lb. Tall-wall (42–54 in) 12-ft units weigh 6,000+ lb. Plan for a flatbed and a forklift or crane rated for that weight at the reach you need.',
    },
    {
      q: 'What is the difference between Jersey and F-shape concrete barriers?',
      a: 'Tested designs of both shapes exist at MASH TL-3, but the rating belongs to the specific segment and connection, not the shape. The F-shape has a slightly different lower-face slope that improves vehicle redirection at small impact angles, reducing rollover risk. Check which shape the state spec accepts.',
    },
    {
      q: 'Can I use plastic barriers instead of concrete?',
      a: 'For marking an edge or guiding traffic and pedestrians, often yes. Most plastic barriers, filled or empty, are channelizing devices and do not protect workers or stop vehicles. Only a specific model that was crash-tested and is installed exactly as tested may be used as a barrier, and only up to its tested level. Get the test level and acceptance letter for the exact model.',
    },
    {
      q: 'Where can I find used concrete barriers for sale?',
      a: 'GovDeals and Municibid for state DOT surplus, IronPlanet for highway-widening demolition stock, regional precast yards for B-grade seconds, and large GCs selling down between jobs. Inspect for cracks longer than 6 in, exposed rebar at lifting points, spalls deeper than 1 in around connection slots, and altered pin holes before paying.',
    },
    {
      q: 'Do concrete barriers need an end treatment?',
      a: 'On most roadway jobs the exposed upstream end needs one, and the project plan or state standard will say which type. Budget end treatments separately from barrier units.',
    },
  ],
  relatedProducts: [
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Pedestrian & Crowd Control', path: '/crowd-control-barricades' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
  ],
  relatedArticles: [
    'plastic-jersey-barriers-vs-concrete',
    'water-filled-barriers-buying-guide',
    'jersey-barricades-guide',
  ],
}
