import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "small cones" / "small traffic cones" (~5,000/mo, High comp, $5.55 bid).
 * Commercial sizing comparison angle - paired with large-traffic-cones-buying-guide.
 * Decision-tree structure: where each small size (4", 6", 9", 12", 18") actually fits.
 */
export const articleSmallTrafficConesBuyingGuide: Article = {
  slug: 'small-traffic-cones-buying-guide',
  title: 'Small Traffic Cones: 4" to 18" Sizes Compared',
  excerpt:
    'Small traffic cones (4", 6", 9", 12", 18") are mostly not roadway gear - they are floor markers, training cones, parking-stripers, and warehouse channelizers. Here is which size fits which job, and what NOT to use them for.',
  metaDescription:
    'Small traffic cones buying guide - 4 inch, 6 inch, 9 inch, 12 inch, and 18 inch sizes compared. Where each fits and when to size up to a real roadway cone.',
  primaryKeyword: 'small cones',
  secondaryKeywords: [
    'small traffic cones',
    'mini traffic cones',
    'small orange cones',
    'small safety cones',
    '4 inch cones',
    '6 inch cones',
    '9 inch cones',
    '12 inch cones',
    '18 inch cones',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-06',
  dateModified: '2026-12-27',
  readMinutes: 6,
  heroImage: '/photos/blog/small-traffic-cones-buying-guide.webp',
  heroAlt: 'Small orange and white cones set in a curve on paving stones',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Small traffic cones means anything ',
      h('strong', null, 'shorter than 28" - typically 4", 6", 9", 12", or 18" tall'),
      '. Cones under 18" do not meet the MUTCD minimum for road use, and 18" cones are limited to daytime work on low-speed roads. Each size still has a real job: floor marking, training drills, parking striping, warehouse pedestrian routes. Pick the wrong size and the cone gets ignored or kicked across the floor. Here is the decision tree.',
    ),

    h('h2', null, 'Quick decision: which small cone fits your job'),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h(
          'thead',
          null,
          h('tr', null,
            h('th', { className: 'text-left p-2 border-b' }, 'Job'),
            h('th', { className: 'text-left p-2 border-b' }, 'Size'),
            h('th', { className: 'text-left p-2 border-b' }, 'Why'),
          ),
        ),
        h('tbody', null,
          h('tr', null, h('td', { className: 'p-2' }, 'Soccer / agility drill'), h('td', { className: 'p-2' }, '4" or 6"'), h('td', { className: 'p-2' }, 'Foot-clearable disc, no tipping')),
          h('tr', null, h('td', { className: 'p-2' }, 'Wet floor / spill warning indoors'), h('td', { className: 'p-2' }, '12"'), h('td', { className: 'p-2' }, 'Visible from 20 ft, fits in a closet')),
          h('tr', null, h('td', { className: 'p-2' }, 'Parking-lot striping / queue line'), h('td', { className: 'p-2' }, '18"'), h('td', { className: 'p-2' }, 'Visible to drivers, light enough to redeploy')),
          h('tr', null, h('td', { className: 'p-2' }, 'Warehouse pedestrian channel'), h('td', { className: 'p-2' }, '18"'), h('td', { className: 'p-2' }, 'Tall enough to deter cart drivers')),
          h('tr', null, h('td', { className: 'p-2' }, 'Driver-ed practice course'), h('td', { className: 'p-2' }, '9" or 12"'), h('td', { className: 'p-2' }, 'Visible from a windshield, cheap if hit')),
          h('tr', null, h('td', { className: 'p-2' }, 'High-speed roads, or any road at night'), h('td', { className: 'p-2' }, 'Use 28"+ instead'), h('td', { className: 'p-2' }, 'Meets the MUTCD minimum height')),
        ),
      ),
    ),

    h('h2', null, 'Size-by-size breakdown'),

    h('h3', null, '4-inch and 6-inch cones (sport / training cones)'),
    h(
      'p',
      null,
      'These are coaching cones - flat-footed discs or short cones used for soccer, lacrosse, basketball drills, and agility work. They are made to be stepped on without breaking. Sold in sets of mixed colors so coaches can run multi-color drills. Do not use these for any vehicle traffic - a 4" cone disappears under any tire.',
    ),

    h('h3', null, '9-inch cones (driver training, low-speed drills)'),
    h('p', null, 'The 9" cone is a step up from sport cones - heavier base, more visible. Used by driving schools for parallel-parking practice and slow-speed maneuvering. Some warehouses use them as floor markers for low-traffic forklift areas. Still too small for any active traffic.'),

    h('h3', null, '12-inch cones (indoor warning, wet-floor markers)'),
    h(
      'p',
      null,
      'The 12" cone is the standard "wet floor" / spill marker for offices, retail floors, hospitals, and gyms. Bright orange or yellow PVC, sometimes with a printed "Wet Floor" message. Lightweight (under 1 lb) and stackable in a janitor closet. Some come with two reflective collars but the reflectivity is decorative at this size - the cone is not for nighttime roadway use.',
    ),

    h('h3', null, '18-inch cones (parking lots, light commercial use)'),
    h('p', null, 'The 18" cone is the largest "small" cone and the smallest one that some lower-speed parking lots will accept. Used by valet operators, event-parking crews, and drive-thru queue setups. Heavy enough (2-4 lb) to stay put in mild wind. On the road, the MUTCD (Section 6K.03, 11th edition) allows 18" cones by day on low-speed roads, which its figure treats as 40 mph and below. High-speed roads and all night work need at least 28".'),

    h('h2', null, 'Where small cones go wrong'),
    h('p', null, 'A common contractor mistake: taking 18" cones to a high-speed road or a night job because that is what was on the truck. The MUTCD minimum there is 28". A day job on a low-speed street can use 18" cones, though many crews carry 28" cones so one size covers every job. If the project spec names a size, follow the spec.'),

    h('h2', null, 'Reflective collars on small cones'),
    h(
      'p',
      null,
      'You will see "reflective" 12" and 18" cones in catalogs. The collar is real, but the cone is too short for road use at night, when the MUTCD minimum is 28". If your job has any night-shift component, use a 28" or 36" cone with 6" and 4" white bands. See the ',
      h('a', { href: '/blog/safety-cones-buying-guide' }, 'safety cones buying guide'),
      ' for the right specs.',
    ),

    h('h2', null, 'Buying in bulk'),
    h('p', null, 'Small cones are usually sold in cases of 10, 25, or 50. Per-cone price drops sharply with case quantity. Buy the case if you have anywhere to store them - they nest into a column under 36" tall. Common packs:'),
    h('ul', null,
      h('li', null, '4" sport cones: 10-pack or 50-pack'),
      h('li', null, '12" wet-floor cones: 10-pack or 50-pack'),
      h('li', null, '18" cones: 25-pack'),
    ),

    h('h2', null, 'When to skip small cones entirely'),
    h(
      'p',
      null,
      'For high-speed roads and any road work at night, skip small cones and go straight to 28" or taller. For daytime work on low-speed roads, 18" is the MUTCD minimum, and 28" cones are easier for drivers to see.',
    ),

    h('h2', null, 'Small-cone storage and transport'),
    h('p', null, 'Small cones nest, so they take little room. The biggest pain point with small cones is misplacement - they are easy to lose at the bottom of a tool bag. Color-code by job (orange for active, yellow for spill, red for restricted) and store on a wall hook, not in a bin.'),
  ),
  faqs: [
    {
      q: 'Are small traffic cones legal for road work?',
      a: '18" cones are allowed by day on low-speed roads (the MUTCD figure treats 40 mph and below as low speed). High-speed roads and all night use need at least 28", and night cones must be retroreflective or lighted. Cones under 18" do not meet the MUTCD minimum for road use.',
    },
    {
      q: 'What is the smallest cone I can use in a parking lot?',
      a: 'For parking-lot use under 10 mph (valet, event parking, drive-thru queues), 18" cones are commonly accepted. On a public street, 18" is the MUTCD minimum by day at low speed, and 28" is the minimum on high-speed roads and at night.',
    },
    {
      q: 'Do small cones come in colors other than orange?',
      a: 'Yes. Sport cones come in mixed colors (red, yellow, blue, green) for drill differentiation. Wet-floor cones are commonly yellow with printed wording. Driver-training cones are usually orange. On the road, cones in work zones must be predominantly orange.',
    },
    {
      q: 'How heavy is an 18-inch cone?',
      a: 'Most 18" cones weigh 2-4 lb depending on the base. That is heavy enough for indoor use and calm-day outdoor use, but not for any wind-exposed location. Sandbag the base if the cone needs to hold position outdoors.',
    },
    {
      q: 'What is the difference between a small traffic cone and a sport cone?',
      a: 'Sport cones (4-9") are designed for athletic drills - flat or short, soft enough to step on. Small traffic cones (12-18") have proper bases and look like miniature road cones. They do not interchange well - a sport cone in a wet-floor application is too low to see.',
    },
    {
      q: 'Can I use small cones to mark out a soccer practice and a parking event?',
      a: 'Use different cones for each. Sport cones (4-6") are too small for any vehicle scenario. 18" cones are too tall to step on without tripping during agility drills. Buy a small kit of each instead of trying to use one size for both.',
    },
  ],
  relatedProducts: [
    { label: 'Traffic Cones', path: '/traffic-cones-for-sale' },
    { label: 'Wet Floor Signs', path: '/work-zone-signs' },
    { label: 'Safety Cones', path: '/traffic-cones-for-sale' },
  ],
  relatedArticles: [
    'large-traffic-cones-buying-guide',
    'safety-cones-buying-guide',
    'traffic-cones-buying-guide',
  ],
}
