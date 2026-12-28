import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "water filled jersey barriers" (~500/mo, High comp, $31.13 bid).
 * Pillar guide: where they fit between concrete and plastic, ballast math,
 * impact rating, deployment, and what NJ contractors should buy.
 */
export const articleWaterFilledJerseyBarriersGuide: Article = {
  slug: 'water-filled-jersey-barriers-guide',
  title: 'Water-Filled Jersey Barriers: Ballast, Crash Rating, and When to Use Them',
  excerpt:
    'A water-filled jersey barrier is a hollow polyethylene unit shaped like a concrete jersey wall — empty, a 6 ft unit weighs about 65–170 lb by size; filled with water, a standard unit weighs roughly 650 to 900 lb. Most are made to guide traffic, not stop it. Here is when they make sense and how to read a crash rating.',
  metaDescription:
    'Water-filled jersey barriers explained — fill weight, MASH/TL ratings, setup steps, and how they compare to concrete and plastic alternatives.',
  primaryKeyword: 'water filled jersey barriers',
  secondaryKeywords: [
    'water filled barricades',
    'water filled traffic barriers',
    'water filled road barriers',
    'plastic jersey barriers',
    'water ballast barriers',
    'temporary jersey barriers',
  ],
  targetVolume: 500,
  datePublished: '2026-05-17',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/water-filled-jersey-barriers-guide.webp',
  heroAlt: 'Red plastic barrier and orange detour sign beside a fenced sidewalk',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A water-filled jersey barrier is a hollow polyethylene unit molded in the classic jersey wall profile — sloped face, flat top, about 32 inches tall and 6 feet long. Empty it weighs about 65–80 lb; filled, each unit holds 70–100 gallons of water, which brings it to roughly 650 to 900 lb. Taller, wider models weigh more. ',
      h('strong', null, 'The reason crews choose them over concrete: no crane. Two people can place the empty units and fill them from a hose or hydrant; the same run in concrete needs a flatbed and a crane or loader.'),
      ' This guide covers ballast math, crash ratings, where they fit in the closure ladder, and what to buy. You can also ',
      h('a', { href: '/water-filled-barriers' }, 'compare water-filled barrier sizes'),
      '.',
    ),

    h('h2', null, 'What a water-filled jersey barrier actually is'),
    h(
      'p',
      null,
      'The unit is rotationally molded high-density polyethylene (HDPE) with UV stabilizers, traffic-orange or white in color, with internal baffles that limit water sloshing on impact. Each end has a male/female coupling that mates with the next barrier — pin-locked, T-locked, or interlocking flange depending on the manufacturer. End caps and reflective sheeting sell as separate accessories.',
    ),
    h(
      'p',
      null,
      'The jersey shape comes from concrete barriers. On concrete, the sloped lower face helps turn a vehicle back toward its lane. Sharing the shape does not give a plastic unit the same performance. Only a crash test of that exact model, installed the way it was tested, shows what it can do.',
    ),

    h('h2', null, 'Ballast and weight math'),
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
            { className: 'border-b' },
            h('th', { className: 'text-left p-2' }, 'Spec'),
            h('th', { className: 'text-left p-2' }, '4-ft unit'),
            h('th', { className: 'text-left p-2' }, '6-ft unit (standard)'),
            h('th', { className: 'text-left p-2' }, '6-ft tall (42")'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Empty weight'),
            h('td', { className: 'p-2' }, '30–50 lb'),
            h('td', { className: 'p-2' }, '65–80 lb'),
            h('td', { className: 'p-2' }, '75–170 lb'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Water capacity'),
            h('td', { className: 'p-2' }, '50–56 gal'),
            h('td', { className: 'p-2' }, '70–100 gal'),
            h('td', { className: 'p-2' }, '~100 gal at the fill line; 150–180 gal full'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Filled weight'),
            h('td', { className: 'p-2' }, '470–500 lb'),
            h('td', { className: 'p-2' }, '650–900 lb'),
            h('td', { className: 'p-2' }, '900–1,000 lb at 100 gal'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Height'),
            h('td', { className: 'p-2' }, '32"'),
            h('td', { className: 'p-2' }, '32"'),
            h('td', { className: 'p-2' }, '42"'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Typical use'),
            h('td', { className: 'p-2' }, 'Pedestrian channelizing'),
            h('td', { className: 'p-2' }, 'Work zone channelizing'),
            h('td', { className: 'p-2' }, 'Longer runs, exposed sites'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Water weighs 8.34 lb/gal. So an 80-gallon fill adds about 665 lb to a 75 lb empty unit, putting working weight at about 740 lb. A connected 100-ft run (17 standard units) comes to roughly 12,600 lb. Weight helps the line hold its place in wind and against bumps. It does not make the line a crash barrier.',
    ),

    h('h2', null, 'Crash ratings — read the test level, not the marketing'),
    h(
      'p',
      null,
      'Crashworthy temporary barriers are rated under either the older NCHRP 350 or the current MASH (Manual for Assessing Safety Hardware) standard. Test levels are what matter for spec compliance:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'TL-1 '), '— tested at about 31 mph.'),
      h('li', null, h('strong', null, 'TL-2 '), '— tested at about 44 mph.'),
      h('li', null, h('strong', null, 'TL-3 '), '— tested at about 62 mph.'),
      h('li', null, h('strong', null, 'TL-4/5/6 '), '— Single-unit truck through tractor-tanker. These apply to larger concrete and steel systems.'),
    ),
    h(
      'p',
      null,
      'Most plastic barriers are channelizing devices with no barrier rating. Some specific models have been crash tested, and the rating holds only when they are filled, connected and installed the way they were tested. ',
      h('strong', null, 'If a job spec calls for a test level, do not assume a water-filled unit qualifies — confirm the model, the connection method, and the orientation on the manufacturer\'s crash test report.'),
    ),

    h('h2', null, 'Where they fit in the closure ladder'),
    h(
      'p',
      null,
      'Pick by speed and duration. Roughly:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Cones / drums '), '— 25–55 mph, channelizing only, no positive protection. Cheapest and fastest.'),
      h('li', null, h('strong', null, 'Type II / Type III barricades '), '— 0–35 mph, road closures and pedestrian barriers, no impact rating.'),
      h('li', null, h('strong', null, 'Water-filled jersey '), '— a continuous line for channelizing traffic or closing a walkway. Positive protection only with a model tested for it.'),
      h('li', null, h('strong', null, 'Concrete jersey '), '— positive protection where the plan calls for it. Slower to place and needs lifting equipment.'),
      h('li', null, h('strong', null, 'Steel guardrail / TMA '), '— 55+ mph, point hazards, work-vehicle protection.'),
    ),

    h('h2', null, 'Deployment workflow'),
    h(
      'p',
      null,
      'The order of work for a run of water-filled barrier:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Place empty units along the planned line.'),
      h('li', null, 'Connect each end coupling, drop the locking pin.'),
      h('li', null, 'Fill each unit from a hose, hydrant or pump. An 80-gallon fill takes about 3 minutes at 25 gallons per minute.'),
      h('li', null, 'Install reflective sheeting / end treatments / signage.'),
    ),
    h(
      'p',
      null,
      'For removal, reverse the order. The drains at the bottom empty each unit by gravity. Check where the water will go before you open them.',
    ),

    h('h2', null, 'How it compares with the alternatives'),
    h(
      'p',
      null,
      'For a typical 100-foot run:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Water-filled jersey: '), '17 units. Reusable from job to job.'),
      h('li', null, h('strong', null, 'Plastic jersey barriers (no water): '), 'light and easy to move, but wind can shift them.'),
      h('li', null, h('strong', null, 'Concrete jersey: '), '10 ft sections, plus delivery and a crane. Best for permanent or 6+ month installs.'),
    ),
    h(
      'p',
      null,
      'For a contractor doing 4+ medium-duration closures per year, owning a 100-ft water-filled set makes sense because the same units go from job to job.',
    ),

    h('h2', null, 'Common buying mistakes'),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Buying empty plastic jerseys and calling them barriers: '),
        'an unfilled unit is a channelizer. It will not stop a vehicle. If the job spec asks for a barrier with a test level, get the acceptance letter for the exact model.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Mixing manufacturers in one run: '),
        'couplings do not interchange between brands. A Yodock will not lock to a Triton. Buy a full run from one manufacturer or accept gaps in the line.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Underfilling for "easier handling": '),
        'a half-filled unit is more dangerous than empty — it sloshes and walks under impact. Either fill to the line or leave empty for transport.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Skipping the end treatment: '),
        'a blunt-end run is a point hazard. Use a fish-tail end unit or anchor the leading 20 ft per the manufacturer guide.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Storing filled units in freezing weather: '),
        'water expands when it freezes. Drain the units before a freeze, or follow the manufacturer\'s cold-weather instructions. Check that guide before using anything but water.',
      ),
    ),

    h(
      'p',
      null,
      'Related reading: ',
      h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'water-filled barriers buying guide'),
      ', ',
      h('a', { href: '/blog/plastic-jersey-barriers-vs-concrete' }, 'plastic vs concrete jersey barriers'),
      ', and ',
      h('a', { href: '/blog/jersey-barriers-for-sale-near-me' }, 'the four types of jersey barrier compared'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'How much does a water-filled jersey barrier weigh when full?',
      a: 'A standard 32-inch, 6-ft unit holds about 70–100 gallons of water and weighs 650–900 lb filled. Taller 42-inch units hold about 100 gallons at the usual fill line and reach 900–1,000 lb. Empty weight is about 65–170 lb depending on size, so plan on two people for the larger ones.',
    },
    {
      q: 'Are water-filled jersey barriers crashworthy?',
      a: 'Not by default. Most plastic barriers are channelizing devices. Some specific models have passed MASH or NCHRP 350 tests, and the rating applies only when they are filled, connected and installed as tested. Ask for the test level and acceptance letter for the exact model.',
    },
    {
      q: 'What is the difference between water-filled jersey barriers and concrete jersey barriers?',
      a: 'Same profile, different material. Concrete is used where the plan calls for positive protection from vehicles. Most water-filled units guide traffic and people instead, but they are light when empty and can be placed by hand without a crane.',
    },
    {
      q: 'How fast can a crew set up 100 feet of water-filled barrier?',
      a: 'Filling decides it. A 100-ft run is 17 six-foot units. At 80 gallons each that is about 1,360 gallons, or a little over two hours at 10 gallons per minute and about 14 minutes at 100 gallons per minute. Add time to place, connect and sign the line.',
    },
    {
      q: 'Can I use a water-filled jersey barrier on a highway?',
      a: 'Only if the project plan allows it and the exact model carries the test level the plan calls for. Where workers need protection from high-speed traffic, plans usually specify concrete or steel barrier.',
    },
    {
      q: 'Do water-filled barriers freeze in winter?',
      a: 'Yes — water expands when it freezes and can crack the polyethylene shell or burst the drain valve. Drain units before a freeze, and check the manual before adding anything to the water.',
    },
    {
      q: 'How many water-filled jersey barriers do I need for a typical lane closure?',
      a: 'Standard 6-ft units, 16 per 100 linear feet. A typical short-duration single-lane closure (taper plus buffer plus work zone) runs 300–500 ft, so 50–80 units. For longer closures, add 1 unit per 20 ft of length plus a fish-tail end on each end.',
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
    'plastic-jersey-barriers-vs-concrete',
    'jersey-barriers-for-sale-near-me',
  ],
}
