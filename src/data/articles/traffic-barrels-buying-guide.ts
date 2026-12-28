import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: contractors and public works. Search Console (Dec 2026): "traffic barrels", "construction barrels", "traffic drums", and a flagger test
 * question ("in roadway work zones, drums or barrels must be") that brings many views but few buyers.
 * Rewritten 2026-12-28 from MUTCD 11th edition Section 6K.06 (material, size, stripes, closed tops), 6F.67 of the 2009 edition (weighting) and 6K.01
 * (spacing). Specs match the traffic-drum-with-tire-ring-base product page. Counts: length / spacing, rounded up, plus one in the taper.
 */
export const articleTrafficBarrelsBuyingGuide: Article = {
  slug: 'traffic-barrels-buying-guide',
  title: 'Traffic Barrels: Size, Rules and How Many You Need',
  excerpt:
    'Traffic barrels, or drums, are the striped orange devices used on highway tapers and long closures. Here are the size and stripe rules, base weights, and drum counts by speed.',
  metaDescription:
    'Traffic barrels (drums) explained: 36 in minimum height, stripe rules, base weights, barrels vs cones, and a table of how many you need by road speed.',
  primaryKeyword: 'traffic barrels',
  secondaryKeywords: ['construction barrels', 'traffic drums', 'channelizer drums', 'orange construction barrels', 'safety barrels', 'traffic barrel'],
  targetVolume: 5000,
  datePublished: '2026-04-30',
  dateModified: '2026-12-28',
  readMinutes: 6,
  heroImage: '/photos/blog/traffic-barrels-buying-guide.webp',
  heroAlt: 'Orange and white traffic drums and warning lights stored together',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'Traffic barrels are orange plastic drums with reflective orange and white stripes, used to guide drivers past road work.'),
      ' The national sign manual, the MUTCD, calls them drums. They must be at least 36 in tall and 18 in wide, made of a lightweight material that gives when hit, and closed at the top. They guide traffic. They do not stop a vehicle.',
    ),

    h('h2', null, 'What must a traffic barrel be?'),
    h('p', null, 'In a roadway work zone, drums must be lightweight and flexible. They must not be made of metal, open at the top or have weights placed on top. The main points:'),
    table(
      ['Feature', 'Rule or typical value'],
      [
        ['Height', '36 in minimum; about 39 to 41 in is typical'],
        ['Width', '18 in minimum from any side; about 23 in at the bottom is typical'],
        ['Material', 'Lightweight and deformable. Metal is not allowed'],
        ['Stripes', 'Orange and white, reflective, 4 to 6 in wide, running around the drum'],
        ['Number of stripes', 'At least two orange and two white, with orange at the top'],
        ['Top', 'Closed, so debris cannot collect inside'],
        ['Base', 'Rubber ring, usually 25 to 40 lb. The MUTCD sets no weight'],
      ],
    ),
    h(
      'p',
      null,
      'The rules are in ',
      link('https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part6.pdf', 'Section 6K.06 of the MUTCD, 11th edition'),
      '. Your state or project spec can ask for more, such as a sheeting type.',
    ),

    h('h2', null, 'Barrels or cones?'),
    table(
      ['', 'Barrel', '28 in cone'],
      [
        ['Size drivers see', 'At least 36 x 18 in', '28 in tall, narrow at the top'],
        ['Total weight', 'About 8 lb plus a 25 to 40 lb base', 'About 7 to 10 lb'],
        ['Handling', 'Two pieces, one at a time', 'Stacks, several at once'],
        ['Suits', 'Freeway tapers, long closures', 'Short jobs, daily setup and pickup'],
      ],
    ),
    h(
      'p',
      null,
      'The MUTCD does not make you switch from cones to barrels at a set speed. Your state or the project plan may, so check first. For cone sizes, see the ',
      link('/blog/safety-cones-buying-guide', 'safety cone size guide'),
      '. Where a drum is too wide, a ',
      link('/products/vertical-panel-channelizer', 'vertical panel'),
      ' takes less room.',
    ),

    h('h2', null, 'How many traffic barrels do you need?'),
    h(
      'p',
      null,
      'Count the taper first, where the lane closes, then the straight run beside the work. As MUTCD guidance, the most space between drums, in feet, is the speed limit in a taper and twice the speed limit on the straight run.',
    ),
    table(
      ['Speed', 'Taper for a 12 ft lane', 'Drums in the taper', 'Drums per 1,000 ft of straight run'],
      [
        ['35 mph', '245 ft', '8', '15'],
        ['45 mph', '540 ft', '13', '12'],
        ['55 mph', '660 ft', '13', '10'],
        ['65 mph', '780 ft', '13', '8'],
      ],
    ),
    h(
      'p',
      null,
      h('strong', null, 'Example: '),
      'closing one 12 ft lane at 55 mph, with 2,000 ft of straight run, takes 13 drums in the taper and 19 along the run. That is 32, before the downstream end and spares. These are minimum counts at the widest spacing. Many plans use closer spacing, and the plan comes first.',
    ),
    h('p', null, 'The ', link('/tools/cone-taper-calculator', 'taper calculator'), ' works for drums as well as cones, because the spacing guidance is the same.'),

    h('h2', null, 'Which base weight should you choose?'),
    h(
      'p',
      null,
      'Common rubber bases are 25, 30 and 40 lb. One drum maker recommends 25 lb at 45 mph and under, and 35 to 40 lb above that. Follow the instructions for your exact drum, and use the base it was tested with.',
    ),
    h(
      'p',
      null,
      'Never put a sandbag or weight on top of a drum. The 2009 manual also says not to weight drums so heavily that they become a hazard when hit.',
    ),

    h('h2', null, 'What to check before you order'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Stripe width and sheeting. '), '4 in and 6 in stripes are both sold. Match the sheeting type to the project spec.'),
      h('li', null, h('strong', null, 'Base included or separate. '), 'Many listings are for the drum only, so ask.'),
      h('li', null, h('strong', null, 'Crash-test paperwork. '), 'Ask for the document for the exact drum and base. It shows how the drum behaves when hit, not that it stops a car.'),
      h('li', null, h('strong', null, 'Pallet count. '), 'Several makers pack about 28 to 30 drums on a pallet, with bases shipped separately.'),
      h('li', null, h('strong', null, 'Lights. '), 'If the plan calls for ', link('/barricade-lights', 'warning lights'), ', check that the drum has a mounting point.'),
    ),

    h('h2', null, 'When should a barrel be replaced?'),
    h('p', null, 'Look at drums at night with headlights as well as by day. Take one out of use when:'),
    h(
      'ul',
      null,
      h('li', null, 'the stripes are peeling, torn or dull'),
      h('li', null, 'the orange has faded to pink or pale'),
      h('li', null, 'the body is split or will not hold its shape'),
      h('li', null, 'the base is cracked or no longer grips the drum'),
    ),

    h('h2', null, 'What to put in a quote request'),
    h(
      'p',
      null,
      'List the number of drums, the base weight, the stripe width and the sheeting type. If you only know the job, give the road speed and the length of the closure. You can see the options on the ',
      link('/products/traffic-drum-with-tire-ring-base', 'traffic drum page'),
      ', or use the ',
      link('#quote', 'quote form'),
      ' here.',
    ),
  ),
  faqs: [
    {
      q: 'In roadway work zones, what must drums or barrels be?',
      a: 'Lightweight and flexible. The MUTCD says drums must be made of lightweight, deformable materials, at least 36 inches tall and 18 inches wide, with closed tops. Metal drums are not allowed, and weights must not be placed on top.',
    },
    {
      q: 'What are the orange and white barrels on the highway called?',
      a: 'The MUTCD calls them drums. People also say traffic barrels, construction barrels, safety barrels or channelizer drums. They all mean the same device.',
    },
    {
      q: 'How tall is a traffic barrel?',
      a: 'At least 36 inches. Most are about 39 to 41 inches tall and about 23 inches wide at the bottom.',
    },
    {
      q: 'How much does a traffic barrel weigh?',
      a: 'The drum is about 8 lb. The rubber base adds most of the weight, commonly 25, 30 or 40 lb.',
    },
    {
      q: 'How many traffic barrels do I need for a lane closure?',
      a: 'At 45 mph and above, closing a 12 ft lane takes at least 13 in the taper, plus about 8 to 12 for each 1,000 ft of straight run. Add spares, and follow the plan if it calls for closer spacing.',
    },
    {
      q: 'Will a traffic barrel stop a car?',
      a: 'No. It is made to give when hit. If workers need protection from vehicles, the plan should name a crash-tested barrier.',
    },
  ],
  relatedProducts: [
    { label: 'Traffic drum with rubber base', path: '/products/traffic-drum-with-tire-ring-base' },
    { label: 'Channelizing drums and panels', path: '/channelizing-drums' },
    { label: 'Work zone signs', path: '/work-zone-signs' },
    { label: 'Taper calculator', path: '/tools/cone-taper-calculator' },
  ],
  relatedArticles: ['how-many-cones-for-lane-closure', 'road-barricades-explained', 'mutcd-taper-length-formula'],
}
