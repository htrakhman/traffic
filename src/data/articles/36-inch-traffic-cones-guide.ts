import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "36 inch traffic cones" (500/mo, High comp, $14.35 bid) plus
 * "36 traffic cones", "36 safety cones", and "huge traffic cone" cluster.
 * Pillar buying guide for the largest standard MUTCD cone — the high-speed
 * and nighttime default.
 */
export const article36InchTrafficConesGuide: Article = {
  slug: '36-inch-traffic-cones-guide',
  title: '36 Inch Traffic Cones: When You Need Them, What to Look For, and How to Buy',
  excerpt:
    'The MUTCD does not require 36-inch cones at any speed, but many crews and some project specs choose them for highways and night work. Here is when they make sense and what to look for in a working set.',
  metaDescription:
    '36 inch traffic cones: the MUTCD minimum is 28 inches, even on freeways and at night. See when crews step up to 36-inch, plus cone weights and collar specs.',
  primaryKeyword: '36 inch traffic cones',
  secondaryKeywords: [
    '36 traffic cones',
    '36 safety cones',
    '36 inch safety cones',
    'huge traffic cone',
    'tall cones',
    'big traffic cones',
    'heavy duty traffic cones',
  ],
  targetVolume: 500,
  datePublished: '2026-05-15',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/36-inch-traffic-cones-guide.webp',
  heroAlt: 'Tall orange and white cones along the edge of a road being resurfaced',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      '36-inch traffic cones are a common choice for highway and night work, but ',
      h('strong', null, 'the MUTCD does not require them at any speed. Its minimum for freeways, high-speed roads, and all night use is 28 inches'),
      '. Some agencies and project specs do ask for 36-inch, so check the project spec. They are also the cone you reach for when wind, large vehicles, or low light make a 28-inch cone a poor fit. Below: the size-by-speed rule and the specs that matter when you are buying a working set.',
    ),

    h('h2', null, 'Does the MUTCD require a 36-inch cone?'),
    h(
      'p',
      null,
      'No. Section 6K.03 of the 11th edition MUTCD sets minimum cone heights by road type and time of day, and the tallest minimum is 28 inches. The MUTCD figure treats 40 mph and below as low speed and 45 mph and above as high speed:',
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
            h('th', { className: 'text-left p-2 border-b' }, 'Minimum cone height'),
            h('th', { className: 'text-left p-2 border-b' }, '36-inch needed?'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Daytime, low-speed road (40 mph and below)'), h('td', { className: 'p-2' }, '18 in'), h('td', { className: 'p-2' }, 'No')),
          h('tr', null, h('td', { className: 'p-2' }, 'Daytime, high-speed road (45 mph and above)'), h('td', { className: 'p-2' }, '28 in'), h('td', { className: 'p-2' }, 'Optional, more visible')),
          h('tr', null, h('td', { className: 'p-2' }, 'Nighttime, any speed'), h('td', { className: 'p-2' }, '28 in'), h('td', { className: 'p-2' }, 'Optional, more visible')),
          h('tr', null, h('td', { className: 'p-2' }, 'Freeway / Interstate (any time)'), h('td', { className: 'p-2' }, '28 in'), h('td', { className: 'p-2' }, 'Optional, check the project spec')),
          h('tr', null, h('td', { className: 'p-2' }, 'Long-duration work zone'), h('td', { className: 'p-2' }, 'Same as above'), h('td', { className: 'p-2' }, 'Drums often substitute')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'A road permit can call for a taller cone than the table above. If you are pulling a state DOT permit, read the cone-size line before you load the truck. For the full sizing reference, see the ',
      h('a', { href: '/blog/road-cones-vs-traffic-cones' }, 'road cones vs. traffic cones guide'),
      ' or the ',
      h('a', { href: '/blog/mutcd-taper-length-formula' }, 'MUTCD taper length formula'),
      ' for the matching layout math.',
    ),

    h('h2', null, 'Why crews choose 36-inch over 28-inch'),
    h(
      'p',
      null,
      'Three practical reasons crews step up from a 28-inch cone to a 36-inch cone:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Visibility. '), 'A 36-inch cone stands 8 inches taller than a 28-inch cone, so it is easier to pick out over cars and equipment. That matters most on fast roads, where drivers have less time to react.'),
      h('li', null, h('strong', null, 'Reflective band height. '), 'Cones from 28 to 36 inches use the same MUTCD night pattern: a 6-inch white band 3 to 4 inches from the top and a 4-inch white band about 2 inches below it. On a 36-inch cone those bands sit higher off the road.'),
      h('li', null, h('strong', null, 'Wind and wake stability. '), 'A 36-inch cone usually comes with more weight (10–12 lb in total, against 7 lb for many 28-inch cones), so it is less likely to shift in the wake of a tractor-trailer. A cone that shifts can end up in the live lane.'),
    ),

    h('h2', null, 'Specs to look for in a 36-inch cone'),
    h('h3', null, 'PVC body and color'),
    h(
      'p',
      null,
      'Standard 36-inch cones use a one-piece UV-stable PVC body in fluorescent orange. UV-stable PVC is worth asking for, because PVC without it fades quickly in full sun and faded cones are harder to see. The MUTCD requires work-zone cones to be predominantly orange, so other body colors are not a substitute.',
    ),
    h('h3', null, 'Weight and base material'),
    h(
      'p',
      null,
      'The MUTCD sets no weight for cones, so this is a practical choice. Standard options for a 36-inch cone:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '10 lb cone: '), 'a practical starting point for roadway use. Holds against modest wind and the wake of normal traffic.'),
      h('li', null, h('strong', null, '12 lb cone: '), 'a common contractor choice for interstate and high-speed state-highway work, where tractor-trailer wake is the main problem.'),
      h('li', null, h('strong', null, '15–18 lb cone: '), 'for windy bridge decks, coastal corridors, and any spot where you have lost cones to wind on a previous job.'),
    ),
    h(
      'p',
      null,
      'Most of the weight sits in the base, which keeps the center of gravity low. Ask whether the base is recycled rubber or PVC, and whether the listed weight covers the whole cone.',
    ),
    h('h3', null, 'Reflective collars'),
    h(
      'p',
      null,
      'Cones used at night must be retroreflective or lighted. For cones from 28 to 36 inches, the MUTCD pattern is a 6-inch white band 3 to 4 inches from the top, plus a 4-inch white band about 2 inches below it. Over 36 inches, the pattern changes to alternating orange and white stripes, 4 to 6 inches wide, with at least two of each. The MUTCD does not name an ASTM sheeting type for cones, but many project specs do, so check the spec and ask the supplier which grade is on the cone.',
    ),
    h('h3', null, 'Stack-friendly geometry and storage'),
    h(
      'p',
      null,
      'Cones nest, so a stack grows only a few inches per cone, but a tall stack can tip on a moving truck. Keep stacks low enough to tie down and lift. Pallet counts differ by maker, so ask for the count and the pallet height before ordering in bulk.',
    ),

    h('h2', null, 'The three common 36-inch builds'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Standard: '), 'rubber base, about 10 lb total, double HIP collar.'),
      h('li', null, h('strong', null, 'Heavy-duty: '), 'about 12 lb total, double HIP collar.'),
      h('li', null, h('strong', null, 'Premium: '), 'about 15–18 lb total, diamond-grade collars.'),
    ),
    h(
      'p',
      null,
      'A typical road-construction contractor outfits a 36-inch working set of 24 cones. A larger operation running multiple crews on interstate work usually keeps 60–100 36-inch cones in rotation.',
    ),

    h('h2', null, 'How many 36-inch cones do I need?'),
    h(
      'p',
      null,
      'The MUTCD ties cone count to taper length and speed. Section 6K.01 gives the spacing as guidance: in feet, no more than the speed limit in mph in the taper, and no more than twice the speed limit along the tangent. For a 12 ft lane:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Single-lane closure on a 65 mph interstate: '), '780 ft of taper (12 × 65). At 65 ft spacing that is 13 cones in the taper. Along the work area, 130 ft spacing adds about 8 cones per 1,000 ft.'),
      h('li', null, h('strong', null, 'Single-lane closure on a 55 mph divided highway: '), '660 ft of taper (12 × 55). At 55 ft spacing that is 13 cones in the taper. Along the work area, 110 ft spacing adds about 9 cones per 1,000 ft.'),
      h('li', null, h('strong', null, 'Shoulder closure on a 65 mph interstate: '), 'The taper is shorter than a lane-closure taper, so the count depends mostly on the length of the activity area.'),
      h('li', null, h('strong', null, 'Mobile operation (sweeping, striping): '), 'Follow the device list in the plan. Use at least 28-inch cones, and consider 36-inch because the crew is working in live high-speed traffic.'),
    ),
    h(
      'p',
      null,
      'For the exact taper math, the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'lane closure cone calculator guide'),
      ' walks the formula by speed and offset. Or skip the math and let the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'Site Map Planner'),
      ' generate a layout from your job specs.',
    ),

    h('h2', null, 'Drums vs. 36-inch cones — when to substitute'),
    h(
      'p',
      null,
      'On long-duration closures, or any closure left unattended, many agencies and crews prefer traffic drums to 36-inch cones. Drums are better in three ways:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Wider visibility profile (36-inch cones are 14 inches wide at the base; drums are 18 inches).'),
      h('li', null, 'More weight in a standard setup: about 8 lb for the drum body plus a 20 to 40 lb rubber base.'),
      h('li', null, 'Better resistance to displacement from wind and wake.'),
    ),
    h(
      'p',
      null,
      '36-inch cones are still the right call for short-duration work, mobile operations, and any setup that needs to be rapidly deployed and recovered. For long-duration setups, see the ',
      h('a', { href: '/blog/traffic-barrels-buying-guide' }, 'traffic barrels buying guide'),
      ' to compare drums against 36-inch cones for your job.',
    ),

    h('h2', null, 'Care, lifespan, and replacement triggers'),
    h(
      'p',
      null,
      'There is no set service life. Condition decides it. Replace any cone that:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Has lost a noticeable share of its reflective sheeting.'),
      h('li', null, 'Shows a body crack that runs more than 4 inches.'),
      h('li', null, 'Has UV-faded to a salmon or brick tone. Orange must still read as orange to a driver.'),
      h('li', null, 'Has a base separated or cracked at the cone-base joint.'),
    ),
    h(
      'p',
      null,
      'Wash 36-inch cones quarterly with mild detergent and a soft brush. Pressure-washing is fine on the body but will eventually peel the reflective collars — keep the wand 18 inches off the sheeting.',
    ),

    h('h2', null, 'What to buy for a starter set'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'State DOT permit holder doing periodic interstate work: '), '24× heavy-duty 36-inch cones weighing about 12 lb, with double HIP collars.'),
      h('li', null, h('strong', null, 'Paving / striping contractor running multiple crews: '), '60× heavy-duty 36-inch, mixed across two trucks.'),
      h('li', null, h('strong', null, 'Utility contractor with occasional high-speed work: '), '12–18× heavy-duty 36-inch as a "high-speed kit" supplementing the 28-inch standard set.'),
      h('li', null, h('strong', null, 'Emergency-response / incident-management: '), '24× premium 36-inch cones weighing about 15 lb, with diamond-grade sheeting (these go out in the worst conditions).'),
    ),
  ),
  faqs: [
    {
      q: 'When are 36 inch traffic cones required by MUTCD?',
      a: 'They are not. MUTCD Section 6K.03 sets the minimum at 28 inches for freeways, other high-speed roads, and all night use, and at 18 inches for daytime work on low-speed roads. A 36-inch cone is an optional upgrade under the MUTCD, but an agency or project spec can require it, so check the project spec.',
    },
    {
      q: 'What makes one 36 inch cone cost more than another?',
      a: 'Cone weight and sheeting grade. A heavier cone (12 lb, or 15–18 lb) and diamond-grade collars both cost more than a 10 lb cone with high-intensity prismatic collars. When you compare quotes, check that both list the same cone weight and the same sheeting grade.',
    },
    {
      q: 'How heavy should the base be on a 36 inch cone?',
      a: 'The MUTCD does not set a cone weight. As practical advice, 10 lb is a common starting point for roadway use and 12 lb is a common choice for high-speed work because it resists the wake from passing tractor-trailers. Step up to 15–18 lb for windy bridge decks, coastal corridors, or any spot where you have lost cones to wind.',
    },
    {
      q: 'What is the difference between a 28 inch and 36 inch traffic cone?',
      a: 'Height (28 in vs. 36 in) and typical cone weight (7 lb vs. 10–12 lb). Both use the same MUTCD night pattern, a 6-inch white band over a 4-inch white band. Both also meet the MUTCD minimum height for day, night, and high-speed work. The 36-inch cone is taller and easier to see.',
    },
    {
      q: 'Can I use 36 inch cones for a long-duration overnight closure?',
      a: 'You can, but many agencies and crews prefer traffic drums for closures left in place for days. Drums are wider, heavier, and harder for wind to move. Use 36-inch cones for short-duration, mobile, or rapidly deployed work, and check the project spec for anything longer.',
    },
    {
      q: 'Do 36 inch cones need diamond-grade sheeting?',
      a: 'Not under the MUTCD, which requires night cones to be retroreflective or lighted but does not name an ASTM sheeting type. High-intensity prismatic (HIP) is a common choice. Diamond-grade returns more light and suits incident response and work in live high-speed traffic. Check the project spec, because some name a grade.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Drums & Barrels', path: '/traffic-cones-for-sale' },
    { label: 'Site Map Planner', path: '/tools/cone-taper-calculator' },
    { label: 'Get a Quote', path: '/contact' },
  ],
  relatedArticles: [
    '28-inch-traffic-cones-guide',
    '18-inch-traffic-cones-guide',
    'how-many-cones-for-lane-closure',
  ],
}
