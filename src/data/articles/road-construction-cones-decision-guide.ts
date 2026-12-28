import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "road construction cones" (~5K/mo, High comp, $10.99 bid).
 * Decision-tree structure: walks the buyer through 5 questions and lands on
 * a specific SKU recommendation, with budget alternates at each branch.
 */
export const articleRoadConstructionConesDecisionGuide: Article = {
  slug: 'road-construction-cones-decision-guide',
  title: 'Road Construction Cones: A 5-Question Decision Tree (and Exact Specs to Order)',
  excerpt:
    'Stop scrolling cone catalogs. Answer five questions about your job and this guide tells you the exact size, cone weight, reflective grade, and quantity to order — with a budget alternate at each branch.',
  metaDescription:
    'Road construction cones decision tree: answer 5 questions about your work zone, get exact size, cone weight, and quantity to buy.',
  primaryKeyword: 'road construction cones',
  secondaryKeywords: [
    'road construction cones',
    'construction cones',
    'orange road cones',
    'construction cone size',
    'cones for road work',
    'cones for construction',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-19',
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/road-construction-cones-decision-guide.webp',
  heroAlt: 'Orange and white drum beside an excavator working on a road',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'There are roughly 40 SKUs labeled "road construction cone" on most distributor sites. Picking the wrong one means buying twice. ',
      h('strong', null, 'This guide walks you through five questions; at the end you have an exact spec to order.'),
      ' Each branch also includes a "budget alternate" if the recommended SKU is over your line-item limit.',
    ),

    h('h2', null, 'Q1. What is the posted speed limit on the road?'),
    h(
      'p',
      null,
      'This is the question that drives everything else. MUTCD Section 6K.03 sets the minimum cone height by speed and by day or night.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '40 mph and below, daytime: '), '18-inch cones meet the minimum. 28-inch is the safer default.'),
      h('li', null, h('strong', null, '40 mph and below, night: '), '28-inch cones with two reflective bands.'),
      h('li', null, h('strong', null, '45 mph and above, day or night: '), '28-inch is the minimum.'),
      h('li', null, h('strong', null, 'Freeways and other fast roads: '), '28-inch still meets the MUTCD. Many crews choose 36-inch because it is easier to see, and some project specs ask for it.'),
    ),
    h(
      'p',
      null,
      'If you own one fleet and work across speed bands, default to 28-inch, with a smaller stock of 36-inch if your project specs ask for it. The 18-inch cones are not worth stocking unless you have recurring low-speed daytime work.',
    ),

    h('h2', null, 'Q2. Day work or night work?'),
    h(
      'p',
      null,
      'Night work sets a 28-inch minimum at any speed and calls for reflective bands or lighting.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Daylight only:'), ' the band rules for night use do not apply, but a banded cone covers you if the job runs late.'),
      h('li', null, h('strong', null, 'Any nighttime work:'), ' 28-inch or taller, with a 6-inch white band 3 to 4 inches from the top and a 4-inch white band about 2 inches below it. Check the project spec for the sheeting type.'),
      h('li', null, h('strong', null, 'Mixed:'), ' spec for the harder case (night). The daytime job will still be compliant.'),
    ),

    h('h2', null, 'Q3. What is the wind exposure?'),
    h(
      'p',
      null,
      'Wind is what knocks cones over and creates the most replacement cost. Three exposure tiers:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Sheltered (downtown, residential, parking-lot):'), ' a 7 lb cone is fine.'),
      h('li', null, h('strong', null, 'Open road (suburban, arterials):'), ' a 10 lb cone is a better pick.'),
      h('li', null, h('strong', null, 'Highway, bridge deck, exposed corridor:'), ' a 12 lb cone, or use drums instead of cones on the windward side.'),
    ),
    h(
      'p',
      null,
      'A cone that blows over is worse than no cone — drivers see the missing channelization and may merge across what they think is empty space. Lean toward heavier cones for any work near live highway lanes.',
    ),

    h('h2', null, 'Q4. How long is the job?'),
    h(
      'p',
      null,
      'Job duration drives the material decision (PVC vs TPE rubber) and whether to even use cones for the whole zone:',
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
          h('tr', null,
            h('th', { className: 'text-left p-2 border-b' }, 'Duration'),
            h('th', { className: 'text-left p-2 border-b' }, 'Recommendation'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Mobile / short-duration (<1 day)'), h('td', { className: 'p-2' }, 'PVC cones with crew on-site')),
          h('tr', null, h('td', { className: 'p-2' }, 'Short-term (1–3 days)'), h('td', { className: 'p-2' }, 'TPE rubber cones, about 10 lb')),
          h('tr', null, h('td', { className: 'p-2' }, 'Intermediate (4–14 days)'), h('td', { className: 'p-2' }, 'TPE rubber cones + Type I/II barricades')),
          h('tr', null, h('td', { className: 'p-2' }, 'Long-term (>2 weeks)'), h('td', { className: 'p-2' }, 'Drums and barriers, cones only for taper')),
        ),
      ),
    ),

    h('h2', null, 'Q5. How many cones do you need?'),
    h(
      'p',
      null,
      'A rough sizing guide for the most common lane-closure scenarios on a 2-lane surface road:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '25 mph residential: '), '15–20 cones (125 ft merging taper, 6 cones at 25 ft, plus a short work area).'),
      h('li', null, h('strong', null, '25–35 cones (245 ft merging taper, 8 cones at 35 ft, plus the buffer and work area).'), '25–35 cones.'),
      h('li', null, h('strong', null, '45 mph divided road: '), '40–55 cones plus 2 barricades (540 ft merging taper, 13 cones at 45 ft, plus a long work area).'),
      h('li', null, h('strong', null, '55+ mph highway: '), '60+ cones or drums plus a Type III barricade if the plan shows one (660 ft merging taper at 55 mph, 13 devices at 55 ft, plus a long work area).'),
    ),
    h(
      'p',
      null,
      'For exact counts based on your specific lane geometry and posted speed, use the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'cone taper calculator'),
      '. It works out the taper length and cone interval for you.',
    ),

    h('h2', null, 'Putting it together: three example specs'),

    h('h3', null, 'Example A — Suburban paving, 35 mph, day work'),
    h(
      'ul',
      null,
      h('li', null, 'Size: 28-inch'),
      h('li', null, 'Collar: two bands (6 in + 4 in), so the cones also work at night'),
      h('li', null, 'Base: 7–10 lb'),
      h('li', null, 'Material: virgin PVC (job is short)'),
      h('li', null, 'Quantity: 30 cones + 2 cone bars'),
    ),
    h('p', null, h('em', null, 'Budget alternate: '), 'recycled-PVC cones cost less per unit but crack in winter; only use if the job is one-season.'),

    h('h3', null, 'Example B — Bridge deck repair, 55 mph, mixed day/night, 5 days'),
    h(
      'ul',
      null,
      h('li', null, 'Size: 28-inch minimum; 36-inch if the project spec asks for it or the crew wants more visibility'),
      h('li', null, 'Collar: double (6 in over 4 in)'),
      h('li', null, 'Base: 12 lb'),
      h('li', null, 'Material: TPE rubber (will get clipped)'),
      h('li', null, 'Quantity: 60 cones, 8 cone-mount LEDs, 4 drums'),
    ),
    h('p', null, h('em', null, 'Budget alternate: '), 'virgin PVC costs less than TPE, but expect to replace 6–10 cones over the 5 days.'),

    h('h3', null, 'Example C — Residential utility cut, 25 mph, 4 hours'),
    h(
      'ul',
      null,
      h('li', null, 'Size: 18-inch (or 28-inch if you already own them)'),
      h('li', null, 'Collar: optional for daytime'),
      h('li', null, 'Base: 7 lb'),
      h('li', null, 'Material: PVC'),
      h('li', null, 'Quantity: 12 cones'),
    ),
    h('p', null, h('em', null, 'Budget alternate: '), 'pull cones from your existing 28-inch stock; do not buy 18-inch as a one-off.'),

    h('h2', null, 'When cones alone are NOT enough'),
    h(
      'p',
      null,
      'Cones channelize but do not protect. If your job has any of the following, scale up to barriers:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Workers on foot within 10 ft of live traffic.'),
      h('li', null, 'Closure expected to last more than 2 weeks.'),
      h('li', null, 'High-speed corridor with a previous crash history.'),
      h('li', null, 'Crew handling utilities, excavation, or open trenches.'),
    ),
    h(
      'p',
      null,
      'Common scale-ups: ',
      h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'water-filled barriers'),
      ' for medium-duration, ',
      h('a', { href: '/blog/jersey-barriers-for-sale-near-me' }, 'concrete Jersey barriers'),
      ' for long-duration or crash-protected jobs.',
    ),


    h('h2', null, 'Common mistakes to avoid'),
    h(
      'ol',
      null,
      h('li', null, 'Buying 18-inch cones because they are cheaper, then getting a night job or a 45-mph road that needs 28-inch.'),
      h('li', null, 'Skipping the double reflective bands, then having no night-ready cones the first time the job runs late.'),
      h('li', null, 'Using light event cones on roadway work. Wind and passing trucks move them.'),
      h('li', null, 'Buying just enough cones for one job. Some will be hit, lost or left behind.'),
      h('li', null, 'Using cones for physical protection. They are channelization devices, not barriers.'),
    ),
  ),
  faqs: [
    {
      q: 'What size road construction cones do most contractors use?',
      a: '28-inch with a double reflective collar and a total weight of 7 to 10 lb is a common choice for small and mid-size contractors. It meets the MUTCD minimum height at any speed, day or night.',
    },
    {
      q: 'Are 18-inch road construction cones ever the right choice?',
      a: 'Yes, for daytime work on low-speed roads (40 mph and below). They have a legitimate use on residential utility cuts and parking-lot work, but they cannot be used at night or on faster roads, so they should not be the primary cone in your fleet.',
    },
    {
      q: 'What\'s the difference between road construction cones and regular orange cones?',
      a: 'Functionally none — the terms describe the same MUTCD device. "Road construction cones" emphasizes the roadway/work-zone application; "regular orange cones" is more colloquial. Same product, same specs.',
    },
    {
      q: 'What cones should a new contracting business start with?',
      a: 'A practical starter inventory for a small contractor is 50 × 28-in and 12 × 36-in cones, plus lights, bars, and a rack. Add spares for cones that get hit or lost.',
    },
    {
      q: 'Can I mix cone brands and still meet MUTCD?',
      a: 'Yes. The MUTCD sets height, color, and night visibility, not brand. It does not set a cone weight. As long as each cone meets the rules and the project spec, you can mix manufacturers. Just keep stripes and colors consistent within a single work zone for driver clarity.',
    },
    {
      q: 'Do I need a permit to set up road construction cones?',
      a: 'Usually, yes. Many towns require a road-occupancy or right-of-way permit before any travel-lane closure. Permit requirements are separate from the cone spec itself. Check with your local DPW or DOT regional office.',
    },
  ],
  relatedProducts: [
    { label: 'Road Construction Cones', path: '/traffic-cones-for-sale' },
    { label: 'Traffic Drums & Channelizers', path: '/channelizing-drums' },
    { label: 'Cone Lights', path: '/traffic-cones-for-sale' },
  ],
  relatedArticles: [
    'road-cones-for-sale-buying-guide',
    'construction-cones-for-sale-pillar-guide',
    'how-many-cones-for-lane-closure',
  ],
}
