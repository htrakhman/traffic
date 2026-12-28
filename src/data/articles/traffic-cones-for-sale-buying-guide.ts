import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "traffic cones for sale" (~5K/mo, High comp) — high commercial intent.
 * Buyer is ready to purchase; the page needs to deliver size/price guidance,
 * stock posture, delivery options, and a fast path to a quote.
 */
export const articleTrafficConesForSaleBuyingGuide: Article = {
  slug: 'traffic-cones-for-sale',
  title: 'Traffic Cones for Sale: How to Choose 18", 28", and 36" Cones',
  excerpt:
    'Buying traffic cones is mostly a sizing problem — the MUTCD minimum height depends on the speed of the road and the time of day. Here is the practical buying guide: sizes, cone weights, reflective grades, and how many to order.',
  metaDescription:
    'Traffic cones for sale — 18-inch parking-lot cones, 28-inch road cones, and 36-inch highway cones with double reflective collars.',
  primaryKeyword: 'traffic cones for sale',
  secondaryKeywords: [
    'safety cones for sale',
    'orange cones for sale',
    'traffic safety cones for sale',
    'road cones for sale',
    'street cones for sale',
    'construction cones for sale',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-01',
  dateModified: '2026-12-27',
  readMinutes: 9,
  heroImage: '/photos/blog/traffic-cones-for-sale-buying-guide.webp',
  heroAlt: 'Group of orange cones with reflective bands on a sidewalk',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'When you search "traffic cones for sale," what you actually need to know first is ',
      h('strong', null, 'what size cone is legal for the road you will use them on'),
      '. ',
      'For low-speed parking lots and yards, 18-inch cones weighing about 3–4 lb are enough. ',
      'For typical contractor road work, the standard buy is a 28-inch cone with a rubber base (about 7 lb in total) and two reflective bands. That meets the MUTCD minimum height at any speed, day or night. ',
      'For highway work, many crews choose a 36-inch cone weighing about 10–12 lb for visibility. The MUTCD does not require it, but some project specs do. ',
      'The rest of this page walks through how to pick the right cone and how many to buy.',
    ),

    h('h2', null, 'The two questions that decide which cone to buy'),
    h(
      'p',
      null,
      'Every cone purchase comes down to two questions, in this order:',
    ),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'What is the posted speed limit on the road or area where the cones will deploy?'), ' This sets the minimum cone height by day: 18 inches on low-speed roads, 28 inches on high-speed roads (45 mph and up).'),
      h('li', null, h('strong', null, 'Daytime only, or does the work run into dusk and after dark?'), ' At night the minimum is 28 inches on any road, and the cone must be retroreflective or lighted.'),
    ),
    h(
      'p',
      null,
      'Almost every other variable — color, base material, brand — is downstream of those two answers. The MUTCD does not care whether your cone is rubber or PVC; it cares about height, color, and the reflective bands at night.',
    ),

    h('h2', null, 'Cone sizes for sale and what each is actually for'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Cone size'),
            h('th', { className: 'text-left p-2 border-b' }, 'Cone weight'),
            h('th', { className: 'text-left p-2 border-b' }, 'Use case'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, '12 in'), h('td', { className: 'p-2' }, '1–2 lb'), h('td', { className: 'p-2' }, 'Indoor / sport / training')),
          h('tr', null, h('td', { className: 'p-2' }, '18 in'), h('td', { className: 'p-2' }, '3–4 lb'), h('td', { className: 'p-2' }, 'Parking lots, yards, low-speed roads by day')),
          h('tr', null, h('td', { className: 'p-2' }, '28 in (no bands or one band)'), h('td', { className: 'p-2' }, '7–10 lb'), h('td', { className: 'p-2' }, 'Daytime road work')),
          h('tr', null, h('td', { className: 'p-2' }, '28 in (6 in + 4 in bands)'), h('td', { className: 'p-2' }, '7–10 lb'), h('td', { className: 'p-2' }, 'Most contractor jobs, day or night')),
          h('tr', null, h('td', { className: 'p-2' }, '36 in (6 in + 4 in bands)'), h('td', { className: 'p-2' }, '10–12 lb'), h('td', { className: 'p-2' }, 'Highway and night work where more visibility is wanted')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'The single most-bought item in this list, by case volume, is the 28-inch double-collar cone with a rubber base (about 7 lb in total). ',
      'It is the cone that survives daily contractor abuse, suits most municipal and county roads, and stays upright in normal wind. ',
      'If you are stocking a single truck and want one cone size, this is it.',
    ),

    h('h2', null, 'Reflective collars: single, double, ASTM type IV'),
    h(
      'p',
      null,
      'A "collar" is the reflective sheeting wrapped around the upper third of the cone body. For night use on 28 to 36 inch cones, the MUTCD (Section 6K.03) sets two bands. Here is how the options compare:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Single 4-inch collar:'), ' fine by day, when no band is required. It does not meet the night layout for 28 to 36 inch cones.'),
      h('li', null, h('strong', null, 'Double collar (6-inch upper + 4-inch lower):'), ' the 6-inch band sits 3 to 4 inches from the top and the 4-inch band about 2 inches below it. This is the working standard for any road work that may run into nighttime hours.'),
      h('li', null, h('strong', null, 'ASTM Type IV / high-intensity prismatic sheeting:'), ' a common choice for bright collars. The MUTCD cone section names no ASTM type, so match the project spec.'),
    ),
    h(
      'p',
      null,
      'Buying advice: ',
      h('strong', null, 'order the double collar'),
      '. The same cones then work for daytime and nighttime jobs.',
    ),

    h('h2', null, 'Cone weight matters more than people think'),
    h(
      'p',
      null,
      'A cone\'s job is to stay where you put it. The cone weight controls two things: wind resistance, and what happens when a passing truck\'s slipstream hits the cone.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '3–5 lb cones:'), ' indoor and sheltered parking lot only. They blow over in any real wind.'),
      h('li', null, h('strong', null, '7 lb cones:'), ' the common contractor choice for general road work.'),
      h('li', null, h('strong', null, '10 lb cones:'), ' a common choice for faster roads and night work.'),
      h('li', null, h('strong', null, '12 lb cones:'), ' freeway and high-wind jobs. Many crews add a sandbag.'),
    ),
    h(
      'p',
      null,
      'PVC vs. rubber base: the cone body is almost always PVC; the base is almost always rubber or recycled rubber compound. Buy rubber-base cones for any road job — rubber survives being driven over once or twice; PVC bases crack on the first impact.',
    ),

    h('h2', null, 'Color: orange, pink, lime, or red?'),
    h(
      'p',
      null,
      'For most buyers, the answer is fluorescent orange. The MUTCD requires cones in work zones to be predominantly orange.',
    ),
    h(
      'p',
      null,
      'Some fire, police, and EMS agencies use ',
      h('strong', null, 'fluorescent pink'),
      ' at incident scenes. Most contractors do not need pink. Lime green and red cones do not meet the work-zone color rule; they are sold for sport, parking lot, or warehouse applications only.',
    ),

    h('h2', null, 'How many cones to buy for a typical contractor outfit'),
    h(
      'p',
      null,
      'For a small road-work shop putting together a first cone set, the practical recipe is:',
    ),
    h(
      'ul',
      null,
      h('li', null, '20× 28-inch cones with a rubber base (about 7 lb in total), 6 in + 4 in white bands. Covers most jobs, day or night'),
      h('li', null, '6× 36-inch cones weighing about 10 lb, for highway jobs and specs that call for them'),
      h('li', null, '6× 18-inch cones weighing about 3 lb — for parking-lot / yard / staging-area work where you do not want to deploy the larger gear'),
      h('li', null, 'A flat-stack storage rack on the truck — cones stay clean, last longer, and load/unload faster than a "throw them in the bed" approach'),
    ),
    h(
      'p',
      null,
      'For specific job-by-job cone counts, see the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'cone-count guide for lane closures'),
      ' — divide the taper length by a spacing no wider than the speed limit in feet, add the buffer and activity area at up to twice that spacing, then add spares.',
    ),

    h('h2', null, 'What separates a good cone from a cheap one'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'UV-stabilized PVC.'), ' PVC without it fades from fluorescent orange to pale pink sooner. Ask the supplier whether the body is UV-stabilized.'),
      h('li', null, h('strong', null, 'Bonded reflective collar (not glued).'), ' Glued collars peel at the edges within a season; bonded collars survive being driven over.'),
      h('li', null, h('strong', null, 'Recessed-base sandbag cavity.'), ' On 12-lb cones, a built-in cavity for a sandbag adds another 8–15 lb of ballast for high-wind or freeway work.'),
      h('li', null, h('strong', null, 'Stackable/nestable design.'), ' All major-brand cones nest, but cheap imports sometimes warp and do not nest cleanly. Cones that do not nest waste truck space.'),
    ),

    h('h2', null, 'Common problems with cones'),
    h(
      'p',
      null,
      'Four common problems to check before you set cones out:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Wrong size for posted speed.'), ' 18-inch cones on a high-speed road or at night. The MUTCD minimum there is 28 inches.'),
      h('li', null, h('strong', null, 'Faded orange.'), ' Cones that are pale or pink from UV exposure fail the daytime visibility check.'),
      h('li', null, h('strong', null, 'Peeling collar.'), ' If the reflective sheeting is lifting at the edges, the cone fails the nighttime visibility check even if it looks fine in daylight.'),
      h('li', null, h('strong', null, 'Cracked PVC body.'), ' Cones driven over enough times start cracking at the cone-to-base seam. Once cracked, water gets in, balance shifts, and the cone tips easier.'),
    ),
    h(
      'p',
      null,
      'Replace cones once any of those conditions appear. A faded cone costs you the same job-site cite as no cone at all.',
    ),
  ),
  faqs: [
    {
      q: 'What affects the cost of a case of traffic cones?',
      a: 'Cone height, cone weight, single or double collar, sheeting grade, quantity, and delivery distance. An 18-inch parking-lot cone, a 28-inch double-collar road cone with a rubber base (about 7 lb in total), and a 36-inch highway cone weighing about 10–12 lb are three different products. Compare listings on the same spec.',
    },
    {
      q: 'What size traffic cone do I need to buy?',
      a: 'Match the cone to the road. 18-inch cones are fine for parking lots and meet the MUTCD minimum by day on low-speed roads (40 mph and below). 28-inch cones meet the minimum on high-speed roads and at night, when they must be retroreflective or lighted. The MUTCD does not require 36-inch cones, but some crews and project specs prefer them on highways. If in doubt, buy the 28-inch cone with two reflective bands.',
    },
    {
      q: 'Are 18-inch traffic cones legal for road work?',
      a: 'Yes, by day on low-speed roads, which the MUTCD figure treats as 40 mph and below. On freeways and other high-speed roads, and for all night use, the minimum is 28 inches. A 28-inch cone covers both cases.',
    },
    {
      q: 'How many cones should I buy for a typical lane closure?',
      a: 'For a single-lane closure on a 40 mph road, plan for 20–30 cones (taper + buffer + activity area + 25% spares). For a parking-lot or event channelization, plan for 1 cone every 8–10 feet of channelized path. The full math is in the cone-count guide for lane closures.',
    },
    {
      q: 'Do traffic cones come with reflective collars or do I have to add them?',
      a: 'Many come with collars from the factory, and some are sold plain, so check the listing. For night use on 28 to 36 inch cones the MUTCD calls for a 6-inch white band near the top and a 4-inch white band below it. The MUTCD names no sheeting type, so ask the project spec; ASTM Type IV is a common choice.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'traffic-cones-buying-guide',
    'road-cones-vs-traffic-cones',
    'how-many-cones-for-lane-closure',
  ],
}
