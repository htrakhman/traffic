import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "traffic safety supply" (~5,000/mo, High comp, $13.57 bid).
 * Pillar guide angle - what to look for in a TC supplier, how stocked
 * inventory + same-day delivery beats catalog-and-ship for NJ contractors.
 */
export const articleTrafficSafetySupplyBuyingGuide: Article = {
  slug: 'traffic-safety-supply-buying-guide',
  title: 'Traffic Safety Supply: How to Pick a Supplier in 2026',
  excerpt:
    'A traffic safety supply company sells the cones, barricades, signs, and channelizers that go into MUTCD-compliant work zones. Here is what a full-range supplier carries, the questions to ask, and the specs to compare on a quote.',
  metaDescription:
    'Traffic safety supply guide for contractors. What a full-range supplier carries, five questions to ask before your first order, and the specs to compare on every quote.',
  primaryKeyword: 'traffic safety supply',
  secondaryKeywords: [
    'traffic safety supplies',
    'traffic safety supplier',
    'traffic safety company',
    'traffic safety equipment',
    'traffic control supply',
    'work zone supply',
    'roadway safety supply',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-06',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/traffic-safety-supply-buying-guide.webp',
  heroAlt: 'Orange drum, cone and caution sign against a brick wall',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A ',
      h('strong', null, 'traffic safety supply company sells the gear that goes into MUTCD-compliant work zones'),
      ' - cones, drums, barricades, signs, channelizers, arrow boards, flagger gear, and the small stuff like flags, paddles, and reflective vests. This guide covers what to evaluate before you pick a supplier.',
    ),

    h('h2', null, 'What a traffic safety supplier should carry'),
    h(
      'p',
      null,
      'Traffic safety gear falls into roughly six categories. Ask which ones the supplier holds in inventory and which ship from another warehouse, because that affects the lead time.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Channelizing devices: '), '28" and 36" traffic cones in 7 lb and 10 lb weights, traffic drums, tubular markers, and vertical panels. A 28" cone meets the MUTCD minimum at any speed; check for the 36" cone if your project specs ask for it.'),
      h('li', null, h('strong', null, 'Barricades: '), 'Type I and Type II A-frames, Type III barricades for road closures, plastic water-fillable channelizers, and crowd-control / bike-rack barricades for events. The plastic units guide traffic; they are not crash protection unless the exact model was tested and accepted as a barrier.'),
      h('li', null, h('strong', null, 'Signs and stands: '), 'standard MUTCD warning signs (W series), regulatory signs (R series), guide signs, and the spring-base or X-base sign stands that hold them up. The most-used signs are Road Work Ahead, Lane Closed, Detour, and Flagger Ahead.'),
      h('li', null, h('strong', null, 'Tape and tagging: '), 'caution tape, danger tape, barricade tape, detectable underground tape, and reflective marking tape. These wear out fast on real jobs - expect to reorder monthly.'),
      h('li', null, h('strong', null, 'Personal protection: '), 'Class 2 and Class 3 ANSI 107 vests, hard hats, and traffic paddles for flaggers. Buying these with the rest of the order saves a purchase order.'),
      h('li', null, h('strong', null, 'Smart-zone equipment: '), 'arrow boards, portable changeable message signs (PCMS), automated flagger assistance devices (AFAD), and speed-feedback trailers.'),
    ),

    h('h2', null, 'Five questions to ask a supplier'),
    h('p', null, 'The first three tell you whether the supplier fits roadway work. The last two matter when a job has custom needs or something goes wrong.'),

    h('h3', null, '1. "Which of these items are in your own inventory?"'),
    h('p', null, 'Ask about ordinary cones and Type I barricades as well as specialty items. If the gear ships from another warehouse, add transit time to your schedule.'),

    h('h3', null, '2. "Do you carry 28" and 36" cones with two reflective collars?"'),
    h('p', null, 'This shows whether the range covers roadway work. The MUTCD minimum for high-speed roads and all night work is a 28" cone, and at night it needs a 6" white band with a 4" band below it. Some project specs ask for 36". A range that stops at 18" parking cones suits facility managers more than roadway crews.'),

    h('h3', null, '3. "Can you deliver to a job site, not an address?"'),
    h(
      'p',
      null,
      'Job-site delivery means the driver finds your foreman at the work zone (often without a street number) and drops the gear where the truck can stage it. Some suppliers only ship to a street address. The difference matters when your crew is set up at a mile marker and the order needs to land at the cone-up point.',
    ),

    h('h3', null, '4. "What is the lead time on a custom-printed sign?"'),
    h('p', null, 'Ask whether vinyl-overlay and printed-aluminum signs are made in-house or sent to a third-party printer, because that changes the wait. If your project plan calls for project-specific signs (company logo, specific detour wording, reflective sheeting type), the supplier turnaround time is on your critical path.'),

    h('h3', null, '5. "Who do I call when a barricade gets hit at 2 a.m.?"'),
    h('p', null, 'Roadway gear gets damaged. Ask whether there is an after-hours contact and how replacement cones, drums, or barricades are handled. If there is no after-hours contact, keep spares on hand and plan for possible downtime.'),

    h('h2', null, 'What to buy outright'),
    h('p', null, 'Most contractors buy cones, signs, tape, vests, and small barricades outright because they are consumable and you need them on every job. Arrow boards, PCMS, and AFAD units carry high capex and see uneven utilization, so contractors weigh that carefully before buying them.'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Item'),
            h('th', { className: 'text-left p-2 border-b' }, 'Typical decision'),
            h('th', { className: 'text-left p-2 border-b' }, 'Why'),
          ),
        ),
        h('tbody', null,
          h('tr', null, h('td', { className: 'p-2' }, '28"/36" cones'), h('td', { className: 'p-2' }, 'Buy'), h('td', { className: 'p-2' }, 'Used daily')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type I/II barricades'), h('td', { className: 'p-2' }, 'Buy'), h('td', { className: 'p-2' }, 'Same logic as cones')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type III road closures'), h('td', { className: 'p-2' }, 'Buy if monthly use'), h('td', { className: 'p-2' }, 'Bulky to store')),
          h('tr', null, h('td', { className: 'p-2' }, 'Sign stands'), h('td', { className: 'p-2' }, 'Buy'), h('td', { className: 'p-2' }, 'Breakable, always need spares')),
        ),
      ),
    ),

    h('h2', null, 'Specs to compare on every quote'),
    h('p', null, 'Use these as a sanity check. If one quote is much lower than the others, check for thin-wall cones, light bases, or non-DOT-grade reflective sheeting. Make sure each line names the actual spec. The ',
      h('a', { href: '/wholesale' }, 'bulk order checklist'), ' lists what to state for each product:'),
    h('ul', null,
      h('li', null, '28" 7 lb cone with 6" and 4" collars'),
      h('li', null, '36" 10 lb cone with 6"+4" collars'),
      h('li', null, 'Type I A-frame barricade'),
      h('li', null, 'Type III triple-rail barricade'),
      h('li', null, 'Standard W20-1 "Road Work Ahead" sign on aluminum'),
      h('li', null, 'Spring-base sign stand'),
      h('li', null, 'Class 2 ANSI vest'),
    ),

    h('h2', null, 'Building a starter package'),
    h('p', null, 'A new contractor doing local-road work - utility cuts, residential paving, parking-lot striping - can start with the following loadout for one truck. Adjust counts up for crew size.'),
    h('ul', null,
      h('li', null, '24x 28" cones (about 7 lb total)'),
      h('li', null, '6x Type I A-frame barricades'),
      h('li', null, '4x sign stands'),
      h('li', null, '2x Road Work Ahead, 2x Lane Closed Ahead, 2x Flagger Ahead, 1x Detour signs'),
      h('li', null, '2x rolls caution tape, 1x roll danger tape'),
      h('li', null, '4x Class 2 vests, 4x hard hats, 2x flagger paddles'),
    ),
    h('p', null, 'Cone sizes and types are listed on the ',
      h('a', { href: '/traffic-cones-for-sale' }, 'traffic cones page'), '.',
    ),

    h('h2', null, 'Red flags when shopping'),
    h('ul', null,
      h('li', null, h('strong', null, 'No physical address: '), 'the supplier may be a reseller whose lead times depend on a wholesaler. Ask where the gear ships from.'),
      h('li', null, h('strong', null, 'Catalog-only ordering: '), 'if you cannot reach a person by phone, an urgent replacement order is harder to arrange.'),
      h('li', null, h('strong', null, 'Vague reflective specs: '), 'the listing should name the ASTM D4956 sheeting type so you can match it to your project spec. If it does not, assume the lowest grade.'),
      h('li', null, h('strong', null, 'No experience with state-route sites: '), 'these jobs can have specific staging rules. Ask whether the supplier has delivered to a site like yours.'),
    ),

  ),
  faqs: [
    {
      q: 'Do I need an account to order traffic safety supplies?',
      a: 'For one-off small orders, no - many suppliers will sell without one. For repeat orders, ask whether an account comes with payment terms such as net 30. Setting up an account usually requires a W-9 and trade references.',
    },
    {
      q: 'What should a starter kit for a small contractor include?',
      a: 'For one truck: 24 cones, 6 Type I barricades, 4 sign stands, the 5-6 most-used signs, vests, and tape. Add the same set for each additional truck and adjust counts for crew size.',
    },
    {
      q: 'Are traffic safety supplies tax-exempt for contractors?',
      a: 'It depends on your state, what the equipment is used for, and who is paying. Confirm with your accountant, and ask the supplier what exemption paperwork they need if you qualify.',
    },
    {
      q: 'Can a traffic safety supplier help me design a work-zone layout?',
      a: 'Some will help match gear to a typical-application diagram from MUTCD Part 6. A supplier will not stamp a TTC plan - that is on the contractor or a licensed PE.',
    },
    {
      q: 'When is the busiest season for traffic safety suppliers?',
      a: 'Spring is often the peak in cold-weather areas: frost laws lift, paving season starts, and contractors restock consumables. Order early in the season, because lead times can stretch once it is in full swing.',
    },
  ],
  relatedProducts: [
    { label: 'Traffic Cones', path: '/traffic-cones-for-sale' },
    { label: 'Barricades', path: '/barricades' },
    { label: 'Signs', path: '/work-zone-signs' },
  ],
  relatedArticles: [
    'traffic-safety-stores-buying-guide',
    'safety-cones-buying-guide',
    'traffic-barricades-pillar-guide',
  ],
}
