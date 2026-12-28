import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "safety cones for sale" (~5K/mo, High comp).
 * Commercial-comparison structure: price tiers, brand-class comparison,
 * what each tier is actually for, and where each fails.
 */
export const articleSafetyConesForSaleGuide: Article = {
  slug: 'safety-cones-for-sale-guide',
  title: 'Safety Cones for Sale: The Four Tiers, What You Get, and Which to Skip',
  excerpt:
    'Safety cones run from basic hardware-store units to highway-grade gear. Here is a tier-by-tier comparison — what each level actually gets you, where each tier fails, and which one belongs on a contractor truck.',
  metaDescription:
    'Buying safety cones? Compare four tiers, from sport cones to highway-grade. What each tier gets you, where they fail, and which to choose for road work.',
  primaryKeyword: 'safety cones for sale',
  secondaryKeywords: [
    'safety cones',
    'orange safety cones',
    'cheap safety cones',
    'buy safety cones',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-13',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/safety-cones-for-sale-guide.webp',
  heroAlt: 'Red and white safety cone on a blue base between posts',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Safety cones for sale range from basic sport cones to highway-grade units with diamond-grade reflective sheeting. ',
      h('strong', null, 'Buying above the job wastes budget, and buying below it can fail inspection.'),
      ' This is a tier-by-tier comparison: what each level gets you, where it fails, and which tier belongs on a contractor truck.',
    ),

    h('h2', null, 'The four tiers (and what separates them)'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Tier'),
            h('th', { className: 'text-left p-2 border-b' }, 'Reflective sheeting'),
            h('th', { className: 'text-left p-2 border-b' }, 'Public road use'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Budget / sport'), h('td', { className: 'p-2' }, 'None or painted'), h('td', { className: 'p-2' }, 'No')),
          h('tr', null, h('td', { className: 'p-2' }, 'Parking lot'), h('td', { className: 'p-2' }, 'Single 4-in collar, engineer-grade'), h('td', { className: 'p-2' }, 'Daytime, 40 mph and below (18 in or taller)')),
          h('tr', null, h('td', { className: 'p-2' }, 'Contractor / MUTCD'), h('td', { className: 'p-2' }, 'Double collar, often ASTM Type IV'), h('td', { className: 'p-2' }, 'Yes, any speed, day or night (28 in)')),
          h('tr', null, h('td', { className: 'p-2' }, 'Highway / freeway'), h('td', { className: 'p-2' }, 'Double collar, often Type IX diamond grade'), h('td', { className: 'p-2' }, 'Yes, any speed, day or night (36 in)')),
        ),
      ),
    ),

    h('h2', null, 'Tier 1 — Budget / sport cones'),
    h(
      'p',
      null,
      'Small (9-inch or 12-inch), lightweight (1–2 lb), no reflective sheeting. The cones you see at sporting-goods stores in packs of 12. ',
      h('strong', null, 'Too short for road work under the MUTCD.'),
      ' Use cases:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Sports training (agility drills, soccer, hockey)'),
      h('li', null, 'Kid-zone / playground hazard marking'),
      h('li', null, 'Indoor warehouse marking where lighting is high'),
    ),
    h(
      'p',
      null,
      'Failure mode: they are so light that passing traffic or wind blows them out of line. If you find yourself "supplementing" your contractor cones with sport cones because the latter are cheap, you have the wrong gear ratio. Buy more contractor cones instead.',
    ),

    h('h2', null, 'Tier 2 — Parking-lot cones'),
    h(
      'p',
      null,
      '18-inch cones weighing about 3 lb, with a single 4-inch reflective collar. Engineer-grade sheeting (not Type IV). Good for parking lots, valet operations, driveways, and private property. ',
      h('strong', null, 'On public roads, 18-inch cones are for daytime work at 40 mph and below only.'),
      ' This is the tier most homeowners and small property managers buy; most contractors should skip it.',
    ),
    h(
      'p',
      null,
      'Watch for: online "18-inch road cone" listings. An 18-inch cone cannot be used at night or on high-speed roads, whatever its collar. If the listing does not name the ASTM sheeting class, assume it is engineer-grade.',
    ),

    h('h2', null, 'Tier 3 — Contractor / MUTCD cones'),
    h(
      'p',
      null,
      '28-inch fluorescent-orange PVC cone, rubber base, about 7 lb total, double reflective collar (4 in + 6 in), ASTM Type IV high-intensity prismatic sheeting. ',
      h('strong', null, 'This is the tier that belongs on a contractor truck.'),
      ' It meets the MUTCD minimum height for any road speed, day or night. It is a common contractor default.',
    ),
    h(
      'p',
      null,
      'Things to verify before buying at this tier:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Sheeting class spelled out (ASTM D4956 Type IV, not "high-vis")'),
      h('li', null, 'Cone weight in pounds (7 lb is the contractor standard)'),
      h('li', null, 'Body-to-base attachment method (one-piece molded or bolted; not glued)'),
      h('li', null, 'Color rating — fluorescent, not flat painted orange'),
    ),

    h('h2', null, 'Tier 4 — Highway / freeway cones'),
    h(
      'p',
      null,
      '36-inch cones weighing about 10–12 lb, double collar, often with ASTM Type IX diamond-grade prismatic sheeting. The MUTCD does not require this size at any speed. Crews choose it for visibility on fast roads, and some project specs ask for it. Many are kettle-base or sandbag-compatible for extra ballast. Check the project spec for the sheeting class.',
    ),
    h(
      'p',
      null,
      'When to buy: if your project specs name 36-inch cones, or you work on freeways often and want a more visible cone. Otherwise 28-inch cones meet the MUTCD minimum there too.',
    ),

    h('h2', null, 'How many of each tier should a small contractor keep?'),
    h(
      'p',
      null,
      'A contractor set that covers most road work:',
    ),
    h(
      'ul',
      null,
      h('li', null, '24× Tier 3 (28-inch, 7-lb, double collar) — the workhorse'),
      h('li', null, '8× Tier 4 (36-inch, 10-lb, Type IX) for jobs that spec a taller cone'),
      h('li', null, '6× Tier 2 (18-inch parking lot) — for yard / staging / non-road use'),
      h('li', null, '4× kettle-base sandbag carriers — pair with Tier 4 on high-wind days'),
    ),
    h(
      'p',
      null,
      'Add a flat-stack rack for the truck so the cones do not roll around. That kit covers most short-duration jobs; longer closures get supplemented with drums and Type III barricades. See the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'cone-count guide for lane closures'),
      ' for job-specific counts.',
    ),

    h('h2', null, 'What to check at each type of seller'),
    h('h3', null, 'Industrial supply catalogs'),
    h(
      'p',
      null,
      'Usually list Tier 3 and Tier 4 cones with full specs. Confirm the ASTM sheeting class and cone weight, and whether they ship to a job site.',
    ),
    h('h3', null, 'Big-box stores'),
    h(
      'p',
      null,
      'Mostly Tier 2 (parking-lot grade). The 28-inch cones they carry are often single-collar. Those look like contractor cones but do not have the two-band pattern for night use, so count the collars before you buy.',
    ),
    h('h3', null, 'Online marketplaces'),
    h(
      'p',
      null,
      'Listings range from Tier 1 to Tier 3. Verify ASTM sheeting class in the listing text; if it is not named, the cones are probably engineer-grade. Returns are easy but freight on bulk cones is heavy.',
    ),
    h('h3', null, 'Traffic-control suppliers'),
    h(
      'p',
      null,
      'Describe the work zone (road speed, day or night, length of closure) and ask for the ASTM sheeting class, cone weight, and lead time in writing. The range of types is listed on the ',
      h('a', { href: '/traffic-cones-for-sale' }, 'cones and channelizers page'),
      '.',
    ),

    h('h2', null, 'Common mistakes when buying safety cones'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Buying by quantity, not by spec.'), ' Twenty 18-inch cones do not equal twenty 28-inch cones. Only the taller ones can go to a night job or a road posted at 45 mph or more.'),
      h('li', null, h('strong', null, 'Trusting "MUTCD compliant" on a listing.'), ' The claim alone proves nothing. Check the height, the color, and the two white bands, then match the sheeting class to your project spec.'),
      h('li', null, h('strong', null, 'Underspeccing the base.'), ' Light bases move in passing-truck slipstream. The MUTCD sets no cone weight, but 7 lb or more is a common choice for road use.'),
      h('li', null, h('strong', null, 'Skipping spares.'), ' Add 20–25% to the cone count for a typical job — vehicle strikes are routine and you cannot lose your taper.'),
    ),

  ),
  faqs: [
    {
      q: 'What separates one tier of safety cone from the next?',
      a: 'Size, cone weight, and reflective sheeting. Sport cones have no sheeting and are too short for road work. Parking-lot cones have a single engineer-grade collar. Contractor cones are 28-inch, about 7 lb, with a double collar, often Type IV. Highway-grade cones are 36-inch weighing about 10–12 lb, with often Type IX sheeting.',
    },
    {
      q: 'What is the best safety cone for road construction?',
      a: 'A 28-inch fluorescent-orange PVC cone with a rubber base (about 7 lb in total) and a double reflective collar. It meets the MUTCD minimum height at any speed, day or night. Step up to 36-inch if the project spec asks for it or you want more visibility on fast roads.',
    },
    {
      q: 'Are cheap safety cones sold online road-legal?',
      a: 'Check three things: height (18 inches for daytime work at 40 mph and below, 28 inches for faster roads and all night work), a predominantly orange body, and two white reflective bands for night use. Many low-priced listings have one collar or do not name the sheeting. The MUTCD names no ASTM type for cones, but your project spec may.',
    },
    {
      q: 'How many safety cones do I need for a typical job?',
      a: 'For a single-lane closure on a 40 mph road, about 17 cones: 9 in a 320 ft taper at 40 ft spacing, 5 along a 400 ft buffer and work area at 80 ft, and about 3 at the downstream end. Add 25% spares. For a parking-lot job, one cone every 8–10 ft of channelized path is a common choice. Job-specific math is in the lane-closure cone-count guide.',
    },
    {
      q: 'Can I mix safety cone tiers on the same job?',
      a: 'Yes, and many contractors do. A common setup is Tier 4 (36-inch) on the upstream taper where vehicles approach at speed, then Tier 3 (28-inch) inside the activity area. Tier 2 cones can mark the staging or yard area off the active roadway. Tier 1 (sport) should never appear on a road job.',
    },
    {
      q: 'Do safety cones need to be inspected or recertified?',
      a: 'No formal recertification, but each cone should be visually inspected before every deployment. Faded color, peeling reflective sheeting, cracked PVC, or wobble in the base are reasons to retire the cone. Condition matters more than age.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Safety Vests & Hi-Vis', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'cheap-traffic-cones-guide',
    'traffic-cones-for-sale-buying-guide',
    'orange-traffic-cones-guide',
  ],
}
