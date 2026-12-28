import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: contractors, towns and yard owners. Search Console (Dec 2026): "concrete barrier options", "jersey barrier prices", "how much do concrete barriers
 * cost", "concrete barriers for hire vs buy cost comparison", "used concrete barriers". No prices on the site, so it explains what drives cost.
 * Rewritten 2026-12-28. 400 lb per foot; truck counts assume a 45,000 lb payload. FHWA letters: rating belongs to the tested design and connection.
 */
export const articleConcreteBarriersForSaleGuide: Article = {
  slug: 'concrete-barriers-for-sale-guide',
  title: 'Concrete Barriers for Sale: Sizes, Weight and Cost Factors',
  excerpt:
    'A concrete jersey barrier weighs about 400 lb per foot, so trucking and lifting shape the cost. Here are the options, how many you need, and how to compare new, used and rented.',
  metaDescription:
    'Concrete barrier options compared: sizes, weights, how many fit on a truck, what drives jersey barrier cost, new vs used, and when renting makes sense.',
  primaryKeyword: 'concrete barriers for sale',
  secondaryKeywords: ['concrete barriers', 'concrete barrier options', 'jersey barrier cost', 'concrete jersey barriers', 'used concrete barriers', 'concrete barrier weight', 'precast jersey barriers'],
  targetVolume: 500,
  datePublished: '2026-05-08',
  dateModified: '2026-12-28',
  readMinutes: 7,
  heroImage: '/photos/blog/concrete-barriers-for-sale-guide.webp',
  heroAlt: 'Concrete jersey barriers standing end to end along a road',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'A concrete jersey barrier weighs about 400 lb per foot, so a 10 ft section is about 4,000 lb.'),
      ' That weight decides most of the cost, because it sets the trucks and lifting equipment you need. Below are the options, a count table for your run, and how to compare new, used and rented barriers.',
    ),

    h('h2', null, 'Concrete barrier options'),
    table(
      ['Option', 'Typical size', 'Weight', 'Common use'],
      [
        ['Jersey shape', '32 in tall, 10 to 20 ft long', 'About 400 lb per ft', 'Work zones, yards, site edges'],
        ['F-shape', '32 in tall, 10 to 20 ft long', 'About 400 lb per ft', 'Road jobs where the state spec names it'],
        ['Tall wall', '42 in tall or more', 'Heavier; check the drawing', 'Busy truck routes, screening'],
        [link('/water-filled-barriers', 'Plastic, water-filled'), 'About 6 ft long', '65 to 170 lb empty', 'Marking a line without lifting equipment'],
      ],
    ),
    h(
      'p',
      null,
      'Jersey and F-shape barriers look alike. The difference is where the slope near the bottom changes. In crash tests reported to the Federal Highway Administration, cars stayed more stable against the F-shape. On a public road, use the shape in the project spec.',
    ),

    h('h2', null, 'How many barriers do you need, and how many trucks?'),
    h('p', null, 'Divide the run by the section length and round up. This table uses 10 ft sections and trucks that carry up to 45,000 lb, which is 11 sections each.'),
    table(
      ['Run', '10 ft sections', 'Total weight', 'Truckloads'],
      [
        ['100 ft', '10', '40,000 lb', '1'],
        ['250 ft', '25', '100,000 lb', '3'],
        ['500 ft', '50', '200,000 lb', '5'],
        ['1,000 ft', '100', '400,000 lb', '10'],
      ],
    ),
    h('p', null, 'Truck limits vary, so the carrier confirms the real number. Longer sections mean fewer lifts and joints, but each lift is heavier: a 20 ft section is about 8,000 lb.'),

    h('h2', null, 'What drives the cost of concrete barriers?'),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'Trucking. '), 'Each truck carries only about 110 ft of barrier, so distance can matter as much as the barrier itself.'),
      h('li', null, h('strong', null, 'Lifting at both ends. '), 'You need a crane, loader or forklift rated for the weight at the reach you need, plus the right clamp or lifting gear.'),
      h('li', null, h('strong', null, 'New or used. '), 'Used sections usually cost less, but may not meet a road spec.'),
      h('li', null, h('strong', null, 'Test level and connection. '), 'A tested design with its matching hardware costs more than a plain yard barrier.'),
      h('li', null, h('strong', null, 'End protection. '), 'On a road, the end facing traffic usually needs a crash cushion or similar treatment, which is priced separately.'),
    ),
    h('p', null, 'To compare quotes fairly, ask each supplier for one delivered total for the same run, and ask whether unloading is included.'),

    h('h2', null, 'Should you rent or buy?'),
    table(
      ['Rent when', 'Buy when'],
      [
        ['The job has a clear end date', 'The barrier stays in place'],
        ['You have nowhere to store sections', 'You have a yard and a loader'],
        ['The plan needs a tested system set up by a specialist', 'You will reuse the same sections on several jobs'],
      ],
    ),
    h('p', null, 'Compare the full cost of each: delivery, setting, moving during the job, pickup and storage. With rental, ask who pays for damaged sections. Moving 4,000 lb pieces twice can cost more than people expect.'),

    h('h2', null, 'New or used?'),
    h('p', null, 'Used barrier can be a good fit for a yard edge or parking area where no road spec applies. For a public road, ask the agency first, because it decides what it accepts. Before you pay for used sections, look for:'),
    h(
      'ul',
      null,
      h('li', null, 'connection loops, pins or hooks that are bent, cut or missing'),
      h('li', null, 'exposed steel or rust stains'),
      h('li', null, 'broken corners, deep chips or cracks that run through the section'),
      h('li', null, 'one matching shape and connection type, so the sections join'),
      h('li', null, 'a maker\'s mark and date, which some states require'),
    ),
    h('p', null, 'More on this is in the ', link('/blog/used-jersey-barriers-for-sale-guide', 'used jersey barrier guide'), '.'),

    h('h2', null, 'When does a barrier need a crash rating?'),
    h(
      'p',
      null,
      'When it separates traffic from workers or a hazard, the plan should name the test level. The rating belongs to one tested design, with its own connection and setup, not to concrete in general. Ask for the test level and the acceptance letter for the exact barrier. A row of loose sections is not a tested system.',
    ),
    h('p', null, 'If the goal is to stop a vehicle from entering a building or crowd, that is a security question with its own ratings. Have a professional assess the site.'),

    h('h2', null, 'When is concrete the wrong choice?'),
    h('p', null, 'Skip it for short events, sidewalks and jobs where the line moves often. ', link('/water-filled-barriers', 'Water-filled barriers'), ' can be placed by hand and filled on site, but most only guide people and traffic and do not stop vehicles. For crowds, use ', link('/crowd-control-barricades', 'steel barricades'), '. The ', link('/blog/plastic-jersey-barriers-vs-concrete', 'plastic vs concrete comparison'), ' covers the trade-offs.'),

    h('h2', null, 'What to put in a quote request'),
    h('p', null, 'Give the length of the run, new or used, the height, the connection or test level if a spec names one, and how you will unload. The sizes are on the ', link('/products/precast-concrete-jersey-barrier', 'concrete jersey barrier page'), ', or use the ', link('#quote', 'quote form'), ' here.'),
  ),
  faqs: [
    {
      q: 'How much do concrete barriers cost?',
      a: 'It depends mostly on trucking, because one truck carries only about 11 ten-foot sections. Distance, new or used condition, the connection, any required test level and unloading also change the total. Ask for one delivered total for your run.',
    },
    {
      q: 'How much does a concrete jersey barrier weigh?',
      a: 'About 400 lb per foot. A 10 ft section is about 4,000 lb, a 12 ft section about 4,800 lb and a 20 ft section about 8,000 lb.',
    },
    {
      q: 'Is it cheaper to rent or buy concrete barriers?',
      a: 'Renting often suits a single job with an end date. Buying suits a barrier that stays in place or gets reused, if you have a yard and a loader. Compare delivery, setting, pickup and storage, not only the barrier.',
    },
    {
      q: 'How many concrete barriers fit on a truck?',
      a: 'About 11 ten-foot sections on a truck that carries 45,000 lb. That is about 110 ft of barrier. The carrier sets the final number.',
    },
    {
      q: 'What is the difference between a Jersey barrier and an F-shape barrier?',
      a: 'The slope near the bottom changes at a different height. In crash tests reported to the Federal Highway Administration, vehicles stayed more stable against the F-shape. Use the shape named in the project spec.',
    },
    {
      q: 'Can I use plastic barriers instead of concrete?',
      a: 'To mark a line or guide people and traffic, often yes. Most plastic barriers do not stop vehicles, even when filled. To protect workers from traffic, use the tested barrier named in the plan.',
    },
  ],
  relatedProducts: [
    { label: 'Precast concrete jersey barrier', path: '/products/precast-concrete-jersey-barrier' },
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Water-filled vs concrete', path: '/compare/water-filled-vs-concrete-jersey-barriers' },
    { label: 'Barricades and barriers', path: '/barricades' },
  ],
  relatedArticles: ['plastic-jersey-barriers-vs-concrete', 'used-jersey-barriers-for-sale-guide', 'water-filled-barriers-buying-guide'],
}
