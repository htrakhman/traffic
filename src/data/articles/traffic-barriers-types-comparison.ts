import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "traffic barriers" (~5K/mo, High comp 100).
 * Secondary cluster: road barriers, water filled barriers, concrete barriers,
 *   plastic jersey barriers, road traffic barrier, safe barriers.
 * Format: pillar comparison piece across the four major barrier classes
 * (jersey, water-filled, plastic, steel guardrail) with a decision tree.
 */
export const articleTrafficBarriersTypesComparison: Article = {
  slug: 'traffic-barriers-types-comparison',
  title: 'Traffic Barriers Compared: Concrete, Plastic, Water-Filled, and Steel — Which One Belongs on Your Job?',
  excerpt:
    'Traffic barriers split into four practical classes: concrete jersey, plastic jersey, water-filled, and steel guardrail. Most plastic and water-filled units only guide traffic, so start with whether the job needs protection. Here is a decision tree for choosing between them.',
  metaDescription:
    'Concrete jersey, plastic jersey, water-filled, and steel guardrail barriers compared on crash testing, weight, and install time. Includes a decision tree.',
  primaryKeyword: 'traffic barriers',
  secondaryKeywords: [
    'road barriers',
    'water filled barriers',
    'plastic jersey barriers',
    'concrete barriers for sale',
    'road traffic barrier',
    'safe barriers',
  ],
  targetVolume: 5000,
  datePublished: '2026-04-30',
  dateModified: '2026-12-27',
  readMinutes: 10,
  heroImage: '/photos/blog/traffic-barriers-types-comparison.webp',
  heroAlt: 'Red and white barriers with sandbags dividing a wide city road',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'Traffic barriers'),
      ' are built to redirect a vehicle that leaves its lane. The name is also used for plastic units that only guide traffic. Products sold as traffic barriers fall into four practical classes: ',
      h('strong', null, 'concrete jersey barriers'),
      ' (the gray F-shape segments you see on highway projects), ',
      h('strong', null, 'plastic jersey barriers'),
      ' (orange or white polyethylene shells, ballast-filled), ',
      h('strong', null, 'water-filled barriers'),
      ' (interlocking plastic units filled on-site), and ',
      h('strong', null, 'steel guardrail / W-beam'),
      ' (permanent install). The first question is whether the job needs protection or only channelizing. For channelizing, a common choice is ',
      h('strong', null, 'water-filled or plastic jersey'),
      ' because install and teardown are fast. For protecting workers or shielding a hazard, use a specific crash-tested barrier, installed as tested.',
    ),

    h('h2', null, 'Why "traffic barrier" is its own category (not the same as a barricade)'),
    h(
      'p',
      null,
      'In the MUTCD\'s vocabulary, a ',
      h('em', null, 'barricade'),
      ' is a channelizing device — Type I, II, or III — that gives drivers a visual cue but is not designed to stop a vehicle. A ',
      h('em', null, 'barrier'),
      ' is crash-tested under MASH (Manual for Assessing Safety Hardware) or its predecessor NCHRP 350. A barricade guides drivers and is not built to stop a vehicle. A crash-tested barrier, installed as tested, is built to redirect one. Most plastic and water-filled units belong in the first group, even though they are shaped like barriers.',
    ),
    h(
      'p',
      null,
      'For comparison on the channelizer side, see the ',
      h('a', { href: '/blog/type-iii-barricade-vs-type-i-type-ii' }, 'Type III barricade guide'),
      ' — channelizers are typically far cheaper and faster to deploy, but they are not barriers.',
    ),

    h('h2', null, 'The four classes at a glance'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Crash testing'),
            h('th', { className: 'text-left p-2 border-b' }, 'Weight per 10-ft section'),
            h('th', { className: 'text-left p-2 border-b' }, 'Install crew'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best for'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Concrete jersey'), h('td', { className: 'p-2' }, 'Many designs tested to TL-3 or TL-4'), h('td', { className: 'p-2' }, '~4,000 lb'), h('td', { className: 'p-2' }, 'Crane + 2 people'), h('td', { className: 'p-2' }, 'Long projects, protection where the plan calls for it')),
          h('tr', null, h('td', { className: 'p-2' }, 'Plastic jersey (ballasted)'), h('td', { className: 'p-2' }, 'None on most models'), h('td', { className: 'p-2' }, '65–170 lb empty; add ballast weight'), h('td', { className: 'p-2' }, '2 people, no crane'), h('td', { className: 'p-2' }, 'Channelizing, short / medium duration')),
          h('tr', null, h('td', { className: 'p-2' }, 'Water-filled'), h('td', { className: 'p-2' }, 'None on most models'), h('td', { className: 'p-2' }, '65–170 lb empty; add gallons × 8.3 lb'), h('td', { className: 'p-2' }, '2 people, hose'), h('td', { className: 'p-2' }, 'Channelizing, fast deploy, good visibility')),
          h('tr', null, h('td', { className: 'p-2' }, 'Steel W-beam guardrail'), h('td', { className: 'p-2' }, 'Depends on the tested system'), h('td', { className: 'p-2' }, 'Permanent install'), h('td', { className: 'p-2' }, 'Posthole crew + auger'), h('td', { className: 'p-2' }, 'Permanent roadside install only')),
        ),
      ),
    ),

    h('h2', null, 'Concrete jersey barriers — the highway default'),
    h(
      'p',
      null,
      'The 32-inch-tall F-shape concrete segment, typically 10 ft long and weighing about 4,000 lbs. They link together with a steel pin at the top. Many designs have been crash-tested to MASH TL-3 (about 62 mph impact) or TL-4, and the rating applies only when the barrier is installed as tested. You see them on long-duration highway projects such as freeway resurfacing and bridge approaches.',
    ),
    h(
      'p',
      null,
      'Trade-offs: heavy (need a crane or boom truck to set), expensive to move, and they take up real lane footprint. For projects under 30 days, the install + teardown cost is hard to justify. For 60-day or 6-month projects, they pay for themselves in protection and longevity. Buy used from municipal surplus auctions if budget is tight, and check each section for cracks and exposed rebar.',
    ),

    h('h2', null, 'Plastic jersey barriers — the contractor workhorse'),
    h(
      'p',
      null,
      'Polyethylene shells molded in the same F-shape profile as concrete, ballasted with sand or water. A 6 ft unit weighs about 65–170 lb empty, so plan on two people; water adds about 8.3 lb per gallon. Typical color is high-vis orange or yellow with reflective stripes. Most have no crash rating, filled or empty, and work as channelizing devices. They link with internal pins or external lugs.',
    ),
    h(
      'p',
      null,
      'Where they win: install time. Two people can place empty units with no crane. Teardown is fast too — drain or empty, then forklift them onto a flatbed. They are a good fit for short projects that need a clear edge to guide drivers and pedestrians. They do not protect workers unless the exact model was crash-tested and is installed as tested.',
    ),
    h(
      'p',
      null,
      'For more on plastic jersey use cases, see the ',
      h('a', { href: '/blog/jersey-barricades-guide' }, 'jersey barricade guide'),
      '.',
    ),

    h('h2', null, 'Water-filled barriers — fastest deploy'),
    h(
      'p',
      null,
      'Interlocking plastic units (Triton, Ironman, Yodock-style) you fill with water on-site. The water helps them stay in place, and the interlock keeps the line continuous. Most are channelizing devices, not crash barriers. MUTCD Section 6K.10 (11th edition) says such devices should not be used to shield obstacles or protect workers unless they have been tested and accepted as a barrier. They are common on short-duration utility work, parade routes, and outdoor events for marking a line, not for stopping vehicles.',
    ),
    h(
      'p',
      null,
      'Trade-off: in freezing weather you cannot leave them filled with plain water — they crack. Use propylene glycol antifreeze mix or drain them before a freeze. Also, when you need to relocate them mid-job, you have to drain and re-fill, which takes time. For winter work, this is a real consideration.',
    ),

    h('h2', null, 'Steel guardrail and W-beam — permanent only'),
    h(
      'p',
      null,
      'The corrugated W-shape steel beam mounted on wood or steel posts you see on highway shoulders. Install is a posthole/auger operation — these are not portable barriers and not what you want for a 2-week work zone. They are included here because buyers sometimes confuse permanent guardrail with portable barriers.',
    ),

    h('h2', null, 'Decision tree: what to buy'),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'Channelizing only, under 14 days?'), ' → Plastic jersey or water-filled. Fast install/teardown is the win.'),
      h('li', null, h('strong', null, 'Channelizing only, 14 days or more?'), ' → Plastic jersey with proper ballast, or drums.'),
      h('li', null, h('strong', null, 'Project duration 60+ days, any speed?'), ' → Concrete jersey is often worth the crane cost, and many designs have been crash-tested.'),
      h('li', null, h('strong', null, 'Do workers or a hazard need protection, at any speed?'), ' → A specific crash-tested barrier at the test level the plan names. Ask for the acceptance letter.'),
      h('li', null, h('strong', null, 'Need to redirect or move barriers mid-job?'), ' → Plastic jersey beats water-filled (faster, no draining).'),
      h('li', null, h('strong', null, 'Winter work, sub-freezing temps?'), ' → Plastic jersey with sand ballast, or concrete. Avoid water-filled unless you commit to antifreeze.'),
    ),

    h('h2', null, 'What drives the price, and what to buy first'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Concrete jersey:'), ' new or used sections, plus the crane or boom truck needed to set them.'),
      h('li', null, h('strong', null, 'Plastic jersey:'), ' section length and reflective sheeting.'),
      h('li', null, h('strong', null, 'Steel guardrail W-beam:'), ' materials by the linear foot, plus installation.'),
    ),
    h(
      'p',
      null,
      'A common first set of portable barriers is a group of 8–12 plastic jersey sections (covers a typical 100-ft work zone) for channelizing, plus a flatbed-load of cones and Type III barricades for the work upstream and downstream of the line.',
    ),
  ),
  faqs: [
    {
      q: 'What is the difference between a traffic barrier and a barricade?',
      a: 'A traffic barrier is crash-tested (MASH or NCHRP 350) and designed to stop or redirect a vehicle. A barricade is a channelizing device (Type I, II, or III) that gives drivers a visual cue but is not designed to stop a vehicle. Crash-tested concrete and steel systems are barriers. Most plastic jersey and water-filled units are channelizing devices, like Type III barricades and traffic cones.',
    },
    {
      q: 'Will a plastic jersey barrier stop a vehicle?',
      a: 'Do not count on it. Most plastic jersey barriers, filled or empty, are channelizing devices with no crash rating. Only a specific crash-tested model, installed exactly as tested (fill level, connection hardware, length, and anchorage), can serve as a barrier, and only up to its tested level. Get the acceptance letter for the exact model.',
    },
    {
      q: 'Can water-filled barriers be left out in winter?',
      a: 'Not with plain water — they crack when the water freezes and expands. Either drain them before sub-freezing temps, fill them with a propylene glycol antifreeze mix, or switch to plastic jersey with sand ballast for winter work.',
    },
    {
      q: 'When is concrete jersey worth the crane and install cost?',
      a: 'When the plan calls for protection and the concrete design has the right crash-test acceptance, or on long projects where the barrier will not move. For channelizing only on a short project, plastic is easier to place. Remember that any move after the initial delivery needs crane time too.',
    },
    {
      q: 'Do I need traffic barriers or are barricades enough?',
      a: 'If a vehicle leaving the lane could hit a worker, the public, or a hazard (drop-off, excavation, opposing traffic), ask the engineer whether the plan needs a crash-tested barrier. If the job only needs to guide drivers, channelizers (Type III barricades, cones, drums) may be enough. The decision depends on speed, exposure time, and what is on the other side of the line.',
    },
    {
      q: 'What does TL-3 mean for a barrier?',
      a: 'TL-3 is Test Level 3 in MASH (Manual for Assessing Safety Hardware). It uses an impact speed of about 62 mph. TL-1 uses about 31 mph and TL-2 about 44 mph. TL-4 adds a heavier truck test. The rating belongs to one exact model, installed as tested. Check your state DOT\'s standard for the test level it requires on each road class.',
    },
  ],
  relatedProducts: [
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Pedestrian & Crowd Control', path: '/crowd-control-barricades' },
  ],
  relatedArticles: [
    'jersey-barricades-guide',
    'type-iii-barricade-vs-type-i-type-ii',
    'barricades-types-uses-guide',
  ],
}
