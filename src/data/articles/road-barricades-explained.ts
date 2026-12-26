import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "road barricades" (~500/mo, High comp, $21.90 bid).
 * "What is X" definitional structure: defines road barricades, walks
 * the MUTCD §6F.63 type system, distinguishes barricade-vs-barrier-vs-channelizer,
 * and answers the search-intent questions inspectors actually get asked.
 */
export const articleRoadBarricadesExplained: Article = {
  slug: 'road-barricades-explained',
  title: 'What Are Road Barricades? Types, MUTCD Requirements, and How They Differ from Barriers',
  excerpt:
    'A road barricade is a portable, striped-rail device used to channelize traffic, close roadways, or warn drivers of a hazard. The MUTCD defines three types — Type I, II, III — and most contractor confusion comes from mixing them up with barriers and crowd-control fencing.',
  metaDescription:
    'Road barricades defined: what they are, the three MUTCD types (I, II, III), how they differ from barriers and crowd-control fencing, and which to use by job.',
  primaryKeyword: 'road barricades',
  secondaryKeywords: [
    'road barricade',
    'street barricades',
    'road closed barricade',
    'barricade for road',
    'road closure barricade',
    'mutcd road barricade',
  ],
  targetVolume: 500,
  datePublished: '2026-05-08',
  readMinutes: 7,
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'A road barricade is a portable channelizing device — typically a frame holding one to three orange-and-white striped rails — used to close a roadway, divert traffic around a hazard, or mark the upstream end of a work zone.'),
      ' The federal MUTCD describes three types (Type I, Type II, and Type III) in Section 6K.07 of the 11th edition, distinguished by the number of horizontal rails. The confusion almost always lives in three places: which type to use, when a barricade gets called a "barrier" instead, and what light or sign goes on top. This is the plain-English answer.',
    ),

    h('h2', null, 'The MUTCD definition (and why it matters)'),
    h(
      'p',
      null,
      'In MUTCD terms, a road barricade is a portable or fixed device with one to three striped, retroreflective rails that channelizes traffic or marks a closure (Section 6K.07). In the field, contractors call them road barricades, traffic barricades, work-zone barricades, or street barricades. Same gear, different names.',
    ),
    h(
      'p',
      null,
      'The spec matters because devices used on public roads have to match the MUTCD, and many project specs also ask for crash-test documentation (MASH, or NCHRP 350 for older hardware). A hardware-store "road closed" stand usually has neither. Check the project spec and ask the supplier for the paperwork.',
    ),

    h('h2', null, 'The three MUTCD types — what each one is'),
    h('h3', null, 'Type I road barricade'),
    h(
      'p',
      null,
      'Single horizontal rail, 8 to 12 inches wide and at least 24 inches long. Used for short-duration work in low-speed environments: utility patches, sidewalk closures, parking-lot work. Type I is the lightest; one person carries two.',
    ),
    h('h3', null, 'Type II road barricade'),
    h(
      'p',
      null,
      'Two horizontal rails, each 8 to 12 inches wide and at least 24 inches long. Type II is a common choice for work zones that run a few days to a few weeks, and the MUTCD calls for Type II or III on high-speed roads. For state-route work, check which type your state DOT\'s spec calls for.',
    ),
    h('h3', null, 'Type III road barricade'),
    h(
      'p',
      null,
      'Three horizontal rails, each 8 to 12 inches wide and at least 48 inches long, on a tall frame (5 ft is the usual minimum). Type III is the barricade the MUTCD says should be used to close a road. The "ROAD CLOSED" barricade you see across a closed-off street is almost always a Type III with a sign panel mounted on it. The deeper comparison is in the ',
      h('a', { href: '/blog/type-iii-barricade-vs-type-i-type-ii' }, 'Type III vs Type I and II breakdown'),
      '.',
    ),

    h('h2', null, 'Road barricades vs. road barriers vs. crowd-control fencing'),
    h(
      'p',
      null,
      'These three classes get conflated constantly. Each one does a different job:',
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
            h('th', { className: 'text-left p-2 border-b' }, 'Class'),
            h('th', { className: 'text-left p-2 border-b' }, 'Function'),
            h('th', { className: 'text-left p-2 border-b' }, 'MUTCD reference'),
            h('th', { className: 'text-left p-2 border-b' }, 'Stops a vehicle?'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Road barricade (Type I/II/III)'), h('td', { className: 'p-2' }, 'Channelizes, visual cue only'), h('td', { className: 'p-2' }, 'Section 6K.07'), h('td', { className: 'p-2' }, 'No')),
          h('tr', null, h('td', { className: 'p-2' }, 'Road barrier (concrete, steel, or a crash-tested model)'), h('td', { className: 'p-2' }, 'Redirects vehicle (longitudinal)'), h('td', { className: 'p-2' }, 'Check the project spec'), h('td', { className: 'p-2' }, 'Only up to its tested level')),
          h('tr', null, h('td', { className: 'p-2' }, 'Crowd-control / pedestrian barricade'), h('td', { className: 'p-2' }, 'Pedestrian channelization'), h('td', { className: 'p-2' }, 'Not a Type I, II, or III barricade'), h('td', { className: 'p-2' }, 'No')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'A road barricade does NOT stop a car. It is a striped sign on legs. If you need to physically prevent a vehicle from entering an area, you need a crash-tested road BARRIER, such as concrete Jersey or steel longitudinal barrier. Most plastic and water-filled units are channelizing devices, and only specific tested models count as barriers. The types are compared in the ',
      h('a', { href: '/blog/road-barriers-buying-guide' }, 'road barriers comparison'),
      '.',
    ),

    h('h2', null, 'What goes on top of a road barricade'),
    h(
      'p',
      null,
      'A bare Type I or Type II is almost never the final deployed unit. Three things commonly ride on the rails or above the frame:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'A Type A, B, or C barricade light.'), ' Type A is low-intensity flashing, Type B is high-intensity flashing, and Type C is steady-burn for delineating lane edges. Check the project spec or traffic control plan for whether lights are called for.'),
      h('li', null, h('strong', null, 'A regulatory or warning sign.'), ' "ROAD CLOSED" (R11-2), "DETOUR" (M4-9), "ROAD CLOSED TO THRU TRAFFIC" (R11-4). Sign-on-barricade combos are a pre-built unit on most Type III models.'),
      h('li', null, h('strong', null, 'Reflective sheeting on the rails.'), ' Rails carry 6-inch orange and white stripes at 45 degrees (4-inch stripes are allowed when the rail is under 36 inches long). Many project specs name a sheeting type, so check before you buy.'),
    ),

    h('h2', null, 'Typical deployment patterns'),
    h('h3', null, 'Pattern 1: full road closure'),
    h(
      'p',
      null,
      'Two Type IIIs across the closed roadway, one each side of the centerline, with a "ROAD CLOSED" sign on each. Plus advance warning: a "ROAD CLOSED AHEAD" sign upstream at the distance in the traffic control plan, and a "DETOUR" sign sequence routing through-traffic around the closure. Add lights where the plan calls for them.',
    ),
    h('h3', null, 'Pattern 2: partial road closure (lane closure)'),
    h(
      'p',
      null,
      'No Type III. Use Type II at the end of the taper plus a cone or drum line down the closed lane. The Type II marks where the closed lane begins; the cones channelize traffic past the work area. MUTCD guidance for spacing the line (Section 6K.01) is, in feet, no more than the speed limit in mph in the taper and no more than twice the speed limit along the tangent. Walked through in the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'lane-closure cone-count guide'),
      '.',
    ),
    h('h3', null, 'Pattern 3: short-duration utility work'),
    h(
      'p',
      null,
      'Type I at each end of the work area plus a few cones to channelize, on a low-speed road in daytime. If the job extends past sunset, the cones have to be at least 28 inches tall and retroreflective or lighted. Check the plan for whether it calls for Type II barricades or lights.',
    ),

    h('h2', null, 'Where road barricades fail inspection'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Wrong type for road class.'), ' The MUTCD calls for Type II or III on high-speed roads, so a Type I on a 45 mph route is the wrong device.'),
      h('li', null, h('strong', null, 'No crash-test paperwork.'), ' Many project specs ask for it, and hardware-store barricades rarely have it. Get the document from the supplier before the job.'),
      h('li', null, h('strong', null, 'Faded reflective sheeting.'), ' Engineer-grade fades fast in summer sun. Check the sheeting at night with headlights.'),
      h('li', null, h('strong', null, 'Hard to see at night.'), ' Dirty or worn rails disappear in headlights. Clean or replace them, and add lights where the plan calls for them.'),
      h('li', null, h('strong', null, 'Wrong sign on the wrong barricade.'), ' "ROAD CLOSED" (R11-2) on a single-lane partial closure is a contradictory message — use "ROAD WORK AHEAD" (W20-1) or the appropriate MUTCD lane-closure sign.'),
    ),

    h('h2', null, 'How many road barricades does a job need?'),
    h(
      'p',
      null,
      'Working defaults for typical contractor work:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Sidewalk / utility patch:'), ' 2× Type I.'),
      h('li', null, h('strong', null, 'Lane closure on a 35–45 mph road:'), ' 2× Type II at each end of the work area + cone line.'),
      h('li', null, h('strong', null, 'Full road closure (residential):'), ' 2× Type III with R11-2 signs + 2 advance R11-2-ahead signs.'),
      h('li', null, h('strong', null, 'Full road closure (state route):'), ' 4× Type III + lighting + detour route signage + advance warning sequence (5–10 signs depending on speed).'),
    ),
    h(
      'p',
      null,
      'For job-specific layouts, the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'work-zone planner'),
      ' generates a MUTCD-compliant device count and sign sequence for the specific road class and closure type — useful for handing a foreman a one-page plan.',
    ),
  ),
  faqs: [
    {
      q: 'What are road barricades called in MUTCD?',
      a: 'The MUTCD calls them barricades and describes three types in Section 6K.07 of the 11th edition: Type I (one rail), Type II (two rails), and Type III (three rails). Field vocabulary uses "road barricades," "traffic barricades," "street barricades," and "work-zone barricades" interchangeably.',
    },
    {
      q: 'What is the difference between a road barricade and a road barrier?',
      a: 'A road barricade is a striped channelizing device. It gives drivers a visual cue but does not physically stop a vehicle. A road barrier is a crash-tested system, usually concrete or steel, built to redirect a vehicle up to its tested level. Most plastic and water-filled units are channelizers, and only specific tested models count as barriers.',
    },
    {
      q: 'How tall is a road barricade?',
      a: 'Type I and Type II barricades usually stand about 36 inches or more. Type III barricades usually stand 60 inches or more. The rails matter too: 8 to 12 inches wide, at least 24 inches long on Type I and II, and at least 48 inches long on Type III. Check the project spec for the size it wants.',
    },
    {
      q: 'Do road barricades need lights at night?',
      a: 'It depends on the project. The rails have to be retroreflective so they show up in headlights, and warning lights are added where the traffic control plan or project spec calls for them. Check both before a night job.',
    },
    {
      q: 'Can I use a road barricade to physically block a road?',
      a: 'No. A barricade is a visual device, not a physical block. A determined driver can push a Type III out of the way. For physical closure (security perimeter, anti-vehicle), use crash-tested barriers or ASTM F2656-rated wedge or bollard hardware. Most "ROAD CLOSED" closures rely on visibility, signs, and driver compliance.',
    },
    {
      q: 'How many road barricades do I need for a closure?',
      a: 'A sidewalk or utility patch usually takes 2 Type I barricades. A lane closure on a 35–45 mph road takes 2 Type II at each end of the work area plus a cone line. A residential road closure takes 2 Type III with R11-2 signs, and a state-route closure takes 4 Type III plus lighting and detour signage. Road class, posted speed, and closure duration all change the count.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
  ],
  relatedArticles: [
    'type-iii-barricade-vs-type-i-type-ii',
    'barricades-types-uses-guide',
    'plastic-barricades-pillar-guide',
  ],
}
