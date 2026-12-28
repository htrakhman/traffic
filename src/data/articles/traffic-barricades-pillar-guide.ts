import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "traffic barricades" (~5K/mo, High comp, ci=100) — pillar comparison
 * across the full barricade family (Type I/II/III, jersey, water-filled, crowd
 * control). Anchors the existing barricade cluster (jersey-barricades-guide,
 * type-iii-barricade-vs-type-i-type-ii, crowd-control-barriers-buying-guide,
 * road-barriers-buying-guide) with a single FAQ-heavy AEO entry point.
 */
export const articleTrafficBarricadesPillarGuide: Article = {
  slug: 'traffic-barricades-pillar-guide',
  title: 'Traffic Barricades: Every Type, How They Compare, and Which One You Need',
  excerpt:
    '"Traffic barricades" covers everything from a small Type I sawhorse to a 10-foot concrete jersey wall. Here is the full family breakdown: what each one is for, where the MUTCD points to a specific type, and how to spec them for a job.',
  metaDescription:
    'Traffic barricades explained: Type I, II, III, jersey, water-filled, crowd control. Sizes, MUTCD rail rules, and which type fits each job.',
  primaryKeyword: 'traffic barricades',
  secondaryKeywords: [
    'barricades',
    'jersey barricades',
    'type 3 barricade',
    'construction barricades',
    'barricades for sale',
    'plastic barricades',
    'water-filled barricades',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-02',
  dateModified: '2026-12-27',
  readMinutes: 10,
  heroImage: '/photos/blog/traffic-barricades-pillar-guide.webp',
  heroAlt: 'Sidewalk closed barricade with orange cones across a path',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, '"Traffic barricades" is a category, not a single product.'),
      ' The MUTCD covers three formal types (I, II, III) for work-zone use in Section 6K.07, with jersey wall, plastic and water-filled units, and pedestrian crowd-control gates as adjacent classes. Type I has one rail, for sidewalk and short low-speed closures. Type II adds a second rail. Type III has three rails and is the type that should be used to close a road. Concrete jersey barriers are the usual choice where workers need protection from traffic. Most plastic and water-filled units only channelize. Below is the full type-by-type breakdown and how to pick.',
    ),

    h('h2', null, 'The full traffic barricade family at a glance'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Type'),
            h('th', { className: 'text-left p-2 border-b' }, 'Size'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best use'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Type I'), h('td', { className: 'p-2' }, '1 rail, 8–12 in wide, at least 24 in long'), h('td', { className: 'p-2' }, 'Sidewalk closure, daytime pedestrian routing')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type II'), h('td', { className: 'p-2' }, '2 rails, 8–12 in wide, at least 24 in long'), h('td', { className: 'p-2' }, 'Lane shifts, partial closures; allowed on high-speed roads')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type III'), h('td', { className: 'p-2' }, '3 rails, 8–12 in wide, at least 48 in long (8 ft is common)'), h('td', { className: 'p-2' }, 'Full road closure, detour, high-speed roads')),
          h('tr', null, h('td', { className: 'p-2' }, 'Jersey (concrete)'), h('td', { className: 'p-2' }, '10 ft × 32 in tall × 4,000 lb'), h('td', { className: 'p-2' }, 'Protecting workers and hazards, using a tested design')),
          h('tr', null, h('td', { className: 'p-2' }, 'Plastic jersey'), h('td', { className: 'p-2' }, '6 ft × 32 in tall, about 65–80 lb empty'), h('td', { className: 'p-2' }, 'Channelizing traffic and pedestrians')),
          h('tr', null, h('td', { className: 'p-2' }, 'Water-filled'), h('td', { className: 'p-2' }, '6 ft × 30 in tall; empty weight plus 8.3 lb per gallon of water'), h('td', { className: 'p-2' }, 'Channelizing, perimeters, fast deploy/recover')),
          h('tr', null, h('td', { className: 'p-2' }, 'Crowd control gate'), h('td', { className: 'p-2' }, '8 ft × 40 in tall, interlocking'), h('td', { className: 'p-2' }, 'Event entry, queue line, parade route')),
        ),
      ),
    ),

    h('h2', null, 'MUTCD types I, II, III — the formal categories'),
    h('h3', null, 'Type I — sidewalk and short pedestrian closures'),
    h(
      'p',
      null,
      'Type I barricades have a single reflective rail, 8 to 12 inches wide and at least 24 inches long, on a portable A-frame. They suit sidewalk closures, daytime pedestrian routing, and short tasks on low-speed roads. On high-speed roads the MUTCD calls for Type II or III.',
    ),
    h('h3', null, 'Type II — lane shifts and low-speed work zones'),
    h(
      'p',
      null,
      'Type II adds a second rail, so there is more striped area facing the driver. Type II barricades are a common choice for lane shifts, partial closures, and staging areas in a traffic control plan, and the MUTCD accepts them on high-speed roads. They are still light enough to set up by hand.',
    ),
    h('h3', null, 'Type III — full road closures and detours'),
    h(
      'p',
      null,
      'Type III is what most contractors mean when they say "barricade." It has 3 horizontal reflective rails, each at least 48 inches long (8 ft is common), with A-frame legs or a flat base. The MUTCD says Type III should be used to close a road, and it is the usual choice at a detour entrance. See the ',
      h('a', { href: '/blog/type-iii-barricade-vs-type-i-type-ii' }, 'Type III vs Type I/II breakdown'),
      ' for the full spec comparison.',
    ),

    h('h2', null, 'Beyond the MUTCD types: concrete, plastic, and crowd barriers'),
    h('h3', null, 'Concrete jersey barriers'),
    h(
      'p',
      null,
      'A jersey barricade (formal name: "concrete safety shape barrier") is a concrete wall section, 32 inches tall and roughly 10 feet long, that weighs about 4,000 lb. Tested designs are built to redirect a vehicle along the wall, and they are the usual choice for long-duration high-speed work, bridge work, and any job where a vehicle entering the work area would be severe. The project spec names the test level and connections. See the ',
      h('a', { href: '/blog/jersey-barricades-guide' }, 'jersey barricades guide'),
      ' for the install, transport, and crash-rating detail.',
    ),
    h('h3', null, 'Plastic jersey and water-filled barriers'),
    h(
      'p',
      null,
      'Plastic jersey barriers and water-filled barriers are hollow plastic units that are light to move and can be filled on site. They deploy fast, but most models, filled or empty, are channelizing devices. They guide drivers and pedestrians and do not protect workers or stop vehicles. MUTCD Section 6K.10 says they should not be used to shield obstacles or protect workers unless they have been tested and accepted as a barrier. Use them for pedestrian channelizing, site perimeters, and events, and get the test level and acceptance letter for the exact model if the plan needs a barrier.',
    ),
    h('h3', null, 'Crowd control barricades'),
    h(
      'p',
      null,
      'Interlocking steel "bike rack" or "French gate" barricades are the standard for events, queue lines, and parade routes. They link end-to-end, fold for storage, and create a hard pedestrian boundary. They are not traffic barricades in the MUTCD sense — they will not stop a vehicle — but they are the right tool for crowd management. See the ',
      h('a', { href: '/blog/crowd-control-barriers-buying-guide' }, 'crowd control barriers guide'),
      '.',
    ),

    h('h2', null, 'How to pick the right traffic barricade'),
    h(
      'p',
      null,
      'The decision tree, in order:',
    ),
    h(
      'ol',
      { className: 'list-decimal pl-6 space-y-2' },
      h('li', null, h('strong', null, 'Is this a vehicle work zone?'), ' If no — pick crowd control gates or Type I (sidewalk).'),
      h('li', null, h('strong', null, 'Do workers or hazards need protection from vehicles?'), ' If yes, use the crash-tested barrier in the plan, usually concrete jersey. If no, use barricades plus channelizing devices, with Type II or III on high-speed roads.'),
      h('li', null, h('strong', null, 'Daytime or nighttime?'), ' At night, rails need to be retroreflective and clean. Check the project spec for the sheeting type and for whether lights are called for.'),
      h('li', null, h('strong', null, 'How long does the closure last?'), ' Closures that run for days need devices that stay put and get checked. Ballast the barricades, and ask whether the plan calls for concrete barrier. For a full closure of any length, use Type III.'),
      h('li', null, h('strong', null, 'Is the area pedestrianized?'), ' If pedestrians walk along the line, use a continuous edge that a person with a cane can detect, such as a pedestrian-rated barricade or plastic channelizer, not a Type I sawhorse.'),
    ),

    h('h2', null, 'What to check on every barricade (and what most contractors miss)'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Reflective sheeting:'), ' alternating orange and white stripes, 6 inches wide at 45 degrees (4-inch stripes are allowed when the rail is under 36 inches long). Many project specs name a sheeting type, so check before you buy.'),
      h('li', null, h('strong', null, 'Stripe orientation:'), ' the stripes slope DOWN toward the side traffic should pass on. Check this before you leave the setup.'),
      h('li', null, h('strong', null, 'Warning lights:'), ' add them where the traffic control plan or project spec calls for them. See the ',
        h('a', { href: '/blog/uniform-traffic-control-devices-mutcd-guide' }, 'uniform traffic control devices guide'),
        ' for more on device types.'),
      h('li', null, h('strong', null, 'Ballast:'), ' barricades blow over without ballast. 25-50 lb sandbags per leg for Type II/III, or use anchored steel A-frame legs.'),
      h('li', null, h('strong', null, 'Spacing:'), ' barricades placed at the lane line spacing per the TCP. Detour-entry barricades use a 3-Type III "candy stripe" stack.'),
    ),

    h('h2', null, 'Buying barricades: what most contractors actually need'),
    h(
      'p',
      null,
      'For a small-to-mid road shop, a working barricade inventory looks like this:',
    ),
    h(
      'ul',
      null,
      h('li', null, '4-6× Type III barricades (8-ft, 3-rail) for full road closures and detour entrances'),
      h('li', null, '6-10× Type II barricades for lane shifts and partial closures'),
      h('li', null, '4× Type I sawhorse barricades for sidewalk and pedestrian work'),
      h('li', null, '8× Type A flashing warning lights to mount on barricade panels for nighttime work'),
      h('li', null, 'Sandbags pre-staged in the truck (Type III without ballast walks in any wind)'),
    ),
    h(
      'p',
      null,
      'For positive-protection jobs (bridge, freeway shoulder, long-duration high-speed) — order jersey wall by the linear foot for the job rather than stocking it. Hauling 4,000-lb sections makes ownership inefficient unless you run multi-month closures regularly.',
    ),

    h('h2', null, 'What to specify when you order'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Type I sawhorse:'), ' plastic ABS construction with reflective rail.'),
      h('li', null, h('strong', null, 'Type II:'), ' rail material, plastic or steel.'),
      h('li', null, h('strong', null, 'Type III:'), ' A-frame or flat-base configuration.'),
      h('li', null, h('strong', null, 'Plastic jersey:'), ' number of 6-ft sections.'),
      h('li', null, h('strong', null, 'Concrete jersey:'), ' number of 10-ft sections. These weigh 4,000 lb each and ship by flatbed.'),
      h('li', null, h('strong', null, 'Water-filled:'), ' number of 6-ft sections, and how you will fill them on site.'),
    ),
    h(
      'p',
      null,
      'A complete starter set is 4 Type III, 6 Type II, 4 Type I, and 8 warning lights.',
    ),
  ),
  faqs: [
    {
      q: 'What is a Type III traffic barricade?',
      a: 'Type III is the largest MUTCD barricade type, with 3 horizontal reflective rails that are each at least 48 inches long (8 ft is common). The MUTCD says it should be used to close a road, and it is the usual choice at detour entrances.',
    },
    {
      q: 'What is the difference between Type I, II, and III barricades?',
      a: 'Type I has 1 rail (sidewalk and short low-speed closures), Type II has 2 rails (lane shifts and partial closures), and Type III has 3 longer rails (road closures, detours). On high-speed roads the MUTCD calls for Type II or III.',
    },
    {
      q: 'What barricades should a small road shop keep in stock?',
      a: 'A working inventory is 4-6 Type III barricades for road closures and detour entrances, 6-10 Type II for lane shifts, 4 Type I for sidewalk work, 8 Type A flashing lights for night work, and sandbags pre-staged in the truck. Order jersey wall per job instead of stocking it.',
    },
    {
      q: 'Do I need warning lights on traffic barricades?',
      a: 'It depends on the project. The rails need to be retroreflective for night use, and warning lights are added where the traffic control plan or project spec calls for them. Check both before a night job.',
    },
    {
      q: 'How do I keep a barricade from blowing over?',
      a: 'Ballast. Type II/III barricades usually need 25-50 lb sandbags per leg, or steel A-frame legs designed to anchor. Without ballast, wind can tip a Type III flat.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
  ],
  relatedArticles: [
    'type-iii-barricade-vs-type-i-type-ii',
    'jersey-barricades-guide',
    'crowd-control-barriers-buying-guide',
  ],
}
