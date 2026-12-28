import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "barricades for sale" (~500/mo, High comp, $14.93 bid).
 * Commercial comparison structure: side-by-side product class table,
 * pricing tiers, who sells, what to skip.
 */
export const articleBarricadesForSaleBuyingGuide: Article = {
  slug: 'barricades-for-sale-buying-guide',
  title: 'Barricades for Sale: Six Product Classes and Use Cases Compared',
  excerpt:
    'When you search "barricades for sale," you get six different product classes treated as one category — from plastic A-frames to water-filled jersey units. The right call depends on use case, not search volume. Here is the side-by-side.',
  metaDescription:
    'Barricades for sale — Type 1/2/3, bike rack, A-frame, water-filled, and steel barricades compared by use, base, sheeting type, and what wears out first.',
  primaryKeyword: 'barricades for sale',
  secondaryKeywords: [
    'buy barricades',
    'construction barricades for sale',
    'event barricades for sale',
    'cheap barricades',
    'barricades for sale online',
  ],
  targetVolume: 500,
  datePublished: '2026-05-17',
  dateModified: '2026-12-28',
  readMinutes: 7,
  heroImage: '/photos/blog/barricades-for-sale-buying-guide.webp',
  heroAlt: 'Red and white plastic barricades with warning lights closing a road for paving',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A search for "barricades for sale" returns six structurally different product classes. ',
      h('strong', null, 'The right purchase depends on your use case (work zone vs event vs property), not on price comparison alone — a light plastic A-frame may not meet the spec on a state-route work zone, while a Type 3 is overkill in a parking lot.'),
      ' This guide breaks down the six classes side by side, with what each is for and what to check for wear.',
    ),

    h('h2', null, 'The six classes available'),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h(
          'thead',
          null,
          h('tr', { className: 'border-b' },
            h('th', { className: 'text-left p-2' }, 'Class'),
            h('th', { className: 'text-left p-2' }, 'What wears out first'),
            h('th', { className: 'text-left p-2' }, 'Best fit'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Plastic A-frame'),
            h('td', { className: 'p-2' }, 'Cracked legs and rails, pale plastic'),
            h('td', { className: 'p-2' }, 'Light channelizing, sidewalk work'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Type 1 barricade'),
            h('td', { className: 'p-2' }, 'Dull stripes, loose hinges'),
            h('td', { className: 'p-2' }, 'Short jobs on low-speed roads'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Type 2 barricade'),
            h('td', { className: 'p-2' }, 'Dull stripes, loose hinges'),
            h('td', { className: 'p-2' }, 'Longer jobs, low- or high-speed roads'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Type 3 barricade'),
            h('td', { className: 'p-2' }, 'Dull stripes, broken rails, bent uprights'),
            h('td', { className: 'p-2' }, 'Road closures, detours'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Bike rack (French)'),
            h('td', { className: 'p-2' }, 'Rust at chips and welds, bent feet, worn hooks'),
            h('td', { className: 'p-2' }, 'Events, crowds'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Water-filled jersey'),
            h('td', { className: 'p-2' }, 'Cracks, leaks, broken connectors'),
            h('td', { className: 'p-2' }, 'Channelizing traffic and pedestrians'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'There is no reliable figure for how many years each class lasts, because sun, storage and handling vary so much. Check the points in the middle column before each job, and look at the stripes at night with headlights.',
    ),

    h('h2', null, 'Match the barricade to the use case'),
    h(
      'h3',
      null,
      'Work zone use',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Residential street, low speed: '), 'Type 1, 4–8 units'),
      h('li', null, h('strong', null, 'Collector / arterial: '), 'Type 2, 8–12 units'),
      h('li', null, h('strong', null, 'Highway, ramp, or closure: '), 'Type 3, 4–8 units'),
      h('li', null, h('strong', null, 'Lane closure with positive protection: '), 'a specific crash-tested barrier, installed as tested. Most water-filled jersey units are channelizing devices only'),
    ),
    h(
      'h3',
      null,
      'Event use',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Crowd separation (parade, festival, race): '), 'bike rack, ~165 units per 1,320 ft side'),
      h('li', null, h('strong', null, 'Cross-street closure: '), 'Type 3'),
      h('li', null, h('strong', null, 'VIP / soft-target protection: '), 'ask a security professional for a vehicle-rated barrier. Most water-filled units do not stop vehicles'),
    ),
    h(
      'h3',
      null,
      'Property / parking lot use',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Striping protection: '), 'plastic A-frame'),
      h('li', null, h('strong', null, 'Construction site fencing: '), 'Type 2 with caution tape between'),
      h('li', null, h('strong', null, 'Reserved parking spaces: '), 'Type 1 or low-profile A-frame'),
    ),

    h('h2', null, 'What to look for when buying'),
    h(
      'p',
      null,
      'Four properties separate field-grade barricades from commodity imports:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Retroreflective sheeting tier '),
        '— MUTCD barricade stripes need to be retroreflective. The ASTM sheeting type comes from the project or state spec, so look for the type on the spec sheet and match the two.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'UV stabilization '),
        '— PE rails with no UV inhibitor turn brittle in the sun. Look for "UV-stabilized" in the material description.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Base type '),
        '— sandbag pocket, water-fill, or steel feet. A-frame with a water-fill base costs more than a basic A-frame but stays put in 25+ mph wind. Worth the upcharge for any roadside work.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Stripe direction at purchase '),
        '— some manufacturers ship barricades with stripes already oriented; some ship them blank for field application. If you need a mix of left-redirect and right-redirect orientations, confirm sheeting application before ordering.',
      ),
    ),

    h('h2', null, 'What drives the price'),
    h(
      'p',
      null,
      'Three line items move the unit cost more than anything else:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Sheeting upgrade '), '— Type IV prismatic costs more than Type III. Check whether the contract names a type.'),
      h('li', null, h('strong', null, 'Heavy / large rail '), '— a 48" wide rail costs more than a 36" rail. Wider rails are more visible from a distance.'),
      h('li', null, h('strong', null, 'Heavy base / wind kit '), '— water-fill or steel feet cost more than a sandbag pocket. Worth it for outdoor use.'),
    ),
    h(
      'p',
      null,
      'Picking the right tier in the first place usually saves more than buying in volume. Buy fewer good barricades, not more cheap ones.',
    ),

    h('h2', null, 'Where barricades are sold'),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Regional traffic safety dealer: '),
        'usually carries cones, barricades, signs, and barriers, which suits buyers who want one source for a full kit.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'National catalog (Lyle, Cortina, Plasticade direct): '),
        'suited to volume orders. Freight is usually a separate line item, so ask for the delivered cost and the lead time.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Hardware big-box (Home Depot, Lowe\'s): '),
        'limited to plastic A-frames and a couple of Type 1 SKUs. OK for one-off residential work; not a contractor supply source.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Online marketplace (Amazon, eBay): '),
        'many listings do not state the sheeting type. Ask for the spec sheet before you buy for a work zone.',
      ),
    ),

    h('h2', null, 'Common buying mistakes'),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Mixing manufacturers in one kit: '),
        'sheeting colors and stripe directions vary by manufacturer. A row that mixes brands looks unprofessional and confuses drivers. Buy a single brand per device type.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Buying Type 1 when the job spec requires Type 2 or 3: '),
        'specs on state DOT and federally funded projects name the barricade type. Showing up with a lower tier is a citable error and can hold up an inspection.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Skipping the base upgrade: '),
        'a basic barricade is cheaper but blows over in a thunderstorm. The base upcharge pays back the first time you do not have to redeploy a row of fallen units mid-shift.',
      ),
    ),

    h(
      'p',
      null,
      'Related reading: ',
      h('a', { href: '/blog/barricades-types-uses-guide' }, 'barricades types and uses'),
      ', ',
      h('a', { href: '/blog/type-iii-barricade-vs-type-i-type-ii' }, 'Type III vs Type I/II comparison'),
      ', and ',
      h('a', { href: '/blog/traffic-barricades-pillar-guide' }, 'traffic barricades pillar guide'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'What information should a barricade quote request include?',
      a: 'The barricade class, the quantity, the sheeting tier (Type III or Type IV prismatic), the rail width, the base type, and the job site. If you are not sure of the class, give the posted speed and how long the closure will last.',
    },
    {
      q: 'Where can I buy barricades online?',
      a: 'Regional traffic safety dealers, national catalogs, hardware big-box stores, and online marketplaces all sell them. Hardware stores usually carry only plastic A-frames and a few Type 1 models. Marketplace imports vary in compliance, so check the retroreflective sheeting tier on the spec sheet before buying for road work.',
    },
    {
      q: 'What barricade do I need for a state DOT job?',
      a: 'Read the job spec — it names the barricade type. It may also name the ASTM sheeting type. The MUTCD says Type 3 should be used to close a road, and points to Type 2 or 3 on high-speed roads. Bringing a lower tier than the spec calls for is a citable error.',
    },
    {
      q: 'Should I buy plastic or steel barricades?',
      a: 'Plastic (PE rail with A-frame base) for short-duration, light-handling work — cheap, light, faster to deploy. Steel (Type 3 with steel uprights, bike rack frames) for long-duration, high-traffic, or crowd applications — heavier and more durable, but more expensive per unit. Most contractor kits mix both.',
    },
    {
      q: 'Can I reuse barricades across jobs?',
      a: 'Yes. They are made to be set up, taken down and stored again. How long each lasts depends on sun, storage and handling. Check the frame, the legs and the stripes before each job. If the frame is sound and only the sheeting is worn, new sheeting can put it back in use.',
    },
    {
      q: 'Do I need MUTCD-compliant barricades for private property work?',
      a: 'Not strictly — MUTCD applies to public roadways. But contractor liability and standard-of-care practice push you toward compliant gear even on private jobs. Most buyers default to MUTCD-compliant for any outdoor work.',
    },
    {
      q: 'What is the minimum barricade spec that is still MUTCD-compliant?',
      a: 'A Type 1 with one rail 8 to 12 inches wide and at least 24 inches long, and orange and white retroreflective stripes at 45 degrees (MUTCD Section 6K.07, 11th edition). That suits short work on low-speed roads. Check the project spec for the sheeting type.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
  ],
  relatedArticles: [
    'barricades-types-uses-guide',
    'type-iii-barricade-vs-type-i-type-ii',
    'traffic-barricades-pillar-guide',
  ],
}
