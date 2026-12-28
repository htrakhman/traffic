import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * PILLAR — Targets "road signals and signs" (50K/mo, CI=61).
 * Head pillar covering the sign + signal categories most contractors deal with.
 * Absorbs "road signal signs" (50K) as primary; "traffic control signs" (5K),
 * "construction signs", "regulatory signs", "warning signs" as secondary.
 */
export const articleRoadSignalsAndSignsGuide: Article = {
  slug: 'road-signals-and-signs-guide',
  title: 'Road Signals and Signs: A Contractor Guide to Work-Zone Devices',
  excerpt:
    'Signs warn, regulate, and guide. Signals control. The MUTCD splits the road-device world into distinct families, and a contractor needs to know which one to deploy when. Here is the working reference.',
  metaDescription:
    'Road signals and signs: MUTCD device families (regulatory, warning, guide, signal), work-zone sign sequence, sizing by speed, and retroreflectivity.',
  primaryKeyword: 'road signals and signs',
  secondaryKeywords: [
    'road signal signs',
    'traffic control signs',
    'construction signs',
    'regulatory signs',
    'warning signs',
    'guide signs',
    'work zone signs',
    'MUTCD signs',
  ],
  targetVolume: 50000,
  datePublished: '2026-04-27',
  dateModified: '2026-12-28',
  readMinutes: 11,
  heroImage: '/photos/blog/road-signals-and-signs-guide.webp',
  heroAlt: 'Yellow traffic signal hanging against a blue sky',
  body: h(
    Fragment,
    null,

    h(
      'p',
      { className: 'lead' },
      '"Road signals and signs" is the umbrella term for the visual devices that regulate, warn, guide, and control traffic on public roads. The federal MUTCD splits them into four families that every contractor and traffic-control professional needs to keep straight: regulatory signs (red/black, "must do" — STOP, YIELD, SPEED LIMIT), warning signs (yellow or orange, "be ready" — CURVE, FLAGGER, ROAD WORK AHEAD), guide signs (green, "where" — route markers, exits), and signals (lighted devices that change state — traffic signals, pedestrian signals, beacons). Each family lives in a different MUTCD Part, has different specs, and shows up in different parts of a work zone or roadway.',
    ),

    h('h2', null, 'What is the difference between road signals and road signs?'),
    h(
      'p',
      null,
      'A sign is a static panel — a piece of metal, plywood, or roll-up vinyl with retroreflective sheeting, mounted on a post or stand. A signal is a lighted device that changes state — a traffic signal head, a pedestrian WALK/DON\'T WALK indicator, a flashing beacon, an arrow board. Signs communicate continuously through reflectivity and shape; signals communicate by lamps changing color or pattern. The MUTCD treats them as distinct device classes (Part 2 for signs, Part 4 for signals) because they behave differently for the driver: a sign is observable on approach at any moment; a signal requires the driver to attend to its current state.',
    ),
    h(
      'p',
      null,
      'In a temporary traffic control context, the distinction matters because the sign category is huge — every work zone uses dozens of W-series and R-series signs — while the signal category is narrow and usually means an arrow board, a portable changeable message sign, an AFAD\'s remote-controlled signal head, or a portable traffic signal trailer for two-way single-lane control.',
    ),

    h('h2', null, 'What are the four MUTCD sign families?'),
    h(
      'p',
      null,
      'The families are color-coded and shape-coded in MUTCD Part 2. Regulatory signs are mostly white background with red or black legend, octagonal (STOP), triangular (YIELD), or rectangular (most others). They direct mandatory driver action. Warning signs are typically yellow background with black legend, diamond-shaped, and alert drivers to upcoming conditions. Guide signs are typically green background with white legend, rectangular, and tell drivers where they are or where things are. Temporary work-zone warning signs use an orange background instead of yellow to distinguish work-zone hazards from permanent road hazards.',
    ),
    h(
      'div',
      { className: 'overflow-x-auto' },
      h(
        'table',
        null,
        h(
          'thead',
          null,
          h(
            'tr',
            null,
            h('th', null, 'Family'),
            h('th', null, 'Color'),
            h('th', null, 'Shape'),
            h('th', null, 'Examples'),
            h('th', null, 'MUTCD Part'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', null, 'Regulatory'), h('td', null, 'White / red / black'), h('td', null, 'Octagon, triangle, rectangle'), h('td', null, 'STOP, YIELD, SPEED LIMIT, R1-1, R1-2, R2-1'), h('td', null, 'Part 2B')),
          h('tr', null, h('td', null, 'Warning (permanent)'), h('td', null, 'Yellow / black'), h('td', null, 'Diamond'), h('td', null, 'CURVE, INTERSECTION, W1-1, W2-1'), h('td', null, 'Part 2C')),
          h('tr', null, h('td', null, 'Warning (work zone)'), h('td', null, 'Orange / black'), h('td', null, 'Diamond'), h('td', null, 'ROAD WORK AHEAD W20-1, FLAGGER, LANE CLOSED W20-5'), h('td', null, 'Part 6'),),
          h('tr', null, h('td', null, 'Guide'), h('td', null, 'Green / white'), h('td', null, 'Rectangle'), h('td', null, 'EXIT, street names, destinations'), h('td', null, 'Part 2D'),),
          h('tr', null, h('td', null, 'Signal'), h('td', null, 'N/A — lighted'), h('td', null, 'Vertical 3-section heads, ped indicators'), h('td', null, 'Traffic signal, AFAD signal, arrow board'), h('td', null, 'Part 4 / Part 6')),
        ),
      ),
    ),

    h('h2', null, 'What signs and signals does a typical contractor cone zone need?'),
    h(
      'p',
      null,
      'A standard work-zone sign sequence runs from upstream to downstream in this order: ROAD WORK AHEAD (W20-1), situational warning (FLAGGER or ONE LANE ROAD AHEAD W20-4), the closure indication (LEFT or RIGHT LANE CLOSED W20-5, with the lane ends symbol W4-2 near the taper), a reduced SPEED LIMIT (R2-1) if the road agency approves one, and the signs for any detour (M4-9 / M4-10 series). Each sign rides on a telescoping ',
      h('a', { href: '/work-zone-signs' }, 'sign stand'),
      ' weighted with sandbags or a rubber base weight.',
    ),
    h(
      'p',
      null,
      'On the signal side, the contractor typically deploys one or more trailer-mounted arrow boards upstream of the taper on lane closures, a portable changeable message sign (PCMS) farther upstream for advance messaging, and on single-lane two-way operations either a flagger pair or an AFAD pair (automated flagger assistance device — a portable signal head replacing the human paddle).',
    ),

    h('h2', null, 'What MUTCD and OSHA standards govern signs and signals?'),
    h(
      'p',
      null,
      'MUTCD Part 2 covers permanent signs (Part 2A general, Part 2B regulatory, Part 2C warning, Part 2D guide). MUTCD Part 4 covers traffic signals. MUTCD Part 6 covers temporary traffic control, including work-zone signs, arrow boards, changeable message signs, and channelizing devices (Chapter 6K in the 11th edition). Section numbers changed between editions, so check them against the current one. The federal manual, edition status, and adopted state supplements are published online by the FHWA Office of Operations through the ',
      h(
        'a',
        {
          href: 'https://mutcd.fhwa.dot.gov/',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        'MUTCD Knowledge Center',
      ),
      '.',
    ),
    h(
      'p',
      null,
      'OSHA 1926.200 sets rules for signs, signals, and tags on construction sites, so work-zone signs can be a workplace-safety issue as well as a road-agency one. Sign retroreflectivity has federal minimum levels as well, and agencies have to keep signs above them over the service life of the sign.',
    ),

    h('h2', null, 'How do I size signs and place them on a work zone?'),
    h(
      'p',
      null,
      'Sign size grows with the road class and speed. A 48" × 48" diamond is a common work-zone warning size, with 36" × 36" used on some low-speed roads and larger signs on some freeways. The MUTCD Part 6 size table and the project plan give the size you need, and letter height follows the sign size.',
    ),
    h(
      'p',
      null,
      'Placement distance, meaning how far upstream of the work zone the sign goes, comes from the advance-warning table in MUTCD Part 6 and the project plan. The distance grows with speed and road type. On high-speed roads the W20-1 ROAD WORK AHEAD sign is paired with one or two more advance-warning signs (a "ROAD WORK 1500 FT" or a PCMS) so the motorist sees a sequence rather than a single warning.',
    ),

    h('h2', null, 'How do you know when a work-zone sign needs replacing?'),
    h(
      'p',
      null,
      'Look at it at night, with headlights, from the distance a driver would see it. There is no single service life for signs: sun, handling, storage and sheeting type all change it. Replace a sign that looks dull or patchy at night, or that is torn, cracked, badly faded or bent so the message is hard to read. The federal manual sets minimum reflectivity levels for road signs, and agencies check them by night inspection, by measurement, or by tracking age against local experience. For arrow boards and message signs, check that every lamp or panel works, and test and replace batteries as the maker\'s manual says.',
    ),

    h('h2', null, 'How do I specify the right signs and signals for a job?'),
    h(
      'p',
      null,
      'Gather four inputs before you order: the work-zone typical application (the MUTCD Part 6 TA number from the contract drawings), road speed, lane configuration, and duration. They set the sign sequence (ROAD WORK AHEAD, FLAGGER, LANE CLOSED, and so on), the sign size for the speed, and the arrow board class (Type B for low-speed, Type C for highway), plus the warning lights, sign stands, and base weights. Ask the supplier for the lead time on arrow boards, AFADs, portable signal trailers, and PCMS units.',
    ),
  ),

  faqs: [
    {
      q: 'What is the difference between a regulatory and a warning sign?',
      a: 'Regulatory signs (white background, red or black) command mandatory driver action — STOP, YIELD, SPEED LIMIT — and are enforceable. Warning signs (yellow or orange background, diamond shape) alert drivers to a condition ahead but do not impose a mandatory action. Both are governed by MUTCD Part 2 (permanent) and Part 6 (work zone) and must conform to size, color, and shape standards to be legally valid.',
    },
    {
      q: 'Why are work-zone warning signs orange instead of yellow?',
      a: 'The MUTCD distinguishes temporary traffic control from permanent conditions by color. Orange background signals a temporary condition associated with construction, maintenance, or utility work. Yellow background signals a permanent or semi-permanent condition (a curve, an intersection). The driver behavioral response is similar but the color tells them which device class they are seeing.',
    },
    {
      q: 'What size signs are required in a work zone?',
      a: 'It depends on the road class and speed. A 48" × 48" warning diamond is common, 36" × 36" appears on some low-speed roads, and larger signs are used on some freeways. Take the size from the MUTCD Part 6 size table and the project plan. Work-zone signs also have to be retroreflective or lighted for night use, and many specs name a sheeting type.',
    },
    {
      q: 'Can a single sign cover both a regulatory and a warning function?',
      a: 'No — MUTCD treats them as separate device classes with different colors and shapes. A sign that needs to convey both functions (e.g., a flagger station with a speed reduction) uses two adjacent signs: the flagger warning sign first, then the R2-1 speed limit sign. Combining them on a single panel is non-conforming.',
    },
    {
      q: 'When does a work zone need an arrow board?',
      a: 'It depends on the road and the agency. Arrow boards are common on lane closures on multi-lane, high-speed roads. On lower-speed two-lane work and shoulder closures they are often not needed. The contract drawings or the project spec will say.',
    },
    {
      q: 'Are portable changeable message signs (PCMS) "signs" or "signals"?',
      a: 'Both, in different ways. The MUTCD covers a PCMS in Part 6 as a temporary traffic control sign (it conveys regulatory or warning content) but it changes state like a signal (the message library cycles by command). Most state DOTs treat it as a sign for placement purposes and as a signal for power and operational requirements.',
    },
    {
      q: 'How is sign retroreflectivity measured and verified?',
      a: 'Retroreflectivity is measured in candelas per lux per square meter (cd/lux/m²) using a retroreflectometer. Federal minimum levels depend on sign type and color. Roadway agencies and contractors verify reflectivity through visual inspection during nighttime patrols, periodic retroreflectometer testing, or sheeting-life-cycle tracking.',
    },
    {
      q: 'Does a work zone need both signs and signals, or can it use just one?',
      a: 'Most work zones use both. Signs handle the persistent communication (ROAD WORK AHEAD, FLAGGER, SPEED LIMIT) and signals handle the dynamic communication (the lane shift via arrow board, the active flagger control via AFAD). On low-speed short-duration work, signs alone may suffice. On highway-class multi-lane closures, both are typically required by the contract drawings.',
    },
  ],

  relatedProducts: [
    { label: 'Roll-Up "Road Work Ahead" Sign', path: '/work-zone-signs' },
    { label: 'Roll-Up "Flagger Ahead" Sign', path: '/work-zone-signs' },
    { label: 'Roll-Up "One Lane Road" Sign', path: '/work-zone-signs' },
    { label: 'Telescoping Sign Stand', path: '/work-zone-signs' },
    { label: 'Trailer-Mounted Arrow Board (15-Lamp)', path: '/arrow-boards' },
    { label: 'Portable Message Board (3-Line)', path: '/work-zone-signs' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
  ],

  relatedArticles: [
    'uniform-traffic-control-devices-mutcd-guide',
    'traffic-control-devices-guide',
  ],
}
