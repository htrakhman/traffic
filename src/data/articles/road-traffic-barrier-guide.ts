import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "road traffic barrier" (~5K/mo, High comp) + "barricade traffic" /
 * "barricade for traffic". Decision-tree structure: walk the reader from
 * "what is the road, what is the duration, what is the impact risk" to a
 * specific barrier product choice. Distinct from existing "road barriers"
 * pillar and "traffic barriers types comparison" — this one is a
 * decision-flow, not a taxonomy.
 */
export const articleRoadTrafficBarrierGuide: Article = {
  slug: 'road-traffic-barrier-guide',
  title: 'Road Traffic Barriers: A Decision-Tree Guide to Picking the Right One',
  excerpt:
    'Concrete Jersey, water-filled, plastic Jersey, Type III barricade, steel guardrail — five common road traffic barriers, five different jobs. This guide walks the speed, duration, and impact questions to land on the right product the first time.',
  metaDescription:
    'Picking a road traffic barrier? Decision-tree by speed, duration, and impact risk: concrete vs. water-filled vs. plastic Jersey vs. Type III vs. steel.',
  primaryKeyword: 'road traffic barrier',
  secondaryKeywords: [
    'road traffic barriers',
    'traffic barrier',
    'barricade for traffic',
    'barricade traffic',
    'road barrier',
    'highway barrier',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-13',
  dateModified: '2026-12-27',
  readMinutes: 9,
  heroImage: '/photos/blog/road-traffic-barrier-guide.webp',
  heroAlt: 'Yellow road barriers and direction signs closing a city street',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      '"Road traffic barrier" covers everything from a 35 lb plastic Type III barricade to a 4,000 lb concrete Jersey wall — they are not interchangeable, and using the wrong one is either wasted money or a real safety problem. ',
      h('strong', null, 'The first question is whether people need protection from vehicles or drivers just need guidance. After that, look at road speed and how long the barrier stays in place.'),
      ' The decision tree below takes those questions in order.',
    ),

    h('h2', null, 'The five barrier types you will choose between'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Type III barricade'), ' — wooden or plastic A-frame with reflective panels. Channelization only.'),
      h('li', null, h('strong', null, 'Plastic Jersey barrier'), ' — hollow polyethylene shaped like a small concrete Jersey wall. Channelization only.'),
      h('li', null, h('strong', null, 'Water-filled barrier'), ' — plastic shell that fills with water on site. Most are channelizing devices, not crash barriers. Easy to relocate.'),
      h('li', null, h('strong', null, 'Concrete Jersey barrier'), ' — full 10-ft precast concrete unit, ~4,000 lb each. Many designs are crash-tested; ask for the acceptance letter.'),
      h('li', null, h('strong', null, 'Steel guardrail / temporary attenuator'), ' — engineered crash-rated barrier (TL-2, TL-3, TL-4). Used where the plan calls for protection on fast roads.'),
    ),

    h('h2', null, 'Decision 1: What is the posted speed on the road?'),
    h(
      'p',
      null,
      'Speed matters once the plan calls for protection. AASHTO MASH (Manual for Assessing Safety Hardware) tests barriers at set impact speeds. The project plan names the test level; the table shows what each one means:',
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
          h('tr', null, h('th', { className: 'text-left p-2 border-b' }, 'Need'), h('th', { className: 'text-left p-2 border-b' }, 'MASH impact speed'), h('th', { className: 'text-left p-2 border-b' }, 'What to use')),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Channelization only, any speed'), h('td', { className: 'p-2' }, 'Not a barrier use'), h('td', { className: 'p-2' }, 'Type III, plastic or water-filled units, cones, drums')),
          h('tr', null, h('td', { className: 'p-2' }, 'Protection, plan calls for TL-1'), h('td', { className: 'p-2' }, 'About 31 mph'), h('td', { className: 'p-2' }, 'A model tested to TL-1 or higher, installed as tested')),
          h('tr', null, h('td', { className: 'p-2' }, 'Protection, plan calls for TL-2'), h('td', { className: 'p-2' }, 'About 44 mph'), h('td', { className: 'p-2' }, 'A model tested to TL-2 or higher, installed as tested')),
          h('tr', null, h('td', { className: 'p-2' }, 'Protection, plan calls for TL-3'), h('td', { className: 'p-2' }, 'About 62 mph'), h('td', { className: 'p-2' }, 'A model tested to TL-3 or higher, plus the end treatment in the plan')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'A plastic Jersey "barrier" that is meant to protect a worker is a serious safety risk at any speed. Most plastic and water-filled units, filled or empty, are channelizing devices, not crash barriers. Only a specific model that was crash-tested and is installed exactly as tested can be used as a barrier, and only up to its tested level.',
    ),

    h('h2', null, 'Decision 2: How long is the closure?'),
    h(
      'p',
      null,
      'Duration changes the math even more than speed for short-term jobs:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '< 1 day, daytime, low speed, no protection needed:'), ' Cones + Type III barricades. Saves the cost and time of staging a heavy barrier.'),
      h('li', null, h('strong', null, '1 day to 1 week:'), ' Water-filled units work for channelizing. They drop in empty and fill on site; pickup truck and a hose, no crane. If workers need protection, use a crash-tested barrier even on a short job.'),
      h('li', null, h('strong', null, '1 week to several months:'), ' Concrete Jersey barriers. Higher install cost (crane truck), but they pay back over a long deployment because you do not need to refill or replace.'),
      h('li', null, h('strong', null, '> 6 months:'), ' Concrete Jersey or engineered steel barrier. Plastic and water-filled units fade and crack in continuous outdoor exposure.'),
    ),

    h('h2', null, 'Decision 3: Is impact protection actually required?'),
    h(
      'p',
      null,
      'A lot of "barriers" you see on a job are doing channelization, not impact protection. The two roles are different:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Channelization'), ' = "tell the driver to go around this." Type III barricades, plastic Jersey, cones, drums.'),
      h('li', null, h('strong', null, 'Impact protection'), ' = "if the driver does not go around, this stops or redirects the vehicle." Crash-tested concrete or steel barrier and crash cushions, or another specific model with an acceptance letter.'),
    ),
    h(
      'p',
      null,
      'A simple test: is there a worker or excavation directly behind the barrier where a vehicle strike would cause injury or fall? If yes, you need impact protection. If no — the "behind the barrier" is a closed shoulder or a paved staging area — channelization is enough.',
    ),

    h('h2', null, 'The decision tree, end to end'),
    h(
      'p',
      null,
      'Walk these questions in order:',
    ),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'Is the road open to traffic at the posted speed during the work?'), ' If no, cones + Type III are usually enough. If yes, continue.'),
      h('li', null, h('strong', null, 'Is anything behind the barrier that a strike could harm?'), ' If no, channelization product is the right call. If yes, continue.'),
      h('li', null, h('strong', null, 'How long does the closure run?'), ' For channelizing: under a day → cones + Type III, longer → drums or water-filled units. For protection, duration does not change the need for a crash-tested barrier.'),
      h('li', null, h('strong', null, 'What is the posted speed?'), ' If protection is needed, the project plan sets the MASH test level. TL-1, TL-2, and TL-3 use impact speeds of about 31, 44, and 62 mph.'),
      h('li', null, h('strong', null, 'Can a truck and forklift get to the site?'), ' If no, water-filled units (light when empty) are easier to place for channelizing. If protection is needed, ask the engineer which tested barrier can be delivered.'),
    ),

    h('h2', null, 'Worked examples: four common scenarios'),
    h('h3', null, 'Scenario A: Half-day sidewalk excavation, 30 mph residential street'),
    h(
      'p',
      null,
      'Speed is moderate, duration is short, vehicles will not realistically reach the excavation if cones are correctly placed. Answer: 28-inch cones (taper + buffer) + Type III barricades on the closure end + a SIDEWALK CLOSED sign. No barrier wall needed.',
    ),

    h('h3', null, 'Scenario B: 5-day utility cut, 40 mph county road'),
    h(
      'p',
      null,
      'Workers in the excavation, road open at posted speed during work hours, week-long duration. Cones alone do not protect the excavation if a vehicle leaves the travel lane. Answer: ',
      h('a', { href: '/blog/concrete-barriers-for-sale-guide' }, 'a crash-tested barrier'),
      ' along the excavation at the test level the plan names, cones for the taper, Type III for the closure end. Most water-filled units are channelizing devices and do not protect the crew. Use one here only if the exact model was tested and is installed as tested.',
    ),

    h('h3', null, 'Scenario C: 6-month bridge deck replacement, 55 mph state highway'),
    h(
      'p',
      null,
      'Long duration, freeway speed, work crew adjacent to live traffic. Answer: ',
      h('a', { href: '/blog/concrete-barriers-for-sale-guide' }, 'concrete Jersey barriers'),
      ' on the full work-zone length, MASH TL-3 rated, with a crash cushion / attenuator on the upstream end. Plus arrow boards, message boards, and a flagger setup. Check your state DOT\'s standard for the exact configuration it requires on this kind of job.',
    ),

    h('h3', null, 'Scenario D: Parking-lot event, 200-car capacity'),
    h(
      'p',
      null,
      'No live traffic, but vehicles will be moving slowly through the lot. Answer: ',
      h('a', { href: '/blog/plastic-jersey-barriers-vs-concrete' }, 'plastic Jersey barriers'),
      ' for visual channelization of lanes plus event entrance/exit, supplemented with cones. Hollow plastic Jerseys can be moved by 2–3 people and stack on a trailer for off-event storage.',
    ),

    h('h2', null, 'Weight and logistics summary'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Barrier'),
            h('th', { className: 'text-left p-2 border-b' }, 'Unit weight'),
            h('th', { className: 'text-left p-2 border-b' }, 'Install gear'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Type III barricade'), h('td', { className: 'p-2' }, '35–45 lb'), h('td', { className: 'p-2' }, 'Two hands')),
          h('tr', null, h('td', { className: 'p-2' }, 'Plastic Jersey'), h('td', { className: 'p-2' }, 'About 65–80 lb empty (6 ft, 32 in)'), h('td', { className: 'p-2' }, 'Two-person carry')),
          h('tr', null, h('td', { className: 'p-2' }, 'Water-filled (6 ft)'), h('td', { className: 'p-2' }, '65–170 lb empty; add gallons × 8.3 lb'), h('td', { className: 'p-2' }, 'Pickup + hose')),
          h('tr', null, h('td', { className: 'p-2' }, 'Concrete Jersey (10 ft)'), h('td', { className: 'p-2' }, '~4,000 lb'), h('td', { className: 'p-2' }, 'Crane / boom truck')),
          h('tr', null, h('td', { className: 'p-2' }, 'Steel guardrail / attenuator'), h('td', { className: 'p-2' }, 'Varies'), h('td', { className: 'p-2' }, 'Engineered install')),
        ),
      ),
    ),

    h('h2', null, 'What about Type II barricades?'),
    h(
      'p',
      null,
      'Type II is the smaller barricade with two striped rails. Like Type III, it is a channelizing device, not a crash barrier. The MUTCD points to Type II or III on high-speed roads, and says Type III should be used to close a road. For comparison details, see the ',
      h('a', { href: '/blog/type-iii-barricade-vs-type-i-type-ii' }, 'Type I vs. II vs. III barricade guide'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'What is the most common type of road traffic barrier?',
      a: 'On municipal and county work, the common choices are the Type III barricade (plastic A-frame) for closure-end channelization and water-filled units for longer channelizing runs. Concrete Jersey is the usual choice on state-highway and freeway work where deployments run weeks or longer.',
    },
    {
      q: 'How do I choose between a water-filled and concrete Jersey barrier?',
      a: 'Start with protection. If workers or a hazard must be shielded from vehicles, use a barrier with a crash-test acceptance letter; many concrete designs have one, and most water-filled units do not. If the job is only channelizing, water-filled wins on jobs under 2 weeks and on sites without crane access — they arrive empty, fill on-site from a hydrant or truck tank, and drain at the end. Concrete wins on jobs longer than 2 weeks (no refilling) and where crane install is already in the budget.',
    },
    {
      q: 'What MASH rating do I need for a 45 mph road work zone?',
      a: 'The project plan or the state DOT sets it. For reference, MASH TL-2 uses an impact speed of about 44 mph and TL-3 about 62 mph. Get the acceptance letter for the exact model. Most water-filled products are not crash-rated.',
    },
    {
      q: 'Are plastic Jersey barriers crash-rated?',
      a: 'Most plastic Jersey barriers are not crash-rated — they are channelization devices. Filling them with water does not change that. A small number of specific models have been crash-tested, and they count as a barrier only when installed exactly as tested. If you need crash protection, get the test level and acceptance letter for the exact model.',
    },
    {
      q: 'How long are road traffic barriers (concrete Jersey)?',
      a: 'Standard precast concrete Jersey barriers are 10 ft long, 32 in tall, and weigh roughly 4,000 lb. Some manufacturers also produce 20 ft units. Plastic and water-filled units are typically 4 ft or 6 ft long for easier handling.',
    },
  ],
  relatedProducts: [
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'water-filled-barriers-buying-guide',
    'concrete-barriers-for-sale-guide',
    'plastic-jersey-barriers-vs-concrete',
  ],
}
