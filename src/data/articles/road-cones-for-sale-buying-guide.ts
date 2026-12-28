import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "road cones for sale" (~5K/mo, High comp, $6.48 bid).
 * Commercial-comparison piece: pits hardware-store cones against MUTCD-grade
 * contractor stock, with a per-quantity price-and-spec picker.
 */
export const articleRoadConesForSaleBuyingGuide: Article = {
  slug: 'road-cones-for-sale-buying-guide',
  title: 'Road Cones for Sale: What to Buy in 2026 (and What to Skip)',
  excerpt:
    'Not every "road cone for sale" is a real road cone. Below is the contractor buying playbook — sizes, reflectivity grades, weighted bases, and how many to order.',
  metaDescription:
    'Buying road cones in 2026? Here is the contractor-grade vs hardware-store comparison, MUTCD size rules, cone weights, and how many cones to order.',
  primaryKeyword: 'road cones for sale',
  secondaryKeywords: [
    'buy road cones',
    'road cones',
    'orange road cones',
    'road safety cones',
    'road cones bulk',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-19',
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/road-cones-for-sale-buying-guide.webp',
  heroAlt: 'Red and white road cone at the side of a residential street',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Searching "road cones for sale" returns everything from hardware-store toys to MUTCD-grade 36-inch reflectives — and many of the cheap listings do not meet the spec for a real work zone. ',
      h('strong', null, 'The short answer:'),
      ' on high-speed roads and for all night work you need cones at least 28 inches tall, and night cones must be retroreflective or lighted. By day on low-speed roads the MUTCD minimum is 18 inches. A cone weighing 7 lb or more is good practice on the road. Below is the contractor buying playbook, with what to look for in each cone and what to skip.',
    ),

    h('h2', null, 'The four specs that define a road cone'),
    h(
      'p',
      null,
      'A "road cone" sounds like a commodity. It is not. Four spec choices separate one listing from the next:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Height.'), ' 18-inch (parking lots, daytime low-speed roads), 28-inch (most road work, day or night), 36-inch (extra visibility on highways).'),
      h('li', null, h('strong', null, 'Reflective collar.'), ' Plain orange (daytime only), single collar, or double collar (6-inch + 4-inch, the MUTCD night layout for 28 to 36 inch cones).'),
      h('li', null, h('strong', null, 'Cone weight.'), ' Under 6 lb (events and sheltered lots), 7 lb (typical 28-inch), 10–12 lb (windy / high-speed work).'),
      h('li', null, h('strong', null, 'Material grade.'), ' Recycled PVC (brittle in cold), virgin PVC (standard), TPE rubber (premium, survives being run over).'),
    ),
    h(
      'p',
      null,
      'Check the cone weight and sheeting grade before you order. On a bargain "28-inch road cone" listing, the base may be light and the sheeting type may not be listed. Ask before you use it for road work.',
    ),

    h('h2', null, 'Hardware-store vs. contractor-grade: side by side'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Spec'),
            h('th', { className: 'text-left p-2 border-b' }, 'Hardware-store cone'),
            h('th', { className: 'text-left p-2 border-b' }, 'Contractor-grade road cone'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Height'), h('td', { className: 'p-2' }, '18 in (sometimes 12 in)'), h('td', { className: 'p-2' }, '28 in or 36 in')),
          h('tr', null, h('td', { className: 'p-2' }, 'Color'), h('td', { className: 'p-2' }, 'Faded orange'), h('td', { className: 'p-2' }, 'Fluorescent orange')),
          h('tr', null, h('td', { className: 'p-2' }, 'Reflective collar'), h('td', { className: 'p-2' }, 'None or stick-on'), h('td', { className: 'p-2' }, 'ASTM Type IV, heat-bonded')),
          h('tr', null, h('td', { className: 'p-2' }, 'Cone weight'), h('td', { className: 'p-2' }, '3–4 lb'), h('td', { className: 'p-2' }, '7–12 lb')),
          h('tr', null, h('td', { className: 'p-2' }, 'Cold-weather behavior'), h('td', { className: 'p-2' }, 'Cracks below 20°F'), h('td', { className: 'p-2' }, 'Flexes to -20°F')),
          h('tr', null, h('td', { className: 'p-2' }, 'Survives being hit'), h('td', { className: 'p-2' }, 'Shatters'), h('td', { className: 'p-2' }, 'Pops back up')),
          h('tr', null, h('td', { className: 'p-2' }, 'Road use under the MUTCD'), h('td', { className: 'p-2' }, '18 in: low-speed roads by day only'), h('td', { className: 'p-2' }, 'Any speed; night with 6 in + 4 in bands')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Hardware-store cones have a real use case: private parking lots, valet lines, indoor warehouse markings. An 18-inch cone is allowed on the road only by day at low speed, and a light one can blow over when a truck passes.',
    ),

    h('h2', null, 'TPE rubber and custom imprint'),
    h(
      'p',
      null,
      'TPE rubber construction is highly recommended if your crew works near active travel lanes, because the cone bounces back instead of cracking when run over. Custom imprint (company name on the collar) is an option at 100+ unit orders.',
    ),

    h('h2', null, 'How many cones do you actually need?'),
    h(
      'p',
      null,
      'A common mistake on the first order is under-buying. Cones get run over, stolen, or left at job sites. Include spares, and keep track of how many you lose in a season to plan the next order.',
    ),
    h(
      'p',
      null,
      'Quick sizing guide for a typical short-duration lane closure on a 2-lane road, 40 mph speed limit: roughly 20–30 cones with spares (taper + tangent). For a longer-term ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'lane closure on a higher-speed roadway'),
      ' you need closer to 50, and you should be mixing in drums. The ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'SiteMapPlanner'),
      ' estimates the count for your speed and lane geometry.',
    ),

    h('h2', null, 'Which extras are worth paying for'),
    h(
      'p',
      null,
      'Worth paying for: heat-bonded reflective collars (vs adhesive), TPE rubber construction for any crew that does live-traffic work, weighted bases over 7 lb for highway use, and warning lights on the collar if you do overnight work — see the ',
      h('a', { href: '/blog/traffic-cone-lights-guide' }, 'cone-light buying guide'),
      '.',
    ),
    h(
      'p',
      null,
      'Skip: "anti-theft" branded cones (a sharpie and your DOT number does the same job), color-matched custom plastic (marginal value), and any "smart" cone with Bluetooth. The market for connected cones is real but the value for a small contractor is not there yet.',
    ),

    h('h2', null, 'The used road cone option'),
    h(
      'p',
      null,
      'Used MUTCD cones from municipal surplus auctions (GovDeals, Municibid) can work if you are willing to inspect lots in person. The catch: most surplus cones come off the truck because they failed inspection — faded reflective collars, cracked bases, or sun-bleached orange. Inspect every cone before buying.',
    ),
    h(
      'p',
      null,
      'For comparison shoppers also considering used barriers, see the ',
      h('a', { href: '/blog/used-jersey-barriers-for-sale-guide' }, 'used Jersey barrier buying guide'),
      ' — the inspection rules are similar.',
    ),

    h('h2', null, 'Bottom line'),
    h(
      'p',
      null,
      'For general daytime road work, a 28-inch double-collar TPE rubber cone weighing about 10 lb is a sound default, and it survives being clipped. With 6-inch and 4-inch white bands it also works at night. Some crews and project specs prefer 36-inch cones on highways. Check your state DOT\'s standard before you order.',
    ),
  ),
  faqs: [
    {
      q: 'What is the minimum road cone spec for daytime road work?',
      a: 'By day on low-speed roads (40 mph and below), the MUTCD minimum is an 18-inch orange cone. On high-speed roads (45 mph and up) it is 28 inches. The MUTCD sets no cone weight. Check your state DOT\'s standard, which may ask for more.',
    },
    {
      q: 'Can I use 18-inch road cones on a real road?',
      a: 'Yes, by day on low-speed roads, which the MUTCD figure treats as 40 mph and below. On freeways and other high-speed roads, and for all night use, the minimum is 28 inches.',
    },
    {
      q: 'Are orange road cones and orange construction cones the same product?',
      a: 'Yes — "road cones," "construction cones," "street cones," and "traffic cones" all describe the same MUTCD device. The differences are size, cone weight, and reflective grade, not name.',
    },
    {
      q: 'How long do road cones last?',
      a: 'There is no fixed life. Sun, storage and vehicle hits decide it. Replace any cone that looks pale or is cracked, and any cone whose reflective sheeting is visibly faded or peeling.',
    },
    {
      q: 'Do I need to buy cone bars or cone caps separately?',
      a: 'For most lane-closure work, plain cones are enough. Cone bars (which span between two cones to form a temporary barrier) and cone-mounted signs are separate accessories. Add them only when you need to physically block a pedestrian path or post a sign without a stand.',
    },
  ],
  relatedProducts: [
    { label: 'Traffic Cones (all sizes)', path: '/traffic-cones-for-sale' },
    { label: 'Cone Lights & Warning Beacons', path: '/traffic-cones-for-sale' },
    { label: 'Drums & Channelizers', path: '/channelizing-drums' },
  ],
  relatedArticles: [
    'road-cones-vs-traffic-cones',
    'traffic-cones-for-sale-buying-guide',
    'how-many-cones-for-lane-closure',
  ],
}
