import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * Targets "rubber speed bumps". Audience: property managers, schools, churches and facility owners.
 * Rewritten 2026-12-28. Sources: FHWA traffic calming ePrimer module 3 (bump, hump and table dimensions), MUTCD 2009 section 2C.29 (W17-1),
 * makers' installation sheets (hardware, snow removal), model fire code 503.4.1. Section sizes match the rubber-speed-bump product page.
 */
export const articleRubberSpeedBumpsBuyingGuide: Article = {
  slug: 'rubber-speed-bumps-buying-guide',
  title: 'Rubber Speed Bumps: Sizes, Installation and What to Buy',
  excerpt:
    'How to choose rubber speed bumps for a parking lot or private drive: sizes, how many sections you need, anchors for asphalt or concrete, warning signs, and snow.',
  metaDescription:
    'Rubber speed bump guide: section sizes, how many you need for your lane, asphalt and concrete anchors, warning signs, fire lanes, and what to do before snow.',
  primaryKeyword: 'rubber speed bumps',
  secondaryKeywords: [
    'rubber speed humps',
    'parking lot speed bumps',
    'modular speed bumps',
    'recycled rubber speed bumps',
    'speed bump installation',
    'speed humps',
  ],
  targetVolume: 5000,
  datePublished: '2026-04-30',
  dateModified: '2026-12-28',
  readMinutes: 6,
  heroImage: '/photos/blog/rubber-speed-bumps-buying-guide.webp',
  heroAlt: 'Yellow and black rubber speed bump bolted to asphalt',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'Rubber speed bumps'),
      ' are molded sections, usually 4 or 6 ft long, about 12 in front to back and 2 to 2.6 in tall. They bolt or spike to asphalt or concrete and join end to end to cross a lane. They suit parking lots, garages and private drives, where cars should be close to walking pace. On a street, a longer and gentler speed hump is the usual choice.',
    ),

    h('h2', null, 'Speed bump, speed hump or speed table?'),
    h('p', null, 'The difference is how far the device runs front to back, in the direction cars travel.'),
    table(
      ['Device', 'Front to back', 'Height', 'Where it is used'],
      [
        ['Speed bump', '1 to 2 ft', 'Rubber: about 2 to 2.6 in. Built bumps can be up to 6 in', 'Parking lots, garages, private drives'],
        ['Speed hump', 'About 12 ft', '3 in is typical, up to 4 in', 'Neighborhood streets'],
        ['Speed table', 'About 22 ft with a flat top', 'Similar to a hump', 'Streets, often at a crossing'],
      ],
    ),
    h(
      'p',
      null,
      'The street sizes come from the ',
      link('https://highways.dot.gov/safety/speed-management/traffic-calming-eprimer/module-3-part-2', 'FHWA traffic calming guide'),
      '. Bolt-down rubber humps are often shorter, commonly about 3 ft front to back. See ',
      link('/blog/rubber-speed-humps-vs-speed-bumps', 'speed humps vs speed bumps'),
      ' for more on choosing between them.',
    ),

    h('h2', null, 'How many sections do you need?'),
    h('p', null, 'Measure the lane, then add up section lengths until the bump crosses it. Leave room at the edges for water to drain and for bikes to pass.'),
    table(
      ['Lane or drive width', 'Sections', 'Bump length'],
      [
        ['About 11 to 12 ft', 'One 6 ft and one 4 ft', '10 ft'],
        ['About 13 to 14 ft', 'Two 6 ft', '12 ft'],
        ['About 17 to 18 ft', 'Two 6 ft and one 4 ft', '16 ft'],
        ['About 24 ft, two-way', 'Three 6 ft and one 4 ft', '22 ft'],
      ],
    ),
    h(
      'p',
      null,
      'End caps add some length, so check the drawing for the exact model. If drivers could steer around the end, close the gap with a ',
      link('/products/delineator-post-42-inch-with-base', 'delineator post'),
      ' or a curb.',
    ),

    h('h2', null, 'Why rubber instead of asphalt or concrete?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'It comes off. '), 'You can unbolt it for repaving, for snow, or because it is in the wrong place.'),
      h('li', null, h('strong', null, 'It has a consistent shape. '), 'Asphalt bumps are formed on site, so the height can vary.'),
      h('li', null, h('strong', null, 'The markings are built in. '), 'Yellow reflective stripes are molded into the section.'),
    ),
    h('p', null, 'The trade-off is hardware. A rubber bump is only as good as its anchors, so they need checking. For a permanent hump on a street, asphalt is common.'),

    h('h2', null, 'Where should a speed bump go?'),
    h(
      'ul',
      null,
      h('li', null, 'On a straight stretch, square to traffic, where drivers can see it in time to slow down.'),
      h('li', null, 'Away from low spots, so it does not hold back water.'),
      h('li', null, 'Away from accessible routes, curb ramps and marked crossings, where it would be a trip hazard or block a wheelchair.'),
      h('li', null, 'Not in a fire lane or on a fire access road without approval. The model fire code does not allow traffic calming devices there unless the fire official approves them.'),
    ),

    h('h2', null, 'How is a rubber speed bump installed?'),
    h(
      'ol',
      null,
      h('li', null, 'Lay the sections out dry, check the line, and mark the holes.'),
      h('li', null, 'Move the sections and drill to the size and depth on the maker\'s sheet. Check for buried cables, heating or drains first.'),
      h('li', null, 'Clear the dust out of the holes.'),
      h('li', null, 'Set the sections back and fix them with the right hardware: long spikes, or lag bolts with anchors, for asphalt; lag bolts or concrete anchors for concrete.'),
      h('li', null, 'Tighten until snug. Overtightening or overdriving can damage the rubber.'),
      h('li', null, 'Add the warning sign and check that nothing rocks when a car rolls over it.'),
    ),
    h('p', null, 'A 6 ft section usually takes 4 or 5 fixings, so a 12 ft bump takes 8 to 10, plus any for the end caps. Garage decks are different: ask a structural engineer before drilling into a suspended slab.'),

    h('h2', null, 'Do you need a warning sign?'),
    h(
      'p',
      null,
      'Use one. Drivers who do not see the bump can damage a car or lose control of a bike. The standard sign is the yellow SPEED HUMP diamond (W17-1). The federal sign manual also allows the words SPEED BUMP on it, and says to add an advisory speed plaque. Pavement markings and lighting help at night.',
    ),

    h('h2', null, 'What about snow plows?'),
    h(
      'p',
      null,
      'Take the bumps up before plowing season. Makers\' instructions advise removing them when plows are in use, because a blade can catch the edge and pull the anchors. Plug the holes, store the sections flat, and put them back in spring. If they have to stay down, mark both ends with tall stakes and tell the plow driver where they are.',
    ),

    h('h2', null, 'When does a speed bump need repair?'),
    h('p', null, 'There is no reliable figure for how many years one will last. Traffic, plowing and the anchors all matter. Look for these signs instead:'),
    h(
      'ul',
      null,
      h('li', null, 'A section that rocks, lifts or shifts when a car crosses it.'),
      h('li', null, 'Loose, missing or raised fixings.'),
      h('li', null, 'Cracks, torn edges or gaps between sections.'),
      h('li', null, 'Stripes too worn or dirty to see at night.'),
    ),
    h('p', null, 'Take a loose section up until it is fixed. A bolt or spike standing above the rubber can damage tires and trip people.'),

    h('h2', null, 'What to list on a quote request'),
    h(
      'p',
      null,
      'Send the lane width, the number of bumps, the surface (asphalt or concrete), and whether you want hardware and signs. The ',
      link('/products/rubber-speed-bump', 'rubber speed bump page'),
      ' lists the sizes, and the ',
      link('#quote', 'quote form'),
      ' on this page works too.',
    ),
  ),
  faqs: [
    {
      q: 'What is the difference between a rubber speed bump and a rubber speed hump?',
      a: 'A speed bump is short front to back, about 1 to 2 ft, and brings cars close to walking pace in lots and private drives. A speed hump is longer and gentler. Street humps are typically about 12 ft front to back, and bolt-down rubber ones are often about 3 ft.',
    },
    {
      q: 'How long do rubber speed bumps last?',
      a: 'No reliable figure exists, because traffic, plowing and anchoring vary so much. Check them on a schedule. Repair or replace a section that rocks, has loose fixings, is cracked, or has stripes you cannot see at night.',
    },
    {
      q: 'Do I need a permit to install a speed bump?',
      a: 'On a public street, the road agency decides. On private property, check local rules, the lease or association rules, and the fire official if the drive is a fire lane or fire access road.',
    },
    {
      q: 'What size speed bump should I buy for a parking lot?',
      a: 'Most rubber parking lot bumps are about 12 in front to back and 2 to 2.6 in tall. Choose the lower end where low cars, carts or delivery trucks use the lane, and join 4 ft and 6 ft sections to cross it.',
    },
    {
      q: 'How many anchors does a rubber speed bump need?',
      a: 'Usually 4 or 5 for each 6 ft section, so a 12 ft bump takes 8 to 10 plus any for the end caps. Use the hardware made for your surface, because asphalt and concrete need different fixings.',
    },
    {
      q: 'Can rubber speed bumps stay down when it snows?',
      a: 'It is better to remove them before plowing season. A plow blade can catch the edge and pull the anchors. They unbolt and can go back in the same place in spring.',
    },
  ],
  relatedProducts: [
    { label: 'Rubber speed bump', path: '/products/rubber-speed-bump' },
    { label: 'Rubber speed hump', path: '/products/rubber-speed-hump' },
    { label: 'Parking lot traffic control', path: '/uses/parking-lot-traffic-control' },
    { label: 'Schools and campuses', path: '/uses/schools-and-campuses' },
  ],
  relatedArticles: ['rubber-speed-humps-vs-speed-bumps', 'parking-lot-barricades-guide', 'parking-cones-buying-guide'],
}
