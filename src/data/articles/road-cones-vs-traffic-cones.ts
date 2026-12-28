import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "road cones" (~50K/mo, High comp) + "street cones" + "construction cones".
 * AEO wedge: defines the terminology overlap and explains MUTCD requirements
 * that distinguish a "road cone" from a generic traffic cone.
 */
export const articleRoadConesVsTrafficCones: Article = {
  slug: 'road-cones-vs-traffic-cones',
  title: 'Road Cones vs. Traffic Cones: Sizes, Colors, and What MUTCD Actually Requires',
  excerpt:
    '"Road cones," "traffic cones," and "street cones" all describe the same gear — but the right size and reflective bands depend on speed and time of day. Here is the size-by-application guide and what to buy.',
  metaDescription:
    'Road cones, traffic cones, street cones — all the same thing, but the MUTCD minimum size depends on the road.',
  primaryKeyword: 'road cones',
  secondaryKeywords: [
    'street cones',
    'traffic cones',
    'construction cones',
    'road cone sizes',
    'orange cones',
    'safety cones',
  ],
  targetVolume: 50000,
  datePublished: '2026-04-27',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/road-cones-vs-traffic-cones.webp',
  heroAlt: 'Orange and white cone standing next to a crosswalk',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      '"Road cones," "traffic cones," and "street cones" all describe the same product — an orange channelizing device used to mark hazards, route traffic, and close lanes. ',
      h('strong', null, 'What separates a real MUTCD-compliant road cone from a hardware-store imitator is size and reflectivity:'),
      ' 28-inch cones are the minimum on high-speed roads (45 mph and up) and for all night use, where they must also be retroreflective or lighted. 18-inch cones are the minimum by day on low-speed roads. The MUTCD does not require 36-inch cones at any speed. Below is the size-by-application guide and what to actually buy.',
    ),

    h('h2', null, 'The MUTCD size requirements no one talks about until inspection day'),
    h(
      'p',
      null,
      'The MUTCD (Manual on Uniform Traffic Control Devices) sets minimum cone height by speed and time of day in Section 6K.03 of the 11th edition.',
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
          h('tr', null, h('th', { className: 'text-left p-2 border-b' }, 'Speed limit'), h('th', { className: 'text-left p-2 border-b' }, 'Daytime minimum'), h('th', { className: 'text-left p-2 border-b' }, 'Nighttime minimum'), h('th', { className: 'text-left p-2 border-b' }, 'Bands for night use')),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Low speed (40 mph and below)'), h('td', { className: 'p-2' }, '18 in'), h('td', { className: 'p-2' }, '28 in'), h('td', { className: 'p-2' }, '6 in + 4 in white, or lighted')),
          h('tr', null, h('td', { className: 'p-2' }, 'High speed (45 mph and up)'), h('td', { className: 'p-2' }, '28 in'), h('td', { className: 'p-2' }, '28 in'), h('td', { className: 'p-2' }, '6 in + 4 in white, or lighted')),
          h('tr', null, h('td', { className: 'p-2' }, 'Freeway'), h('td', { className: 'p-2' }, '28 in (check spec for 36 in or drums)'), h('td', { className: 'p-2' }, '28 in (check spec for 36 in or drums)'), h('td', { className: 'p-2' }, '6 in + 4 in white, or lighted')),
        ),
      ),
    ),
    h('p', null, 'The band sizes are for 28 to 36 inch cones: a 6-inch white band 3 to 4 inches from the top and a 4-inch white band about 2 inches below it. The MUTCD section names no ASTM sheeting type, so check the project spec. Plain fluorescent paint is not retroreflective.'),

    h('h2', null, 'Why orange?'),
    h(
      'p',
      null,
      'The MUTCD requires cones in work zones to be predominantly orange. Orange has the highest contrast against most ambient backgrounds — concrete gray, asphalt black, and grass green — and stays visible in low-light conditions.',
    ),
    h(
      'p',
      null,
      'Some fire, police, and EMS agencies use ',
      h('strong', null, 'fluorescent pink'),
      ' at incident scenes. Most contractors do not need pink cones; planned construction uses orange.',
    ),

    h('h2', null, 'Sizes — when to use each'),
    h('h3', null, '18-inch (low-speed, daytime, parking lots)'),
    h(
      'p',
      null,
      '18-inch cones are the right call for parking lots, driveways, valet operations, and indoor warehouse routing. Light (about 3 lb) and easy to stack on a truck. On the road, the MUTCD allows them only by day on low-speed roads (40 mph and below). Light ones can blow over in truck wash.',
    ),

    h('h3', null, '28-inch (the contractor default)'),
    h(
      'p',
      null,
      '28-inch cones weighing about 7 lb are the usual size for road work. They meet the MUTCD minimum height at any speed, stack reasonably for transport, and meet the night rules when fitted with the 6-inch and 4-inch white bands. Most working sets contractors buy are 28-inch.',
    ),

    h('h3', null, '36-inch (highway, nighttime, freeway-speed)'),
    h(
      'p',
      null,
      '36-inch cones weighing about 10 to 12 lb are not required by the MUTCD at any speed, but many crews choose them on highways and at night because drivers see them sooner, and some project specs ask for them. They are heavier (harder to load), take more truck space, and cost more than 28-inch cones. Some agencies prefer drums over cones for freeway tapers. See the taper-length guide for the spacing math.',
    ),

    h('h2', null, 'Cone weight matters more than people think'),
    h(
      'p',
      null,
      'Common cone weights, base included, are about 3 lb for 18-inch, 7 or 10 lb for 28-inch, and 10 or 12 lb for 36-inch. The base does two things: keeps the cone upright in wind, and prevents drift when a vehicle\'s slipstream passes. Rule of thumb:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '3 to 5 lb:'), ' indoor / parking-lot only. They blow over in any real wind.'),
      h('li', null, h('strong', null, '7-lb:'), ' general road work. The common work-zone weight.'),
      h('li', null, h('strong', null, '10-lb:'), ' a common choice for faster roads and night work.'),
      h('li', null, h('strong', null, '12-lb (or kettle-style with a recessed cavity for sandbag):'), ' freeway and high-wind work. Many crews add a sandbag or extra ballast.'),
    ),

    h('h2', null, 'PVC vs. rubber base — does it matter?'),
    h(
      'p',
      null,
      'PVC (the smooth orange plastic body) is the cone itself; the base is almost always rubber or recycled rubber compound. Rubber bases survive being driven over once or twice without permanent deformation; PVC bases crack on the first impact. Buy rubber-base cones if your jobs include any "the truck rolled over the cone" risk (most road work does).',
    ),

    h('h2', null, 'How many road cones do you actually need?'),
    h(
      'p',
      null,
      'Depends on the job. The fast answer for a typical lane closure: ',
      h('strong', null, '20–30 cones'),
      ' for a single-lane closure on a 40 mph road. The full math (taper length, spacing no wider than the speed limit in feet, buffer and activity area at up to 2× that spacing, plus spares) is in the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'cone-count guide for lane closures'),
      '.',
    ),
    h(
      'p',
      null,
      'For a parking lot / event / private-property job: 1 cone every 8–10 ft of channelized path is the working standard. A typical event needs 50–150 cones; a single-lane parking-lot closure needs 8–12.',
    ),

    h('h2', null, 'What to buy for a small road-work shop'),
    h(
      'p',
      null,
      'For a contractor outfitting a first cone set, the practical recipe is:',
    ),
    h(
      'ul',
      null,
      h('li', null, '20× 28-inch cones with a rubber base (about 7 lb in total), 6 in + 4 in white bands (covers most jobs)'),
      h('li', null, '6× 36-inch cones weighing about 10 lb for highway and night work where you want more visibility'),
      h('li', null, '6× 18-inch cones for parking-lot / yard / staging-area work where you do not want to deploy the larger gear'),
      h('li', null, 'A storage rack on the truck — flat-stack rack lasts longer than a "throw them in the bed" approach, and the cones stay clean'),
    ),

    h('h2', null, 'Where road cones actually fail'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Faded orange.'), ' Sunlight fades fluorescent orange. Faded cones are harder to see, so replace them.'),
      h('li', null, h('strong', null, 'Peeling reflective collar.'), ' If the sheeting is lifting at the edges, the cone fails the nighttime visibility check even if it looks fine in daylight.'),
      h('li', null, h('strong', null, 'Cracked PVC body.'), ' Cones that have been driven over enough times start cracking at the cone-to-base seam. Once they are cracked, water gets in, the cone gets heavy at the bottom, and balance shifts.'),
      h('li', null, h('strong', null, 'Wrong size for speed.'), ' 18-inch cones on a high-speed road or at night are below the MUTCD minimum of 28 inches.'),
    ),
  ),
  faqs: [
    {
      q: 'What is the difference between road cones and traffic cones?',
      a: 'They are the same product. "Road cones," "traffic cones," and "street cones" are interchangeable terms for orange channelizing devices used to mark hazards and route traffic. The MUTCD calls them "traffic cones." What matters is size and reflectivity — 28-inch cones with double reflective collars are the contractor default for road work.',
    },
    {
      q: 'Are 18-inch road cones legal for road work?',
      a: 'Yes, by day on low-speed roads. The MUTCD figure treats 40 mph and below as low speed. On freeways and other high-speed roads, and for all night use, the minimum is 28 inches.',
    },
    {
      q: 'Why are road cones orange?',
      a: 'Fluorescent orange has the highest contrast against typical ambient backgrounds (asphalt, concrete, grass) and stays visible in low light. The MUTCD requires cones in work zones to be predominantly orange.',
    },
    {
      q: 'How heavy should a road cone base be?',
      a: 'The MUTCD sets no cone weight. As a practical guide, 7 lb is the common contractor choice, 10 lb suits faster roads and night work, and 12 lb suits freeways and high wind. Many crews add a sandbag or extra ballast on fast roads.',
    },
    {
      q: 'How long do road cones last?',
      a: 'There is no fixed life. Sun, storage and vehicle hits decide it. Once cones look pale or pink, replace them. Check the reflective collars each season too.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'how-many-cones-for-lane-closure',
    'mutcd-taper-length-formula',
  ],
}
