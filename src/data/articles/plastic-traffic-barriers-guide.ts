import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "plastic traffic barriers" (~500/mo, High comp, $13.26 bid).
 * Commercial comparison piece: stacks plastic against concrete, steel,
 * and water-filled options on price, deploy speed, and crash rating.
 */
export const articlePlasticTrafficBarriersGuide: Article = {
  slug: 'plastic-traffic-barriers-guide',
  title: 'Plastic Traffic Barriers: When They Beat Concrete (and When They Do Not)',
  excerpt:
    'Plastic traffic barriers need no crane, and a single contractor can deploy 100 ft in an hour. But most of them only guide traffic. They do not protect workers or stop vehicles. Here is the side-by-side comparison.',
  metaDescription:
    'Plastic traffic barriers compared head-to-head against concrete, steel, and water-filled barriers — weight, deploy speed, MASH/NCHRP crash rating, and the right pick by job type.',
  primaryKeyword: 'plastic traffic barriers',
  secondaryKeywords: [
    'plastic road barriers',
    'plastic crowd control barriers',
    'plastic jersey barriers',
    'plastic safety barriers',
    'plastic barrier vs concrete',
    'water filled plastic barriers',
  ],
  targetVolume: 500,
  datePublished: '2026-05-11',
  readMinutes: 7,
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Plastic traffic barriers are the fastest way to close a lane, route a detour, or mark the edge of a work zone without needing a crane. ',
      h('strong', null, 'A single contractor can deploy 100 linear feet of plastic barrier in 45–60 minutes; the same length in concrete needs a crane, a truck, and half a day.'),
      ' The trade-off: most plastic barriers, filled or empty, do not stop a vehicle. Whether plastic is the right pick comes down to one question: does the job need channelizing or protection? Here is the working comparison.',
    ),

    h('h2', null, 'Plastic vs. concrete vs. steel — the numbers'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Material'),
            h('th', { className: 'text-left p-2 border-b' }, 'Weight per 6 ft'),
            h('th', { className: 'text-left p-2 border-b' }, 'Crash rating'),
            h('th', { className: 'text-left p-2 border-b' }, 'Deploy method'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Plastic (empty)'), h('td', { className: 'p-2' }, '70–90 lb'), h('td', { className: 'p-2' }, 'Channelizing only'), h('td', { className: 'p-2' }, 'One person, pickup')),
          h('tr', null, h('td', { className: 'p-2' }, 'Plastic (water-filled)'), h('td', { className: 'p-2' }, 'Empty weight + gallons × 8.3 lb'), h('td', { className: 'p-2' }, 'None on most models; check the acceptance letter'), h('td', { className: 'p-2' }, 'One person + hose')),
          h('tr', null, h('td', { className: 'p-2' }, 'Steel'), h('td', { className: 'p-2' }, '300–450 lb'), h('td', { className: 'p-2' }, 'Depends on the tested system'), h('td', { className: 'p-2' }, 'Two-person lift / forklift')),
          h('tr', null, h('td', { className: 'p-2' }, 'Concrete (jersey)'), h('td', { className: 'p-2' }, '4,000–6,000 lb'), h('td', { className: 'p-2' }, 'Many designs tested to MASH TL-3 or TL-4'), h('td', { className: 'p-2' }, 'Crane / boom truck')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Plastic empty is the lightest and fastest. Water makes a plastic unit harder to push out of place, but it does not make it a crash barrier. When the plan calls for protection, choose a barrier by its test level and acceptance letter. Steel sits in the middle and is mostly chosen for permanent fixed installations.',
    ),

    h('h2', null, 'Two mistakes to avoid with plastic'),
    h('h3', null, '1. Using a channelizer where workers need protection'),
    h(
      'p',
      null,
      'MUTCD Section 6K.10 (11th edition) says longitudinal channelizing devices should not be used to shield obstacles or protect workers unless they have been tested and accepted as a barrier. That applies at any posted speed. If your TCP says "positive protection," use a specific crash-tested model at the test level the plan names. MASH test levels 1, 2, and 3 use impact speeds of about 31, 44, and 62 mph.',
    ),
    h('h3', null, '2. Treating a filled unit as a crash barrier'),
    h(
      'p',
      null,
      'An empty plastic barrier is a 70-lb channelizing device. Add 50 gallons of water and it weighs about 485 lb (70 lb plus 50 × 8.3 lb). In most cases it is still a channelizing device. A model that was crash-tested counts as a barrier only when it is installed exactly as tested, including the fill level, connection hardware, length, and anchorage. Follow the manufacturer instructions for filling, and keep the acceptance letter on site.',
    ),

    h('h2', null, 'When plastic is the right pick'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Short-duration urban closures (1–7 days).'), ' Sewer-line work, gas-utility cuts, small paving jobs. The deploy and pickup speed dominates the decision.'),
      h('li', null, h('strong', null, 'Pedestrian channelization at events.'), ' Marathons, parades, festivals. Bright orange or white plastic interlocks into long runs and stores flat.'),
      h('li', null, h('strong', null, 'Construction site perimeters (no vehicle exposure).'), ' Where there is no errant-driver risk, plastic barriers can mark the perimeter without the crane.'),
      h('li', null, h('strong', null, 'Median splits on slow access roads.'), ' Subdivision streets, parking-lot conversions, drive-through routing.'),
    ),

    h('h2', null, 'Plastic barrier subtypes — picking among them'),
    h('h3', null, 'Water-filled (Jersey-style)'),
    h(
      'p',
      null,
      'The most common plastic traffic barrier. HDPE shell, 6 ft long, ~32 in tall, with a fill cap on top and a drain on the bottom. Linkable end-to-end with a steel pin or molded interlock. This is the "plastic jersey barrier" most contractors mean when they ask about plastic barriers. See the ',
      h('a', { href: '/blog/plastic-jersey-barriers-vs-concrete' }, 'plastic jersey vs. concrete deep dive'),
      ' for the full comparison.',
    ),
    h('h3', null, 'Low-profile plowable'),
    h(
      'p',
      null,
      'Shorter (16–24 in) plastic barriers designed so a snowplow can blade past without catching. They suit winter work, where a standard barrier can be damaged mid-season. Most are channelizing devices only.',
    ),
    h('h3', null, 'Pedestrian / crowd-control'),
    h(
      'p',
      null,
      'Smaller plastic units (3–4 ft tall, 4 ft long) designed for foot traffic, not vehicles. Used in event work and store-front queue management. Do not confuse them with traffic barriers — they are not built or tested to stop vehicles.',
    ),
    h('h3', null, 'Heavy-duty industrial'),
    h(
      'p',
      null,
      'Some manufacturers make heavier plastic units, some with steel reinforcement, and have had specific models crash-tested. Do not assume a rating from the brand or the weight. Get the test level and acceptance letter for the exact model, and install it exactly as tested.',
    ),

    h('h2', null, 'What goes into a plastic-barrier kit'),
    h(
      'p',
      null,
      'For a 100 ft work-zone setup:',
    ),
    h(
      'ul',
      null,
      h('li', null, '17× 6-ft plastic water-filled barriers (~102 ft of coverage)'),
      h('li', null, '20× linking pins or hardware'),
      h('li', null, '4× reflective end-treatment panels'),
      h('li', null, '1× transfer pump or hydrant fitting'),
    ),
    h(
      'p',
      null,
      'The whole kit is reusable. The same coverage in concrete jersey needs a crane or boom truck every time you move it.',
    ),
  ),
  faqs: [
    {
      q: 'Are plastic traffic barriers MUTCD-compliant?',
      a: 'As channelizing devices, they can be. MUTCD Section 6K.10 (11th edition) covers longitudinal channelizing devices and says they should not be used to shield obstacles or protect workers unless they have been tested and accepted as a barrier. Check the project plan for how the unit will be used.',
    },
    {
      q: 'Will a plastic barrier stop a car?',
      a: 'Do not count on it. Most plastic barriers, filled or empty, are channelizing devices and do not stop vehicles. Only a specific crash-tested model, installed exactly as tested, can serve as a barrier, and only up to its tested level. Ask for the acceptance letter for the exact model.',
    },
    {
      q: 'How long does it take to deploy a plastic barrier wall?',
      a: 'A single contractor can deploy and link 100 ft (about 17 units) of plastic water-filled barrier in 45–60 minutes, plus fill time (15–20 minutes with a hydrant or transfer pump). Concrete jersey barriers of equivalent length take 3–5 hours plus crane setup.',
    },
    {
      q: 'What do I need to order for 100 ft of plastic barrier?',
      a: 'Plan on 17 six-foot water-filled sections, about 20 linking pins or hardware, 4 reflective end-treatment panels, and a transfer pump or hydrant fitting for filling. Confirm whether the engineer requires positive protection first, since that decides whether plastic is the right barrier.',
    },
    {
      q: 'Can I leave plastic barriers empty if I just need a visual?',
      a: 'If the TCP calls for channelization only, check the manufacturer instructions for whether the unit can be used empty and how to keep it from moving in wind. Neither an empty nor a filled unit counts as protection unless the exact model was crash-tested and is installed as tested.',
    },
    {
      q: 'Do plastic barriers fade in the sun?',
      a: 'HDPE with UV stabilizer (standard for traffic-grade plastic barriers) holds color for 5–7 years before noticeable fade. Reflective sheeting on the end-treatment panels fades faster — plan to replace sheeting every 2–3 years for high-use units.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Plastic Water-Filled Barriers', path: '/barricades' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
  ],
  relatedArticles: [
    'plastic-jersey-barriers-vs-concrete',
    'water-filled-barriers-buying-guide',
    'low-profile-barricades-guide',
  ],
}
