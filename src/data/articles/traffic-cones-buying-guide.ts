import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "traffic cones" (50K/mo, High comp, ci=100) — the pillar term in
 * the cone family. Commercial-intent buying guide written for contractors,
 * facilities, and event ops who are about to actually order cones. Anchors
 * the cone topical cluster (already covers parking cones, road cones,
 * traffic safety cones, hazard cones, traffic pylon, etc.) with this
 * pillar piece linking out to all of them.
 */
export const articleTrafficConesBuyingGuide: Article = {
  slug: 'traffic-cones-buying-guide',
  title: 'Traffic Cones: The Contractor’s 2026 Buying Guide (Sizes, Weights, MUTCD Specs)',
  excerpt:
    'Stop guessing on cone size, cone weight, and reflective collar specs. What each size is for, what the MUTCD requires, and how many cones a typical work zone needs.',
  metaDescription:
    'Traffic cones buying guide for 2026: 18 in vs 28 in vs 36 in, cone weights, MUTCD reflective sheeting, color codes, and quantity math.',
  primaryKeyword: 'traffic cones',
  secondaryKeywords: [
    'traffic cones for sale',
    'safety cones',
    'orange traffic cones',
    'cone for traffic',
    'a traffic cone',
    'large traffic cones',
    'small traffic cones',
    'highway cones',
  ],
  targetVolume: 50000,
  datePublished: '2026-04-29',
  dateModified: '2026-12-27',
  readMinutes: 11,
  heroImage: '/photos/blog/traffic-cones-buying-guide.webp',
  heroAlt: 'Road worker in orange pants holding a stack of traffic cones',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'For a typical road or parking job, ',
      h('strong', null, '28-inch fluorescent-orange traffic cones with a rubber base (about 7–10 lb in total) and two white reflective bands are the right buy.'),
      ' The MUTCD minimum is 28 inches on high-speed roads (45 mph and up) and for all night use, so this size covers most jobs. 18 inches is enough for parking lots, indoor work, and daytime work on low-speed roads. The MUTCD does not require 36 inches at any speed, but some crews and project specs choose it for freeways and night work. Below is the full size, weight, color, sheeting, and quantity guide — with typical fleet sizes by crew.',
    ),

    h('h2', null, 'What is a traffic cone?'),
    h(
      'p',
      null,
      'A traffic cone is a hollow, vertically tapered marker used to channelize, separate, or delineate vehicle and pedestrian traffic in a work zone, parking lot, or temporary closure. The MUTCD (Manual on Uniform Traffic Control Devices) classifies cones as Channelizing Devices in Section 6K.03 of the 11th edition and specifies minimum height, color, and retroreflectivity requirements. A cone is not a barrier — it is a visual cue — and a driver who decides to drive through one will. The point of cone-and-spacing math is to give every reasonable driver enough advance warning to make the right decision at speed.',
    ),
    h(
      'p',
      null,
      'Cones are made by injection-molding a fluorescent-orange PVC body and seating it on a recycled-rubber base. Cheaper "all-in-one" PVC cones exist, but a weighted base is the right buy for most road and lot work. See the construction section below.',
    ),

    h('h2', null, 'Traffic cone sizes — the four standard heights'),
    h(
      'p',
      null,
      'Traffic cones are sold in four practical sizes. Anything outside this list is novelty (sport cones, agility cones) and does not belong on a job:',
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
          h(
            'tr',
            null,
            h('th', { className: 'text-left p-2 border-b' }, 'Height'),
            h('th', { className: 'text-left p-2 border-b' }, 'Typical use'),
            h('th', { className: 'text-left p-2 border-b' }, 'MUTCD-approved?'),
            h('th', { className: 'text-left p-2 border-b' }, 'Cone weight options'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '12 in'),
            h('td', { className: 'p-2' }, 'Indoor warehouse, showroom, residential driveway'),
            h('td', { className: 'p-2' }, 'No (under 18 in minimum)'),
            h('td', { className: 'p-2' }, '1–3 lb'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '18 in'),
            h('td', { className: 'p-2' }, 'Parking lots, valet, daytime work on low-speed roads'),
            h('td', { className: 'p-2' }, 'Yes, by day at 40 mph and below'),
            h('td', { className: 'p-2' }, '3–7 lb'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '28 in'),
            h('td', { className: 'p-2' }, 'All-purpose contractor size, day or night'),
            h('td', { className: 'p-2' }, 'Yes; the minimum at 45 mph and up and at night'),
            h('td', { className: 'p-2' }, '7–10 lb'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '36 in'),
            h('td', { className: 'p-2' }, 'Freeway, high-speed taper, night work'),
            h('td', { className: 'p-2' }, 'Yes, but not required; check the project spec'),
            h('td', { className: 'p-2' }, '10–15 lb'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'For a job that crosses speed regimes — an arterial that drops from 50 to 35 through your work zone — spec to the highest posted speed encountered in the buffer. Plan for the worst case, not the average. If you are sizing for a specific lane closure, work through the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'cone-count guide for lane closures'),
      ', which folds taper length and speed limit together.',
    ),

    h('h2', null, 'Cone weight — the spec that decides whether your cones stay upright'),
    h(
      'p',
      null,
      'Cone weight is the most under-spec’d field on any cone purchase order. Light cones tip in wind, in the slipstream of a passing semi, and on uneven asphalt. Once a cone tips, it is invisible from a driver’s eye height — you have just spent money on a hazard, not a control.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '3 lb cones.'), ' Indoor and dead-still outdoor use only. Easily tipped by a breeze.'),
      h('li', null, h('strong', null, '4–5 lb cones.'), ' Parking lots, low-speed neighborhood work. Tipping is rare but possible in storm gusts.'),
      h('li', null, h('strong', null, '7 lb cones.'), ' The contractor default. Holds in most semi slipstreams. Buy this if you are buying one weight only.'),
      h('li', null, h('strong', null, '10 lb cones.'), ' Freeway, bridge work, exposed ridge work. Survives gusty cuts past trucks at speed. Heavier to deploy — plan for it.'),
      h('li', null, h('strong', null, '15 lb mega-base.'), ' Specialized — high-wind permanent zones, ferry decks, port operations. Rare in road work.'),
    ),

    h('h2', null, 'Reflective collars and ASTM sheeting types'),
    h(
      'p',
      null,
      'Any cone used on the road at night must be retroreflective or lighted. On 28 to 36 inch cones, the MUTCD (Section 6K.03) calls for a 6-inch white band 3 to 4 inches from the top and a 4-inch white band about 2 inches below it. It does not name an ASTM type, so the grade comes from the project spec. Common types:',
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
          h(
            'tr',
            null,
            h('th', { className: 'text-left p-2 border-b' }, 'Sheeting type'),
            h('th', { className: 'text-left p-2 border-b' }, 'Brightness'),
            h('th', { className: 'text-left p-2 border-b' }, 'Use case'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'ASTM Type III'),
            h('td', { className: 'p-2' }, 'Standard high-intensity'),
            h('td', { className: 'p-2' }, 'Where the spec accepts it'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'ASTM Type IV (HIP)'),
            h('td', { className: 'p-2' }, 'High-intensity prismatic'),
            h('td', { className: 'p-2' }, 'Common contractor choice for night work'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'ASTM Type VIII and up'),
            h('td', { className: 'p-2' }, 'Premium prismatic'),
            h('td', { className: 'p-2' }, 'Where the spec asks for a brighter grade'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Skip plain "reflective tape" from a hardware store — it peels, and the band width and position are easy to get wrong. ',
      h('strong', null, 'For cones working past dusk, order the 6-inch and 4-inch bands from the factory.'),
    ),

    h('h2', null, 'Color — fluorescent orange, with a few legitimate exceptions'),
    h(
      'p',
      null,
      'The MUTCD requires cones in work zones to be predominantly orange, and most are fluorescent orange. Other colors exist and have legitimate non-roadway uses, but mixing them into a road or lot job sends the wrong signal to drivers:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Fluorescent orange.'), ' The default. All public-road and parking-lot routing.'),
      h('li', null, h('strong', null, 'Lime / fluorescent yellow.'), ' Pedestrian-only hazards — wet floors, broken tile, slip zones. Not for vehicle channelization.'),
      h('li', null, h('strong', null, 'Red.'), ' Stop / no-entry / fire-lane reservation. Drivers misread red as queue-and-wait, so never use it for routing.'),
      h('li', null, h('strong', null, 'Blue.'), ' ADA / accessible-stall marking and water-utility crews.'),
      h('li', null, h('strong', null, 'Green.'), ' Right-of-way / "you may proceed" zones at managed events. Specialty.'),
      h('li', null, h('strong', null, 'White / black.'), ' Indoor showroom and trade-show backdrop only.'),
      h('li', null, h('strong', null, 'Fluorescent pink.'), ' Used by some fire, police, and EMS agencies at incident scenes.'),
    ),
    h(
      'p',
      null,
      'For a deeper look at why drivers respond to orange specifically, see the companion guide on ',
      h('a', { href: '/blog/orange-cones-explained' }, 'why orange cones are orange and what they mean'),
      '.',
    ),

    h('h2', null, 'Construction — rubber-base vs. one-piece PVC'),
    h(
      'p',
      null,
      'Cones come in two body designs. Either matters for a real job:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'PVC body + rubber base.'), ' The body is fluorescent-orange injection-molded PVC; the base is recycled black rubber. The two are friction-fit or molded together. When a vehicle rolls over this design, the cone springs back. The base flexes. Replace cost is the same as one-piece. ',
        h('em', null, 'The right pick for most road work.'),
      ),
      h(
        'li',
        null,
        h('strong', null, 'One-piece PVC.'), ' Cheaper at first glance. The base is lighter, so wind and passing trucks move it more easily, and the base can crack when it is run over. Fine indoors; skip it for road work.',
      ),
    ),

    h('h2', null, 'How many traffic cones do you actually need?'),
    h(
      'p',
      null,
      'Quantity comes down to taper length and channelizing-device spacing. The MUTCD spacing guidance (Section 6K.01) is ',
      h('strong', null, 'no more than the speed limit in feet'),
      ' between cones along the taper, and no more than twice that along the buffer and work area. At 35 mph, that is 35 ft and 70 ft. Round up. Add 25–30% spares because cones get hit, lost, run over, and forgotten on the truck at end of shift.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '25 mph lane closure, 500-ft work area:'), ' about 18 cones before spares.'),
      h('li', null, h('strong', null, '35 mph lane closure, 500-ft work area:'), ' about 17 cones before spares.'),
      h('li', null, h('strong', null, '45 mph lane closure, 500-ft work area:'), ' about 20 cones before spares.'),
      h('li', null, h('strong', null, '55 mph lane closure, 500-ft work area:'), ' about 19 cones before spares (28 in or taller). Longer work areas and tighter spacing add more.'),
      h('li', null, h('strong', null, 'Full intersection blockade:'), ' 40–60 cones, plus Type II/III barricades at corners.'),
      h('li', null, h('strong', null, 'Parking lot half-closure:'), ' 20–40 cones (18 in is fine).'),
    ),
    h(
      'p',
      null,
      'For exact taper math by speed, run the closure through the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'SiteMapPlanner'),
      ' — it returns a cone count and a printable layout. Or read the underlying ',
      h('a', { href: '/blog/mutcd-taper-length-formula' }, 'MUTCD taper length formula guide'),
      '.',
    ),

    h('h2', null, 'Typical cone counts by crew size'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Typical buyer'),
            h('th', { className: 'text-left p-2 border-b' }, 'Order'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Starter'),
            h('td', { className: 'p-2' }, 'Solo contractor, 1–2 truck crew'),
            h('td', { className: 'p-2' }, '20× 28 in / 7 lb / dual collar'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Crew kit'),
            h('td', { className: 'p-2' }, '5–15 employee site contractor'),
            h('td', { className: 'p-2' }, '50× 28 in + 12× 36 in / 10 lb'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Multi-crew'),
            h('td', { className: 'p-2' }, '15–50 employee paving / utility'),
            h('td', { className: 'p-2' }, '120× 28 in + 36× 36 in'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Municipal / DOT'),
            h('td', { className: 'p-2' }, 'Public works, state DOT subcontractor'),
            h('td', { className: 'p-2' }, '300+ mixed sizes'),
          ),
        ),
      ),
    ),

    h('h2', null, 'Common cone-spec mistakes'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Undersized cone for the speed.'), ' 18-inch cones on a 45-mph road are below the MUTCD minimum. Step to 28 in.'),
      h('li', null, h('strong', null, 'Faded orange.'), ' Sunlight bleaches fluorescent orange to pale pink. Retire any cone that reads pink.'),
      h('li', null, h('strong', null, 'No collars on night work.'), ' A non-reflective cone past dusk is a hazard, not a control. Use cones with 6-inch and 4-inch white bands.'),
      h('li', null, h('strong', null, 'Insufficient cone weight.'), ' If your cones tip on first deployment, the wind/slipstream beat the base. Step up to 10 lb.'),
      h('li', null, h('strong', null, 'Wrong color.'), ' Red and yellow cones on a road job send conflicting signals. Use orange.'),
      h('li', null, h('strong', null, 'Spacing too wide.'), ' In the taper, keep the gap at or under the speed limit in feet. Along the work area, keep it at or under twice that. Tighten up where drivers cut through.'),
    ),
  ),
  faqs: [
    {
      q: 'What size traffic cone do I need for a road job?',
      a: '28 in covers any public road, day or night, with reflective bands or lights at night. 18 in is the MUTCD minimum by day on low-speed roads (40 mph and below). The MUTCD does not require 36 in, but many crews choose it for freeways, and some project specs call for it.',
    },
    {
      q: 'Are 18-inch traffic cones legal on roads?',
      a: 'Yes, by day on low-speed roads. The MUTCD figure treats 40 mph and below as low speed. On freeways and other high-speed roads, and for all night use, the minimum is 28 in.',
    },
    {
      q: 'How heavy should a traffic cone base be?',
      a: '7 lb is the contractor default and holds in most slipstreams. Step to 10 lb for freeway and bridge work, where gusts past trucks at speed will tip lighter cones. 4–5 lb is fine for parking-lot and indoor use only.',
    },
    {
      q: 'Do all traffic cones need reflective collars?',
      a: 'No. Cones used on the road at night must be retroreflective or lighted. On 28 to 36 inch cones, that means a 6-inch white band near the top and a 4-inch white band below it. Many contractors order the bands on every cone so the same set works day and night.',
    },
    {
      q: 'How many traffic cones do I need to buy?',
      a: 'For a 12-ft lane, a 100-ft buffer, and a 500-ft work area at the widest MUTCD spacing, about 17 cones at 35 mph, 20 at 45 mph, and 19 at 55 mph. Longer work areas and tighter spacing need more. Always order 25–30% spare capacity — cones get hit, lost, and forgotten on the truck.',
    },
    {
      q: 'What is the difference between a traffic cone and a channelizer drum?',
      a: 'Cones are short (18–36 in), light, hand-deployable, and used for short-term channelization. Drums are 36-in fluorescent-orange-and-white striped barrels with weighted bases, used for longer-duration zones (overnight or multi-day) where cones would migrate. Drums are at least 36 in high and 18 in wide. Check the project plan for which one it calls for.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Flares, Markers, Wands & Flags', path: '/work-zone-signs' },
  ],
  relatedArticles: [
    'parking-cones-buying-guide',
    'road-cones-vs-traffic-cones',
    'how-many-cones-for-lane-closure',
  ],
}
