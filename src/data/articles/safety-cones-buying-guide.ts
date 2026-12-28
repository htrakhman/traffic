import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: facilities, schools, churches and small contractors. Search Console (Dec 2026): "traffic cone sizes", "how many traffic cones for a small worksite",
 * "what traffic cones are best for highway work zones in terms of size, weight, and reflective collars?", "types of traffic cones".
 * Rewritten 2026-12-28. Rules: MUTCD 11th edition 6K.01 and 6K.03. Weights and base sizes match catalog.ts.
 */
export const articleSafetyConesBuyingGuide: Article = {
  slug: 'safety-cones-buying-guide',
  title: 'Safety Cone Sizes: Which to Buy and How Many You Need',
  excerpt:
    'Safety cones come in 12, 18, 28 and 36 inch sizes. Here is which size suits a building, a parking lot or a road, what each weighs, and how many a small job takes.',
  metaDescription:
    'Safety and traffic cone sizes compared: 12, 18, 28 and 36 in, with weights, reflective bands, which size a road needs, and how many cones a small job takes.',
  primaryKeyword: 'safety cones',
  secondaryKeywords: ['traffic cone sizes', 'safety cone size', 'types of traffic cones', 'traffic cone dimensions', 'orange safety cones', 'parking lot cones'],
  targetVolume: 5000,
  datePublished: '2026-05-02',
  dateModified: '2026-12-28',
  readMinutes: 6,
  heroImage: '/photos/blog/safety-cones-buying-guide.webp',
  heroAlt: 'Orange safety cone with two white bands on a road',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'Safety cones come in four common sizes: 12, 18, 28 and 36 inches.'),
      ' Use 12 or 18 in indoors, 18 or 28 in for parking lots, and 28 in or taller for road work at night or on faster roads. If you want one size that covers most outdoor jobs, choose a 28 in orange cone with two reflective bands.',
    ),

    h('h2', null, 'Safety cone sizes compared'),
    table(
      ['Height', 'Whole cone weight', 'Good for', 'On public roads'],
      [
        [link('/products/traffic-cone-12-inch', '12 in'), 'About 1.5 to 2.5 lb', 'Gyms, drills, indoor marking', 'No'],
        [link('/products/traffic-cone-18-inch', '18 in'), 'About 3 to 4 lb', 'Parking lots, schools, valet', 'Daytime only, low-speed roads'],
        [link('/products/traffic-cone-28-inch-reflective', '28 in'), '7 or 10 lb', 'Road work, lots, driveways', 'Any speed; two bands for night'],
        [link('/products/traffic-cone-36-inch-reflective', '36 in'), '10 to 15 lb', 'Highways, open or windy sites', 'Any speed; two bands for night'],
      ],
    ),
    h(
      'p',
      null,
      'The road rules come from the MUTCD, the national manual for traffic signs and devices (Section 6K.03, 11th edition). Its figure treats 40 mph and below as low speed. The base of a 28 in cone is usually about 14 to 15 in square, so allow for that where space is tight.',
    ),

    h('h2', null, 'Which cones are best for highway work?'),
    h('p', null, 'For a road posted at 45 mph or more, look for these three things:'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Size: '), '28 in is the minimum. Many crews choose 36 in because drivers see it sooner.'),
      h('li', null, h('strong', null, 'Weight: '), '10 lb or more is a practical choice. The MUTCD sets no weight.'),
      h('li', null, h('strong', null, 'Reflective bands: '), 'a 6 in white band 3 to 4 in from the top, and a 4 in white band about 2 in below it. Cones used at night must be reflective or lit.'),
    ),
    h('p', null, 'Some projects ask for ', link('/blog/traffic-barrels-buying-guide', 'traffic barrels'), ' instead of cones on freeway tapers, so check the plan.'),

    h('h2', null, 'How many cones does a small worksite need?'),
    h('p', null, h('strong', null, 'Off the road, '), 'measure around the area and divide by the gap you want. A gap of about 5 ft is a practical starting point where people walk, and about 10 ft where you are only marking a line for cars.'),
    table(
      ['Job', 'Measure', 'Cones'],
      [
        ['Wet floor or small spill, 10 x 10 ft', '40 ft around, 5 ft apart', '8'],
        ['Repair area, 20 x 20 ft', '80 ft around, 5 ft apart', '16'],
        ['Closed row in a parking lot, 100 ft', 'One line, 10 ft apart', '11'],
        ['One driveway entrance, 24 ft', 'One line, 5 ft apart', '6'],
      ],
    ),
    h(
      'p',
      null,
      h('strong', null, 'On a road, '),
      'speed sets the count. Closing a 12 ft lane takes at least 6 cones in the taper at 25 mph, 8 at 35 mph and 13 at 45 mph, plus cones along the work area. Use the ',
      link('/tools/cone-taper-calculator', 'cone taper calculator'),
      ' for your road, and follow the traffic control plan. Add a few spares either way.',
    ),
    h('p', null, 'Cones mark a hazard. They do not keep people out or stop a car, so use a barricade or fence where someone could be hurt by walking in.'),

    h('h2', null, 'What do safety cone colors mean?'),
    table(
      ['Color', 'Common use', 'Note'],
      [
        ['Orange', 'Road work, construction, parking', 'Cones in road work zones must be mainly orange'],
        ['Yellow', 'Wet floors, indoor caution', 'Matches the usual safety color for caution'],
        ['Red', 'No entry, fire lanes', 'Private property only'],
        ['Blue, green, white, pink', 'Sorting zones, events, company colors', 'No single national meaning for cones'],
      ],
    ),
    h('p', null, 'On private property, colors mean what your site says they mean. Pick a simple code and post it where staff can see it. The ', link('/products/traffic-cone-18-inch-colors', '18 in color cones'), ' work for this.'),

    h('h2', null, 'Types of cones by job'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Plain orange: '), 'daytime use only.'),
      h('li', null, h('strong', null, 'Reflective: '), 'the same cone with white bands, for any job that may run after dark.'),
      h('li', null, h('strong', null, 'Grab-top: '), 'a handle at the top and a separate heavy base, for tight lanes.'),
      h('li', null, h('strong', null, 'Collapsible: '), 'folds flat for a car trunk. Best for emergencies and short use, not a daily work zone.'),
      h('li', null, h('strong', null, 'Printed: '), 'a word such as RESERVED or NO PARKING on the cone or a sleeve.'),
    ),

    h('h2', null, 'Starter sets'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'School, church or office: '), '6 yellow wet-floor cones and 12 orange 18 in reflective cones for drop-off and parking.'),
      h('li', null, h('strong', null, 'Parking lot or event crew: '), '24 orange 28 in reflective cones.'),
      h('li', null, h('strong', null, 'Small contractor: '), '25 orange 28 in cones with two bands, then add more once you know the road speeds you work on.'),
    ),
    h('p', null, 'These are starting points. The number you need is the largest job you set up at one time, plus spares.'),

    h('h2', null, 'When to replace a cone'),
    h('p', null, 'Check cones by day and with headlights at night. Replace any cone that is pale or pink, cracked, too bent to stand straight, or has dull or lifting bands.'),
    h('p', null, 'When you know the size and quantity, add them to the ', link('#quote', 'quote form'), '. The full range is on the ', link('/traffic-cones-for-sale', 'traffic cones page'), '.'),
  ),
  faqs: [
    {
      q: 'What sizes do safety cones come in?',
      a: 'The common sizes are 12, 18, 28 and 36 inches tall. Whole cones weigh about 1.5 to 2.5 lb at 12 inches, 3 to 4 lb at 18 inches, 7 or 10 lb at 28 inches, and 10 to 15 lb at 36 inches.',
    },
    {
      q: 'What size safety cone do I need for a parking lot?',
      a: '18 inch cones work for low-speed lots, valet lines and schools. Choose 28 inch cones to close a row or a driveway, because drivers can see them more easily over a hood.',
    },
    {
      q: 'How many traffic cones do I need for a small worksite?',
      a: 'Off the road, measure around the area and divide by the gap. A 20 x 20 ft area with cones 5 ft apart takes 16. On a road, the speed sets the count: a 12 ft lane closure takes at least 6 cones in the taper at 25 mph and 13 at 45 mph, plus cones along the work area.',
    },
    {
      q: 'What cones are best for highway work zones?',
      a: 'Orange cones 28 to 36 inches tall, clean, with two white reflective bands: 6 inches over 4 inches. A weight of 10 lb or more helps them stay up near fast traffic. The MUTCD sets the size and bands but not the weight.',
    },
    {
      q: 'What is the difference between a safety cone and a traffic cone?',
      a: 'It is usually the same product. Traffic cone is the name the MUTCD uses for road work. Safety cone is the wider store name, which also covers wet-floor and parking lot cones.',
    },
    {
      q: 'Does a safety cone have to be orange?',
      a: 'In a road work zone, yes, cones must be mainly orange. On private property and indoors, other colors are fine. Yellow is the usual choice for wet floors.',
    },
  ],
  relatedProducts: [
    { label: '28 in reflective cone', path: '/products/traffic-cone-28-inch-reflective' },
    { label: '18 in reflective cone', path: '/products/traffic-cone-18-inch-reflective' },
    { label: 'All traffic cones', path: '/traffic-cones-for-sale' },
    { label: 'Cone taper calculator', path: '/tools/cone-taper-calculator' },
  ],
  relatedArticles: ['how-many-cones-for-lane-closure', 'parking-cones-buying-guide', 'traffic-barrels-buying-guide'],
}
