import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "construction cones" (~5K/mo, High comp) — definitional / explainer.
 * Reader is searching for the term "construction cones" specifically — they
 * want to know what they are, what makes one construction-rated, and what to buy.
 */
export const articleConstructionConesExplained: Article = {
  slug: 'construction-cones-explained',
  title: 'Construction Cones: What Makes a Cone "Construction-Grade" (and Why It Matters)',
  excerpt:
    '"Construction cones" is a search term for orange MUTCD-compliant cones used on active construction sites — but not every orange cone is construction-grade. Here is what separates a real construction cone from a hardware-store cone.',
  metaDescription:
    'Construction cones explained: what makes a cone "construction-grade," MUTCD size and reflectivity rules, and where hardware-store cones fall short.',
  primaryKeyword: 'construction cones',
  secondaryKeywords: [
    'orange construction cones',
    'construction cones for sale',
    'large construction cones',
    'small construction cones',
    'road construction cones',
    'large orange cones',
    'orange cones',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-01',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/construction-cones-explained.webp',
  heroAlt: 'Crew spreading asphalt with orange cones beside the work',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A ',
      h('strong', null, 'construction cone'),
      ' is an orange channelizing cone meeting MUTCD specifications for size, color, and retroreflectivity, deployed on or adjacent to an active construction site to mark hazards, route traffic, or close lanes. ',
      'In practice the term is used interchangeably with "traffic cone," "road cone," and "safety cone" — but only some of those will actually pass inspection on a job site. ',
      'The usual construction cone for road work is at least 28 inches tall, orange, has two white reflective bands (6 in and 4 in), and sits on a rubber base (about 7 to 10 lb in total). ',
      'The 18-inch cones sold at big-box hardware stores have a narrower use: by day, on low-speed roads and off the road. The rest of this page explains why.',
    ),

    h('h2', null, 'What "construction cone" actually means'),
    h(
      'p',
      null,
      'There is no separate "construction cone" SKU class — the same product sold as a "construction cone" is also sold as a "road cone," "traffic cone," or "safety cone." What contractors and inspectors mean when they say "construction cone" is shorthand for: ',
      h('strong', null, 'a cone that meets the MUTCD Part 6 work-zone requirements'),
      '. Specifically:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Color:'), ' predominantly orange in work zones'),
      h('li', null, h('strong', null, 'Height:'), ' at least 18 inches by day on low-speed roads; at least 28 inches on high-speed roads (45 mph and up) and for all night use (MUTCD Section 6K.03)'),
      h('li', null, h('strong', null, 'Retroreflectivity:'), ' at night the cone must be retroreflective or lighted. On 28 to 36 in cones, a 6 in white band near the top and a 4 in white band below it. The MUTCD names no sheeting type, so check the project spec'),
      h('li', null, h('strong', null, 'Stability:'), ' a base heavy enough for the wind and traffic (4–12 lb is typical). The MUTCD sets no cone weight'),
    ),
    h(
      'p',
      null,
      'A 12-inch dollar-store cone with no reflective sheeting is technically a cone, but it is not construction-grade. An inspector will not write that down — they look at whether the cones are tall enough for the road, retroreflective or lighted at night, and still standing. The label on the cone does not matter.',
    ),

    h('h2', null, 'Construction cone sizes — and what each is for'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Cone height'),
            h('th', { className: 'text-left p-2 border-b' }, 'Where it is used on a construction site'),
            h('th', { className: 'text-left p-2 border-b' }, 'Speed and time of day (MUTCD)'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, '12 in (small)'), h('td', { className: 'p-2' }, 'Indoor staging, sport, training. Not road-use rated.'), h('td', { className: 'p-2' }, 'No road use')),
          h('tr', null, h('td', { className: 'p-2' }, '18 in'), h('td', { className: 'p-2' }, 'Site interior, lay-down areas, parking-lot work, contractor yard'), h('td', { className: 'p-2' }, 'Low-speed roads (40 mph and below), daytime only')),
          h('tr', null, h('td', { className: 'p-2' }, '28 in'), h('td', { className: 'p-2' }, 'Most active construction zones — lane tapers, buffers, channelization'), h('td', { className: 'p-2' }, 'Meets the minimum at any speed, day or night, with reflective bands at night')),
          h('tr', null, h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, 'Highway, freeway, and night work where more visibility is wanted'), h('td', { className: 'p-2' }, 'Not required by the MUTCD at any speed; check the project spec')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'The point of having multiple sizes on a single construction site is staging: 18-inch cones in the contractor yard and lay-down area, 28-inch cones at the work-zone perimeter, and 36-inch cones at the lane taper if the crew or the project spec wants more visibility on a fast road or at night.',
    ),

    h('h3', null, 'Large construction cones (36-inch)'),
    h(
      'p',
      null,
      'When people search "large construction cones" or "large orange cones," they usually mean 36-inch cones. These are the highway-and-nighttime size — substantially heavier (about 10–12 lb total), more truck space per cone, and a higher unit cost than 28-inch cones. Some agencies prefer ',
      h('a', { href: '/blog/traffic-barrels-buying-guide' }, 'traffic barrels (channelizer drums)'),
      ' over 36-inch cones for tapers on freeways, since drums are even more visible and harder to displace.',
    ),

    h('h3', null, 'Small construction cones (18-inch and below)'),
    h(
      'p',
      null,
      '18-inch cones have a real place on a construction site, just not at the road. They mark site interiors, equipment lay-down zones, hazardous footings, and parking-lot perimeters. Because they are lighter and stack densely, you can carry many more on a truck without sacrificing storage for the road-rated cones. ',
      'On the road, keep them to daytime work on low-speed roads (40 mph and below).',
    ),

    h('h2', null, 'Why hardware-store cones are not construction-grade'),
    h(
      'p',
      null,
      'Hardware-store and big-box cones — the ones sold in 4-packs — typically share three problems:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Wrong sheeting grade.'), ' Most are sold with engineer-grade (Type I) sheeting or no sheeting at all. A cone with no reflective bands cannot be used on the road at night unless it is lighted.'),
      h('li', null, h('strong', null, 'Non-UV-stabilized PVC.'), ' The orange fades to pale pink faster in the sun. Faded cones are harder to see and should be replaced.'),
      h('li', null, h('strong', null, 'Too short.'), ' Most big-box cones are 18 inches or smaller — fine for a driveway, but below the MUTCD minimum on high-speed roads and at night.'),
    ),
    h(
      'p',
      null,
      'A real construction-grade cone costs more than a hardware-store cone. The premium gets you UV-stabilized PVC, bonded (not glued) reflective collars, and the right size and weight for the job — and a better-made cone usually lasts more seasons.',
    ),

    h('h2', null, 'Cone weight: the variable nobody thinks about until cones start tipping'),
    h(
      'p',
      null,
      'Construction sites are windy by nature — open ground, building corners that channel gusts, and a constant stream of trucks generating slipstream. The cone\'s weight is what keeps the cone where you put it.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '5.5–7 lb cones:'), ' parking-lot, yard, and general daytime work. The common contractor choice for a 28-inch cone is 7 lb.'),
      h('li', null, h('strong', null, '10 lb cones:'), ' a common choice for night work and faster roads.'),
      h('li', null, h('strong', null, '12 lb cones:'), ' freeway and high-wind work. Many crews add a sandbag or a ballast ring.'),
    ),
    h(
      'p',
      null,
      'The base material is also worth a sentence: rubber bases survive a truck rolling over the cone once or twice; PVC bases crack on the first impact. For any active construction site where there is real chance a piece of equipment grazes the cone, buy rubber-base.',
    ),

    h('h2', null, 'Construction cone color: why orange (and why 2023 added pink)'),
    h(
      'p',
      null,
      'The MUTCD calls for cones that are predominantly orange in work zones. Orange has the highest contrast against typical ambient backgrounds — concrete gray, asphalt black, grass green, and dirt brown — and stays visible in low-light conditions.',
    ),
    h(
      'p',
      null,
      'Some fire, police, and EMS agencies use ',
      h('strong', null, 'fluorescent pink'),
      ' at incident scenes. Most contractors do not need pink cones; planned construction uses orange. ',
      'Lime green and red cones — sold for sport, parking, or warehouse use — are not MUTCD-compliant for any roadway construction work.',
    ),

    h('h2', null, 'Stocking a construction site: how many cones, what mix'),
    h(
      'p',
      null,
      'For a small-to-mid contractor outfitting a single crew, the working recipe is:',
    ),
    h(
      'ul',
      null,
      h('li', null, '24–30× 28-inch cones with 6 in and 4 in white bands + a rubber base (about 7 lb in total) for active road work'),
      h('li', null, '6–10× 36-inch cones weighing about 10 lb for nighttime or freeway-speed jobs'),
      h('li', null, '8–12× 18-inch cones for site interior + lay-down area + yard'),
      h('li', null, 'A flat-stack truck rack so cones stay clean and load fast'),
    ),
    h(
      'p',
      null,
      'Cone count for a specific job depends on the taper length, buffer, and activity-area dimensions. The full math (taper length, spacing by speed limit, buffer, and spares) is in the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'cone-count guide for lane closures'),
      '.',
    ),

    h('h2', null, 'Common mistakes when buying construction cones'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Buying one size to "cover everything."'), ' A 28-inch cone with reflective bands meets the MUTCD height at any speed, day or night. Many crews still carry 18-inch cones for the yard and 36-inch cones for fast roads or specs that call for them.'),
      h('li', null, h('strong', null, 'Cheap sheeting.'), ' Type I engineer-grade sheeting is cheaper but less bright at night. The MUTCD does not name a type for cones, so match the project spec; many buyers ask for ASTM Type IV.'),
      h('li', null, h('strong', null, 'Skipping the storage rack.'), ' Cones thrown into the truck bed get scratched, faded faster, and sometimes warp out-of-round so they no longer nest. A flat-stack rack pays for itself in cone life.'),
      h('li', null, h('strong', null, 'Forgetting sandbags for highway work.'), ' The slipstream from a passing truck can tip even a heavy cone. Buy sandbags or kettle-style cones with a recessed sandbag cavity.'),
    ),
  ),
  faqs: [
    {
      q: 'What is a construction cone?',
      a: 'A construction cone is an orange channelizing cone meeting MUTCD specifications for size, color, and retroreflectivity, deployed on or near an active construction site to mark hazards or route traffic. The term is interchangeable with "traffic cone" or "road cone" — what matters is whether the cone meets the MUTCD work-zone requirements: predominantly orange, at least 18 inches tall by day on low-speed roads or 28 inches on high-speed roads and at night, and retroreflective or lighted at night.',
    },
    {
      q: 'Are hardware-store cones construction-grade?',
      a: 'It depends on the cone and the road. Many are 18 inches or shorter with no reflective bands. An 18-inch cone meets the MUTCD minimum only by day on low-speed roads. High-speed roads and all night work need at least 28 inches, plus reflective bands or lights at night. They are fine for a driveway, sport, or warehouse use.',
    },
    {
      q: 'What size construction cone do I need?',
      a: '28-inch cones with a rubber base (about 7 lb in total) and two white reflective bands are the common choice for road work, and they meet the MUTCD minimum height at any speed, day or night. An 18-inch cone is allowed by day on low-speed roads (40 mph and below). The MUTCD does not require 36-inch cones, but many crews choose them on highways and at night, and some project specs ask for them.',
    },
    {
      q: 'Why are construction cones orange?',
      a: 'Fluorescent orange has the highest contrast against typical construction-site backgrounds (concrete, asphalt, dirt) and stays visible in low light. The MUTCD calls for cones that are predominantly orange in work zones.',
    },
    {
      q: 'How long do construction cones last?',
      a: 'There is no fixed life. Sun, storage and vehicle hits decide it. Replace a cone when the orange looks pink or pale, the collar is peeling or dull, or the body is cracked. Check the set at the start of each season.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Safety Vests & Hi-Vis', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'traffic-cones-buying-guide',
    'orange-cones-explained',
    'road-cones-vs-traffic-cones',
  ],
}
