import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "plastic barricades" (~500/mo, High comp, $20.61 bid).
 * Pillar guide structure: covers all five plastic barricade families
 * (Type I, Type II, Type III, A-frame, water-filled), with a use-case
 * matrix and a "buy plastic vs. metal vs. concrete" decision section.
 */
export const articlePlasticBarricadesPillarGuide: Article = {
  slug: 'plastic-barricades-pillar-guide',
  title: 'Plastic Barricades: The Five Families, MUTCD Specs, and What to Buy by Job Type',
  excerpt:
    'Plastic barricades cover everything from folding A-frames to water-filled Jersey shapes. Here is the five-family breakdown (Type I, Type II, Type III, A-frame, water-filled) plus what the MUTCD says about each one.',
  metaDescription:
    'The plastic barricades buyer guide: five families (Type I, II, III, A-frame, water-filled), MUTCD Section 6K.07 rules, and a decision matrix by job type.',
  primaryKeyword: 'plastic barricades',
  secondaryKeywords: [
    'plastic barricade',
    'plastic traffic barriers',
    'plastic crowd control barriers',
    'type 1 plastic barricade',
    'type 2 plastic barricade',
    'type 3 plastic barricade',
    'a frame plastic barricade',
  ],
  targetVolume: 500,
  datePublished: '2026-05-08',
  dateModified: '2026-12-27',
  readMinutes: 9,
  heroImage: '/photos/blog/plastic-barricades-pillar-guide.webp',
  heroAlt: 'Yellow plastic barricades with red and white panels along a street',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Plastic barricades are the lightweight, repositionable cousin of metal and concrete — they go up fast, they handle weather, and they are the right answer for most short-duration work zones, parking-lot closures, and event perimeters. ',
      h('strong', null, 'There are five families that all get called "plastic barricades":'),
      ' Type I, Type II, and Type III barricades (MUTCD Section 6K.07), A-frame folding barricades, and water-filled longitudinal units. Each one fits a specific job. Below is which one fits each job.',
    ),

    h('h2', null, 'What makes a barricade a Type I, II, or III'),
    h(
      'p',
      null,
      'The MUTCD classifies barricades by rail count, not material. A Type I has one rail, Type II has two, Type III has three. The plastic versions follow the same rule: a "plastic Type II" is just a Type II with plastic rails instead of wood or metal. Heights below are typical product heights.',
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
            h('th', { className: 'text-left p-2 border-b' }, 'Type'),
            h('th', { className: 'text-left p-2 border-b' }, 'Rails'),
            h('th', { className: 'text-left p-2 border-b' }, 'Typical height'),
            h('th', { className: 'text-left p-2 border-b' }, 'Use case'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Type I'), h('td', { className: 'p-2' }, '1 rail'), h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, 'Short-duration work on low-speed roads')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type II'), h('td', { className: 'p-2' }, '2 rails'), h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, 'Channelizing, including high-speed roads')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type III'), h('td', { className: 'p-2' }, '3 rails'), h('td', { className: 'p-2' }, '60 in'), h('td', { className: 'p-2' }, 'Road closures')),
          h('tr', null, h('td', { className: 'p-2' }, 'A-frame'), h('td', { className: 'p-2' }, 'Folding panels'), h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, 'Pedestrian / sidewalk / event')),
          h('tr', null, h('td', { className: 'p-2' }, 'Water-filled'), h('td', { className: 'p-2' }, 'Solid wall'), h('td', { className: 'p-2' }, '24–42 in'), h('td', { className: 'p-2' }, 'Channelizing line; not crash protection')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Rails on Type I, II, and III barricades are 8 to 12 inches wide, with 6-inch orange and white stripes at 45 degrees (4-inch stripes are allowed on rails under 36 inches long). Rails are at least 24 inches long on Type I and II and at least 48 inches long on Type III. Longer Type III rails, often 8 ft, cover a wider span with fewer units.',
    ),

    h('h2', null, 'Family 1 — Type I plastic barricades (the daytime workhorse)'),
    h(
      'p',
      null,
      'Type I is a common barricade on contractor trucks. Single horizontal rail at about 36 inches, mounted on a plastic A-frame or saddle base, often ballasted with water or sand. Use them for daytime utility work, short-term sidewalk closures, parking-lot work, and other short jobs on low-speed roads.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'When NOT to use a Type I:'),
      ' high-speed roads (use Type II or Type III), full road closures (use Type III), or long jobs where the rail will fade and the plastic body will wear at the hinges.',
    ),

    h('h2', null, 'Family 2 — Type II plastic barricades'),
    h(
      'p',
      null,
      'Two rails, one at about 36 in and one at about 24 in. The second rail gives drivers a stronger visual cue, and the MUTCD points to Type II or Type III on high-speed roads. The plastic version is typically a single-piece molded panel with two integrated reflective bands or a frame with two snap-in rails.',
    ),

    h('h2', null, 'Family 3 — Type III plastic barricades (road closure)'),
    h(
      'p',
      null,
      'Three rails, typically about 60 inches tall. Type III is what should be used to close a road. The plastic version uses three separate rails clipped into a frame; the frame itself is lightweight plastic, so ballast it the way the manufacturer specifies.',
    ),
    h(
      'p',
      null,
      'Type III is also a common place to mount warning lights. Check the traffic control plan for whether lights are needed and which type. The head-to-head Type I/II/III decision is covered in the ',
      h('a', { href: '/blog/type-iii-barricade-vs-type-i-type-ii' }, 'Type III vs Type I and II comparison'),
      '.',
    ),

    h('h2', null, 'Family 4 — A-frame plastic barricades (events, valet, sidewalks)'),
    h(
      'p',
      null,
      'A-frame plastic barricades fold flat, weigh about 12–16 lb, and stack. They are the right call for events, parking-lot directional control, valet, retail crowd control, and indoor warehouse routing. Many folding designs do not have the rail size or stripe pattern the MUTCD sets for Type I, II, or III barricades, so treat them as event gear unless the spec sheet shows otherwise.',
    ),
    h(
      'p',
      null,
      'For a deeper dive on A-frame designs, weights, and storage, see the ',
      h('a', { href: '/blog/a-frame-barricades-guide' }, 'A-frame barricades guide'),
      '.',
    ),

    h('h2', null, 'Family 5 — Water-filled plastic barriers'),
    h(
      'p',
      null,
      'Water-filled plastic Jersey shapes are the heaviest plastic-class option. A 6 ft unit weighs about 65–170 lb empty, by height and wall thickness. Water adds 8.3 lb per gallon, so a 120 lb shell holding 150 gallons weighs about 1,365 lb filled. They ship empty, then fill on site from a hydrant or tank truck.',
    ),
    h(
      'p',
      null,
      'Weight does not make them crash barriers. Most plastic units, filled or empty, are channelizing devices: they guide drivers and pedestrians, and they do not stop vehicles or protect workers. Only a specific model tested under MASH (or NCHRP 350 for older hardware), and installed exactly as tested, may be used as a barrier, and only up to its tested level. Get the test level and acceptance letter for the exact model. The ',
      h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'water-filled barriers buying guide'),
      ' covers the fill, freeze, and drain logistics in detail.',
    ),

    h('h2', null, 'Plastic vs. metal vs. concrete — the simple decision tree'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Crowd control or pedestrian channeling?'), ' Steel bike-rack barricades or A-frame plastics. Both legitimate.'),
      h('li', null, h('strong', null, 'Guiding vehicles with a visible line?'), ' Plastic Type I, II, or III, or water-filled channelizers. Plastic wins on weight and freight.'),
      h('li', null, h('strong', null, 'Stopping or redirecting vehicles, or protecting workers?'), ' A crash-tested barrier with an acceptance letter for the road speed, installed as tested. Plastic barricades are visual devices at any speed.'),
      h('li', null, h('strong', null, 'Permanent perimeter (>6 months)?'), ' Concrete or steel. Sun fades plastic and slowly turns it brittle.'),
      h('li', null, h('strong', null, 'Repositioning during the job?'), ' Plastic. Two people move a plastic Type III; you need a forklift for concrete.'),
    ),

    h('h2', null, 'Where plastic barricades fail (so you can avoid the recall)'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'UV degradation.'), ' Orange plastic fades in full sun. Check the color at each set-up and replace rails before the body.'),
      h('li', null, h('strong', null, 'Hinge cracks on A-frames.'), ' The plastic hinge on cheap A-frames cracks after ~50 fold cycles. Buy A-frames with metal-pin hinges if you fold them daily.'),
      h('li', null, h('strong', null, 'Wind-flip on under-ballasted Type I.'), ' Empty saddle bases blow over in gusts. Fill the saddle with sand or water before you leave it.'),
      h('li', null, h('strong', null, 'Broken Type III rail clips.'), ' The rail-to-frame clips on cheap plastic Type IIIs are the failure point. Inspect on every set-down; replace clips, not whole barricades.'),
      h('li', null, h('strong', null, 'Reflective sheeting peel.'), ' Lower-grade sheeting tends to peel at the corners first. Check the edges if the unit lives outside year-round.'),
    ),

    h('h2', null, 'How many plastic barricades do you actually need?'),
    h(
      'p',
      null,
      'Spacing depends on application. For a Type I/II line along a lane closure, MUTCD Section 6K.01 gives barricades the same guidance as cones and drums: in feet, no more than the speed limit in mph in the taper, and no more than twice that on the tangent. For a Type III at a road closure, use enough units to cover the roadway, plus the advance signs in the plan. For pedestrian A-frame work, one barricade every 8–10 ft along the channelized path is a common working choice.',
    ),
    h(
      'p',
      null,
      'The ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'lane-closure cone-count guide'),
      ' walks the same math for cones and applies cleanly to barricades. For a specific job, the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'work-zone planner'),
      ' generates a layout you can hand to a foreman.',
    ),

    h('h2', null, 'What to buy — by job type'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Sidewalk / utility / pothole work, daytime, < 25 mph:'), ' 6× Type I + 2× A-frame.'),
      h('li', null, h('strong', null, 'Lane closure, 35–45 mph, daytime + nighttime:'), ' 8× Type II + 28-inch cones with two reflective bands (count them from the taper length) + advance warning signs.'),
      h('li', null, h('strong', null, 'Road closure or major detour:'), ' 4× Type III + the signs and lights the traffic control plan calls for.'),
      h('li', null, h('strong', null, 'Parking-lot perimeter, event:'), ' 20× water-filled channelizers (filled on site) + 4× Type III at access points. This guides vehicles; it does not stop them.'),
      h('li', null, h('strong', null, 'Pedestrian event channeling:'), ' 30–60× A-frames or steel bike-rack barricades; A-frames win on storage, steel wins on durability.'),
    ),

  ),
  faqs: [
    {
      q: 'What are the different types of plastic barricades?',
      a: 'Five families. Type I (one rail, short jobs on low-speed roads), Type II (two rails, more visible), Type III (three rails, for road closures), A-frame folding (events and pedestrians), and water-filled longitudinal units (a continuous channelizing line).',
    },
    {
      q: 'Are plastic barricades MUTCD-compliant?',
      a: 'Type I, II, and III plastic barricades can be, when they meet the rail size, rail count, and orange and white stripe rules in MUTCD Section 6K.07. The material does not decide it. Many A-frame and event-style folding units do not have those rails, so check the spec sheet before road use.',
    },
    {
      q: 'What drives the cost of a plastic barricade?',
      a: 'The family you need comes first: Type I, II, or III, A-frame, or water-filled. Within a family, reflective sheeting grade and panel quantity make most of the difference, and warning lights on a Type III are an add-on.',
    },
    {
      q: 'Can plastic barricades stop a vehicle?',
      a: 'Plastic barricades (Type I/II/III) are visual devices. They guide drivers and do not stop vehicles. The same is true of most water-filled plastic units, filled or empty. Only a specific model tested under MASH (or NCHRP 350 for older hardware) and installed exactly as tested may be used as a barrier, up to its tested level. Ask for the test level and acceptance letter for the exact model.',
    },
    {
      q: 'How long do plastic barricades last outdoors?',
      a: 'Reflective sheeting often fails first, and lower grades peel sooner than prismatic grades. The plastic body lasts longer with reasonable care, but the orange fades in the sun. Storing units indoors between jobs slows the fading.',
    },
    {
      q: 'What is the difference between a plastic barricade and a plastic barrier?',
      a: 'Vocabulary: a "barricade" channelizes (Type I/II/III, A-frame). It tells drivers and pedestrians where to go. A "barrier" is a system crash tested to contain or redirect vehicles. Many catalogs call water-filled plastic units barriers, but most of them are channelizing devices. What matters is the MUTCD type and the crash-test acceptance letter for the exact model.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Pedestrian & Crowd Control', path: '/crowd-control-barricades' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
  ],
  relatedArticles: [
    'type-iii-barricade-vs-type-i-type-ii',
    'a-frame-barricades-guide',
    'water-filled-barriers-buying-guide',
  ],
}
