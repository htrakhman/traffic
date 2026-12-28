import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "highway cones" (~5,000/mo, High comp, $10.99 bid).
 * Definitional / "what is X" angle — answers what a highway cone actually is,
 * how it differs from a parking-lot cone, and what the MUTCD requires for
 * highway-speed deployments.
 */
export const articleHighwayConesGuide: Article = {
  slug: 'highway-cones-guide',
  title: 'Highway Cones: What They Are, MUTCD Sizing, and What to Buy (2026)',
  excerpt:
    'Highway cones are the 28" or 36" reflective traffic cones used for travel-lane work at 45+ mph. Here is what separates a highway cone from a parking cone, what the MUTCD requires, and what to keep on the truck.',
  metaDescription:
    'Highway cones explained — MUTCD sizing rules, reflective band rules for night use, typical weights, and how many cones a travel-lane closure takes.',
  primaryKeyword: 'highway cones',
  secondaryKeywords: [
    'highway traffic cones',
    'highway safety cones',
    '36 inch highway cones',
    'reflective highway cones',
    'orange highway cones',
    'mutcd highway cones',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-05',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/highway-cones-guide.webp',
  heroAlt: 'Road crew in safety vests working along a highway with an orange cone',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A highway cone is a ',
      h('strong', null, '28-inch or 36-inch orange traffic cone with two white reflective bands'),
      ', usually weighing about 7 to 12 lb, used on roads where an 18-inch cone is too short. The MUTCD treats cones as channelizing devices. It sets the height and the night-time bands; cone weight and sheeting grade come from the project spec or from good practice. Below: the rules, the sizes, and what to keep on the truck.',
    ),

    h('h2', null, 'What makes a cone a "highway" cone'),
    h(
      'p',
      null,
      'The MUTCD (Manual on Uniform Traffic Control Devices, 11th edition, Section 6K.03) sets minimums for cones used on roadways. The short version, plus one practical point on weight:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Height: '), 'at least 18" by day on low-speed roads (40 mph and below). At least 28" on freeways and other high-speed roads (45 mph and up), for all night use, or where drivers need more conspicuous guidance. The MUTCD does not require 36" at any speed, though some project specs do.'),
      h('li', null, h('strong', null, 'Color: '), 'predominantly orange in work zones.'),
      h('li', null, h('strong', null, 'Reflectorization for nighttime use: '), 'the cone must be retroreflective or lighted. On 28" to 36" cones that means a 6" white band 3" to 4" from the top, plus a 4" white band about 2" below it.'),
      h('li', null, h('strong', null, 'Mass: '), 'the MUTCD section sets no cone weight. In practice many crews use about 7 lb for 28" cones and 10-12 lb for 36" cones so truck wash does not tip them.'),
    ),
    h(
      'p',
      null,
      'A 28" cone with no bands can work by day but not at night. A 28" cone with the 6" and 4" bands meets the MUTCD height and band rules for high-speed roads and night work. Many crews still choose 36" cones on state routes and freeways because drivers see them sooner. Check the project spec before you load the truck.',
    ),

    h('h2', null, 'The size and weight matrix'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Cone'),
            h('th', { className: 'text-left p-2 border-b' }, 'Common road use'),
            h('th', { className: 'text-left p-2 border-b' }, 'Bands for night use'),
            h('th', { className: 'text-left p-2 border-b' }, 'Typical weight'),
            h('th', { className: 'text-left p-2 border-b' }, 'Use case'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, '18"'), h('td', { className: 'p-2' }, '40 mph and below, daytime'), h('td', { className: 'p-2' }, 'Not a night size'), h('td', { className: 'p-2' }, '3 lb'), h('td', { className: 'p-2' }, 'Parking lots, low-speed daytime work')),
          h('tr', null, h('td', { className: 'p-2' }, '28"'), h('td', { className: 'p-2' }, 'Any speed, day or night'), h('td', { className: 'p-2' }, '6" + 4" white'), h('td', { className: 'p-2' }, '7 lb'), h('td', { className: 'p-2' }, 'Local roads, residential closures, general lane work')),
          h('tr', null, h('td', { className: 'p-2' }, '28"'), h('td', { className: 'p-2' }, 'Any speed, day or night'), h('td', { className: 'p-2' }, '6" + 4" white'), h('td', { className: 'p-2' }, '10 lb'), h('td', { className: 'p-2' }, 'Same job, windier conditions / truck wash')),
          h('tr', null, h('td', { className: 'p-2' }, '36"'), h('td', { className: 'p-2' }, 'Any speed; often chosen at 45 mph and up'), h('td', { className: 'p-2' }, '6" + 4" white'), h('td', { className: 'p-2' }, '10 lb'), h('td', { className: 'p-2' }, 'State routes, freeways, travel-lane work')),
          h('tr', null, h('td', { className: 'p-2' }, '36"'), h('td', { className: 'p-2' }, 'Any speed; often chosen for freeways and wind'), h('td', { className: 'p-2' }, '6" + 4" white'), h('td', { className: 'p-2' }, '12 lb'), h('td', { className: 'p-2' }, 'Toll road and interstate work zones')),
        ),
      ),
    ),
    h('p', null, 'The 36" / 10 lb cone is a common choice for state routes and faster roads. The 28" / 7 lb cone covers local roads and meets the MUTCD height for faster ones. An 18" cone is limited to daytime work on low-speed roads, and light ones can tip when a truck passes.'),

    h('h2', null, 'Reflective sheeting: what to check'),
    h(
      'p',
      null,
      'The collar on a highway cone is reflective sheeting laminated onto a vinyl sleeve. ASTM D4956 is the standard that sorts sheeting into types. The MUTCD cone section does not name a type, so the grade comes from the project or agency spec. Three things to check:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'The type on the spec sheet: '), 'the supplier should state the ASTM D4956 type in writing.'),
      h('li', null, h('strong', null, 'The type in the project spec: '), 'if the spec names one, the two must match.'),
      h('li', null, h('strong', null, 'Band size and position: '), 'a 6" band near the top and a 4" band below it for 28" to 36" cones.'),
    ),
    h('p', null, 'Many state DOTs publish their own sheeting requirements, so read the state standard before you buy for a state route. The sheeting grade is a printed line, not a marketing claim.'),

    h('h2', null, 'How highway cones differ from parking cones'),
    h(
      'p',
      null,
      'Three real differences:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Mass. '), 'A parking cone is 3-5 lb. A highway cone is 7-12 lb. The extra mass is in a thicker rubber base, not the cone body. This is what keeps the cone planted when a tractor-trailer passes at 70 mph.'),
      h('li', null, h('strong', null, 'PVC vs. rubber. '), 'Parking cones are usually PVC (lighter, cracks below freezing). Highway cones are PVC body with a recycled rubber base, or fully rubber/PE for cold-weather use. Rubber bases survive cold storage in a yard; PVC cracks.'),
      h('li', null, h('strong', null, 'Reflective collars. '), 'Many parking cones have none. A cone used on the road at night needs them, or needs to be lighted. Look for the two white bands before you put a 28" or 36" cone out after dark.'),
    ),

    h('h2', null, 'How many highway cones for a typical job'),
    h(
      'p',
      null,
      'Taper length depends on speed and lane width. MUTCD guidance on spacing (Section 6K.01) is no more than the speed limit in feet in the taper and twice the speed limit in feet along the tangent. The numbers for closing one 12-ft lane:',
    ),
    h(
      'ul',
      null,
      h('li', null, '35 mph road: 245 ft taper, 8 cones, then 1 cone every 70 ft or less.'),
      h('li', null, '45 mph road: 540 ft taper, 13 cones, then 1 cone every 90 ft or less.'),
      h('li', null, '55 mph road: 660 ft taper, 13 cones, then 1 cone every 110 ft or less.'),
      h('li', null, '65 mph road: 780 ft taper, 13 cones, then 1 cone every 130 ft or less.'),
    ),
    h(
      'p',
      null,
      'For a 1,000 ft work zone on a 55 mph state route, you need about 13 (taper) + 10 (length) + 6 (downstream taper) = 29 cones at the widest spacing. Add spares for damage, and more if the plan calls for tighter spacing or a buffer. For a step-by-step calculation, see the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'lane-closure cone count guide'),
      ' or run the job through the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'work-zone planner'),
      '.',
    ),

    h('h2', null, 'What to keep on the truck'),
    h(
      'p',
      null,
      'A typical road-work crew might carry:',
    ),
    h(
      'ul',
      null,
      h('li', null, '40x 36" / 10 lb cones with 6" and 4" bands (the daily driver).'),
      h('li', null, '10x 28" / 7 lb cones for back-of-yard and lower-speed jobs.'),
      h('li', null, '6x cone bars or cone-mounted signs for the taper head.'),
      h('li', null, 'A cone caddy or rack on the truck (saves 15 min on every set/strike).'),
      h('li', null, 'Replacement collars in 6" and 4" lengths - they peel before the cone wears out.'),
    ),
  ),
  faqs: [
    {
      q: 'What is a highway cone vs. a regular cone?',
      a: 'A highway cone is taller (28" or 36"), heavier (7-12 lb), and has two white retroreflective bands. A regular parking cone is 18-28", 3-5 lb, and often has none. The MUTCD requires cones used on the road at night to be retroreflective or lighted, and at least 28" tall.',
    },
    {
      q: 'What size cone do I need for a 55 mph road?',
      a: 'At least 28". The MUTCD (Section 6K.03, 11th edition) sets 28" as the minimum on freeways and other high-speed roads and for all night use. It does not require 36" at any speed, but many crews choose 36" cones weighing about 10-12 lb on fast roads, and some project specs call for them. Check the project spec.',
    },
    {
      q: 'How much do highway cones weigh?',
      a: 'A 28" cone usually weighs 7 or 10 lb, and a 36" cone 10 or 12 lb. The MUTCD sets no cone weight; heavier bases are a practical choice for wind and truck wash. The weight is in the rubber base, not in the cone body.',
    },
    {
      q: 'Are highway cones the same as construction cones?',
      a: 'They overlap, but not exactly. "Construction cone" is a colloquial label for any orange traffic cone on a job site. "Highway cone" usually means one that meets the MUTCD height and night-time band rules for faster roads. A cone in a parking lot does not need to; a cone on a state route does.',
    },
    {
      q: 'How long do highway cones last?',
      a: 'There is no fixed life. Replace a cone when the orange has faded, the body is cracked, or the collar is peeling or dull at night. If the body is still good, a new collar can keep it in use.',
    },
    {
      q: 'Can I use 18" cones on a highway?',
      a: 'Not on a freeway or other high-speed road, and not at night. The MUTCD minimum there is 28". An 18" cone is allowed by day on low-speed roads, which the MUTCD figure treats as 40 mph and below.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'how-many-cones-for-lane-closure',
    'traffic-safety-cones-pillar-guide',
    'orange-cones-explained',
  ],
}
