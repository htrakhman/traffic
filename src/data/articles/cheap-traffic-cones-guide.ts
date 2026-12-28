import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "cheap traffic cones" (~500/mo, High comp, $5.49 bid).
 * FAQ-heavy AEO structure — short intro + lots of Q/A. Honest framing:
 * cheap is OK for some uses (parking lot, kid sports), wrong for road
 * work. Helps the buyer pick what to actually spend on.
 */
export const articleCheapTrafficConesGuide: Article = {
  slug: 'cheap-traffic-cones-guide',
  title: 'Cheap Traffic Cones: When Bargain Cones Are Fine — and When They Will Cost You Far More',
  excerpt:
    'A cheap cone has a place: kid sports, driveway markers, garage parking. But the same cone may be too short or have no reflective bands for road work. Here is the honest breakdown.',
  metaDescription:
    'Cheap traffic cones: when budget cones are appropriate (parking, sports, driveway) and when they fail (road work, nighttime).',
  primaryKeyword: 'cheap traffic cones',
  secondaryKeywords: [
    'cheap cones',
    'budget traffic cones',
    'inexpensive traffic cones',
    'cheap orange cones',
    'cheap road cones',
  ],
  targetVolume: 500,
  datePublished: '2026-05-12',
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/cheap-traffic-cones-guide.webp',
  heroAlt: 'Broken orange cone with peeling reflective bands lying on the road',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'A "cheap" traffic cone is the right choice when nobody is going to inspect it and nothing is moving past it at speed.'),
      ' Driveway sports, garage corners, kid soccer practice, residential moving day, retail parking-lot temporary closures: a basic cone does the job. ',
      'For anything on a public road, anything at night, or anything where a DOT inspector might walk the site, check the cone against MUTCD Section 6K.03 (11th edition) first. The minimum is 18 inches by day on low-speed roads, and 28 inches on high-speed roads and at night. The savings disappear the first time the crew has to swap the cones out. ',
      'Below is an FAQ-style guide to when budget cones make sense and when to step up.',
    ),

    h('h2', null, 'The quality tiers and what each one gets you'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Typical spec'),
            h('th', { className: 'text-left p-2 border-b' }, 'Use it for'),
            h('th', { className: 'text-left p-2 border-b' }, 'Do not use it for'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, '12–18", thin PVC, no collar'), h('td', { className: 'p-2' }, 'Sports, driveways, garages'), h('td', { className: 'p-2' }, 'Any road (12" is too short), any night work')),
          h('tr', null, h('td', { className: 'p-2' }, '18", molded base, single Engineer Grade collar'), h('td', { className: 'p-2' }, 'Parking lots, daytime work on low-speed roads'), h('td', { className: 'p-2' }, 'High-speed roads, night work')),
          h('tr', null, h('td', { className: 'p-2' }, '28", rubber base, about 7 lb total, 6" + 4" white bands'), h('td', { className: 'p-2' }, 'Road work at any speed, day or night'), h('td', { className: 'p-2' }, 'Specs that call for 36"; very windy sites')),
          h('tr', null, h('td', { className: 'p-2' }, '36", about 10–12 lb total, 6" + 4" white bands'), h('td', { className: 'p-2' }, 'Highway and night work where more visibility is wanted'), h('td', { className: 'p-2' }, 'Jobs where weight and truck space matter')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'The 28" double-collar tier is what most contractors should buy by default. The "cheap" tier is for non-road use. The 36" tier is for crews or project specs that want more visibility. The MUTCD does not require it.',
    ),

    h('h2', null, 'When cheap cones are exactly right'),
    h(
      'p',
      null,
      'Buying cheap cones for a soccer practice is not a compromise — it is the right call. The use case is light enough that a heavier cone is overkill. Three signals that "cheap" is the answer:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Nobody is going to inspect it (no DOT, no inspector walking the site).'),
      h('li', null, 'It is not on a public road.'),
      h('li', null, 'Daytime use only. At night a road cone must be retroreflective or lighted, and at least 28" tall.'),
    ),

    h('h2', null, 'When cheap cones cost you more than they save'),
    h(
      'p',
      null,
      'A budget cone deployed in the wrong place creates problems that outweigh whatever you saved:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Repeat redeployment:'), ' Cheap cones with light bases blow off bridges, get dragged by passing trucks, fade in sunlight. The crew wastes 30 minutes per shift re-righting cones that a heavier cone would not need.'),
      h('li', null, h('strong', null, 'Rebid risk on municipal contracts:'), ' Some municipalities ask for a temporary traffic control (TTC) checklist with the bid, and cones that do not meet the MUTCD spec can disqualify it.'),
    ),

    h('h2', null, 'Frequently asked'),

    h('h3', null, 'Are cheap traffic cones MUTCD-compliant?'),
    h(
      'p',
      null,
      'Some are, for limited use. An 18" orange cone meets the MUTCD minimum height by day on low-speed roads. High-speed roads and all night work need at least 28", and night use needs reflective bands or lights. Many bargain cones are 12"–18" with no bands and light bases. The MUTCD sets no cone weight, but a light cone tips easily.',
    ),

    h('h3', null, 'How cheap is too cheap for a parking-lot cone?'),
    h(
      'p',
      null,
      'For a private parking lot, an 18" cone with a molded base and a single Engineer Grade collar is perfectly fine for daytime use. Below that tier, you typically get a hollow PVC cone with no base, which tips in any wind. Save the cheapest tier for indoor or controlled environments.',
    ),

    h('h3', null, 'Can I buy used traffic cones to save money?'),
    h(
      'p',
      null,
      'Sometimes. Used MUTCD-compliant cones from auction or fleet liquidation can be a real bargain. Inspect for fade (the orange should be vivid, not pink), brittle bases (cracked rubber means UV failure), and collar bond (peeled collars cannot be re-bonded reliably). Reject anything with reduced retroreflectivity if you intend to use it after dark.',
    ),

    h('h3', null, 'Are import cones (overseas-manufactured) acceptable?'),
    h(
      'p',
      null,
      'Some are; many are not. The label of origin tells you nothing — what matters is the ASTM sheeting type on the collars, the cone height, and the cone weight. Ask the supplier for a spec sheet that lists the height, band widths, and ASTM D4956 sheeting type, and check it against MUTCD Section 6K.03 and the project spec.',
    ),

    h('h3', null, 'Do reflective stickers turn a cheap cone into a road cone?'),
    h(
      'p',
      null,
      'No. Aftermarket reflective tape applied to a PVC cone bonds for one or two cleaning cycles, then peels. A night cone needs the right band sizes in the right place: 6" and 4" white bands on a 28" to 36" cone. The retrofit also does not address height or cone weight — a 12" cone is still a 12" cone with a sticker.',
    ),

    h('h3', null, 'What is the cheapest legal road cone?'),
    h(
      'p',
      null,
      'By day on low-speed roads (40 mph and below), the MUTCD minimum is an 18" cone. On high-speed roads and at night, it is 28", and night cones must be retroreflective or lighted. A 28" cone weighing about 7 lb with 6" + 4" white bands covers all of those cases. Check your state DOT\'s standard, which may ask for more.',
    ),

    h('h3', null, 'How long do cheap cones last?'),
    h(
      'p',
      null,
      'There is no reliable number for either tier, because sun, storage and vehicle hits decide it. Thin-wall cones without UV stabilizer fade and crack sooner outdoors. Indoors or on a driveway, a budget cone can last for years.',
    ),

    h('h3', null, 'Where are cheap traffic cones sold?'),
    h(
      'p',
      null,
      'Hardware stores (Home Depot, Lowe\'s, Harbor Freight) carry the bargain tier — usually 12"–18" no-collar cones. Fleet suppliers and traffic-control distributors carry the road-legal tier by the case.',
    ),

    h('h2', null, 'Practical buying recommendation'),
    h(
      'p',
      null,
      'A small contractor or facility manager should plan two SKUs:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'A cheap tier'),
        ' — 12 to 18 of the 18" molded-base cones for parking-lot, indoor, and short-duration daytime use.'),
      h('li', null, h('strong', null, 'A road tier'),
        ' — 24 of the 28" double-collar cones for work-zone jobs, day or night.'),
    ),
    h(
      'p',
      null,
      'Buying only the cheap tier is a false economy on road work; buying only the road tier is overkill for indoor caution. One of each covers most needs.',
    ),
  ),
  faqs: [
    {
      q: 'What is the cheapest traffic cone that is legal for road work?',
      a: 'By day on low-speed roads (40 mph and below), an 18" orange cone meets the MUTCD minimum. On high-speed roads and at night, the minimum is 28", and night cones must be retroreflective or lighted. A 28" cone with 6" and 4" white bands covers all of those cases. Check your state DOT\'s standard, which may ask for more.',
    },
    {
      q: 'Are cheap traffic cones MUTCD-compliant?',
      a: 'Some are, for limited use. MUTCD Section 6K.03 (11th edition) sets 18" as the minimum by day on low-speed roads and 28" on high-speed roads and at night, when the cone must also be retroreflective or lighted. Many bargain cones are 12"–18" with no bands. The MUTCD sets no cone weight, but light cones tip easily outdoors.',
    },
    {
      q: 'Can I add reflective tape to a cheap cone to make it road-legal?',
      a: 'No. Aftermarket adhesive tape bonds for one or two cleaning cycles, then peels. A 28" to 36" night cone needs a 6" and a 4" white band in the right positions. The retrofit also does not fix the underlying issues — a 12" cone is still a 12" cone with a sticker. Buy the right cone instead of upgrading the wrong one.',
    },
    {
      q: 'How long do cheap traffic cones last?',
      a: 'It depends on sun, storage and how often they are hit. Thin-wall cones without UV stabilizer fade and crack sooner outdoors, so expect to replace them more often than road-grade cones. Replace any cone that looks pale or is cracked.',
    },
    {
      q: 'Are used traffic cones a good way to save money?',
      a: 'Sometimes. Used MUTCD-compliant cones from fleet liquidation can be a real bargain. Inspect for fade (the orange should be vivid, not pink), brittle bases, and peeled collars. Reject any cone with reduced retroreflectivity if you plan to use it after dark.',
    },
    {
      q: 'Where are cheap traffic cones sold?',
      a: 'Hardware stores (Home Depot, Lowe\'s, Harbor Freight) carry the bargain tier, usually 12"–18" cones without collars. Traffic-control distributors carry the road-legal tier by the case. Check the height, cone weight, and collar sheeting on the spec sheet before using either on a public road.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'traffic-cones-buying-guide',
    'reflective-traffic-cones-guide',
    'small-traffic-cones-buying-guide',
  ],
}
