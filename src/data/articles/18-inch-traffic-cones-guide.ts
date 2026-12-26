import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "18 inch traffic cones" (500/mo, High comp, $10.02 bid) plus
 * "18 traffic cones" and related size-specific terms. Pillar guide for the
 * smallest MUTCD-allowed roadway cone size.
 */
export const article18InchTrafficConesGuide: Article = {
  slug: '18-inch-traffic-cones-guide',
  title: '18 Inch Traffic Cones: When They Are Legal, How to Use Them, and What to Buy',
  excerpt:
    '18-inch cones are the smallest size the MUTCD allows on a public road, and only for daytime work on low-speed roads. Here is the size-by-speed chart and the buying guide.',
  metaDescription:
    '18 inch traffic cones are allowed by the MUTCD for daytime work on low-speed roads. See the size-by-speed rules, off-road uses, specs, and buying tips.',
  primaryKeyword: '18 inch traffic cones',
  secondaryKeywords: [
    '18 traffic cones',
    '18 in cones',
    'short traffic cones',
    'small traffic cones',
    'parking lot cones',
    'mutcd 18 inch cone',
  ],
  targetVolume: 500,
  datePublished: '2026-05-10',
  readMinutes: 8,
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      '18-inch traffic cones are the smallest size the MUTCD allows on a public road. ',
      h('strong', null, 'Section 6K.03 allows them in daytime on low-speed roads. The MUTCD does not govern how you use them in places such as warehouses and sports fields.'),
      ' At night, and on freeways and other high-speed roads, the minimum is 28 inches. Below is the full size-by-speed rule, when 18-inch is the right call, when to size up, and how to buy a working set.',
    ),

    h('h2', null, 'The MUTCD rule for 18-inch cones'),
    h(
      'p',
      null,
      'Section 6K.03 of the 11th edition MUTCD sets minimum cone height by road type and time of day. The MUTCD figure treats 40 mph and below as low speed and 45 mph and above as high speed. The relevant lines for 18-inch:',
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
            h('th', { className: 'text-left p-2 border-b' }, 'Condition'),
            h('th', { className: 'text-left p-2 border-b' }, '18-inch allowed?'),
            h('th', { className: 'text-left p-2 border-b' }, 'Size you actually need'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Daytime, low-speed road (40 mph and below)'), h('td', { className: 'p-2' }, 'Yes'), h('td', { className: 'p-2' }, '18 in')),
          h('tr', null, h('td', { className: 'p-2' }, 'Daytime, high-speed road (45 mph and above)'), h('td', { className: 'p-2' }, 'No'), h('td', { className: 'p-2' }, '28 in')),
          h('tr', null, h('td', { className: 'p-2' }, 'Freeway, any time'), h('td', { className: 'p-2' }, 'No'), h('td', { className: 'p-2' }, '28 in')),
          h('tr', null, h('td', { className: 'p-2' }, 'Nighttime, any speed'), h('td', { className: 'p-2' }, 'No'), h('td', { className: 'p-2' }, '28 in, retroreflective or lighted')),
          h('tr', null, h('td', { className: 'p-2' }, 'Off-roadway (parking lot, warehouse)'), h('td', { className: 'p-2' }, 'Yes'), h('td', { className: 'p-2' }, 'No MUTCD size rule for most private lots; 18 in is common')),
          h('tr', null, h('td', { className: 'p-2' }, 'Sports / coaching / training'), h('td', { className: 'p-2' }, 'Yes'), h('td', { className: 'p-2' }, 'No MUTCD size rule; 18 in is common')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'For the full size-by-speed reference, see the ',
      h('a', { href: '/blog/road-cones-vs-traffic-cones' }, 'road cones guide'),
      '.',
    ),

    h('h2', null, 'When 18-inch is the right cone'),
    h('h3', null, 'Parking lots and parking enforcement'),
    h(
      'p',
      null,
      '18-inch cones are the standard for parking lots, parking-space reservation, valet zones, and lot-closure work. The lower height means easier handling, faster deployment, more stack-density on a truck or cart, and less interference with sightlines for drivers. A typical parking attendant can carry six 18-inch cones in two hands and deploy them in under a minute.',
    ),
    h('h3', null, 'Indoor and warehouse routing'),
    h(
      'p',
      null,
      'Inside warehouses, distribution centers, manufacturing floors, and large retail back-of-house, 18-inch cones mark hazards (spills, equipment, blocked aisles) without obstructing forklifts or scissor lifts. The smaller footprint matters in tight spaces.',
    ),
    h('h3', null, 'Sports, athletics, and training'),
    h(
      'p',
      null,
      'Coaches, trainers, and PE teachers buy 18-inch cones in bulk for drills, agility ladders, and field marking. They show up clearly against grass and turf, stack neatly, and survive being run over by athletes (PVC bodies on rubber bases — the standard road cone construction works fine here).',
    ),
    h('h3', null, 'Driveways, residential streets, and HOA private roads'),
    h(
      'p',
      null,
      'On a private residential road or driveway, MUTCD does not apply. 18-inch cones work for property-management routing — closing a driveway during a delivery, marking a private parking spot, or routing around a contractor working the lot.',
    ),
    h('h3', null, 'Slow-speed urban segments — with caveats'),
    h(
      'p',
      null,
      'On posted 25 mph residential streets, daytime use of 18-inch cones is allowed by the MUTCD, but ',
      h('strong', null, 'check the local jurisdiction'),
      ' — some municipalities specify 28-inch as the local minimum. For work on a state road, check your state DOT\'s standard as well.',
    ),

    h('h2', null, 'When 18-inch is wrong (and what to use)'),
    h(
      'p',
      null,
      'If any of the following apply, do not deploy 18-inch cones:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'The road is high-speed (45 mph and above), day or night'),
      h('li', null, 'Nighttime work on a public road, at any speed'),
      h('li', null, 'State or municipal road with a stated minimum cone size in the spec'),
      h('li', null, 'Long-duration closure on a public road where the plan calls for drums or taller cones'),
      h('li', null, 'Any DOT-permitted TCP that lists 28-inch as the minimum'),
    ),
    h(
      'p',
      null,
      'The default upgrade is 28-inch with a 7-lb base — the contractor standard for most road work. See the ',
      h('a', { href: '/blog/large-traffic-cones-buying-guide' }, 'large traffic cones buying guide'),
      ' for the next size up.',
    ),

    h('h2', null, 'Specs to look for in an 18-inch cone'),
    h('h3', null, 'PVC body'),
    h(
      'p',
      null,
      'Standard 18-inch cones use a one-piece PVC body in fluorescent orange. UV-stable PVC keeps color through 18–36 months of outdoor exposure; cheaper non-UV PVC fades in 6–12 months. For a working set you will keep through multiple seasons, pay the small premium for UV-stable.',
    ),
    h('h3', null, 'Base weight and material'),
    h(
      'p',
      null,
      'Most 18-inch cones ship with a 3-lb or 4-lb base. The base material is more important than the weight at this size — a recycled-rubber base survives multiple drive-overs; a soft PVC base cracks on the first impact. For warehouse and sports use, soft PVC is fine. For any outdoor use where wind matters, get rubber.',
    ),
    h('h3', null, 'Reflective collar (optional but worth it)'),
    h(
      'p',
      null,
      'The MUTCD white-band layout is written for cones 28 inches and taller, because 28 inches is the minimum height for night use on a road. A single 4-inch reflective collar on an 18-inch cone still adds visibility for the off-roadway uses that creep into low light (warehouse third shift, valet at sundown, driveway use after dusk). Plain orange cones with no reflective sheeting are fine for sports and indoor use.',
    ),
    h('h3', null, 'Stack-friendly geometry'),
    h(
      'p',
      null,
      'A good 18-inch cone stacks to 12–18 high without locking. Cheaper cones either lock together (annoying when you need them fast) or topple at low stack heights. Test before bulk-buying.',
    ),

    h('h2', null, 'The three common 18-inch builds'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Sports / training: '), 'no reflectivity, soft PVC base.'),
      h('li', null, h('strong', null, 'Standard parking lot: '), 'UV PVC, rubber base, no reflective.'),
      h('li', null, h('strong', null, 'Outdoor work: '), 'UV PVC, rubber base, single 4 in collar.'),
    ),

    h('h2', null, 'How many do I need?'),
    h(
      'p',
      null,
      'For parking-lot work, the rule of thumb is one cone every 8–10 ft of channelized path. A typical parking-lot lane closure (one row of spaces, ~80 ft long) needs 8–12 cones. A small event setup (entry queue + parking marshalling) needs 30–60. A valet operation typically deploys 12–24 cones at a time.',
    ),
    h(
      'p',
      null,
      'For sports and training, count by drill: a typical agility-ladder drill uses 8–12 cones, a multi-station practice uses 30–50.',
    ),

    h('h2', null, 'Care and lifespan'),
    h(
      'p',
      null,
      'Indoors, an 18-inch cone is essentially permanent — they last 5+ years with light handling. Outdoors, expect 18–36 months before UV fade reaches the "replace" threshold. Wash with mild soap and water once a quarter to keep them presentable; a faded cone or dust-grimy cone reads cheap and unprofessional.',
    ),

    h('h2', null, 'What to buy for a starter kit'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Property manager / parking lot: '), '24× standard 18-inch UV PVC with rubber base, no reflective.'),
      h('li', null, h('strong', null, 'Valet / hospitality: '), '24× standard 18-inch with single 4-in reflective collar (mixed-light use).'),
      h('li', null, h('strong', null, 'Sports / training: '), '50× sports-spec 18-inch (no reflective, soft PVC base — they will get kicked).'),
      h('li', null, h('strong', null, 'Roadway contractor (rare use case): '), 'Buy 28-inch as your default. It meets the MUTCD minimum height for day, night, and high-speed work, so one size covers every job.'),
    ),
  ),
  faqs: [
    {
      q: 'Are 18-inch traffic cones MUTCD-legal for road work?',
      a: 'Yes, for daytime work on low-speed roads. MUTCD Section 6K.03 sets 18 inches as the minimum there, and the MUTCD figure treats 40 mph and below as low speed. Night work, freeways, and other high-speed roads need at least 28 inches. State and local agencies can set a taller minimum, so check the spec for the road.',
    },
    {
      q: 'Which 18-inch cone spec should I buy?',
      a: 'Match it to the use. Sports and training cones need only a soft PVC base and no reflective collar. Parking-lot cones should have a UV-stable PVC body and a rubber base. For outdoor or mixed-light use, add a single 4-inch reflective collar.',
    },
    {
      q: 'What is the difference between an 18-inch and 28-inch cone?',
      a: 'Height (18 in vs. 28 in), typical base weight (3–4 lb vs. 7 lb), and where the MUTCD allows them. An 18-inch cone is for daytime use on low-speed roads. A 28-inch cone can be used day or night at any speed, and at night it needs a 6-inch white band near the top with a 4-inch white band below it, or lighting.',
    },
    {
      q: 'Can I use 18-inch cones at night?',
      a: 'Not on a public road, where the MUTCD minimum at night is 28 inches. In a warehouse, parking lot, or indoor space you can use them at night, but choose cones with a reflective collar so drivers and forklift operators can see them.',
    },
    {
      q: 'How many 18-inch cones do I need for a parking lot?',
      a: 'Roughly one cone every 8–10 ft of channelized path. A single-lane parking-lot closure needs 8–12 cones. A full event-parking marshalling setup needs 30–60. A valet zone typically deploys 12–24.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Custom Traffic Cones', path: '/traffic-cones-for-sale' },
    { label: 'Site Map Planner', path: '/tools/cone-taper-calculator' },
    { label: 'Get a Quote', path: '/contact' },
  ],
  relatedArticles: [
    'large-traffic-cones-buying-guide',
    'small-traffic-cones-buying-guide',
    'road-cones-vs-traffic-cones',
  ],
}
